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
import { getPrimaryPillButtonClass } from "@/lib/styles"

type SampleFund = {
  id: string
  userName: string
  amount: number
  date: string
}

const SAMPLE_FUNDS: SampleFund[] = [
  { id: "1", userName: "Ariful Islam", amount: 1500, date: "2026-12-15" },
  { id: "2", userName: "Nusrat Jahan", amount: 500, date: "2026-12-14" },
  { id: "3", userName: "Tanvir Ahmed", amount: 2500, date: "2026-12-12" },
  { id: "4", userName: "Sadia Rahman", amount: 1000, date: "2026-12-10" },
]

const PRESET_AMOUNTS = [200, 500, 1000, 2500]

export function FundingClient({ userName }: { userName: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [amount, setAmount] = useState("500")

  const totalAmount = SAMPLE_FUNDS.reduce((sum, item) => sum + item.amount, 0)

  function handleGiveFundSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const numericAmount = Number(amount)
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast.error("Please enter a valid funding amount.")
      return
    }

    toast.info(
      `Payment gateway integration coming soon (৳ ${numericAmount.toLocaleString()}).`
    )
    setIsModalOpen(false)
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
                ৳ {totalAmount.toLocaleString()}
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
                {SAMPLE_FUNDS.length}
              </p>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <HeartHandshake className="size-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Funds table */}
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
              {SAMPLE_FUNDS.map((fund) => (
                <TableRow key={fund.id}>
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
                      {fund.date}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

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
              Choose a preset or enter a custom amount in BDT.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <form onSubmit={handleGiveFundSubmit} className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {PRESET_AMOUNTS.map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  size="sm"
                  variant={Number(amount) === preset ? "default" : "outline"}
                  onClick={() => setAmount(String(preset))}
                  className="cursor-pointer rounded-full"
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
                min={10}
                step={10}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <AlertDialogFooter>
              <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
              <AlertDialogAction
                type="submit"
                className={getPrimaryPillButtonClass("default")}
              >
                Proceed to Pay
              </AlertDialogAction>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
