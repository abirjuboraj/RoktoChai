"use client"

import { DonationRequestForm } from "@/components/dashboard/shared/donation-request-form"
import { createDonationRequest } from "@/lib/action/donation-requests"
import type { DashboardUser } from "@/types"

export function CreateRequestClient({ user }: { user: DashboardUser }) {
  const isBlocked = user.status === "blocked"

  return (
    <DonationRequestForm
      eyebrow="New Blood Request"
      title="Create Donation Request"
      description="Provide accurate recipient and hospital details so nearby donors can respond quickly."
      headerBadge="Default Status: Pending"
      requesterName={user.name}
      requesterEmail={user.email}
      submitLabel="Request"
      submittingLabel="Submitting..."
      disabled={isBlocked}
      disabledMessage="Blocked accounts cannot create donation requests."
      alertBanner={
        isBlocked
          ? {
              title: "Account Restricted",
              description:
                "Your account status is currently blocked. Only active users can create new blood donation requests.",
            }
          : undefined
      }
      resetOnSuccess
      onSubmitValues={(values) =>
        createDonationRequest({
          requesterName: user.name,
          requesterEmail: user.email,
          ...values,
          donationStatus: "pending",
        })
      }
    />
  )
}
