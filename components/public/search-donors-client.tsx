"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import {
  Download,
  Droplet,
  Loader2,
  Mail,
  MapPin,
  Search,
  Users,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { LocationSelectFields } from "@/components/shared/location-select-fields"
import { PaginationControls } from "@/components/shared/pagination-controls"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { searchDonors, type DonorSearchResult } from "@/lib/api/users"
import { BLOOD_GROUPS } from "@/lib/constants"
import { downloadElementAsPdf } from "@/lib/export-donors-pdf"
import { getPrimaryPillButtonClass, SELECT_FIELD_CLASS } from "@/lib/styles"
import type { BloodGroup } from "@/types"

type SearchFilters = {
  bloodGroup: BloodGroup | ""
  district: string
  upazila: string
}

const pageSize = 10

function getDonorKey(donor: DonorSearchResult) {
  return donor._id ?? donor.id ?? donor.email ?? donor.name
}

// Inline hex styles keep the off-screen PDF report independent of Tailwind's
// oklch palette so html2canvas renders it faithfully.
const pdfTh = {
  padding: "10px 12px",
  borderBottom: "1px solid #e2e8f0",
  backgroundColor: "#fff1f2",
  color: "#9f1239",
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase" as const,
  textAlign: "left" as const,
}
const pdfTd = {
  padding: "11px 12px",
  borderBottom: "1px solid #e2e8f0",
  fontSize: "12px",
  color: "#334155",
  textAlign: "left" as const,
}

