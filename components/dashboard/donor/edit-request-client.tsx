"use client"

import { useRouter } from "next/navigation"

import { DonationRequestForm } from "@/components/dashboard/shared/donation-request-form"
import { updateDonationRequest } from "@/lib/action/donation-requests"
import type { DonationRequest, UserRole } from "@/types"

export function EditRequestClient({
  request,
  userRole,
}: {
  request: DonationRequest
  userRole: UserRole
}) {
  const router = useRouter()
  const isPending = request.donationStatus === "pending"

  return (
    <DonationRequestForm
      eyebrow="Edit Blood Request"
      title="Edit Donation Request"
      description="Update recipient, hospital, or schedule details for your blood donation request."
      headerBadge={`Current Status: ${request.donationStatus}`}
      requesterName={request.requesterName}
      requesterEmail={request.requesterEmail}
      initialValues={{
        recipientName: request.recipientName,
        recipientDistrict: request.recipientDistrict,
        recipientUpazila: request.recipientUpazila,
        hospitalName: request.hospitalName,
        fullAddressLine: request.fullAddressLine,
        bloodGroup: request.bloodGroup,
        donationDate: request.donationDate,
        donationTime: request.donationTime,
        requestMessage: request.requestMessage,
      }}
      submitLabel="Update Donation Request"
      submittingLabel="Updating..."
      disableWhenUnchanged
      disabled={!isPending}
      disabledMessage="Only pending donation requests can be edited."
      alertBanner={
        !isPending
          ? {
              title: "Editing Locked",
              description: `This request is currently "${request.donationStatus}". Only pending donation requests can be edited.`,
            }
          : undefined
      }
      onSubmitValues={async (values) => {
        const result = await updateDonationRequest(request._id, values)
        if (result.success) {
          router.push(
            userRole === "admin"
              ? "/dashboard/all-blood-donation-request"
              : "/dashboard/my-donation-requests"
          )
          router.refresh()
        }
        return result
      }}
    />
  )
}
