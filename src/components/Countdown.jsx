import { useEffect, useState } from 'react'
import { pluralize, useLanguage } from '../i18n/LanguageContext'

// 19 December 2026, 14:00 Warsaw time (UTC+1 in winter)
const EVENT_DATE = new Date('2026-12-19T14:00:00+01:00')

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

function getTimeLeft() {
  const diff = EVENT_DATE.getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    diff,
  }
}

function Countdown() {
  const { lang, t } = useLanguage()
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    if (!timeLeft) return undefined

    // Wake up exactly when the number of hours changes (once per hour),
    // and at the moment the event starts.
    const delay = (timeLeft.diff % HOUR || HOUR) + 1000
    const timer = setTimeout(() => setTimeLeft(getTimeLeft()), delay)
    return () => clearTimeout(timer)
  }, [timeLeft])

  if (!timeLeft) {
    return (
      <div className="countdown" role="status">
        <div className="countdown-started">{t.countdown.started}</div>
      </div>
    )
  }

  return (
    <div className="countdown" role="timer" aria-label={t.countdown.ariaLabel}>
      <p className="countdown-title">{t.countdown.soon}</p>
      <p className="countdown-text">
        <span className="countdown-number">{timeLeft.days}</span>{' '}
        {pluralize(lang, timeLeft.days, t.countdown.days)}{' '}
        <span className="countdown-number">{timeLeft.hours}</span>{' '}
        {pluralize(lang, timeLeft.hours, t.countdown.hours)} {t.countdown.left}
      </p>
    </div>
  )
}

export default Countdown
