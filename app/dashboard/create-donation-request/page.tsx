import { DashboardPagePlaceholder } from "@/components/dashboard/page-placeholder"

export default function CreateDonationRequestPage() {
  return (
    <DashboardPagePlaceholder
      title="Create Donation Request"
      route="/dashboard/create-donation-request"
      allowedRoles="Donor (Active users only)"
      description="Form to submit a new blood donation request with recipient details, hospital, address, blood group, date, time, and request message."
    />
  )
}
