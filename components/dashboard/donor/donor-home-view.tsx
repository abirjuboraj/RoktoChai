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
  bloodGroup,
}: {
  userId: string
  userName: string
  district: string | null
  upazila: string | null
  bloodGroup: string | null
}) {
  const [myRequests, donatedRequests, publicRequests] = await Promise.all([
    getMyDonationRequests(),
    getDonatedRequests(),
    getPublicDonationRequests(),
  ])

  const firstName = userName.trim().split(/\s+/)[0] || userName
  const recentRequests = myRequests.slice(0, 3)
  const recentDonations = donatedRequests.slice(0, 3)

  // "Nearby" = same district (any upazila inside it); we only have names from
  // bangladesh-geocode, not coordinates. Blood group has priority, then an
  // exact upazila match, then the newest request.
  const norm = (value?: string | null) => (value ?? "").trim().toLowerCase()
  const donorDistrict = norm(district)
  const donorUpazila = norm(upazila)
  const donorBloodGroup = norm(bloodGroup)
  const hasLocation = Boolean(donorDistrict && donorUpazila)

  const rankedNearby = hasLocation
    ? publicRequests
      .filter((request) => request.requesterId !== userId)
      .filter((request) => norm(request.recipientDistrict) === donorDistrict)
      .map((request) => {
        const sameGroup = norm(request.bloodGroup) === donorBloodGroup
        const sameUpazila = norm(request.recipientUpazila) === donorUpazila

        // Lower tier = better match.
        const tier =
          sameGroup && sameUpazila ? 0 : sameGroup ? 1 : sameUpazila ? 2 : 3

        return {
          request,
          tier,
          time: new Date(request.createdAt).getTime(),
        }
      })
      .sort((a, b) => a.tier - b.tier || b.time - a.time)
      .slice(0, 5)
    : []

  const nearbyRequests = rankedNearby.map((item) => item.request)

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

        {/* Pending requests from other users, ranked for this donor */}
        <Card className="border-border/75 bg-card shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base font-bold">
                Open Requests For You
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                In {district ?? "your district"} · ranked by blood group and
                upazila
              </p>
            </div>
            {/* <Link
              href="/donation-requests"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Browse all
            </Link> */}
          </CardHeader>
          <CardContent className="space-y-3">
            {!hasLocation ? (
              <div className="space-y-3 py-4 text-center">
                <p className="text-sm text-muted-foreground">
                  Add your district, upazila and blood group in your profile to
                  see matched requests near you.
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
                No open requests in {district ?? "your district"} right now.
              </p>
            ) : (
              nearbyRequests.map((request, index) => (
                <div
                  key={request._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <BloodGroupBadge bloodGroup={request.bloodGroup} size="sm" />
                    <div className="min-w-0">
                      <div className="flex min-w-0 items-center gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {request.recipientName}
                        </p>
                        {rankedNearby[index].tier === 0 ? (
                          <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                            Best match
                          </span>
                        ) : null}
                      </div>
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
