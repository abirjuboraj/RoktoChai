import { DashboardPagePlaceholder } from "@/components/dashboard/shared/page-placeholder"

// Server Component for the donor dashboard home view.
export function DonorHomeView({ userName }: { userName: string }) {
  return (
    <DashboardPagePlaceholder
      title={`Welcome, ${userName}`}
      route="/dashboard"
      allowedRoles="Donor"
      description="Your welcome section and up to 3 recent blood donation requests (hidden if none) will be displayed here."
    />
  )
}
