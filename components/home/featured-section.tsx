import Link from "next/link"
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  HandHeart,
  MapPin,
  ShieldCheck,
} from "lucide-react"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { Card, CardContent } from "@/components/ui/card"
import { getPublicDonationRequests } from "@/lib/api/donation-requests"
import { getSecondaryPillButtonClass } from "@/lib/styles"

const STEPS = [
  {
    number: "01",
    title: "Post or browse a request",
    description:
      "Share the recipient's blood group, hospital and exact location — or explore open requests near you.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "A donor steps forward",
    description:
      "A registered donor confirms on the request details page, moving it from pending to inProgress.",
    icon: HandHeart,
  },
  {
    number: "03",
    title: "Complete the handoff",
    description:
      "Once the donation is done, the requester or a staff member marks it done or cancelled.",
    icon: CheckCircle2,
  },
]

// Server Component: shows real pending requests plus the 3-step request flow.
export async function FeaturedSection() {
  const requests = (await getPublicDonationRequests()).slice(0, 3)

  return (
    <section className="border-t border-border/60 bg-muted/25 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                Featured Requests
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                Live from the community
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Real requests. Real people. Ready when you are.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              These blood requests are open right now. Pick one, check the
              details, and be the donor someone is waiting for.
            </p>
          </div>

          <Link
            href="/donation-requests"
            className={getSecondaryPillButtonClass(
              "default",
              "h-10 shrink-0 self-start px-5 text-sm font-semibold sm:self-auto"
            )}
          >
            View all requests
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Live pending requests */}
        {requests.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => (
              <Card
                key={request._id}
                className="flex flex-col justify-between border-border/75 bg-card transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
              >
                <CardContent className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                        Recipient
                      </p>
                      <h3 className="truncate text-lg font-bold text-foreground">
                        {request.recipientName}
                      </h3>
                    </div>
                    <BloodGroupBadge
                      bloodGroup={request.bloodGroup}
                      size="sm"
                      className="shrink-0"
                    />
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4 shrink-0 text-primary" />
                      <span className="truncate">
                        {request.recipientUpazila}, {request.recipientDistrict}
                      </span>
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Calendar className="size-4 shrink-0 text-primary" />
                      <span>{request.donationDate}</span>
                      <span aria-hidden="true" className="text-border">
                        •
                      </span>
                      <Clock className="size-4 shrink-0 text-primary" />
                      <span>{request.donationTime}</span>
                    </p>
                    <p className="truncate pt-1 text-xs font-medium text-foreground/80">
                      {request.hospitalName}
                    </p>
                  </div>

                  <Link
                    href={`/donation-requests/${request._id}`}
                    className="mt-auto inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-4 text-xs font-semibold text-primary transition hover:bg-primary/15 sm:w-auto sm:justify-start"
                  >
                    View details
                    <ArrowRight className="size-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mt-10 border-dashed border-border/80 bg-card/70">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <div className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <ShieldCheck className="size-6" />
              </div>
              <p className="text-base font-bold text-foreground">
                No open donation requests right now
              </p>
              <p className="max-w-md text-sm text-muted-foreground">
                Register as a donor so you are ready to respond the moment a
                request is posted.
              </p>
              <Link
                href="/register"
                className={getSecondaryPillButtonClass(
                  "sm",
                  "mt-1 h-9 px-5 text-xs font-semibold"
                )}
              >
                Join as a donor
                <ArrowRight className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
        )}

        {/* How it works */}
        <div className="mt-14 border-t border-border/60 pt-10 sm:mt-16 sm:pt-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
              How It Works
            </p>
            <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              A clear path from request to donation
            </h3>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="group rounded-2xl border border-border/70 bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-[0.14em] text-primary/60">
                      {step.number}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
