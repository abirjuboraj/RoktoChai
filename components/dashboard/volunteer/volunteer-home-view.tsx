import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"

// Server Component for the volunteer dashboard home view.
export function VolunteerHomeView({ userName }: { userName: string }) {
  return (
    <DashboardPagePlaceholder
      title={`Welcome, ${userName}`}
      route="/dashboard"
      allowedRoles="Volunteer"
      description="Volunteer overview with 3 statistics cards (total donors, total funding, total blood donation requests) and quick visualization."
    />
  )
}
