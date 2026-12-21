import Image from "next/image"

// High-resolution (1448px) WebP with the dark backdrop keyed out. The large
// Bangladesh map sits behind the upper-left of the drop, with the ribbon
// sweeping across its lower third. Served directly so no optimizer cache or
// blend mode is needed for the dark banner.
export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] lg:ml-[-24px] lg:w-[760px] lg:max-w-none">
      <Image
        src="/images/hero-donation.webp"
        alt="A glowing blood drop with a donor and recipient, with the Bangladesh map behind it"
        width={1448}
        height={1086}
        priority
        unoptimized
        className="relative z-10 h-auto w-full object-contain"
      />
    </div>
  )
}
