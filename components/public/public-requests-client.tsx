"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Calendar,
  Clock,
  Eye,
  LayoutGrid,
  MapPin,
  Table as TableIcon,
} from "lucide-react"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { PaginationControls } from "@/components/shared/pagination-controls"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BLOOD_GROUPS } from "@/lib/constants"
import type { BloodGroup, DonationRequest } from "@/types"

type ViewMode = "card" | "table"
type BloodGroupFilter = "all" | BloodGroup

export function PublicRequestsClient({
  initialRequests,
}: {
  initialRequests: DonationRequest[]
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("card")
  const [bloodGroupFilter, setBloodGroupFilter] =
    useState<BloodGroupFilter>("all")
  const [page, setPage] = useState(1)

  const filteredRequests =
    bloodGroupFilter === "all"
      ? initialRequests
      : initialRequests.filter(
          (request) => request.bloodGroup === bloodGroupFilter
        )

  const pageSize = 12
  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginatedRequests = filteredRequests.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  )

  return (
    <div className="space-y-8">
      {/* Page header & controls */}
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Pending Requests ({filteredRequests.length})
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Blood Donation Requests
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Browse active pending blood requests. Click View Details on any
            request to see full hospital information and volunteer to donate.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Blood group filter */}
          <Select
            value={bloodGroupFilter}
            onValueChange={(value) => {
              if (value) {
                setBloodGroupFilter(value as BloodGroupFilter)
                setPage(1)
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter by blood group"
              className="h-10 min-w-40 rounded-full bg-card px-4"
            >
              <SelectValue>
                {bloodGroupFilter === "all"
                  ? "All blood groups"
                  : bloodGroupFilter}
              </SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="all">All blood groups</SelectItem>
              {BLOOD_GROUPS.map((group) => (
                <SelectItem key={group} value={group}>
                  {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Card / Table view switcher */}
          <div className="inline-flex items-center rounded-full border border-border/80 bg-card p-1">
            <Button
              type="button"
              size="sm"
              variant={viewMode === "card" ? "default" : "ghost"}
              onClick={() => setViewMode("card")}
              aria-label="Card view"
              className="h-8 cursor-pointer rounded-full px-3"
            >
              <LayoutGrid className="size-4" />
              Cards
            </Button>
            <Button
              type="button"
              size="sm"
              variant={viewMode === "table" ? "default" : "ghost"}
              onClick={() => setViewMode("table")}
              aria-label="Table view"
              className="h-8 cursor-pointer rounded-full px-3"
            >
              <TableIcon className="size-4" />
              Table
            </Button>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filteredRequests.length === 0 ? (
        <Card className="border-dashed border-border/80 bg-card/70">
          <CardContent className="flex flex-col items-center justify-center gap-2 py-14 text-center">
            <p className="text-base font-bold text-foreground">
              {bloodGroupFilter === "all"
                ? "No pending donation requests right now"
                : `No pending ${bloodGroupFilter} requests right now`}
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              {bloodGroupFilter === "all"
                ? "Check back soon or register as a donor to be ready when someone needs help."
                : "Try selecting All blood groups to view other pending requests."}
            </p>
          </CardContent>
        </Card>
      ) : viewMode === "card" ? (
        /* Card format */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedRequests.map((request) => (
            <Card
              key={request._id}
              className="flex flex-col justify-between border-border/75 bg-card transition-colors hover:border-primary/40"
            >
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">
                    Recipient
                  </p>
                  <h2 className="text-lg font-bold text-foreground">
                    {request.recipientName}
                  </h2>
                </div>
                <BloodGroupBadge bloodGroup={request.bloodGroup} size="md" />
              </CardHeader>

              <CardContent className="space-y-2.5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  <span>
                    {request.recipientUpazila}, {request.recipientDistrict}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 shrink-0 text-primary" />
                  <span>{request.donationDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-primary" />
                  <span>{request.donationTime}</span>
                </div>
              </CardContent>

              <CardFooter className="border-t border-border/60 pt-4">
                <Link
                  href={`/donation-requests/${request._id}`}
                  className={buttonVariants({
                    variant: "default",
                    className: "w-full rounded-full font-semibold",
                  })}
                >
                  <Eye className="size-4" />
                  View Details
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        /* Table format */
        <Card className="overflow-hidden border-border/75 bg-card shadow-xs">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-5">Recipient Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Blood Group</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead className="pr-5 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedRequests.map((request) => (
                  <TableRow key={request._id}>
                    <TableCell className="pl-5 font-semibold text-foreground">
                      {request.recipientName}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {request.recipientUpazila}, {request.recipientDistrict}
                    </TableCell>
                    <TableCell>
                      <BloodGroupBadge
                        bloodGroup={request.bloodGroup}
                        size="sm"
                      />
                    </TableCell>
                    <TableCell>{request.donationDate}</TableCell>
                    <TableCell>{request.donationTime}</TableCell>
                    <TableCell className="pr-5 text-right">
                      <Link
                        href={`/donation-requests/${request._id}`}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                          className: "rounded-full font-semibold",
                        })}
                      >
                        <Eye className="size-4" />
                        View
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <PaginationControls
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}
