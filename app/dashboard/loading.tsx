import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div className="space-y-8">
      {/* Welcome / header skeleton */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border/75 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="space-y-2.5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>

      {/* 3 stat cards skeleton */}
      <div className="grid gap-5 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Card key={idx} className="border-border/75 bg-card">
            <CardContent className="flex items-center justify-between p-6">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-8 w-20" />
              </div>
              <Skeleton className="size-12 rounded-2xl" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table / content skeleton */}
      <Card className="border-border/75 bg-card">
        <CardContent className="space-y-4 p-6">
          <Skeleton className="h-5 w-44" />
          {Array.from({ length: 4 }).map((_, idx) => (
            <Skeleton key={idx} className="h-12 w-full rounded-xl" />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
