import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { buttonVariants } from "@/components/ui/button"

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Topbar shared by login and register */}
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
          <Logo />

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "h-9 rounded-full px-3 sm:px-4",
              })}
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sr-only sm:hidden">Back to Home</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-5 py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 size-125 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 right-0 size-100 rounded-full bg-amber-400/10 blur-3xl"
        />
        <div className="relative w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
