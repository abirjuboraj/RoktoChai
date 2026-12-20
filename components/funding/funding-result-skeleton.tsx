import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function FundingResultSkeleton() {
  return (
    <main className="mx-auto w-full max-w-xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col items-center gap-6">
        <Skeleton className="size-20 rounded-3xl" />
        <div className="w-full space-y-3 text-center">
          <Skeleton className="mx-auto h-4 w-40 rounded-full" />
          <Skeleton className="mx-auto h-9 w-72 max-w-full" />
          <Skeleton className="mx-auto h-4 w-80 max-w-full" />
        </div>
        <Card className="w-full border-border/75 bg-card">
          <CardContent className="space-y-3 p-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-5 w-full rounded-lg" />
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
