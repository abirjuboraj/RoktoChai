import type { SectionHeadingProps } from "@/types"
import { cn } from "@/lib/utils"

// Consistent heading block shared across the banner and all homepage sections
// so font sizes, colors, and paragraph spacing stay uniform.
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as
  const isCentered = align === "center"

  return (
    <div
      className={cn(
        "space-y-4",
        isCentered && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1.5 text-xs font-bold tracking-[0.2em] text-primary uppercase",
            isCentered && "mx-auto"
          )}
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          {eyebrow}
        </div>
      ) : null}

      <HeadingTag
        className={cn(
          "font-extrabold tracking-tight text-foreground",
          as === "h1"
            ? "text-4xl leading-[1.12] sm:text-5xl lg:text-[3.4rem]"
            : "text-3xl leading-[1.2] sm:text-4xl"
        )}
      >
        {title}{" "}
        {highlight ? (
          <span className="bg-linear-to-r from-rose-600 via-red-500 to-amber-500 bg-clip-text text-transparent dark:from-rose-400 dark:via-red-400 dark:to-amber-300">
            {highlight}
          </span>
        ) : null}
      </HeadingTag>

      {description ? (
        <p
          className={cn(
            "text-base leading-relaxed text-muted-foreground sm:text-lg",
            isCentered ? "mx-auto max-w-2xl" : "max-w-xl"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
