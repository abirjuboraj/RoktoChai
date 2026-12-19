import { Droplet } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative flex size-14 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
          <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Droplet className="size-5 animate-pulse" />
          </span>
        </div>
        <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
          Loading...
        </p>
      </div>
    </div>
  )
}
