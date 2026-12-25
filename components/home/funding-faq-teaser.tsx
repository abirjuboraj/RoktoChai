import Link from "next/link"
import {
  ArrowRight,
  ChevronRight,
  HandCoins,
  HelpCircle,
  ShieldCheck,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { FAQ_CATEGORIES, type FaqItem } from "@/data/faqs"
import {
  getPrimaryPillButtonClass,
  getSecondaryPillButtonClass,
} from "@/lib/styles"
import { cn } from "@/lib/utils"

const TEASER_QUESTIONS = [
  "Who is eligible to donate blood?",
  "How do I create a donation request?",
  "What happens if my account is blocked?",
]

const ALL_FAQS = FAQ_CATEGORIES.flatMap((category) => category.items)
const teaserFaqs = TEASER_QUESTIONS.map((question) =>
  ALL_FAQS.find((item) => item.question === question)
).filter((item): item is FaqItem => Boolean(item))

// Server Component: compact teasers for community funding and common FAQs.
export function FundingFaqTeaser() {
  return (
    <section className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Get Involved
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            More ways to make a difference
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Give blood, give funds, or simply get the answers you need before
            your first donation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Funding teaser */}
          <Card className="flex flex-col overflow-hidden border-border/75 bg-card shadow-xs transition-all hover:border-primary/35 hover:shadow-md hover:shadow-primary/5">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-linear-to-r from-rose-600 via-red-500 to-amber-400"
            />
            <CardContent className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <HandCoins className="size-5" />
                </div>
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                  Community Funding
                </p>
                <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                  Support the mission behind every match
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Giving blood is always voluntary and free. Contributions help
                  RoktoChai coordinate blood drives, reach donors, and cover
                  hospital logistics.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/40 px-3 py-1">
                  <ShieldCheck className="size-3.5 text-primary" />
                  Secure Stripe Checkout
                </span>
                <span className="rounded-full border border-border/70 bg-muted/40 px-3 py-1">
                  Contributions in BDT (৳)
                </span>
              </div>

              <Link
                href="/funding"
                className={getPrimaryPillButtonClass(
                  "default",
                  "mt-auto h-10 w-full px-5 text-sm font-semibold sm:w-auto sm:self-start"
                )}
              >
                Give Fund
                <ArrowRight className="size-4" />
              </Link>
            </CardContent>
          </Card>

          {/* FAQ teaser — click-toggled answers float above the card so neither card grows */}
          <Card className="flex flex-col overflow-visible border-border/75 bg-card shadow-xs transition-all hover:border-primary/35 hover:shadow-md hover:shadow-primary/5">
            <CardContent className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <HelpCircle className="size-5" />
                </div>
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                  Quick Answers
                </p>
                <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                  Questions before you donate?
                </h3>
              </div>

              <ul className="divide-y divide-border/60 rounded-2xl border border-border/70 bg-muted/30">
                {teaserFaqs.map((faq, index) => {
                  const isLast = index === teaserFaqs.length - 1

                  return (
                    <li key={faq.question} className="relative">
                      {/* Click toggles the answer; absolute positioning keeps both cards compact. */}
                      <details
                        name="home-faq"
                        className="group relative [&[open]]:z-20"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary/5 hover:text-primary [&::-webkit-details-marker]:hidden">
                          <span className="min-w-0">{faq.question}</span>
                          <ChevronRight className="size-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-90" />
                        </summary>
                        <p
                          className={cn(
                            "pointer-events-none absolute top-[calc(100%+0.35rem)] right-3 left-3 z-30",
                            "rounded-xl border border-primary/20 bg-popover p-3.5 text-sm leading-relaxed text-muted-foreground shadow-xl shadow-foreground/10",
                            isLast && "top-auto bottom-[calc(100%+0.35rem)]"
                          )}
                        >
                          {faq.answer}
                        </p>
                      </details>
                    </li>
                  )
                })}
              </ul>

              <Link
                href="/faqs"
                className={getSecondaryPillButtonClass(
                  "default",
                  "mt-auto h-10 w-full px-5 text-sm font-semibold sm:w-auto sm:self-start"
                )}
              >
                Browse all FAQs
                <ArrowRight className="size-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
