import Link from "next/link"
import { ArrowRight, Droplets, HandCoins, Users } from "lucide-react"

import { AdminChartsClient } from "@/components/dashboard/admin/admin-charts-client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllDonationRequests } from "@/lib/api/donation-requests"
import { getFundingTotal } from "@/lib/api/fundings"
import { getAllUsers } from "@/lib/api/users"
import { getPrimaryPillButtonClass } from "@/lib/styles"

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

// Server Component for the admin dashboard home view.
export async function AdminHomeView({ userName }: { userName: string }) {
  const [users, requests, totalFunding] = await Promise.all([
    getAllUsers(),
    getAllDonationRequests(),
    getFundingTotal(),
  ])

  const firstName = userName.trim().split(/\s+/)[0] || userName

  const statusCounts = {
    pending: requests.filter((r) => r.donationStatus === "pending").length,
    inprogress: requests.filter((r) => r.donationStatus === "inProgress").length,
    done: requests.filter((r) => r.donationStatus === "done").length,
    cancelled: requests.filter((r) => r.donationStatus === "cancelled").length,
  }

  const statCards = [
    {
      title: "Total Users (Donors)",
      value: users.length.toLocaleString(),
      icon: Users,
    },
    {
      title: "Total Funding",
      value: `৳ ${totalFunding.toLocaleString()}`,
      icon: HandCoins,
    },
    {
      title: "Total Blood Requests",
      value: requests.length.toLocaleString(),
      icon: Droplets,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Shared welcome band */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border/75 bg-card p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="space-y-1.5">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            {getGreeting()}
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Monitor donors, funding, and blood donation requests across the
            platform.
          </p>
        </div>

        <Link
          href="/dashboard/all-blood-donation-request"
          className={getPrimaryPillButtonClass(
            "default",
            "h-10 shrink-0 px-5 text-sm font-semibold"
          )}
        >
          Manage Requests
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* 3 Featured Stat Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <Card
              key={card.title}
              className="border-border/75 bg-card shadow-xs"
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {card.title}
                  </p>
                  <p className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                    {card.value}
                  </p>
                </div>
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts & Status Breakdown */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AdminChartsClient requests={requests} />
        </div>

        <Card className="border-border/75 bg-card shadow-xs">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold">
              Request Status Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Pending", count: statusCounts.pending },
              { label: "In Progress", count: statusCounts.inprogress },
              { label: "Done", count: statusCounts.done },
              { label: "Cancelled", count: statusCounts.cancelled },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/30 px-4 py-2.5 text-sm"
              >
                <span className="font-medium text-foreground">
                  {item.label}
                </span>
                <span className="font-bold text-primary">{item.count}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
