"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  MoreVertical,
  ShieldCheck,
  UserCheck,
  UserCog,
  UserX,
} from "lucide-react"
import { toast } from "sonner"

import { PaginationControls } from "@/components/shared/pagination-controls"
import { Badge } from "@/components/ui/badge"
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
import { updateUserRole, updateUserStatus } from "@/lib/action/users"
import { cn } from "@/lib/utils"
import type { DashboardUser, UserRole, UserStatus } from "@/types"

type UserStatusFilter = "all" | UserStatus

const STATUS_FILTERS: { value: UserStatusFilter; label: string }[] = [
  { value: "all", label: "All users" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
]

const ROLE_STYLES: Record<UserRole, string> = {
  admin:
    "border-primary/30 bg-primary/10 text-primary",
  volunteer:
    "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300",
  donor:
    "border-border bg-muted/60 text-foreground",
}

const STATUS_STYLES: Record<UserStatus, string> = {
  active:
    "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  blocked:
    "border-rose-500/30 bg-rose-500/12 text-rose-700 dark:text-rose-300",
}

function UserAvatar({ name, image }: { name: string; image?: string | null }) {
  const initial = name.trim().charAt(0).toUpperCase() || "U"

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className="size-9 shrink-0 rounded-full border border-border/70 object-cover"
      />
    )
  }

  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xs font-bold text-primary">
      {initial}
    </div>
  )
}

type AdminUserRow = DashboardUser & { _id?: string }

export function AllUsersClient({
  initialUsers,
  currentUserId,
  currentUserEmail,
}: {
  initialUsers: AdminUserRow[]
  currentUserId: string
  currentUserEmail: string
}) {
  const router = useRouter()
  const [statusFilter, setStatusFilter] = useState<UserStatusFilter>("all")
  const [busyId, setBusyId] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  async function handleStatusChange(id: string, nextStatus: UserStatus) {
    setBusyId(id)
    try {
      const result = await updateUserStatus(id, nextStatus)
      if (!result.success) {
        toast.error(result.message)
        return
      }
      toast.success(result.message)
      router.refresh()
    } catch {
      toast.error("Could not update user status")
    } finally {
      setBusyId(null)
    }
  }

  async function handleRoleChange(id: string, nextRole: UserRole) {
    setBusyId(id)
    try {
      const result = await updateUserRole(id, nextRole)
      if (!result.success) {
        toast.error(result.message)
        return
      }
      toast.success(result.message)
      router.refresh()
    } catch {
      toast.error("Could not update user role")
    } finally {
      setBusyId(null)
    }
  }

  const filteredUsers =
    statusFilter === "all"
      ? initialUsers
      : initialUsers.filter((user) => user.status === statusFilter)

  const pageSize = 10
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginatedUsers = filteredUsers.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  )

  const selectedLabel =
    STATUS_FILTERS.find((item) => item.value === statusFilter)?.label ??
    "All users"

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-bold tracking-[0.16em] text-primary uppercase">
            Users ({filteredUsers.length})
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            All Users
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            View all registered donors, volunteers, and admins, and filter by
            account status.
          </p>
        </div>

        <Select
          value={statusFilter}
          onValueChange={(value) => {
            if (value) {
              setStatusFilter(value as UserStatusFilter)
              setPage(1)
            }
          }}
        >
          <SelectTrigger
            aria-label="Filter by user status"
            className="h-10 min-w-40 rounded-full bg-card px-4"
          >
            <SelectValue>{selectedLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent align="end">
            {STATUS_FILTERS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Users table */}
      {filteredUsers.length === 0 ? (
        <Card className="border-dashed border-border/80 bg-card/70">
          <CardContent className="flex flex-col items-center justify-center gap-2 py-12 text-center">
            <p className="text-base font-bold text-foreground">
              No {statusFilter === "all" ? "" : `${statusFilter} `}users found
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              {statusFilter === "all"
                ? "Registered users will appear here."
                : "Try switching the status filter to view other users."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
        <Card className="overflow-hidden border-border/75 bg-card/90 shadow-xs">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-5">User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-5 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {paginatedUsers.map((user) => {
                  const rowId = user._id ?? user.id ?? user.email
                  const isCurrentUser =
                    rowId === currentUserId || user.email === currentUserEmail
                  const isActive = user.status === "active"
                  const isDonor = user.role === "donor"
                  const isVolunteer = user.role === "volunteer"
                  const isAdmin = user.role === "admin"

                  return (
                    <TableRow key={rowId}>
                      <TableCell className="pl-5">
                        <div className="flex items-center gap-3">
                          <UserAvatar name={user.name} image={user.image} />
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">
                              {user.name}
                            </span>
                            {isCurrentUser ? (
                              <Badge
                                variant="secondary"
                                className="px-2 py-0 text-[11px] font-semibold"
                              >
                                You
                              </Badge>
                            ) : null}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {user.email}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            "font-semibold capitalize",
                            ROLE_STYLES[user.role]
                          )}
                        >
                          {user.role}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            "font-semibold capitalize",
                            STATUS_STYLES[user.status]
                          )}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-5 text-right">
                        {isCurrentUser ? (
                          <span className="text-xs text-muted-foreground">
                            —
                          </span>
                        ) : (
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              disabled={busyId === rowId}
                              aria-label={`Actions for ${user.name}`}
                              className={buttonVariants({
                                variant: "ghost",
                                size: "icon-sm",
                                className: "cursor-pointer rounded-full",
                              })}
                            >
                              <MoreVertical className="size-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-44">
                              {isActive ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleStatusChange(rowId, "blocked")
                                  }
                                >
                                  <UserX className="size-4" />
                                  Block User
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleStatusChange(rowId, "active")
                                  }
                                >
                                  <UserCheck className="size-4" />
                                  Unblock User
                                </DropdownMenuItem>
                              )}

                              <DropdownMenuSeparator />

                              {!isDonor ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleRoleChange(rowId, "donor")
                                  }
                                >
                                  <UserCog className="size-4" />
                                  Make Donor
                                </DropdownMenuItem>
                              ) : null}

                              {!isVolunteer ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleRoleChange(rowId, "volunteer")
                                  }
                                >
                                  <UserCog className="size-4" />
                                  Make Volunteer
                                </DropdownMenuItem>
                              ) : null}

                              {!isAdmin ? (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleRoleChange(rowId, "admin")
                                  }
                                >
                                  <ShieldCheck className="size-4" />
                                  Make Admin
                                </DropdownMenuItem>
                              ) : null}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </TableCell>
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
      </>
      )}
    </div>
  )
}
