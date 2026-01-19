import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

interface CountdownTimerProps {
  hours: number
  minutes: number
}

export default function CountdownTimer({ hours, minutes }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: hours,
    minutes: minutes,
    seconds: 0
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let newSeconds = prev.seconds - 1
        let newMinutes = prev.minutes
        let newHours = prev.hours

        if (newSeconds < 0) {
          newSeconds = 59
          newMinutes -= 1
        }

        if (newMinutes < 0) {
          newMinutes = 59
          newHours -= 1
        }

        if (newHours < 0) {
          clearInterval(timer)
          return { hours: 0, minutes: 0, seconds: 0 }
        }

        return { hours: newHours, minutes: newMinutes, seconds: newSeconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [hours, minutes])

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <div className="bg-gray-900 text-white font-bold px-3 py-2 rounded-lg min-w-[3rem] text-center">
          {timeLeft.hours.toString().padStart(2, '0')}
        </div>
        <span className="text-gray-900 font-bold">:</span>
        <div className="bg-gray-900 text-white font-bold px-3 py-2 rounded-lg min-w-[3rem] text-center">
          {timeLeft.minutes.toString().padStart(2, '0')}
        </div>
        <span className="text-gray-900 font-bold">:</span>
        <div className="bg-gray-900 text-white font-bold px-3 py-2 rounded-lg min-w-[3rem] text-center">
          {timeLeft.seconds.toString().padStart(2, '0')}
        </div>
      </div>
      <Clock className="text-accent-500 animate-pulse" size={20} />
    </div>
  )
}