"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

export function DynamicTimeDisplay() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex items-center text-sm text-gray-600">
      <Clock className="h-4 w-4 mr-2" />
      {time.toLocaleTimeString()}
    </div>
  )
}
