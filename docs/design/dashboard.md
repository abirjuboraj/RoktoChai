# Dashboard layout

Status: implemented (layout shell, role-based navigation, and boilerplate routes;
feature UIs and backend APIs pending).

## Files

| File | Purpose |
| --- | --- |
| `app/dashboard/layout.tsx` | Server-side Better Auth session guard (`auth.api.getSession`) and user mapping |
| `components/dashboard/dashboard-shell.tsx` | Responsive full-width shell: floating sidebar rail (`lg+`) and slide-over drawer (`< lg`) |
| `components/dashboard/dashboard-sidebar.tsx` | Brand header, user profile spotlight card, role-filtered navigation, and bottom action dock |
| `components/dashboard/page-placeholder.tsx` | Reusable boilerplate view for verifying dashboard routes before API integration |
| `lib/navigation.ts` | `DASHBOARD_NAV_ITEMS` and `getDashboardNavLinks(role)` |
| `types/index.ts` | `DashboardUser`, `DashboardNavIcon`, `DashboardNavItem` |

## PDF requirements covered

- **Sidebar instead of top navbar:** Desktop and tablet/mobile use the sidebar (a compact
  menu trigger opens the slide-over drawer on screens below `lg`, with no top nav links).
- **Reload persistence:** `app/dashboard/layout.tsx` validates the session on the server
  with `headers()`, so reloading any `/dashboard/*` route keeps logged-in users signed in.
- **Full-width & responsive:** The main workspace expands to fill available width inside a
  framed surface on desktop and stacks cleanly on mobile/tablet.
- **Consistent theme & user profile section:** Uses RoktoChai's warm ivory/crimson/amber
  tokens and displays the signed-in user's avatar, status dot, name, email, and role badge.

## Visual arrangement

1. **Top bar:** `<Logo />` and `<ThemeToggle />` (plus a close button inside the mobile drawer).
2. **User profile spotlight card:** Avatar/initials with live `active`/`blocked` indicator dot,
   name, email, role pill (`Donor`, `Admin`, or `Volunteer`), and click-through to `/dashboard/profile`.
3. **Workspace navigation:** Icon-badged links filtered by role, with active crimson gradient
   icon state and subtle chevron indicator.
4. **Bottom action dock:** `Home` (`/`) and `Logout` (`signOut()`).

## Role-based route matrix

| Route | Donor | Admin | Volunteer |
| --- | --- | --- | --- |
| `/dashboard` | Yes | Yes | Yes |
| `/dashboard/my-donation-requests` | Yes | — | — |
| `/dashboard/create-donation-request` | Yes | — | — |
| `/dashboard/all-users` | — | Yes | — |
| `/dashboard/all-blood-donation-request` | — | Yes | Yes |
| `/dashboard/profile` | Yes | Yes | Yes |
