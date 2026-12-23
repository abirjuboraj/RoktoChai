import type { DashboardNavItem, NavLink, UserRole } from "@/types"

// Central place for navigation-related values. When the real pages are added,
// only the hrefs here need to change — the navbar reads from these constants.

// Login is rendered as the primary pill button in the navbar, not as a plain link.
export const NAV_LINKS_BEFORE_LOGIN: NavLink[] = [
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "FAQs", href: "/faqs" },
]

export const NAV_LINKS_AFTER_LOGIN: NavLink[] = [
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Funding", href: "/funding" },
  { label: "FAQs", href: "/faqs" },
]

// Dashboard sidebar links filtered by the signed-in user's role.
export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  {
    label: "Dashboard Home",
    href: "/dashboard",
    icon: "home",
    roles: ["donor", "admin", "volunteer"],
  },
  {
    label: "My Donation Requests",
    href: "/dashboard/my-donation-requests",
    icon: "my-requests",
    roles: ["donor", "admin", "volunteer"],
  },
  {
    label: "Create Donation Request",
    href: "/dashboard/create-donation-request",
    icon: "create-request",
    roles: ["donor", "admin", "volunteer"],
  },
  {
    label: "Funding",
    href: "/dashboard/funding",
    icon: "funding",
    roles: ["donor", "admin", "volunteer"],
  },
  {
    label: "All Users",
    href: "/dashboard/all-users",
    icon: "all-users",
    roles: ["admin"],
  },
  {
    label: "All Blood Requests",
    href: "/dashboard/all-blood-donation-request",
    icon: "all-requests",
    roles: ["admin", "volunteer"],
  },
  {
    label: "My Profile",
    href: "/dashboard/profile",
    icon: "profile",
    roles: ["donor", "admin", "volunteer"],
  },
]

export function getDashboardNavLinks(role: UserRole): DashboardNavItem[] {
  return DASHBOARD_NAV_ITEMS.filter((item) => item.roles.includes(role))
}


