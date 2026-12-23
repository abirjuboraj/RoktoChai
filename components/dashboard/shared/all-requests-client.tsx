"use client"

import Link from "next/link"
import { useState } from "react"
import { PlusCircle } from "lucide-react"

import { DonationRequestsTable } from "@/components/dashboard/donor/donation-requests-table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DONATION_STATUS_FILTERS } from "@/lib/constants"
import { getPrimaryPillButtonClass } from "@/lib/styles"
import type { DonationRequest, DonationStatusFilter, UserRole } from "@/types"

export function AllRequestsClient({
  initialRequests,
  role,
}: {
  initialRequests: DonationRequest[]
  role: UserRole
}) {
  const [statusFilter, setStatusFilter] = useState<DonationStatusFilter>("all")
  const isAdmin = role === "admin"

  const filteredRequests =
    statusFilter === "all"
      ? initialRequests
      : initialRequests.filter(
          (request) => request.donationStatus === statusFilter
        )

  const selectedLabel =
    DONATION_STATUS_FILTERS.find((item) => item.value === statusFilter)
      ?.label ?? "All statuses"

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-bold tracking-[0.16em] text-primary uppercase">
            All Requests ({filteredRequests.length})
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            All Blood Donation Requests
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {isAdmin
              ? "View, filter, update status, edit, and manage all users' blood donation requests."
              : "View and filter all users' blood donation requests and update donation status."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={statusFilter}
            onValueChange={(value) => {
              if (value) setStatusFilter(value as DonationStatusFilter)
            }}
          >
            <SelectTrigger
              aria-label="Filter by donation status"
              className="h-10 min-w-42 rounded-full bg-card px-4"
            >
              <SelectValue>{selectedLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              {DONATION_STATUS_FILTERS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {isAdmin ? (
            <Link
              href="/dashboard/create-donation-request"
              className={getPrimaryPillButtonClass(
                "default",
                "h-10 px-5 text-sm font-semibold"
              )}
            >
              <PlusCircle className="size-4" />
              New Request
            </Link>
          ) : null}
        </div>
      </div>

      {/* All users' requests table */}
      <DonationRequestsTable
        requests={filteredRequests}
        allowManageActions={isAdmin}
        allowViewAction={!isAdmin}
        emptyTitle={
          statusFilter === "all"
            ? "No blood donation requests found"
            : `No ${selectedLabel.toLowerCase()} requests`
        }
        emptyDescription={
          statusFilter === "all"
            ? "Blood donation requests created by users will appear here."
            : "Try switching the status filter to view other donation requests."
        }
      />
    </div>
  )
}
