export default function PolicyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-5 py-12 sm:px-8 sm:py-16">
      <div className="space-y-2 border-b border-border/70 pb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
          Legal
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Platform Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Community guidelines for using RoktoChai responsibly.
        </p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        <p>
          RoktoChai is a strictly voluntary blood donation platform. Buying,
          selling, or trading blood is strictly prohibited and will result in
          immediate account suspension.
        </p>
        <p>
          Please ensure all hospital, recipient, and schedule details in
          donation requests are accurate and up to date.
        </p>
      </div>
    </main>
  )
}
