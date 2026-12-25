import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function SearchLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-10 px-5 py-10 sm:px-8 sm:py-14">
      <div className="space-y-2 border-b border-border/70 pb-6">
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <Card className="border-border/75 bg-card">
        <CardContent className="space-y-5 p-6 sm:p-8">
          <div className="grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full rounded-md" />
              </div>
            ))}
          </div>
          <div className="flex justify-end border-t border-border/60 pt-4">
            <Skeleton className="h-10 w-36 rounded-full" />
          </div>
        </CardContent>
      </Card>

      <div className="overflow-hidden rounded-3xl border border-border/75 bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border/70 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-2xl" />
            <div className="space-y-1.5">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-3 w-28" />
            </div>
          </div>
          <Skeleton className="h-9 w-32 rounded-full" />
        </div>
        <div className="space-y-4 px-5 py-5 sm:px-7">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <Skeleton className="hidden size-10 rounded-full sm:block" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="ml-auto hidden h-4 w-40 md:block" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
