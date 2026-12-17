import type { NavLink, NavUser } from "@/types"

// Central place for navigation-related values. When the real pages are added,
// only the hrefs here need to change — the navbar reads from these constants.

// Login is rendered as the primary pill button in the navbar, not as a plain link.
export const NAV_LINKS_BEFORE_LOGIN: NavLink[] = [
  { label: "Donation Requests", href: "/donation-requests" },
]

export const NAV_LINKS_AFTER_LOGIN: NavLink[] = [
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Funding", href: "/funding" },
]

// Temporary sample user so the signed-in navbar can be previewed before auth
// is installed. Replace this with the real Better Auth session user later.
export const DEMO_USER: NavUser = {
  name: "Tanjina Rahman",
  email: "tanjina@example.com",
  image: null,
  role: "donor",
}
