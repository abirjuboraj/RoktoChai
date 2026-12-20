import Link from "next/link"
import { redirect } from "next/navigation"
import { AlertTriangle, RotateCcw, ShieldX, XCircle } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { getFundingCheckoutStatus } from "@/lib/api/fundings"
import { getSession } from "@/lib/server"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"

export const metadata = {
  title: "Funding Cancelled | RoktoChai",
  description: "Your funding payment was not completed.",
}

type FundingCancelPageProps = {
  searchParams: Promise<{ session_id?: string | string[] }>
}

// Rendered when a contributor cancels Stripe Checkout or closes the tab.
export default async function FundingCancelPage({
  searchParams,
}: FundingCancelPageProps) {
  const session = await getSession()
  if (!session?.user) {
    redirect("/login?callbackURL=%2Ffunding%2Fcancel")
  }

  // Direct visits without a real, unpaid funding session are not allowed.
  const query = await searchParams
  const sessionId = Array.isArray(query.session_id)
    ? query.session_id[0]
    : query.session_id

  if (!sessionId) redirect("/funding")

  const status = await getFundingCheckoutStatus(sessionId)
  if (
    !status.exists ||
    !status.owned ||
    !status.isFundingSession ||
    status.paymentStatus === "paid"
  ) {
    redirect("/funding")
  }

  return (
    <main className="mx-auto w-full max-w-xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="space-y-8 text-center">
        <div className="relative mx-auto flex size-20 items-center justify-center rounded-3xl border border-destructive/20 bg-destructive/10 text-destructive shadow-md">
          <XCircle className="size-10 stroke-2" />
          <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-destructive text-xs font-bold text-white">
            ✕
          </span>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
            <ShieldX className="size-3.5" />
            Transaction Not Completed
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Funding cancelled
          </h1>
          {/* <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
            You were not charged. You can give a fund any time from the funding
            page.
          </p> */}
        </div>

        <Card className="border-border/75 bg-card text-left shadow-xs">
          <CardContent className="flex gap-2.5 p-4 text-xs leading-relaxed text-muted-foreground">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
            <p>
              No payment record was created. Return to the funding page and use
              <strong className="text-foreground"> Give Fund </strong>
              to start a new Stripe checkout whenever you are ready.
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/funding" className={getPrimaryPillButtonClass("default")}>
            <RotateCcw className="size-4" />
            Back to funding
          </Link>
          <Link href="/" className={getSecondaryPillButtonClass("default")}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