export function SearchDonorsClient() {
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | "">("")
  const [district, setDistrict] = useState("")
  const [upazila, setUpazila] = useState("")
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>({
    bloodGroup: "",
    district: "",
    upazila: "",
  })
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [donors, setDonors] = useState<DonorSearchResult[]>([])
  const [page, setPage] = useState(1)
  const reportRef = useRef<HTMLDivElement>(null)

  const totalPages = Math.max(1, Math.ceil(donors.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const startIndex = (safePage - 1) * pageSize
  const paginatedDonors = donors.slice(startIndex, startIndex + pageSize)
  const showingFrom = donors.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + pageSize, donors.length)

  const activeFilters = [
    appliedFilters.bloodGroup
      ? `Blood group: ${appliedFilters.bloodGroup}`
      : null,
    appliedFilters.district ? `District: ${appliedFilters.district}` : null,
    appliedFilters.upazila ? `Upazila: ${appliedFilters.upazila}` : null,
  ].filter((item): item is string => Boolean(item))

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
      setAppliedFilters({ bloodGroup, district, upazila })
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

  async function handleDownloadPdf() {
    if (!reportRef.current) return
    setIsExporting(true)
    try {
      const date = new Date().toISOString().slice(0, 10)
      await downloadElementAsPdf(
        reportRef.current,
        `roktochai-donors-${date}.pdf`
      )
      toast.success("Search results downloaded as PDF")
    } catch {
      toast.error("Could not generate the PDF. Please try again.")
    } finally {
      setIsExporting(false)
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

      {/* Results */}
      {hasSearched ? (
        donors.length === 0 ? (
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
          <section className="overflow-hidden rounded-3xl border border-border/75 bg-card shadow-sm shadow-foreground/[0.03]">
            {/* Panel header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 bg-linear-to-r from-primary/[0.06] via-transparent to-amber-500/[0.05] px-5 py-4 sm:px-7 sm:py-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-primary/15 bg-primary/10 text-primary">
                  <Users className="size-5" />
                </span>
                <div>
                  <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                    Matching Donors
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {donors.length} active donor{donors.length === 1 ? "" : "s"}{" "}
                    found
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleDownloadPdf}
                disabled={isExporting}
                className="h-9 cursor-pointer rounded-full border-border/80 bg-background/80 px-4 text-xs font-semibold sm:text-sm"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Preparing PDF...
                  </>
                ) : (
                  <>
                    <Download className="size-4" />
                    Download PDF
                  </>
                )}
              </Button>
            </div>

            {/* Applied filters */}
            {activeFilters.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2 border-b border-border/60 px-5 py-3 sm:px-7">
                <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                  Filters
                </span>
                {activeFilters.map((filter) => (
                  <span
                    key={filter}
                    className="rounded-full border border-primary/15 bg-primary/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-primary"
                  >
                    {filter}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Premium donor table */}
            <div className="overflow-x-auto">
              <Table className="min-w-[560px] md:min-w-[720px]">
                <TableHeader className="bg-muted/35 [&_tr]:border-border/60">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="hidden w-12 pl-5 text-[11px] font-bold tracking-wider text-muted-foreground uppercase sm:table-cell sm:pl-7">
                      #
                    </TableHead>
                    <TableHead className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                      Donor
                    </TableHead>
                    <TableHead className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                      Blood Group
                    </TableHead>
                    <TableHead className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                      Location
                    </TableHead>
                    <TableHead className="hidden text-[11px] font-bold tracking-wider text-muted-foreground uppercase md:table-cell">
                      Email
                    </TableHead>
                    <TableHead className="pr-5 text-right text-[11px] font-bold tracking-wider text-muted-foreground uppercase sm:pr-7">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="[&_tr]:border-border/50">
                  {paginatedDonors.map((donor, index) => {
                    const initial =
                      donor.name.trim().charAt(0).toUpperCase() || "D"

                    return (
                      <TableRow
                        key={getDonorKey(donor)}
                        className="group hover:bg-primary/[0.035]"
                      >
                        <TableCell className="hidden pl-5 font-mono text-xs text-muted-foreground/70 tabular-nums sm:table-cell sm:pl-7">
                          {String(startIndex + index + 1).padStart(2, "0")}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/20 bg-linear-to-br from-rose-500/15 to-amber-400/20 text-sm font-bold text-primary">
                              {donor.image ? (
                                <Image
                                  src={donor.image}
                                  alt={donor.name}
                                  width={40}
                                  height={40}
                                  unoptimized
                                  className="size-full object-cover"
                                />
                              ) : (
                                initial
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-foreground">
                                {donor.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Registered donor
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {donor.bloodGroup ? (
                            <BloodGroupBadge
                              bloodGroup={donor.bloodGroup}
                              size="sm"
                            />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="size-3.5 shrink-0 text-primary/70" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground/90">
                                {donor.upazila || "—"}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {donor.district || "Location not specified"}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden max-w-[220px] md:table-cell">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="size-3.5 shrink-0 text-primary/70" />
                            <span className="truncate text-xs">
                              {donor.email || "—"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="pr-5 text-right sm:pr-7">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            Active
                          </span>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Pagination footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-muted/20 px-5 py-3 sm:px-7">
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">
                  Showing{" "}
                  <span className="font-semibold text-foreground">
                    {showingFrom}–{showingTo}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-foreground">
                    {donors.length}
                  </span>{" "}
                  donors
                </p>
                <p className="text-[11px] text-muted-foreground/80 sm:hidden">
                  Swipe sideways to view all columns
                </p>
              </div>
              <PaginationControls
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={setPage}
                className="p-0 sm:pb-0"
              />
            </div>
          </section>
        )
      ) : null}

      {/* Off-screen HTML report used to generate the PDF (all matching donors) */}
      <div
        ref={reportRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          width: 794,
          padding: 40,
          backgroundColor: "#ffffff",
          color: "#0f172a",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            height: 6,
            borderRadius: 3,
            background: "linear-gradient(90deg, #e11d48, #f59e0b)",
            marginBottom: 24,
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderBottom: "1px solid #e2e8f0",
            paddingBottom: 18,
            marginBottom: 20,
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#e11d48",
              }}
            >
              RoktoChai
            </p>
            <h1 style={{ margin: "6px 0 0", fontSize: 24, color: "#0f172a" }}>
              Donor Search Results
            </h1>
          </div>
          <p style={{ margin: 0, fontSize: 11, color: "#64748b" }}>
            Generated {new Date().toLocaleDateString("en-GB")}
          </p>
        </div>

        <p style={{ margin: "0 0 18px", fontSize: 12, color: "#475569" }}>
          <strong style={{ color: "#0f172a" }}>{donors.length}</strong> active
          donor{donors.length === 1 ? "" : "s"} found
          {activeFilters.length > 0 ? ` · ${activeFilters.join(" · ")}` : ""}
        </p>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={pdfTh}>#</th>
              <th style={pdfTh}>Donor</th>
              <th style={pdfTh}>Blood Group</th>
              <th style={pdfTh}>District</th>
              <th style={pdfTh}>Upazila</th>
              <th style={pdfTh}>Email</th>
              <th style={pdfTh}>Status</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor, index) => (
              <tr key={getDonorKey(donor)}>
                <td style={pdfTd}>{index + 1}</td>
                <td style={{ ...pdfTd, fontWeight: 700, color: "#0f172a" }}>
                  {donor.name}
                </td>
                <td style={{ ...pdfTd, fontWeight: 700, color: "#be123c" }}>
                  {donor.bloodGroup || "—"}
                </td>
                <td style={pdfTd}>{donor.district || "—"}</td>
                <td style={pdfTd}>{donor.upazila || "—"}</td>
                <td style={{ ...pdfTd, fontSize: 11 }}>{donor.email || "—"}</td>
                <td style={{ ...pdfTd, color: "#047857", fontWeight: 600 }}>
                  Active
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p
          style={{
            marginTop: 24,
            paddingTop: 12,
            borderTop: "1px solid #e2e8f0",
            fontSize: 10,
            color: "#94a3b8",
          }}
        >
          RoktoChai Donor Directory · For blood donation coordination only.
        </p>
      </div>
    </div>
  )
}
