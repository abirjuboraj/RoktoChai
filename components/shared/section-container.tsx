import type { SectionContainerProps } from "@/types"
import { cn } from "@/lib/utils"

// Shared layout wrapper so every homepage section keeps the same max width,
// horizontal padding, and balanced vertical rhythm.
export function SectionContainer({
  id,
  children,
  className,
  innerClassName,
}: SectionContainerProps) {
  return (
    <section id={id} className={cn("py-14 sm:py-20", className)}>
      <div className={cn("mx-auto max-w-7xl px-5 sm:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  )
}
