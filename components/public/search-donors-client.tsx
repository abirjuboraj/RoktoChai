"use client"

import { useState } from "react"
import {
  Droplet,
  LayoutGrid,
  Loader2,
  MapPin,
  Search,
  Table as TableIcon,
  User,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { LocationSelectFields } from "@/components/shared/location-select-fields"
import { PaginationControls } from "@/components/shared/pagination-controls"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BLOOD_GROUPS } from "@/lib/constants"
import { searchDonors, type DonorSearchResult } from "@/lib/api/users"
import { getPrimaryPillButtonClass, SELECT_FIELD_CLASS } from "@/lib/styles"
import type { BloodGroup } from "@/types"

export function SearchDonorsClient() {
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | "">("")
  const [district, setDistrict] = useState("")
  const [upazila, setUpazila] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [donors, setDonors] = useState<DonorSearchResult[]>([])
  const [viewMode, setViewMode] = useState<"card" | "table">("card")
  const [page, setPage] = useState(1)

  const pageSize = 9
  const totalPages = Math.max(1, Math.ceil(donors.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginatedDonors = donors.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  )

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!bloodGroup && !district && !upazila) {
      toast.error("Please select at least one search filter.")
      return
    }

    setIsSearching(true)
    try {
      const result = await searchDonors({ bloodGroup, district, upazila })

      if (!result.success) {
        toast.error(result.message ?? "Could not search donors.")
        setDonors([])
        setHasSearched(true)
        return
      }

      setDonors(result.data)
      setPage(1)
      setHasSearched(true)
    } catch {
      toast.error("Could not connect to the server.")
      setDonors([])
      setHasSearched(true)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="space-y-10">
      {/* Page header */}
      <div className="space-y-2 border-b border-border/70 pb-6">
        <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
          Donor Directory
        </p>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Search Blood Donors
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Select a blood group, district, and upazila to find active donors
          ready to help in your area.
        </p>
      </div>

      {/* Search form */}
      <Card className="border-border/75 bg-card shadow-xs">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-3">
              {/* Blood Group */}
              <div className="space-y-2">
                <Label htmlFor="search-blood-group">Blood Group</Label>
                <div className="relative">
                  <Droplet className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <select
                    id="search-blood-group"
                    value={bloodGroup}
                    onChange={(e) =>
                      setBloodGroup(e.target.value as BloodGroup | "")
                    }
                    className={`${SELECT_FIELD_CLASS} pl-9`}
                  >
                    <option value="">All blood groups</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* District & Upazila */}
              <div className="md:col-span-2">
                <LocationSelectFields
                  district={district}
                  upazila={upazila}
                  onDistrictChange={setDistrict}
                  onUpazilaChange={setUpazila}
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-border/60 pt-4">
              <Button
                type="submit"
                disabled={isSearching}
                className={getPrimaryPillButtonClass(
                  "default",
                  "h-10 cursor-pointer px-7 text-sm font-semibold"
                )}
              >
                {isSearching ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="size-4" />
                    Search Donors
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results (hidden by default until user clicks Search) */}
      {hasSearched ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-foreground">
              Matching Donors ({donors.length})
            </h2>

            {donors.length > 0 ? (
              <div className="hidden items-center rounded-full border border-border/80 bg-card p-1 sm:inline-flex">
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
            ) : null}
          </div>

          {donors.length === 0 ? (
            <Card className="border-dashed border-border/80 bg-card/70">
              <CardContent className="flex flex-col items-center justify-center gap-2 py-12 text-center">
                <p className="text-base font-bold text-foreground">
                  No matching donors found
                </p>
                <p className="max-w-md text-sm text-muted-foreground">
                  Try broadening your district, upazila, or blood group filter.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Card view: always shown on mobile, or on sm+ when viewMode === "card" */}
              <div
                className={
                  viewMode === "card"
                    ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    : "grid gap-5 sm:hidden"
                }
              >
                {paginatedDonors.map((donor) => {
                  const key = donor._id ?? donor.id ?? donor.email ?? donor.name
                  const initial =
                    donor.name.trim().charAt(0).toUpperCase() || "D"

                  return (
                    <Card
                      key={key}
                      className="border-border/75 bg-card transition-colors hover:border-primary/40"
                    >
                      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
                        <div className="flex items-center gap-3">
                          {donor.image ? (
                            <img
                              src={donor.image}
                              alt={donor.name}
                              className="size-11 rounded-full border border-border/70 object-cover"
                            />
                          ) : (
                            <div className="flex size-11 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-bold text-primary">
                              {initial}
                            </div>
                          )}
                          <div>
                            <h3 className="font-bold text-foreground">
                              {donor.name}
                            </h3>
                            <Badge
                              variant="outline"
                              className="mt-0.5 border-emerald-500/30 bg-emerald-500/10 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                            >
                              Active Donor
                            </Badge>
                          </div>
                        </div>

                        {donor.bloodGroup ? (
                          <BloodGroupBadge
                            bloodGroup={donor.bloodGroup}
                            size="sm"
                          />
                        ) : null}
                      </CardHeader>

                      <CardContent className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="size-4 shrink-0 text-primary" />
                          <span>
                            {donor.upazila && donor.district
                              ? `${donor.upazila}, ${donor.district}`
                              : donor.district || "Location not specified"}
                          </span>
                        </div>
                        {donor.email ? (
                          <div className="flex items-center gap-2">
                            <User className="size-4 shrink-0 text-primary" />
                            <span className="truncate">{donor.email}</span>
                          </div>
                        ) : null}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Table view: sm+ only when viewMode === "table" */}
              {viewMode === "table" ? (
                <Card className="hidden overflow-hidden border-border/75 bg-card shadow-xs sm:block">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40 hover:bg-muted/40">
                          <TableHead className="pl-5">Donor</TableHead>
                          <TableHead>Blood Group</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead className="pr-5">Email</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedDonors.map((donor) => {
                          const key =
                            donor._id ?? donor.id ?? donor.email ?? donor.name
                          return (
                            <TableRow key={key}>
                              <TableCell className="pl-5 font-semibold text-foreground">
                                {donor.name}
                              </TableCell>
                              <TableCell>
                                {donor.bloodGroup ? (
                                  <BloodGroupBadge
                                    bloodGroup={donor.bloodGroup}
                                    size="sm"
                                  />
                                ) : (
                                  "—"
                                )}
                              </TableCell>
                              <TableCell className="text-muted-foreground">
                                {donor.upazila && donor.district
                                  ? `${donor.upazila}, ${donor.district}`
                                  : donor.district || "Location not specified"}
                              </TableCell>
                              <TableCell className="pr-5 text-muted-foreground">
                                {donor.email || "—"}
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ) : null}

              <PaginationControls
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      ) : null}
    </div>
  )
}
