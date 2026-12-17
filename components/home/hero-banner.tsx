import Link from "next/link"
import {
  HeartHandshake,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  HERO_BANNER_CONTENT,
  HERO_BLOOD_GROUPS,
  HERO_HIGHLIGHTS,
} from "@/data/home-content"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"

export function HeroBanner() {
  return (
    <SectionContainer
      className="relative overflow-hidden border-b border-border/60 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:py-20"
      innerClassName="relative"
    >
      {/* Subtle warm ambient glows behind the banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-80 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Heading, description, CTA buttons, and key highlights */}
        <div className="space-y-8 lg:col-span-7">
          <SectionHeading
            as="h1"
            eyebrow={HERO_BANNER_CONTENT.eyebrow}
            title={HERO_BANNER_CONTENT.title}
            highlight={HERO_BANNER_CONTENT.highlight}
            description={HERO_BANNER_CONTENT.description}
          />

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href={HERO_BANNER_CONTENT.primaryCtaHref}
              className={getPrimaryPillButtonClass(
                "lg",
                "h-11 px-7 text-sm font-semibold"
              )}
            >
              <UserPlus className="size-4" />
              {HERO_BANNER_CONTENT.primaryCtaLabel}
            </Link>

            {/* Search button action will be wired once the Search Donors page is ready */}
            <Button
              type="button"
              variant="outline"
              size="lg"
              className={getSecondaryPillButtonClass(
                "lg",
                "h-11 cursor-pointer px-7 text-sm font-semibold"
              )}
            >
              <Search className="size-4 text-primary" />
              {HERO_BANNER_CONTENT.secondaryCtaLabel}
            </Button>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-border/70 pt-6 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.value} className="space-y-1">
                <dt className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  {item.value}
                </dt>
                <dd className="text-sm text-muted-foreground">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column: Blood group readiness visual showcase */}
        <div className="lg:col-span-5">
          <Card className="relative overflow-hidden border-border/80 bg-card/90 shadow-2xl shadow-primary/10 backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-linear-to-r from-rose-600 via-red-500 to-amber-400"
            />

            <CardContent className="space-y-6 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    Donor Readiness
                  </p>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    Every Blood Group Matters
                  </h2>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-rose-600 to-red-500 text-white shadow-md shadow-rose-500/25">
                  <HeartHandshake className="size-5" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                {HERO_BLOOD_GROUPS.map((item) => (
                  <div
                    key={item.group}
                    className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-background/80 px-3 py-2.5 transition-colors hover:border-primary/35 hover:bg-secondary/50"
                  >
                    <BloodGroupBadge bloodGroup={item.group} size="sm" />
                    <span className="truncate text-xs font-medium text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 rounded-2xl border border-primary/15 bg-secondary/60 p-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground">
                      District & Upazila Match
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Find nearby donors when every minute counts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-amber-500" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground">
                      Safe & Guided Process
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Clear request details and transparent status updates.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionContainer>
  )
}
