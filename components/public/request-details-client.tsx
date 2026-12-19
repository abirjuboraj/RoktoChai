"use client"

import Link from "next/link"
import { useState } from "react"
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  MessageSquareText,
  User,
  type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { DonationStatusBadge } from "@/components/shared/donation-status-badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getPrimaryPillButtonClass } from "@/lib/styles"
import type { DonationRequest } from "@/types"

// One labelled row of information. Keeping it small makes the details card
// easy to scan and keeps the page code beginner friendly.
function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5">
      <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" aria-hidden="true" />
      </div>
      <div className="min-w-0 space-y-0.5">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </p>
        <p className="text-sm font-medium break-words text-foreground">{value}</p>
      </div>
    </div>
  )
}

// Client Component: renders the request details and owns the donate dialog.
// All data arrives from the Server Component page — no client-side fetching.
export function RequestDetailsClient({
  request,
  currentUser,
}: {
  request: DonationRequest
  currentUser: { name: string; email: string }
}) {
  const [isDonateDialogOpen, setIsDonateDialogOpen] = useState(false)
  const isPending = request.donationStatus === "pending"

  function handleConfirmDonate() {
    // The pending -> inprogress status change is intentionally not wired yet.
    // This keeps the button visibly working without changing any stored data.
    toast.info("Donation confirmation is coming soon", {
      description: `Thanks, ${currentUser.name}. This request's status has not been changed.`,
    })
    setIsDonateDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="space-y-3 border-b border-border/70 pb-6">
        <Link
          href="/donation-requests"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to all requests
        </Link>

        <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
          Request Details
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Blood donation request
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Full details shared by the requester. Review them before you decide
          to donate.
        </p>
      </div>

      {/* Request information */}
      <Card className="border-border/75 bg-card/90 shadow-xs">
        <CardHeader className="gap-3 border-b border-border/60 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <BloodGroupBadge bloodGroup={request.bloodGroup} />
            <DonationStatusBadge status={request.donationStatus} />
          </div>
          <CardTitle className="text-xl font-extrabold sm:text-2xl">
            {request.recipientName}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Requested by {request.requesterName} ({request.requesterEmail})
          </p>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailRow
              icon={MapPin}
              label="District"
              value={request.recipientDistrict}
            />
            <DetailRow
              icon={MapPin}
              label="Upazila"
              value={request.recipientUpazila}
            />
            <DetailRow
              icon={Building2}
              label="Hospital"
              value={request.hospitalName}
            />
            <DetailRow
              icon={MapPin}
              label="Full address"
              value={request.fullAddressLine}
            />
            <DetailRow
              icon={Calendar}
              label="Donation date"
              value={request.donationDate}
            />
            <DetailRow
              icon={Clock}
              label="Donation time"
              value={request.donationTime}
            />
          </div>

          {/* Message from the requester */}
          <div className="rounded-xl border border-border/70 bg-muted/30 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
              <MessageSquareText className="size-4 text-primary" />
              Request message
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
              {request.requestMessage}
            </p>
          </div>

          {/* Shown only once a donor has been assigned */}
          {request.donorName || request.donorEmail ? (
            <div className="rounded-xl border border-sky-500/30 bg-sky-500/8 p-4">
              <p className="text-xs font-bold tracking-wide text-sky-700 uppercase dark:text-sky-300">
                Assigned donor
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {request.donorName ?? "Donor"}
              </p>
              <p className="text-sm text-muted-foreground">{request.donorEmail}</p>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Donate action */}
      <Card className="border-border/75 bg-card/90 shadow-xs">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-base font-bold text-foreground">Want to help?</p>
            <p className="text-sm text-muted-foreground">
              {isPending
                ? "Confirm as a donor and your contact details will be shared with the requester."
                : `This request is ${request.donationStatus}, so it is no longer open for new donations.`}
            </p>
          </div>

          {isPending ? (
            <Button
              type="button"
              className={getPrimaryPillButtonClass("default", "w-full sm:w-auto")}
              onClick={() => setIsDonateDialogOpen(true)}
            >
              <HeartHandshake className="size-4" />
              Donate Blood
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {/* Confirmation dialog: read-only donor identity, no status change yet */}
      <AlertDialog open={isDonateDialogOpen} onOpenChange={setIsDonateDialogOpen}>
        <AlertDialogContent className="w-[calc(100%-2rem)]">
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm your donation</AlertDialogTitle>
            <AlertDialogDescription>
              The requester will see the contact details below. Please
              double-check them.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="space-y-3 rounded-xl border border-border/70 bg-muted/30 p-4 text-sm">
            <div className="flex items-start gap-3">
              <User className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  Donor name
                </p>
                <p className="font-semibold text-foreground">
                  {currentUser.name}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  Donor email
                </p>
                <p className="font-semibold break-all text-foreground">
                  {currentUser.email}
                </p>
              </div>
            </div>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              type="button"
              className={getPrimaryPillButtonClass("default")}
              onClick={handleConfirmDonate}
            >
              Confirm Donation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
