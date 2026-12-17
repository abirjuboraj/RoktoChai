import { DashboardPagePlaceholder } from "@/components/dashboard/page-placeholder"

export default function DashboardHomePage() {
  return (
    <DashboardPagePlaceholder
      title="Dashboard Home"
      route="/dashboard"
      allowedRoles="Donor • Admin • Volunteer"
      description="Welcome section, recent donation requests (for donors), and featured statistics & charts (for admin and volunteers) will live here."
    />
  )
}
