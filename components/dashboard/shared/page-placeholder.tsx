import { CheckCircle2, Layers, ShieldCheck } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const PREVIEW_ITEMS = [
  {
    icon: CheckCircle2,
    title: "Route Verified",
    text: "Navigation, active sidebar state, and page reload persistence are wired.",
  },
  {
    icon: ShieldCheck,
    title: "Role Scoped",
    text: "Sidebar links adapt automatically to donor, admin, and volunteer roles.",
  },
  {
    icon: Layers,
    title: "API Ready",
    text: "Prepared for server endpoints and live MongoDB data in the next step.",
  },
]

// Clean boilerplate view so every dashboard route can be verified visually
// before connecting backend APIs.
export function DashboardPagePlaceholder({
  title,
  route,
  description,
  allowedRoles,
}: {
  title: string
  route: string
  description: string
  allowedRoles: string
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-bold tracking-[0.16em] text-primary uppercase">
            {allowedRoles}
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <code className="w-fit rounded-xl border border-border/80 bg-card px-3.5 py-2 font-mono text-xs font-semibold text-primary shadow-xs">
          {route}
        </code>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {PREVIEW_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <Card
              key={item.title}
              className="border-border/75 bg-card/80 shadow-xs transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
            >
              <CardHeader className="pb-2">
                <div className="mb-2 grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <CardTitle className="text-base font-bold">
                  {item.title}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {item.text}
                </CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          )
        })}
      </div>
    </div>
  )
}
