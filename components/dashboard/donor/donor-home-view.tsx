import Link from "next/link"
import { ArrowRight, Eye, MapPin, PlusCircle } from "lucide-react"

import { DonationRequestsTable } from "@/components/dashboard/donor/donation-requests-table"
import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { DonationStatusBadge } from "@/components/shared/donation-status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  getDonatedRequests,
  getMyDonationRequests,
  getPublicDonationRequests,
} from "@/lib/api/donation-requests"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

// Server Component for the donor dashboard home view.
export async function DonorHomeView({
  userId,
  userName,
  district,
  upazila,
}: {
  userId: string
  userName: string
  district: string | null
  upazila: string | null
}) {
  const [myRequests, donatedRequests, publicRequests] = await Promise.all([
    getMyDonationRequests(),
    getDonatedRequests(),
    getPublicDonationRequests(),
  ])

  const firstName = userName.trim().split(/\s+/)[0] || userName
  const recentRequests = myRequests.slice(0, 3)
  const recentDonations = donatedRequests.slice(0, 3)

  // "Nearby" means matching the donor's saved upazila/district — we only have
  // names from bangladesh-geocode, not coordinates. Same upazila ranks first.
  const donorDistrict = (district ?? "").trim()
  const donorUpazila = (upazila ?? "").trim()
  const hasLocation = Boolean(donorDistrict && donorUpazila)

  const nearbyRequests = hasLocation
    ? publicRequests
      .filter((request) => request.requesterId !== userId)
      .map((request) => ({
        request,
        score:
          request.recipientUpazila === donorUpazila &&
            request.recipientDistrict === donorDistrict
            ? 2
            : request.recipientDistrict === donorDistrict
              ? 1
              : 0,
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.request)
    : []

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
            Your next act of kindness starts with one clear request.
          </p>
        </div>

        <Link
          href="/dashboard/create-donation-request"
          className={getPrimaryPillButtonClass(
            "default",
            "h-10 shrink-0 px-5 text-sm font-semibold"
          )}
        >
          <PlusCircle className="size-4" />
          New Request
        </Link>
      </div>

      {/* Recent requests — hidden when the donor has no requests */}
      {recentRequests.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
            Your Recent Requests
          </h2>

          <DonationRequestsTable requests={recentRequests} />

          {/* Single "view all" action, right-aligned below the table */}
          <div className="flex justify-end pt-1">
            <Link
              href="/dashboard/my-donation-requests"
              className={getSecondaryPillButtonClass(
                "default",
                "h-10 px-6 text-sm font-semibold"
              )}
            >
              View my all request
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* Giving journey + nearby requests */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Requests where this donor was confirmed, not requests they created */}
        <Card className="border-border/75 bg-card shadow-xs">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold">
              Your Giving Journey
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Requests where you are the confirmed donor.
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentDonations.length === 0 ? (
              <div className="space-y-3 py-4 text-center">
                <p className="text-sm text-muted-foreground">
                  You haven&apos;t confirmed any donation yet.
                </p>
                <Link
                  href="/donation-requests"
                  className={getSecondaryPillButtonClass(
                    "sm",
                    "text-xs font-semibold"
                  )}
                >
                  Browse open requests
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ) : (
              recentDonations.map((request) => (
                <div
                  key={request._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <BloodGroupBadge
                        bloodGroup={request.bloodGroup}
                        size="sm"
                      />
                      <p className="truncate text-sm font-semibold text-foreground">
                        {request.recipientName}
                      </p>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {request.recipientUpazila}, {request.recipientDistrict} ·{" "}
                      {request.donationDate}
                    </p>
                    {request.donationStatus === "inProgress" ? (
                      <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                        You confirmed — waiting to complete
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <DonationStatusBadge status={request.donationStatus} />
                    <Link
                      href={`/donation-requests/${request._id}`}
                      aria-label={`View request for ${request.recipientName}`}
                      className="grid size-7 place-items-center rounded-full border border-border bg-background text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                    >
                      <Eye className="size-3.5" />
                    </Link>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Pending requests from other users near the donor's saved location */}
        <Card className="border-border/75 bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-bold">
              Open Requests Nearby
            </CardTitle>
            <Link
              href="/donation-requests"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Browse all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {!hasLocation ? (
              <div className="space-y-3 py-4 text-center">
                <p className="text-sm text-muted-foreground">
                  Add your district and upazila in your profile to see open
                  requests near you.
                </p>
                <Link
                  href="/dashboard/profile"
                  className={getSecondaryPillButtonClass(
                    "sm",
                    "text-xs font-semibold"
                  )}
                >
                  Update profile
                </Link>
              </div>
            ) : nearbyRequests.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No open requests near {donorUpazila}, {donorDistrict} right now.
              </p>
            ) : (
              nearbyRequests.map((request) => (
                <div
                  key={request._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <BloodGroupBadge bloodGroup={request.bloodGroup} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {request.recipientName}
                      </p>
                      <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                        <MapPin className="size-3 shrink-0 text-primary" />
                        {request.recipientUpazila}, {request.recipientDistrict}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/donation-requests/${request._id}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    <Eye className="size-3.5" />
                    View
                  </Link>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
