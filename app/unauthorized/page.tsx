import Link from "next/link"
import { ArrowLeft, LayoutDashboard, ShieldAlert } from "lucide-react"

import { Navbar } from "@/components/navbar"
import { RouteNoticeToast } from "@/components/shared/route-notice-toast"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"

// Server Component shown whenever a signed-in user tries to access a route
// belonging to a different role.
export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <Navbar />
      <RouteNoticeToast
        type="error"
        title="Access denied"
        description="You do not have permission to view that page."
      />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
        />

        <Card className="relative w-full max-w-lg overflow-hidden border-border/80 bg-card/90 text-center shadow-xl shadow-primary/5">
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-linear-to-r from-rose-600 via-red-500 to-amber-400"
          />

          <CardHeader className="space-y-4 pt-8 pb-4">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="size-7" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                403 • Access Restricted
              </p>
              <CardTitle className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Unauthorized Access
              </CardTitle>
              <CardDescription className="mx-auto max-w-md text-sm leading-relaxed sm:text-base">
                You don&apos;t have permission to view this page. This section
                is restricted to a different RoktoChai account role.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="flex flex-wrap items-center justify-center gap-3 pt-2 pb-8">
            <Link
              href="/dashboard"
              className={getPrimaryPillButtonClass(
                "lg",
                "h-10 px-6 text-sm font-semibold"
              )}
            >
              <LayoutDashboard className="size-4" />
              Back to Dashboard
            </Link>

            <Link
              href="/"
              className={getSecondaryPillButtonClass(
                "lg",
                "h-10 px-6 text-sm font-semibold"
              )}
            >
              <ArrowLeft className="size-4" />
              Go Home
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
