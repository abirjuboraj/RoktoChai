import Image from "next/image"
import { Droplet, MapPin, ShieldCheck } from "lucide-react"

const FLOATING_CARDS = [
  {
    title: "Donor Readiness",
    subtitle: "Every blood group matters",
    icon: Droplet,
  },
  {
    title: "District & Upazila Match",
    subtitle: "Find nearby donors quickly",
    icon: MapPin,
  },
  {
    title: "Safe & Guided Process",
    subtitle: "Clear, transparent, and reliable",
    icon: ShieldCheck,
  },
]

export function HeroIllustration() {
  return (
    <div className="relative mx-auto flex w-full flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-end lg:gap-4">
      {/* Main Blood Drop + Bangladesh Map + Ribbon */}
      <div className="relative flex w-full max-w-[520px] items-center justify-center sm:max-w-[600px] lg:-ml-12 lg:w-[640px] lg:max-w-none xl:w-[700px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-10 rounded-full bg-rose-600/30 blur-3xl"
        />

        <Image
          src="/images/hero-blood-drop.jpg"
          alt="RoktoChai blood donation illustration"
          width={1100}
          height={1100}
          priority
          className="relative z-10 h-auto w-full scale-115 object-contain mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_66%,transparent_98%)] sm:scale-125 lg:scale-[1.32]"
        />
      </div>

      {/* Three vertically stacked glass info cards */}
      {/* <div className="relative z-20 flex w-full max-w-sm flex-col gap-4 lg:-ml-16 lg:w-[290px] lg:shrink-0">
        {FLOATING_CARDS.map((card, index) => {
          const Icon = card.icon
          const staggerClass =
            index === 1
              ? "lg:translate-x-[30px]"
              : index === 2
                ? "lg:translate-x-[60px]"
                : ""

          return (
            <div
              key={card.title}
              className={`flex min-h-[84px] items-center gap-3.5 rounded-2xl border border-white/15 bg-[#220a10]/80 px-4 py-4 shadow-xl backdrop-blur-md transition-colors hover:border-rose-400/40 hover:bg-[#2c0d15]/90 ${staggerClass}`}
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/20 text-rose-400">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {card.title}
                </p>
                <p className="truncate text-xs text-white/70">
                  {card.subtitle}
                </p>
              </div>
            </div>
          )
        })}
      </div> */}
    </div>
  )
}
