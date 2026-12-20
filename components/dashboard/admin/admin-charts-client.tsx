"use client"

import { useState } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DashboardChartData } from "@/types"

type Period = "daily" | "weekly" | "monthly"

export function AdminChartsClient({
  charts,
}: {
  charts: DashboardChartData
}) {
  const [period, setPeriod] = useState<Period>("daily")
  const buckets = charts[period]

  return (
    <Card className="border-border/75 bg-card shadow-xs">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-4">
        <div>
          <CardTitle className="text-base font-bold">
            Donation Request Activity
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            {period === "daily"
              ? "Recent daily request trend"
              : period === "weekly"
                ? "Weekly request trend"
                : "Monthly request trend"}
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
          <p className="py-12 text-center text-sm text-muted-foreground">
            No donation request data available yet.
          </p>
        ) : (
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={buckets}
                margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="requestActivityGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="var(--primary)"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--primary)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    borderColor: "var(--border)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "var(--popover-foreground)",
                  }}
                  formatter={(value) => [`${value} requests`, "Volume"]}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#requestActivityGradient)"
                  activeDot={{ r: 5, fill: "var(--primary)" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
