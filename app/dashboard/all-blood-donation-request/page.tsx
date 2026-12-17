import { DashboardPagePlaceholder } from "@/components/dashboard/page-placeholder"

export default function AllBloodDonationRequestPage() {
  return (
    <DashboardPagePlaceholder
      title="All Blood Donation Requests"
      route="/dashboard/all-blood-donation-request"
      allowedRoles="Admin • Volunteer"
      description="View and filter all users' blood donation requests. Admins have full management controls; volunteers can filter and update donation status."
    />
  )
}
