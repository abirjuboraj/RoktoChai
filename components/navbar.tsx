"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react"

import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { signOut, useSession } from "@/lib/auth-client"
import { NAV_LINKS_AFTER_LOGIN, NAV_LINKS_BEFORE_LOGIN } from "@/lib/navigation"
import { getPrimaryPillButtonClass } from "@/lib/styles"
import type { NavLink, NavbarProps, NavUser, UserRole } from "@/types"
import { cn } from "@/lib/utils"

const loginButtonClass = getPrimaryPillButtonClass("sm", "px-4")

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

// Placeholders for the Login and Register buttons while Better Auth is still
// resolving the session. The avatar skeleton only appears once a signed-in
// session is known and its image is loading (see UserAvatar).
function NavbarAuthSkeleton({ stacked = false }: { stacked?: boolean }) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-center gap-2",
        stacked && "flex-col items-stretch gap-2"
      )}
    >
      <span className="sr-only">Loading user session</span>
      <div
        aria-hidden="true"
        className={cn(
          "flex items-center gap-2",
          stacked && "flex-col items-stretch gap-2"
        )}
      >
        <Skeleton
          className={cn("h-7 w-[72px] rounded-full", stacked && "h-10 w-full")}
        />
        <Skeleton
          className={cn("h-8 w-[92px] rounded-full", stacked && "h-10 w-full")}
        />
      </div>
    </div>
  )
}

// Avatar image can take a moment to download even after the session resolves;
// keep a circular skeleton in place until it loads (or fails).
function UserAvatar({
  user,
  className,
}: {
  user: NavUser
  className?: string
}) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <span
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-rose-500 to-amber-400 text-xs font-bold text-white ring-2 ring-background",
        className
      )}
    >
      {user.image ? (
        <>
          {!imageLoaded ? (
            <Skeleton
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
            />
          ) : null}
          <Image
            src={user.image}
            alt={user.name}
            width={36}
            height={36}
            unoptimized
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
            className={cn(
              "size-full object-cover transition-opacity duration-200",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        </>
      ) : (
        getInitials(user.name)
      )}
    </span>
  )
}

function NavItems({
  links,
  onNavigate,
}: {
  links: NavLink[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-1">
      {links.map((link) => {
        const isActive = pathname === link.href

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                isActive && "bg-secondary/70 text-foreground"
              )}
            >
              {link.label}
              {isActive ? (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
              ) : null}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

// The avatar dropdown uses a native <details> element. It opens on click,
// works with the keyboard, and needs no extra library or click-outside code.
function UserMenu({
  user,
  onLogout,
}: {
  user: NavUser
  onLogout?: () => void
}) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 pr-2 transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        <UserAvatar user={user} />

        <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
        <span className="sr-only">Open account menu</span>
      </summary>

      <div className="absolute top-[calc(100%+0.75rem)] right-0 z-50 w-60 origin-top-right animate-in rounded-2xl border border-border/70 bg-popover p-2 text-popover-foreground shadow-xl shadow-foreground/5 fade-in slide-in-from-top-2">
        <div className="border-b border-border/60 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <Badge
              variant="outline"
              className="shrink-0 px-1.5 py-0 text-[10px] font-semibold capitalize"
            >
              {user.role}
            </Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <div className="pt-1.5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <LayoutDashboard className="size-4 text-primary" />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
          >
            <LogOut className="size-4" />
            Logout
          </button>
        </div>
      </div>
    </details>
  )
}

export function Navbar({ user, onLogout }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()
  const { data: session, isPending } = useSession()

  // A `user` prop wins when present (useful for previews). Otherwise the
  // navbar reads the real Better Auth session, showing skeletons while it loads.
  const showSessionSkeleton = isPending && user === undefined
  const sessionUser = session?.user
  const currentUser: NavUser | null =
    user !== undefined
      ? user
      : sessionUser
        ? {
            name: sessionUser.name,
            email: sessionUser.email,
            image: sessionUser.image ?? null,
            role: ((sessionUser as { role?: UserRole }).role ??
              "donor") as UserRole,
          }
        : null

  async function handleLogout() {
    if (onLogout) {
      onLogout()
      return
    }

    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("You have been signed out")
          router.push("/")
        },
      },
    })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl supports-backdrop-filter:bg-background/70">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
      />

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Logo />

        {/* Tablet and desktop links */}
        <div className="hidden md:flex md:items-center md:gap-2">
          <NavItems
            links={currentUser ? NAV_LINKS_AFTER_LOGIN : NAV_LINKS_BEFORE_LOGIN}
          />
          <ThemeToggle />
          {showSessionSkeleton ? (
            <NavbarAuthSkeleton />
          ) : currentUser ? (
            <UserMenu user={currentUser} onLogout={handleLogout} />
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className={loginButtonClass}>
                Login
              </Link>
              <Link
                href="/register"
                className={buttonVariants({
                  variant: "outline",
                  className: "rounded-full px-4 font-semibold",
                })}
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </nav>

      {/* Mobile / small-tablet panel */}
      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full animate-in border-b border-border/70 bg-background/95 px-5 py-4 shadow-xl shadow-foreground/5 backdrop-blur-xl fade-in slide-in-from-top-2 sm:px-8 md:hidden"
        >
          <div className="mb-2 flex justify-end">
            <ThemeToggle />
          </div>
          <NavItems
            links={currentUser ? NAV_LINKS_AFTER_LOGIN : NAV_LINKS_BEFORE_LOGIN}
            onNavigate={() => setMobileOpen(false)}
          />
          <div className="mt-3 border-t border-border/60 pt-3">
            {showSessionSkeleton ? (
              <NavbarAuthSkeleton stacked />
            ) : currentUser ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-muted/40 px-3 py-2.5">
                  <UserAvatar
                    user={currentUser}
                    className="bg-primary/15 text-primary ring-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {currentUser.name}
                      </p>
                      <Badge
                        variant="outline"
                        className="shrink-0 px-1.5 py-0 text-[10px] font-semibold capitalize"
                      >
                        {currentUser.role}
                      </Badge>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {currentUser.email}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary"
                  >
                    <LayoutDashboard className="size-4 text-primary" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      void handleLogout()
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={cn(loginButtonClass, "w-full justify-center")}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "w-full justify-center rounded-full font-semibold",
                  })}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
