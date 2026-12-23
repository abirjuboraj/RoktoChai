"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  Check,
  Eye,
  Loader2,
  MoreVertical,
  Pencil,
  Trash2,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { DonationStatusBadge } from "@/components/shared/donation-status-badge"
import { PaginationControls } from "@/components/shared/pagination-controls"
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
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  deleteDonationRequest,
  updateDonationRequestStatus,
} from "@/lib/action/donation-requests"
import type { DonationRequest } from "@/types"

// Reusable table shared between My Donation Requests and the Donor Dashboard Home page.
export function DonationRequestsTable({
  requests,
  allowManageActions = true,
  allowViewAction = false,
  allowStatusActions = true,
  emptyTitle = "No donation requests found",
  emptyDescription = "Create a blood donation request to see it listed here.",
}: {
  requests: DonationRequest[]
  allowManageActions?: boolean
  // Volunteers can view details without being able to edit or delete requests.
  allowViewAction?: boolean
  // Volunteers may update status but cannot edit or delete requests.
  allowStatusActions?: boolean
  emptyTitle?: string
  emptyDescription?: string
}) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<DonationRequest | null>(null)
  const [page, setPage] = useState(1)

  const pageSize = 10
  const totalPages = Math.max(1, Math.ceil(requests.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginatedRequests = requests.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  )

  async function handleStatusChange(
    id: string,
    nextStatus: "done" | "cancelled"
  ) {
    setBusyId(id)
    try {
      const result = await updateDonationRequestStatus(id, nextStatus)
      if (!result.success) {
        toast.error(result.message)
        return
      }
      toast.success(result.message)
      router.refresh()
    } catch {
      toast.error("Could not update donation status")
    } finally {
      setBusyId(null)
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return

    const id = deleteTarget._id
    setBusyId(id)
    try {
      const result = await deleteDonationRequest(id)
      if (!result.success) {
        toast.error(result.message)
        return
      }
      toast.success(result.message)
      setDeleteTarget(null)
      router.refresh()
    } catch {
      toast.error("Could not delete donation request")
    } finally {
      setBusyId(null)
    }
  }

  if (requests.length === 0) {
    return (
      <Card className="border-dashed border-border/80 bg-card/70">
        <CardContent className="flex flex-col items-center justify-center gap-2 py-12 text-center">
          <p className="text-base font-bold text-foreground">{emptyTitle}</p>
          <p className="max-w-md text-sm text-muted-foreground">
            {emptyDescription}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden border-border/75 bg-card/90 shadow-xs">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="pl-5">Recipient Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Donor Information</TableHead>
                {allowManageActions || allowViewAction || allowStatusActions ? (
                  <TableHead className="pr-5 text-right">Actions</TableHead>
                ) : null}
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedRequests.map((request) => {
                const isBusy = busyId === request._id
                const isInProgress = request.donationStatus === "inProgress"
                const showViewAction = allowManageActions || allowViewAction
                const hasRowActions =
                  showViewAction || (allowStatusActions && isInProgress)

                return (
                  <TableRow key={request._id}>
                    <TableCell className="pl-5 font-semibold text-foreground">
                      {request.recipientName}
                    </TableCell>

                    {/* PDF requirement: show only recipient district and upazila */}
                    <TableCell className="text-muted-foreground">
                      {request.recipientUpazila}, {request.recipientDistrict}
                    </TableCell>

                    <TableCell>{request.donationDate}</TableCell>
                    <TableCell>{request.donationTime}</TableCell>

                    <TableCell>
                      <BloodGroupBadge
                        bloodGroup={request.bloodGroup}
                        size="sm"
                      />
                    </TableCell>

                    <TableCell>
                      <DonationStatusBadge status={request.donationStatus} />
                    </TableCell>

                    {/* Donor info is shown while status is inProgress */}
                    <TableCell>
                      {isInProgress &&
                        (request.donorName || request.donorEmail) ? (
                        <div className="space-y-0.5 text-xs">
                          <p className="font-semibold text-foreground">
                            {request.donorName ?? "Donor"}
                          </p>
                          <p className="text-muted-foreground">
                            {request.donorEmail}
                          </p>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>

                    {hasRowActions ? (
                      <TableCell className="pr-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            disabled={isBusy}
                            aria-label={`Actions for ${request.recipientName}`}
                            className={buttonVariants({
                              variant: "ghost",
                              size: "icon-sm",
                              className: "cursor-pointer rounded-full",
                            })}
                          >
                            <MoreVertical className="size-4" />
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="w-44">
                            {showViewAction ? (
                              <DropdownMenuItem
                                render={
                                  <Link
                                    href={`/donation-requests/${request._id}`}
                                  />
                                }
                              >
                                <Eye className="size-4" />
                                View Details
                              </DropdownMenuItem>
                            ) : null}

                            {allowManageActions ? (
                              <DropdownMenuItem
                                render={
                                  <Link
                                    href={`/dashboard/edit-donation-request/${request._id}`}
                                  />
                                }
                              >
                                <Pencil className="size-4" />
                                Edit
                              </DropdownMenuItem>
                            ) : null}

                            {/* Done / Cancel live in the actions menu and only
                                appear while the request is inProgress. */}
                            {isInProgress && allowStatusActions ? (
                              <>
                                {showViewAction ? (
                                  <DropdownMenuSeparator />
                                ) : null}

                                <DropdownMenuItem
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(request._id, "done")
                                  }
                                >
                                  {isBusy ? (
                                    <Loader2 className="size-4 animate-spin" />
                                  ) : (
                                    <Check className="size-4 text-emerald-600" />
                                  )}
                                  Mark as Done
                                </DropdownMenuItem>

                                <DropdownMenuItem
                                  variant="destructive"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusChange(request._id, "cancelled")
                                  }
                                >
                                  <X className="size-4" />
                                  Cancel Donation
                                </DropdownMenuItem>
                              </>
                            ) : null}

                            {allowManageActions ? (
                              <>
                                {isInProgress && allowStatusActions ? (
                                  <DropdownMenuSeparator />
                                ) : null}

                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => setDeleteTarget(request)}
                                >
                                  <Trash2 className="size-4" />
                                  Delete
                                </DropdownMenuItem>
                              </>
                            ) : null}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    ) : (
                      <TableCell className="pr-5 text-right">
                        {/* No actions available for this role/status. */}
                        <span
                          className="text-xs text-muted-foreground"
                          title="No actions available"
                        >
                          —
                        </span>
                      </TableCell>
                    )}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <PaginationControls
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      {/* Delete confirmation modal */}
      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete donation request?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the blood donation request for{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.recipientName}
              </span>
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={Boolean(busyId)}>
              Keep Request
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={Boolean(busyId)}
              onClick={handleConfirmDelete}
            >
              {busyId ? "Deleting..." : "Confirm Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
