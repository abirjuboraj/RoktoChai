import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function FundingLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-10 w-32 rounded-full" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <Card key={idx} className="border-border/75 bg-card">
            <CardContent className="flex items-center justify-between p-6">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-8 w-24" />
              </div>
              <Skeleton className="size-12 rounded-2xl" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/75 bg-card">
        <CardContent className="space-y-3 p-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-11 w-full rounded-xl" />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
