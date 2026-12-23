import Link from "next/link"
import { ArrowRight, Droplet, Heart, MapPin, Search, Users } from "lucide-react"

import { HeroIllustration } from "@/components/home/hero-illustration"

const STATS = [
  {
    value: "64 Districts",
    label: "Nationwide coverage",
    icon: MapPin,
  },
  {
    value: "8 Groups",
    label: "All blood types supported",
    icon: Droplet,
  },
  {
    value: "100% Voluntary",
    label: "Direct donor connection",
    icon: Users,
  },
]

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#18060a] text-white">
      {/* Ambient crimson & burgundy glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 size-[520px] rounded-full bg-rose-700/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 size-[460px] rounded-full bg-red-600/15 blur-[130px]"
      />

      {/* Subtle layered bottom wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        fill="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-40 sm:h-28"
        preserveAspectRatio="none"
      >
        <path
          d="M0 70 C320 120 620 20 960 65 C1200 95 1350 45 1440 60 L1440 120 L0 120 Z"
          fill="#2d0912"
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-6 sm:px-8 sm:py-8 md:grid-cols-12 md:gap-4 md:py-6 lg:py-2">
        {/* Left content area */}
        <div className="space-y-5 md:col-span-6 md:space-y-5 lg:col-span-5 lg:space-y-7">
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-950/50 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-rose-200 uppercase backdrop-blur-sm lg:gap-2.5 lg:px-3.5 lg:py-1.5 lg:text-[11px] lg:tracking-[0.18em]">
            <span className="size-2 rounded-full bg-rose-500" />
            <span>24/7 Community Blood Network</span>
            <svg
              viewBox="0 0 28 14"
              fill="none"
              className="h-3 w-6 text-rose-400"
              aria-hidden="true"
            >
              <path
                d="M1 7 H7 L10 2 L14 12 L18 4 L21 7 H27"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Main heading */}
          <h1 className="text-3xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-4xl md:text-[2.25rem] lg:text-[3.5rem]">
            A single donation
            <br />
            can save up to
            <br />
            <span className="relative inline-block bg-linear-to-r from-rose-500 via-red-500 to-amber-400 bg-clip-text text-transparent">
              three lives.
              <svg
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-3 w-full text-rose-500"
              >
                <path
                  d="M4 9 Q110 1 216 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Supporting paragraph */}
          <p className="max-w-xl text-sm leading-relaxed text-white/75 md:text-[15px] lg:text-lg">
            RoktoChai connects voluntary blood donors with patients and families
            across all 64 districts of Bangladesh—making urgent donation
            requests faster, safer, and easier to answer.
          </p>

          {/* Two CTA buttons — always side by side on mobile */}
          <div className="flex items-center gap-2.5 pt-1 sm:gap-3 lg:gap-3.5">
            <Link
              href="/register"
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-rose-600 to-red-500 px-2.5 text-[11px] font-semibold whitespace-nowrap text-white shadow-lg shadow-rose-600/30 transition hover:brightness-110 sm:flex-none sm:justify-start sm:gap-2 sm:px-5 sm:text-xs lg:h-12 lg:gap-2.5 lg:px-6 lg:text-sm"
            >
              <Heart className="size-3.5 shrink-0 lg:size-4" />
              Join as a Donor
              <ArrowRight className="hidden size-3.5 shrink-0 sm:block lg:size-4" />
            </Link>

            <Link
              href="/search"
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-2.5 text-[11px] font-semibold whitespace-nowrap text-white backdrop-blur-sm transition hover:border-white/35 hover:bg-white/[0.08] sm:flex-none sm:justify-start sm:gap-2 sm:px-5 sm:text-xs lg:h-12 lg:gap-2.5 lg:px-6 lg:text-sm"
            >
              <Search className="size-3.5 shrink-0 text-rose-400 lg:size-4" />
              Search Donors
            </Link>
          </div>

          {/* Bottom 3 statistics (hidden on mobile, shown on tablet & desktop) */}
          <dl className="hidden grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.value}
                  className={
                    idx === 0
                      ? "flex items-start gap-3 sm:pr-4"
                      : idx === 1
                        ? "flex items-start gap-3 sm:px-4"
                        : "flex items-start gap-3 sm:pl-4"
                  }
                >
                  <Icon className="mt-0.5 size-4 shrink-0 text-rose-400" />
                  <div>
                    <dt className="whitespace-nowrap text-xs font-bold text-white lg:text-sm">
                      {stat.value}
                    </dt>
                    <dd className="text-xs text-white/60">{stat.label}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </div>

        {/* Right visual area */}
        <div className="md:col-span-6 lg:col-span-7">
          <HeroIllustration />
        </div>
      </div>
    </section>
  )
}
