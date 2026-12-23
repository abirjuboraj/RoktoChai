"use client"

import { useState } from "react"
import { Menu } from "lucide-react"

import { DashboardSidebar } from "@/components/dashboard/shared/dashboard-sidebar"
import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import type { DashboardUser } from "@/types"

// Full-width dashboard shell with a floating sidebar rail on desktop and a
// slide-over sidebar drawer on mobile/tablet (no top navbar).
export function DashboardShell({
  user,
  children,
}: {
  user: DashboardUser
  children: React.ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  function handleCloseMobile() {
    if (!mobileOpen || isClosing) return
    setIsClosing(true)
    setTimeout(() => {
      setMobileOpen(false)
      setIsClosing(false)
    }, 180)
  }

  return (
    <div className="relative flex min-h-svh w-full bg-muted/40">
      {/* Subtle warm ambient corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/4 size-96 rounded-full bg-primary/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 -bottom-32 size-96 rounded-full bg-amber-400/10 blur-3xl"
      />

      {/* Desktop floating sidebar rail */}
      <div className="hidden lg:sticky lg:top-0 lg:block lg:h-svh lg:shrink-0 lg:p-4 lg:pr-0">
        <DashboardSidebar
          user={user}
          className="rounded-3xl border border-border/75 shadow-xl shadow-foreground/5"
        />
      </div>

      {/* Mobile / tablet slide-over sidebar */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={handleCloseMobile}
            className={`fixed inset-0 cursor-pointer bg-black/50 backdrop-blur-xs transition-colors duration-200 hover:bg-black/60 ${
              isClosing ? "animate-out fade-out" : "animate-in fade-in"
            }`}
          />
          <div
            className={`relative z-10 h-full p-2.5 duration-200 ${
              isClosing
                ? "animate-out slide-out-to-left"
                : "animate-in slide-in-from-left"
            }`}
          >
            <DashboardSidebar
              user={user}
              onNavigate={handleCloseMobile}
              onClose={handleCloseMobile}
              className="rounded-3xl border border-border/75 shadow-2xl"
            />
          </div>
        </div>
      ) : null}

      {/* Full-width main workspace */}
      <div className="relative flex min-w-0 flex-1 flex-col lg:p-4">
        {/* Compact mobile-only drawer trigger (not a top navbar) */}
        <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border/70 bg-background/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <Logo />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setMobileOpen(true)}
            aria-label="Open dashboard sidebar"
            className="gap-2 rounded-full bg-card"
          >
            <Menu className="size-4" />
            Menu
          </Button>
        </div>

        <main className="w-full flex-1 px-4 py-6 sm:px-6 lg:rounded-3xl lg:border lg:border-border/70 lg:bg-background/90 lg:p-8 lg:shadow-sm lg:backdrop-blur-sm">
          {children}
        </main>
      </div>
    </div>
  )
}
