"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DonationRequest } from "@/types"

type Period = "daily" | "weekly" | "monthly"

function getBuckets(requests: DonationRequest[], period: Period) {
  const counts = new Map<string, number>()

  for (const req of requests) {
    const date = new Date(req.createdAt)
    if (Number.isNaN(date.getTime())) continue

    let label = ""
    if (period === "daily") {
      label = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    } else if (period === "weekly") {
      const start = new Date(date)
      start.setDate(date.getDate() - date.getDay())
      label = `Wk ${start.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}`
    } else {
      label = date.toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      })
    }

    counts.set(label, (counts.get(label) ?? 0) + 1)
  }

  return Array.from(counts.entries())
    .slice(-7)
    .map(([label, count]) => ({ label, count }))
}

export function AdminChartsClient({
  requests,
}: {
  requests: DonationRequest[]
}) {
  const [period, setPeriod] = useState<Period>("daily")
  const buckets = getBuckets(requests, period)
  const maxCount = Math.max(1, ...buckets.map((b) => b.count))

  return (
    <Card className="border-border/75 bg-card shadow-xs">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-4">
        <div>
          <CardTitle className="text-base font-bold">
            Donation Request Activity
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {period === "daily"
              ? "Recent daily request volume"
              : period === "weekly"
                ? "Weekly request volume"
                : "Monthly request volume"}
          </p>
        </div>

        <div className="inline-flex items-center rounded-full border border-border/80 bg-muted/40 p-1">
          {(["daily", "weekly", "monthly"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="xs"
              variant={period === item ? "default" : "ghost"}
              onClick={() => setPeriod(item)}
              className="h-7 cursor-pointer rounded-full px-3 capitalize"
            >
              {item}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        {buckets.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No donation request data available yet.
          </p>
        ) : (
          <div className="flex h-48 items-end gap-3 pt-4">
            {buckets.map((bucket) => {
              const heightPercent = Math.max(
                12,
                Math.round((bucket.count / maxCount) * 100)
              )
              return (
                <div
                  key={bucket.label}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <span className="text-xs font-bold text-foreground">
                    {bucket.count}
                  </span>
                  <div className="flex h-32 w-full items-end justify-center rounded-lg bg-muted/40 p-1">
                    <div
                      className="w-full max-w-10 rounded-md bg-primary transition-all"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="truncate text-[11px] font-medium text-muted-foreground">
                    {bucket.label}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
