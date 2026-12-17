"use client"

import { useState } from "react"
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Droplet,
  Loader2,
  Lock,
  MapPin,
  MessageSquareText,
  Send,
  User,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { LocationSelectFields } from "@/components/shared/location-select-fields"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BLOOD_GROUPS } from "@/lib/constants"
import {
  getPrimaryPillButtonClass,
  SELECT_FIELD_CLASS,
  TEXTAREA_FIELD_CLASS,
} from "@/lib/styles"
import type {
  ApiActionResult,
  BloodGroup,
  DonationRequestFormValues,
} from "@/types"

const TIPS = [
  "Double-check the hospital name and full address so donors can reach on time.",
  "Select the exact blood group needed for the recipient.",
  "Write a clear request message explaining the patient's urgency.",
]

// Reusable donation request form shared by Create and Edit pages.
// Keeps requester name & email read-only and omits any status input field.
export function DonationRequestForm({
  eyebrow,
  title,
  description,
  headerBadge,
  requesterName,
  requesterEmail,
  initialValues,
  submitLabel,
  submittingLabel,
  disabled = false,
  disabledMessage,
  alertBanner,
  resetOnSuccess = false,
  disableWhenUnchanged = false,
  onSubmitValues,
}: {
  eyebrow: string
  title: string
  description: string
  headerBadge: string
  requesterName: string
  requesterEmail: string
  initialValues?: Partial<DonationRequestFormValues>
  submitLabel: string
  submittingLabel: string
  disabled?: boolean
  disabledMessage?: string
  alertBanner?: { title: string; description: string }
  resetOnSuccess?: boolean
  disableWhenUnchanged?: boolean
  onSubmitValues: (
    values: DonationRequestFormValues
  ) => Promise<ApiActionResult>
}) {
  const [recipientName, setRecipientName] = useState(
    initialValues?.recipientName ?? ""
  )
  const [recipientDistrict, setRecipientDistrict] = useState(
    initialValues?.recipientDistrict ?? ""
  )
  const [recipientUpazila, setRecipientUpazila] = useState(
    initialValues?.recipientUpazila ?? ""
  )
  const [hospitalName, setHospitalName] = useState(
    initialValues?.hospitalName ?? ""
  )
  const [fullAddressLine, setFullAddressLine] = useState(
    initialValues?.fullAddressLine ?? ""
  )
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | "">(
    initialValues?.bloodGroup ?? ""
  )
  const [donationDate, setDonationDate] = useState(
    initialValues?.donationDate ?? ""
  )
  const [donationTime, setDonationTime] = useState(
    initialValues?.donationTime ?? ""
  )
  const [requestMessage, setRequestMessage] = useState(
    initialValues?.requestMessage ?? ""
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const hasChanges =
    recipientName !== (initialValues?.recipientName ?? "") ||
    recipientDistrict !== (initialValues?.recipientDistrict ?? "") ||
    recipientUpazila !== (initialValues?.recipientUpazila ?? "") ||
    hospitalName !== (initialValues?.hospitalName ?? "") ||
    fullAddressLine !== (initialValues?.fullAddressLine ?? "") ||
    bloodGroup !== (initialValues?.bloodGroup ?? "") ||
    donationDate !== (initialValues?.donationDate ?? "") ||
    donationTime !== (initialValues?.donationTime ?? "") ||
    requestMessage !== (initialValues?.requestMessage ?? "")

  function resetForm() {
    setRecipientName("")
    setRecipientDistrict("")
    setRecipientUpazila("")
    setHospitalName("")
    setFullAddressLine("")
    setBloodGroup("")
    setDonationDate("")
    setDonationTime("")
    setRequestMessage("")
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (disabled) {
      toast.error(disabledMessage ?? "This request cannot be modified.")
      return
    }

    if (!bloodGroup) {
      toast.error("Please select a blood group.")
      return
    }

    setIsSubmitting(true)

    try {
      const result = await onSubmitValues({
        recipientName: recipientName.trim(),
        recipientDistrict,
        recipientUpazila,
        hospitalName: hospitalName.trim(),
        fullAddressLine: fullAddressLine.trim(),
        bloodGroup,
        donationDate,
        donationTime,
        requestMessage: requestMessage.trim(),
      })

      if (!result.success) {
        toast.error(result.message)
        return
      }

      toast.success(result.message)
      if (resetOnSuccess) {
        resetForm()
      }
    } catch (error) {
      console.error("Donation request submit error:", error)
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldsDisabled = disabled || isSubmitting

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-3 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-bold tracking-[0.16em] text-primary uppercase">
            {eyebrow}
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
          <Droplet className="size-3.5 fill-current" />
          {headerBadge}
        </span>
      </div>

      {/* Optional restriction / status notice */}
      {alertBanner ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-700 dark:text-rose-300"
        >
          <AlertTriangle className="mt-0.5 size-5 shrink-0" />
          <div className="space-y-1 text-sm">
            <p className="font-bold">{alertBanner.title}</p>
            <p>{alertBanner.description}</p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Main form */}
        <Card className="border-border/75 bg-card/90 shadow-sm xl:col-span-8">
          <CardHeader className="border-b border-border/60 pb-5">
            <CardTitle className="text-lg font-bold">
              Donation Request Details
            </CardTitle>
            <CardDescription>
              Fields marked with your account info are read-only for security.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Section 1: Requester info (Read-only) */}
              <div className="space-y-4">
                <h2 className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                  1. Requester Information
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="requester-name">Requester Name</Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="requester-name"
                        value={requesterName}
                        readOnly
                        className="h-10 cursor-not-allowed rounded-xl bg-muted/60 pl-9 text-muted-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="requester-email">Requester Email</Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="requester-email"
                        type="email"
                        value={requesterEmail}
                        readOnly
                        className="h-10 cursor-not-allowed rounded-xl bg-muted/60 pl-9 text-muted-foreground"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Recipient & Schedule */}
              <div className="space-y-4 border-t border-border/60 pt-6">
                <h2 className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                  2. Recipient & Schedule
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="recipient-name">Recipient Name</Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="recipient-name"
                        placeholder="Full name of the patient"
                        value={recipientName}
                        onChange={(event) =>
                          setRecipientName(event.target.value)
                        }
                        disabled={fieldsDisabled}
                        className="h-10 rounded-xl pl-9"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blood-group">Blood Group</Label>
                    <select
                      id="blood-group"
                      value={bloodGroup}
                      onChange={(event) =>
                        setBloodGroup(event.target.value as BloodGroup | "")
                      }
                      disabled={fieldsDisabled}
                      className={SELECT_FIELD_CLASS}
                      required
                    >
                      <option value="">Select blood group</option>
                      {BLOOD_GROUPS.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="donation-date">Donation Date</Label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="donation-date"
                        type="date"
                        value={donationDate}
                        onChange={(event) =>
                          setDonationDate(event.target.value)
                        }
                        disabled={fieldsDisabled}
                        className="h-10 rounded-xl pl-9"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="donation-time">Donation Time</Label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="donation-time"
                        type="time"
                        value={donationTime}
                        onChange={(event) =>
                          setDonationTime(event.target.value)
                        }
                        disabled={fieldsDisabled}
                        className="h-10 rounded-xl pl-9"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Location & Hospital */}
              <div className="space-y-4 border-t border-border/60 pt-6">
                <h2 className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                  3. Hospital & Location
                </h2>

                <LocationSelectFields
                  district={recipientDistrict}
                  upazila={recipientUpazila}
                  onDistrictChange={setRecipientDistrict}
                  onUpazilaChange={setRecipientUpazila}
                  districtLabel="Recipient District"
                  upazilaLabel="Recipient Upazila"
                  disabled={fieldsDisabled}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="hospital-name">Hospital Name</Label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="hospital-name"
                        placeholder="e.g. Dhaka Medical College Hospital"
                        value={hospitalName}
                        onChange={(event) =>
                          setHospitalName(event.target.value)
                        }
                        disabled={fieldsDisabled}
                        className="h-10 rounded-xl pl-9"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="full-address">Full Address Line</Label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="full-address"
                        placeholder="e.g. Zahir Raihan Rd, Dhaka"
                        value={fullAddressLine}
                        onChange={(event) =>
                          setFullAddressLine(event.target.value)
                        }
                        disabled={fieldsDisabled}
                        className="h-10 rounded-xl pl-9"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Request Message */}
              <div className="space-y-4 border-t border-border/60 pt-6">
                <h2 className="text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase">
                  4. Request Message
                </h2>

                <div className="space-y-1.5">
                  <Label htmlFor="request-message">
                    Why Blood Is Needed (Details)
                  </Label>
                  <div className="relative">
                    <MessageSquareText className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" />
                    <textarea
                      id="request-message"
                      rows={4}
                      placeholder="Explain the patient's condition, required units, or ward/cabin details..."
                      value={requestMessage}
                      onChange={(event) =>
                        setRequestMessage(event.target.value)
                      }
                      disabled={fieldsDisabled}
                      className={`${TEXTAREA_FIELD_CLASS} pl-9`}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border/60 pt-6">
                <Button
                  type="submit"
                  disabled={
                    fieldsDisabled || (disableWhenUnchanged && !hasChanges)
                  }
                  className={getPrimaryPillButtonClass(
                    "lg",
                    "h-11 cursor-pointer px-8 font-semibold"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      {submittingLabel}
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      {submitLabel}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Right column: Live Request Preview & Checklist */}
        <div className="space-y-6 xl:col-span-4">
          <Card className="overflow-hidden border-border/75 bg-card/90 shadow-sm">
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-linear-to-r from-rose-600 via-red-500 to-amber-400"
            />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base font-bold">
                  Live Request Preview
                </CardTitle>
                {bloodGroup ? (
                  <BloodGroupBadge bloodGroup={bloodGroup} size="sm" />
                ) : (
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    Blood Group
                  </span>
                )}
              </div>
              <CardDescription>
                How your request will appear to donors.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3 text-sm">
              <div className="space-y-2 rounded-xl border border-border/60 bg-background/70 p-3.5">
                <div className="flex justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    Recipient
                  </span>
                  <span className="font-semibold text-foreground">
                    {recipientName || "Not set yet"}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    Location
                  </span>
                  <span className="text-right font-medium text-foreground">
                    {recipientDistrict && recipientUpazila
                      ? `${recipientUpazila}, ${recipientDistrict}`
                      : "Select district & upazila"}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    Hospital
                  </span>
                  <span className="text-right font-medium text-foreground">
                    {hospitalName || "Not set yet"}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    Schedule
                  </span>
                  <span className="font-medium text-foreground">
                    {donationDate || "Date"} • {donationTime || "Time"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/75 bg-secondary/40 shadow-xs">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-bold">
                Before You Submit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {TIPS.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
