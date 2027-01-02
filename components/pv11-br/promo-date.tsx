"use client"

import { useEffect, useState } from "react"

function pad(value: number) {
  return value < 10 ? `0${value}` : String(value)
}

export function PromoDate() {
  const [date, setDate] = useState("01/01/2027")

  useEffect(() => {
    const today = new Date()
    setDate(`${pad(today.getDate())}/${pad(today.getMonth() + 1)}/${today.getFullYear()}`)
  }, [])

  return <span>{date}</span>
}
