import Image from "next/image"

// High-resolution (1448px) WebP with the dark backdrop keyed out. The large
// Bangladesh map sits behind the upper-left of the drop, with the ribbon
// sweeping across its lower third. Served directly so no optimizer cache or
// blend mode is needed for the dark banner.
export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] md:ml-[-60px] md:w-[520px] md:max-w-none lg:ml-[-120px] lg:w-[920px] xl:ml-[-160px] xl:w-[1000px]">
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
