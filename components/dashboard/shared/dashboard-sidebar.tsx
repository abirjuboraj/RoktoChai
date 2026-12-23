"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ArrowLeft,
  ChevronRight,
  ClipboardList,
  Droplets,
  HandCoins,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  UserCircle,
  Users,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/auth-client"
import { getDashboardNavLinks } from "@/lib/navigation"
import { cn } from "@/lib/utils"
import type { DashboardNavIcon, DashboardUser, UserRole } from "@/types"

const NAV_ICONS: Record<
  DashboardNavIcon,
  React.ComponentType<{ className?: string }>
> = {
  home: LayoutDashboard,
  "my-requests": Droplets,
  "create-request": PlusCircle,
  funding: HandCoins,
  "all-users": Users,
  "all-requests": ClipboardList,
  profile: UserCircle,
}

const ROLE_BADGE_STYLES: Record<UserRole, { label: string; badge: string }> = {
  admin: {
    label: "Admin",
    badge: "border-rose-500/25 bg-rose-500/12 text-rose-600 dark:text-rose-300",
  },
  donor: {
    label: "Donor",
    badge: "border-primary/25 bg-primary/10 text-primary",
  },
  volunteer: {
    label: "Volunteer",
    badge:
      "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export function DashboardSidebar({
  user,
  onNavigate,
  onClose,
  className,
}: {
  user: DashboardUser
  onNavigate?: () => void
  onClose?: () => void
  className?: string
}) {
  const pathname = usePathname()
  const router = useRouter()
  const navLinks = getDashboardNavLinks(user.role)
  const roleStyle = ROLE_BADGE_STYLES[user.role]

  async function handleLogout() {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("You have been signed out")
          router.push("/")
          router.refresh()
        },
      },
    })
  }

  return (
    <aside
      className={cn(
        "flex h-full w-74 flex-col overflow-hidden bg-sidebar/95 text-sidebar-foreground backdrop-blur-xl",
        className
      )}
    >
      {/* Top brand bar + theme toggle */}
      <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-4">
        <Logo />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          {onClose ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close sidebar"
              className="rounded-full lg:hidden"
            >
              <X className="size-4.5" />
            </Button>
          ) : null}
        </div>
      </div>

      {/* User profile spotlight card */}
      <div className="px-4 pb-4">
        <Link
          href="/dashboard/profile"
          onClick={onNavigate}
          className="group relative block overflow-hidden rounded-2xl border border-border/75 bg-linear-to-br from-card via-card to-secondary/50 p-3.5 shadow-sm transition-all hover:border-primary/35 hover:shadow-md hover:shadow-primary/5"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-rose-600 via-red-500 to-amber-400 opacity-80"
          />

          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <span className="grid size-11 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-rose-600 via-red-500 to-amber-400 text-xs font-bold text-white shadow-sm ring-2 ring-background">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name}
                    width={44}
                    height={44}
                    unoptimized
                    className="size-full object-cover"
                  />
                ) : (
                  getInitials(user.name)
                )}
              </span>
              <span
                title={user.status === "active" ? "Active account" : "Blocked"}
                className={cn(
                  "absolute -right-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-card",
                  user.status === "active" ? "bg-emerald-500" : "bg-rose-500"
                )}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-bold text-foreground">
                  {user.name}
                </p>
                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                    roleStyle.badge
                  )}
                >
                  {roleStyle.label}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Role-filtered navigation */}
      <nav
        aria-label="Dashboard navigation"
        className="flex-1 overflow-y-auto px-4 py-2"
      >
        <p className="mb-2.5 px-2 text-[11px] font-bold tracking-[0.2em] text-muted-foreground/80 uppercase">
          Workspace
        </p>

        <ul className="space-y-1.5">
          {navLinks.map((item) => {
            const Icon = NAV_ICONS[item.icon]
            const isActive = pathname === item.href

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex items-center justify-between gap-3 rounded-2xl px-2.5 py-2 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-card text-foreground shadow-sm ring-1 ring-primary/25"
                      : "text-muted-foreground hover:bg-card/70 hover:text-foreground"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-xl transition-all duration-200",
                        isActive
                          ? "bg-linear-to-br from-rose-600 to-red-500 text-white shadow-sm shadow-rose-500/25"
                          : "bg-secondary/80 text-muted-foreground group-hover:bg-primary/12 group-hover:text-primary"
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="truncate font-semibold">{item.label}</span>
                  </span>

                  <ChevronRight
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-200",
                      isActive
                        ? "translate-x-0 text-primary"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom action dock */}
      <div className="border-t border-border/60 bg-background/40 p-4">
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            onClick={onNavigate}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border/70 bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="size-3.5 text-muted-foreground" />
            Home
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/8 px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-500/15 dark:text-rose-400"
          >
            <LogOut className="size-3.5" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  )
}
