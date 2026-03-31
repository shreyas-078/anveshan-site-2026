import { useState, useEffect } from 'react'

interface CountdownValues {
  days: number
  hours: number
  minutes: number
  seconds: number
  isExpired: boolean
}

// April 9, 2026 at 9:00 AM IST (UTC+5:30 = UTC 3:30 = 2026-04-09T03:30:00Z)
const TARGET_DATE = new Date('2026-04-09T03:30:00Z')

export function useCountdown(): CountdownValues {
  const [timeLeft, setTimeLeft] = useState<CountdownValues>(calculate())

  function calculate(): CountdownValues {
    const now = new Date()
    const diff = TARGET_DATE.getTime() - now.getTime()

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    return { days, hours, minutes, seconds, isExpired: false }
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculate()), 1000)
    return () => clearInterval(timer)
  }, [])

  return timeLeft
}
