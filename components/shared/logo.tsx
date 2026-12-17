import Link from "next/link"

import { cn } from "@/lib/utils"

// A hand-built mark: a blood drop with a care cross, wrapped in the warm
// red-to-amber gradient used across RoktoChai. Inline SVG means no image file,
// so it stays sharp at every size and is easy to restyle with CSS.
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="RoktoChai home"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-[14px] bg-linear-to-br from-rose-600 via-red-500 to-amber-400 shadow-[0_8px_20px_-8px_oklch(0.55_0.19_22_/_0.7)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <span className="absolute inset-px rounded-[13px] ring-1 ring-white/30" />
        <svg
          viewBox="0 0 32 32"
          className="size-6 drop-shadow-sm"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M16 3.6C13.1 7.7 6.8 14.3 6.8 19.2a9.2 9.2 0 0 0 18.4 0C25.2 14.3 18.9 7.7 16 3.6Z"
            fill="white"
            fillOpacity="0.96"
          />
          <path
            d="M16 11.4v9.2M11.4 16h9.2"
            stroke="#be123c"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-tight text-foreground">
          Rokto<span className="text-primary">Chai</span>
        </span>
        <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">
          Give blood. Give life.
        </span>
      </span>
    </Link>
  )
}
