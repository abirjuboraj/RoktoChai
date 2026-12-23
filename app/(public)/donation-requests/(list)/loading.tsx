import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function DonationRequestsLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-10 w-40 rounded-full" />
          <Skeleton className="h-10 w-36 rounded-full" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Card key={idx} className="border-border/75 bg-card">
            <CardHeader className="flex flex-row items-start justify-between pb-3">
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-36" />
              </div>
              <Skeleton className="h-7 w-12 rounded-full" />
            </CardHeader>
            <CardContent className="space-y-2.5">
              <Skeleton className="h-4 w-44" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-24" />
            </CardContent>
            <CardFooter className="border-t border-border/60 pt-4">
              <Skeleton className="h-9 w-full rounded-full" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
