import { DashboardPagePlaceholder } from "@/components/dashboard/page-placeholder"

export default function MyDonationRequestsPage() {
  return (
    <DashboardPagePlaceholder
      title="My Donation Requests"
      route="/dashboard/my-donation-requests"
      allowedRoles="Donor"
      description="Tabular view of all donation requests created by you, with status filtering (pending, inprogress, done, canceled) and pagination."
    />
  )
}
