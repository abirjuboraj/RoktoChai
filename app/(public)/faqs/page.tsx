import Link from "next/link"
import { ChevronDown, MessageCircleHeart } from "lucide-react"

import { SectionContainer } from "@/components/shared/section-container"
import { SectionHeading } from "@/components/shared/section-heading"
import { FAQ_CATEGORIES } from "@/data/faqs"

export const metadata = {
  title: "FAQs | RoktoChai",
  description:
    "Answers to common questions about blood donation and using RoktoChai.",
}

export default function FaqsPage() {
  return (
    <main>
      <SectionContainer className="pt-10 sm:pt-14">
        <SectionHeading
          eyebrow="Help Center"
          title="Frequently asked"
          highlight="questions."
          description="Quick answers about donating blood and using RoktoChai. If your question isn't here, the AI assistant in the corner can help too."
          align="center"
          as="h1"
        />
      </SectionContainer>

      <SectionContainer className="pt-0 pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl space-y-10">
          {FAQ_CATEGORIES.map((category) => (
            <section key={category.title} className="space-y-4">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  {category.title}
                </h2>
                <span className="h-px flex-1 bg-border/70" />
              </div>

              <div className="space-y-3">
                {category.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-border/70 bg-card px-5 py-4 shadow-sm transition hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-col gap-4 rounded-3xl border border-primary/20 bg-linear-to-br from-card via-card to-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Still have a question?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Reach us with the Contact Us form on the home page, or ask the
                AI assistant anytime.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex h-10 items-center justify-center rounded-full border border-border/70 bg-background px-5 text-sm font-semibold text-foreground transition hover:bg-secondary"
              >
                Contact Us
              </Link>
              <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <MessageCircleHeart className="size-4 text-primary" />
                Ask AI in the bottom corner
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </main>
  )
}
