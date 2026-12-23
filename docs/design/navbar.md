# Navbar — implemented

Status: complete. Component: `components/navbar.tsx`. Logo:
`components/shared/logo.tsx`. Links: `lib/navigation.ts`.

## PDF requirements covered

Signed out:
- logo
- Donation Requests link
- FAQs link
- Login link (rendered as the primary pill button; no duplicate plain link)

Signed in:
- logo
- Donation Requests link
- Funding link
- FAQs link
- user avatar with a dropdown containing Dashboard and Logout

## Design decisions

- Sticky header with a translucent blurred background and a hairline gradient
  accent along the top edge.
- The logo is a hand-built SVG: a blood drop with a care cross inside a
  rose-to-amber rounded square, followed by the `RoktoChai` wordmark and a small
  tagline. No image asset is needed; hovering tilts/scales the mark.
- Login is a pill-shaped gradient button so the primary action reads clearly.
- The avatar is an initials circle (or `user.image` when set). Its dropdown uses
  a native `<details>` element: keyboard accessible, no extra dependency and no
  click-outside JavaScript needed.
- The active route gets a subtle underline and a soft background.
- A theme toggle button (`components/shared/theme-toggle.tsx`) sits in the navbar
  on all breakpoints and on the auth pages.
- Motion is limited to CSS transitions and `tw-animate-css` entry animations.

## Responsive behaviour

| Width | Behaviour |
| --- | --- |
| Mobile (< 768px) | Logo + hamburger button. Panel opens below the header with the same links and the login/register buttons or avatar menu. |
| Tablet (768px–1024px) | Links shown inline; avatar shows initials; funding link visible. |
| Desktop (≥ 1024px) | Links inline with the user avatar dropdown. |

On `/dashboard/*` routes the navbar is replaced by `DashboardShell`, which uses
a floating sidebar on desktop and a sticky topbar + slide-over drawer on
mobile/tablet.

## Data contract

`Navbar` reads the real Better Auth session through `useSession()`. An explicit
`user` prop still overrides it for previews:

```ts
type NavbarProps = {
  user?: NavUser | null // null/undefined = signed out
  onLogout?: () => void
}
```

`NavUser`, `NavLink` and `NavbarProps` are defined in `types/index.ts`. Links
come from `NAV_LINKS_BEFORE_LOGIN` and `NAV_LINKS_AFTER_LOGIN` in
`lib/navigation.ts`. Logout calls Better Auth's `signOut()` and redirects home.

## Routes used by the navbar

- `/` home
- `/donation-requests` public requests
- `/funding` community funding (also available inside the dashboard at `/dashboard/funding`)
- `/faqs` frequently asked questions
- `/login`, `/register`
- `/dashboard` role-based dashboard

All navbar routes are implemented; the auth pages link directly to each other.

## Auth topbar

`/login` and `/register` use `app/(auth)/layout.tsx`, which provides a sticky
topbar with the **Logo**, a **Back to Home** button (icon-only on mobile), and
the **ThemeToggle**. The floating AI assistant (`BloodChatbot`) is intentionally
not rendered on these pages — it is mounted only in `(public)/layout.tsx` and
`dashboard/layout.tsx`.
