export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-5 py-12 sm:px-8 sm:py-16">
      <div className="space-y-2 border-b border-border/70 pb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
          Legal
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          How RoktoChai collects, uses, and protects your personal information.
        </p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        <p>
          RoktoChai collects only the information needed to coordinate voluntary
          blood donations—such as your name, email, blood group, district, and
          upazila.
        </p>
        <p>
          Your contact details are shared only when you confirm a donation
          request so the requester can coordinate with you directly. We never
          sell or rent your personal data.
        </p>
      </div>
    </main>
  )
}
