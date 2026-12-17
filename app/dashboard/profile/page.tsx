import { DashboardPagePlaceholder } from "@/components/dashboard/page-placeholder"

export default function ProfilePage() {
  return (
    <DashboardPagePlaceholder
      title="My Profile"
      route="/dashboard/profile"
      allowedRoles="Donor • Admin • Volunteer"
      description="View and update your name, avatar, blood group, district, and upazila with an edit/save toggle. Email stays read-only."
    />
  )
}
