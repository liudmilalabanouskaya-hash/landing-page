import { useEffect, useState } from 'react'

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
      <div className="countdown countdown-started" role="status">
        Event Started!
      </div>
    )
  }

  return (
    <div className="countdown" role="timer" aria-label="Czas do rozpoczęcia wydarzenia">
      <div className="countdown-box">
        <span className="countdown-number">{timeLeft.days}</span>
        <span className="countdown-label">{timeLeft.days === 1 ? 'Day' : 'Days'}</span>
      </div>
      <div className="countdown-box">
        <span className="countdown-number">{timeLeft.hours}</span>
        <span className="countdown-label">{timeLeft.hours === 1 ? 'Hour' : 'Hours'}</span>
      </div>
    </div>
  )
}

export default Countdown
