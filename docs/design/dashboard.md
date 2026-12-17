# Dashboard layout

Status: implemented (layout shell, role-based navigation, and boilerplate routes;
feature UIs and backend APIs pending).

## Files

| File | Kind | Purpose |
| --- | --- | --- |
| `lib/session.ts` | Server | `requireDashboardUser` and `requireDashboardRole` Better Auth guards |
| `app/dashboard/layout.tsx` | Server | Auth guard + `<DashboardShell>` wrapper |
| `app/dashboard/page.tsx` | Server | Switches between Donor, Admin, and Volunteer home views |
| `app/dashboard/profile/page.tsx` | Server | Shared profile route |
| `app/dashboard/(donor)/*` | Server | Donor-only layout guard + `my-donation-requests`, `create-donation-request` |
| `app/dashboard/(admin)/*` | Server | Admin-only layout guard + `all-users` |
| `app/dashboard/(staff)/*` | Server | Admin/Volunteer layout guard + `all-blood-donation-request` |
| `components/dashboard/shared/dashboard-shell.tsx` | Client | Responsive full-width shell: floating sidebar rail (`lg+`) and slide-over drawer (`< lg`) |
| `components/dashboard/shared/dashboard-sidebar.tsx` | Client | Brand header, user profile spotlight card, role-filtered navigation, and bottom action dock |
| `components/dashboard/shared/page-placeholder.tsx` | Server | Reusable boilerplate view for verifying dashboard routes before API integration |
| `components/dashboard/shared/profile-client.tsx` | Client | Shared profile view (all roles) |
| `components/dashboard/shared/all-requests-client.tsx` | Client | Shared all-requests view (Admin & Volunteer) |
| `components/dashboard/donor/*` | Server / Client | `donor-home-view.tsx` (Server), `my-requests-client.tsx` (Client), `create-request-client.tsx` (Client) |
| `components/dashboard/admin/*` | Server / Client | `admin-home-view.tsx` (Server), `all-users-client.tsx` (Client) |
| `components/dashboard/volunteer/*` | Server | `volunteer-home-view.tsx` (Server) |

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
