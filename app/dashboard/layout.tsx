import { DashboardShell } from "@/components/dashboard/shared/dashboard-shell"
import { BloodChatbot } from "@/components/shared/blood-chatbot"
import { requireDashboardUser } from "@/lib/session"

// Server Component layout: validates session on the server so reloading any
// /dashboard/* route never redirects a logged-in user to /login.
export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await requireDashboardUser("/dashboard")

  return (
    <>
      <DashboardShell user={user}>{children}</DashboardShell>
      <BloodChatbot />
    </>
  )
}
