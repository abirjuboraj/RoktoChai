"use client"

import { useEffect, useState } from "react"

function getLocalGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

// Computed in the visitor's browser so a deployed UTC/server clock never
// decides the greeting. Rendered after mount to avoid hydration mismatches and
// refreshed every minute as the local clock moves across a greeting boundary.
export function DashboardGreeting() {
  const [greeting, setGreeting] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setGreeting(getLocalGreeting())
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
      {greeting ?? "\u00A0"}
    </p>
  )
}
