import Link from "next/link"
import { ArrowRight, HeartHandshake, MapPin, ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

const FEATURES = [
  {
    title: "Location-First Matching",
    description:
      "Every request lists the exact district, upazila, and hospital so nearby donors can respond without confusion.",
    icon: MapPin,
  },
  {
    title: "Verified Request Workflow",
    description:
      "Requests move clearly from pending to inProgress to done, keeping both families and donors informed.",
    icon: ShieldCheck,
  },
  {
    title: "Community-Driven Care",
    description:
      "Donors, volunteers, and admins work together to keep blood availability transparent and accessible.",
    icon: HeartHandshake,
  },
]

export function FeaturedSection() {
  return (
    <section className="border-t border-border/60 bg-muted/25 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Why RoktoChai
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Designed to connect patients and donors without delay
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            When every minute matters, clear location details and a simple
            handoff make all the difference.
          </p>
        </div>

        {/* 3-column feature strip */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Subtle action strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-bold text-foreground">
              Ready to help someone today?
            </p>
            <p className="text-sm text-muted-foreground">
              Browse active blood requests or search for donors in your area.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap">
            <Link
              href="/donation-requests"
              className={buttonVariants({
                variant: "default",
                className: "rounded-full px-5 font-semibold",
              })}
            >
              View Requests
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/search"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-full px-5 font-semibold",
              })}
            >
              Find Donors
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
