import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function DonationRequestDetailsLoading() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-5 py-10 sm:px-8 sm:py-14">
      <Skeleton className="h-9 w-44 rounded-full" />

      <Card className="border-border/75 bg-card">
        <CardHeader className="flex flex-row items-start justify-between gap-4 border-b border-border/60 pb-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-28 rounded-full" />
            <Skeleton className="h-8 w-56" />
            <Skeleton className="h-4 w-44" />
          </div>
          <Skeleton className="h-10 w-16 rounded-full" />
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-border/60 p-4">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-40" />
              </div>
            ))}
          </div>

          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </CardContent>
      </Card>
    </main>
  )
}
