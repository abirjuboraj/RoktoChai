import Link from "next/link"
import { redirect } from "next/navigation"
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  HandCoins,
  Receipt,
  ShieldCheck,
  User,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import {
  getFundingCheckoutStatus,
  verifyStripeSession,
} from "@/lib/api/fundings"
import { getSession } from "@/lib/server"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"

export const metadata = {
  title: "Funding Successful | RoktoChai",
  description: "Your RoktoChai funding contribution was processed successfully.",
}

type FundingSuccessPageProps = {
  searchParams: Promise<{ session_id?: string | string[] }>
}

function formatDate(value: string | null | undefined) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleDateString("en-CA")
}

export default async function FundingSuccessPage({
  searchParams,
}: FundingSuccessPageProps) {
  const session = await getSession()
  if (!session?.user) {
    redirect("/login?callbackURL=%2Ffunding")
  }

  const query = await searchParams
  const sessionId = Array.isArray(query.session_id)
    ? query.session_id[0]
    : query.session_id

  if (!sessionId) redirect("/funding")

  // A bare URL must never render a success page: require a real, paid session
  // that belongs to this user and was created by our funding flow.
  const status = await getFundingCheckoutStatus(sessionId)
  if (
    !status.exists ||
    !status.owned ||
    !status.isFundingSession ||
    status.paymentStatus !== "paid"
  ) {
    redirect("/funding?payment=unverified")
  }

  // The backend verifies the session with Stripe and records the funding once.
  const result = await verifyStripeSession(sessionId)
  if (!result.paid || !result.funding) {
    redirect("/funding?payment=unverified")
  }

  const funding = result.funding
  const verified = result.paid && funding !== null
  const amount = funding ? Number(funding.amount) : NaN
  const amountText = Number.isFinite(amount)
    ? `৳ ${amount.toLocaleString()}`
    : "৳ 0"
  const transactionId = funding?.transactionId || ""

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="space-y-8 text-center">
        {verified ? (
          <>
            <div className="relative mx-auto flex size-20 items-center justify-center rounded-3xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 shadow-md dark:text-emerald-400">
              <CheckCircle2 className="size-10 stroke-2" />
              <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                ✓
              </span>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-3.5" />
                Stripe Payment Confirmed
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Thank you for your support!
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                Your contribution has been received and verified. It now appears
                in the community funding list.
              </p>
            </div>

            <Card className="border-border/75 bg-card text-left shadow-xs">
              <CardContent className="space-y-3.5 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    <Receipt className="size-3.5 text-primary" />
                    Funding Receipt
                  </span>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Paid
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                      <User className="size-3.5 text-primary" />
                      Contributor
                    </span>
                    <span className="font-semibold text-foreground">
                      {funding.userName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                      <HandCoins className="size-3.5 text-primary" />
                      Amount
                    </span>
                    <span className="text-sm font-extrabold text-foreground">
                      {amountText}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="shrink-0 text-muted-foreground">
                      Transaction ID
                    </span>
                    <span
                      className="max-w-[60%] truncate font-mono text-[11px] text-muted-foreground"
                      title={transactionId}
                    >
                      {transactionId || "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="size-3.5 text-primary" />
                      Date
                    </span>
                    <span className="text-muted-foreground">
                      {formatDate(funding.paidAt)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <div className="space-y-5">
            <div className="mx-auto flex size-20 items-center justify-center rounded-3xl border border-amber-500/20 bg-amber-500/10 text-amber-600">
              <AlertCircle className="size-10" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
                Payment not confirmed
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                {result.message ||
                  "We couldn't verify this payment right now. If the payment went through, it will appear in the funding list shortly."}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <Link href="/funding" className={getPrimaryPillButtonClass("default")}>
            View all contributions
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/" className={getSecondaryPillButtonClass("default")}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
