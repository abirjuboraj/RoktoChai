"use client"

import { useState } from "react"
import { Calendar, HandCoins, HeartHandshake, Sparkles } from "lucide-react"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { initiateFundingPayment } from "@/lib/action/fundings"
import { getPrimaryPillButtonClass } from "@/lib/styles"
import type { FundingRecord } from "@/types"

const MIN_FUNDING_AMOUNT = 50
const MAX_FUNDING_AMOUNT = 1_000_000
const PRESET_AMOUNTS = [200, 500, 1000, 2500]

function formatFundingDate(value: string | null) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleDateString("en-CA")
}

type FundingClientProps = {
  userName: string
  fundings: FundingRecord[]
  total: number
}

export function FundingClient({
  userName,
  fundings,
  total,
}: FundingClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [amount, setAmount] = useState("500")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleGiveFundSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount) || !Number.isInteger(numericAmount)) {
      toast.error("Please enter a valid whole amount in BDT.")
      return
    }
    if (numericAmount < MIN_FUNDING_AMOUNT) {
      toast.error("Minimum contribution is ৳ 50.")
      return
    }
    if (numericAmount > MAX_FUNDING_AMOUNT) {
      toast.error("Maximum contribution is ৳ 1,000,000.")
      return
    }

    setIsSubmitting(true)
    try {
      const result = await initiateFundingPayment(numericAmount)

      if (!result.success || !result.url) {
        toast.error(result.message || "Could not start Stripe checkout.")
        return
      }

      // Only follow https URLs returned by our own backend.
      let checkoutUrl: URL
      try {
        checkoutUrl = new URL(result.url)
      } catch {
        toast.error("Stripe returned an invalid checkout link.")
        return
      }
      if (checkoutUrl.protocol !== "https:") {
        toast.error("Stripe returned an unsafe checkout link.")
        return
      }

      window.location.assign(checkoutUrl.toString())
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not start checkout."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Page header with Give Fund button */}
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Community Support
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Funding &amp; Contributions
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every contribution helps RoktoChai coordinate emergency blood
            drives, donor outreach, and hospital logistics.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={getPrimaryPillButtonClass(
            "default",
            "h-10 shrink-0 cursor-pointer px-6 text-sm font-semibold"
          )}
        >
          <HandCoins className="size-4" />
          Give Fund
        </Button>
      </div>

      {/* Summary strip */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Card className="border-border/75 bg-card shadow-xs">
          <CardContent className="flex items-center justify-between p-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Total Funds Raised
              </p>
              <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                ৳ {total.toLocaleString()}
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <HandCoins className="size-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/75 bg-card shadow-xs">
          <CardContent className="flex items-center justify-between p-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Total Contributions
              </p>
              <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {fundings.length}
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <HeartHandshake className="size-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Funds table — no table heading until there is something to show */}
      {fundings.length === 0 ? (
        <Card className="border-dashed border-border/80 bg-card/70">
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <HandCoins className="size-6" />
            </div>
            <h2 className="text-lg font-extrabold text-foreground">
              No contributions yet
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              No funds have been contributed so far. Use “Give Fund” above to
              be the first to support RoktoChai.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden border-border/75 bg-card shadow-xs">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-5">Contributor Name</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="pr-5 text-right">Funding Date</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {fundings.map((fund) => (
                  <TableRow key={fund._id || fund.stripeSessionId}>
                    <TableCell className="pl-5 font-semibold text-foreground">
                      {fund.userName}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        ৳ {fund.amount.toLocaleString()}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-5 text-right text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5 text-primary" />
                        {formatFundingDate(fund.paidAt ?? fund.createdAt)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Give Fund modal */}
      <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <AlertDialogContent className="w-[calc(100%-2rem)]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" />
              Support RoktoChai
            </AlertDialogTitle>
            <AlertDialogDescription>
              Contributing as{" "}
              <span className="font-semibold text-foreground">{userName}</span>.
              Choose a preset or enter a custom amount in BDT. You will be
              redirected to Stripe to complete the payment.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <form
            onSubmit={handleGiveFundSubmit}
            noValidate
            className="space-y-4"
          >
            <div className="flex flex-wrap gap-2">
              {PRESET_AMOUNTS.map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  size="sm"
                  variant={Number(amount) === preset ? "default" : "outline"}
                  onClick={() => setAmount(String(preset))}
                  className="cursor-pointer rounded-full"
                  disabled={isSubmitting}
                >
                  ৳ {preset.toLocaleString()}
                </Button>
              ))}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fund-amount">Amount (BDT)</Label>
              <Input
                id="fund-amount"
                type="number"
                min={MIN_FUNDING_AMOUNT}
                step={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={isSubmitting}
                required
              />
            </div>

            <AlertDialogFooter>
              <AlertDialogCancel type="button" disabled={isSubmitting} className="cursor-pointer">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                type="submit"
                disabled={isSubmitting}

                className={`${getPrimaryPillButtonClass("default")}, cursor-pointer`}
              >
                {isSubmitting ? "Redirecting to Stripe…" : "Proceed to Donate"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </div >
  )
}
