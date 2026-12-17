import { Navbar } from "@/components/navbar"

// To preview the signed-in navbar, pass `user={DEMO_USER}` (from
// "@/lib/navigation"). Real session wiring replaces this when auth is added.
export default function Page() {
  return (
    <div className="min-h-svh">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          Homepage preview
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Every drop counts.
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          The navbar is ready in both signed-out and signed-in states. The rest of
          the homepage sections come next.
        </p>
      </main>
    </div>
  )
}
