// ============================================================
// Registration receiver for the event landing page.
//
// HOW TO USE (the full steps are in the chat):
//  1. Create a Google Sheet.
//  2. In the sheet open: Extensions -> Apps Script.
//  3. Delete everything there and paste this whole file.
//  4. Deploy -> New deployment -> type "Web app"
//       Execute as: Me      Who has access: Anyone
//  5. Copy the "Web app URL" and put it in src/config.js.
//
// Every registration becomes one new row in the sheet.
// ============================================================

// Maximum number of guests. After this the form shows "sold out".
const GUEST_LIMIT = 20

const HEADERS = ['Time', 'Name', 'Phone', 'E-mail', 'Consent']

// The page asks "how many are registered?" - used to show "sold out".
function doGet() {
  const count = countGuests_()
  return json_({ status: 'ok', count: count, limit: GUEST_LIMIT, full: count >= GUEST_LIMIT })
}

// The page sends a new registration here.
function doPost(e) {
  const p = (e && e.parameter) || {}

  // Hidden "website" field: real people leave it empty, bots fill it in. Ignore bots quietly.
  if (p.website) return json_({ status: 'ok' })

  const name = clean_(p.name)
  const phone = clean_(p.phone)
  const email = clean_(p.email)
  const digits = phone.replace(/\D/g, '')

  if (!name || digits.length < 9 || digits.length > 15 || p.consent !== 'yes') {
    return json_({ status: 'invalid' })
  }

  // Lock so two people registering at the same moment cannot take the last seat together
  const lock = LockService.getScriptLock()
  lock.waitLock(20000)
  try {
    const sheet = getSheet_()
    const guests = Math.max(0, sheet.getLastRow() - 1)

    if (guests >= GUEST_LIMIT) return json_({ status: 'full' })

    if (guests > 0) {
      const phones = sheet.getRange(2, 3, guests, 1).getValues()
      const alreadyThere = phones.some(function (row) {
        return String(row[0]).replace(/\D/g, '') === digits
      })
      if (alreadyThere) return json_({ status: 'duplicate' })
    }

    const time = Utilities.formatDate(new Date(), 'Europe/Warsaw', 'yyyy-MM-dd HH:mm:ss')
    const range = sheet.getRange(sheet.getLastRow() + 1, 1, 1, HEADERS.length)
    range.setNumberFormat('@') // plain text: keeps "+48..." intact and never runs "=..." as a formula
    range.setValues([[time, name, phone, email, 'yes']])
    return json_({ status: 'ok' })
  } finally {
    lock.releaseLock()
  }
}

function getSheet_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
    sheet.setFrozenRows(1)
  }
  return sheet
}

function countGuests_() {
  return Math.max(0, getSheet_().getLastRow() - 1)
}

function clean_(value) {
  return String(value || '').trim().slice(0, 200)
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}
