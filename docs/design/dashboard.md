# Dashboard layout — implemented

Status: complete. All dashboard routes, role guards, loading boundaries, and
feature UIs are implemented and wired to `/api/v1`.

## Files

| File | Kind | Purpose |
| --- | --- | --- |
| `lib/session.ts` | Server | `requireDashboardUser` and `requireDashboardRole` Better Auth guards |
| `middleware.ts` | Proxy | Session-cookie check and early role-rule redirects |
| `app/dashboard/layout.tsx` | Server | Session guard + `<DashboardShell>` wrapper |
| `app/dashboard/(home)/{page,loading}.tsx` | Server | Dashboard home view and its scoped loader |
| `app/dashboard/(admin)/layout.tsx` | Server | Admin-only layout guard |
| `app/dashboard/(admin)/all-users/{page,loading}.tsx` | Server | Admin user management |
| `app/dashboard/(staff)/layout.tsx` | Server | Admin/volunteer layout guard |
| `app/dashboard/(staff)/all-blood-donation-request/{page,loading}.tsx` | Server | All requests view (admin & volunteer) |
| `app/dashboard/create-donation-request/{page,loading}.tsx` | Server | Create request (all roles) |
| `app/dashboard/my-donation-requests/{page,loading}.tsx` | Server | Own requests (all roles) |
| `app/dashboard/funding/{page,loading}.tsx` | Server | Dashboard-scoped funding page (all roles) |
| `app/dashboard/edit-donation-request/[id]/{page,loading}.tsx` | Server | Edit pending request (owner donor or admin) |
| `app/dashboard/profile/{page,loading}.tsx` | Server | Shared profile route (all roles) |
| `components/dashboard/shared/dashboard-shell.tsx` | Client | Responsive shell: floating sidebar rail (`lg+`), sticky topbar and slide-over drawer (`< lg`) |
| `components/dashboard/shared/dashboard-sidebar.tsx` | Client | Brand header, user profile spotlight card, role-filtered navigation, bottom action dock |
| `components/dashboard/shared/donation-request-form.tsx` | Client | Reusable create/edit form |
| `components/dashboard/shared/profile-client.tsx` | Client | Shared profile view (all roles) |
| `components/dashboard/shared/all-requests-client.tsx` | Client | All-requests view (admin & volunteer) |
| `components/dashboard/donor/*` | Server / Client | `donor-home-view.tsx`, `my-requests-client.tsx`, `create-request-client.tsx`, `edit-request-client.tsx`, `donation-requests-table.tsx` |
| `components/dashboard/admin/*` | Server / Client | `admin-home-view.tsx`, `admin-charts-client.tsx`, `all-users-client.tsx` |
| `components/dashboard/volunteer/*` | Server | `volunteer-home-view.tsx` |

## PDF requirements covered

- **Sidebar instead of top navbar:** Desktop uses a floating sidebar rail; below
  `lg` a compact sticky topbar with the logo and a Menu trigger opens the
  slide-over sidebar drawer.
- **Reload persistence:** `app/dashboard/layout.tsx` validates the session on the
  server with `headers()`, so reloading any `/dashboard/*` route keeps logged-in
  users signed in without a login redirect.
- **Full-width & responsive:** The main workspace fills available width inside a
  framed surface on desktop and stacks cleanly on mobile/tablet.
- **Consistent theme & user profile section:** Uses RoktoChai's warm
  ivory/crimson/amber tokens and displays the signed-in user's avatar, status
  dot, name, email, and role badge.

## Visual arrangement

1. **Desktop sidebar:** `<Logo />` and `<ThemeToggle />`, user profile spotlight
   card, role-filtered icon-badged navigation, and bottom `Home` + `Logout` dock.
2. **Mobile/tablet sticky topbar:** `<Logo />` + Menu button (`sticky top-0 z-40`);
   the drawer opens above it at `z-50`.
3. **Workspace navigation:** Active route gets a crimson gradient icon and subtle
   chevron; every clickable control uses `cursor-pointer` and hover feedback.

## Loading boundaries

Each route's `loading.tsx` is scoped to its own leaf page via route groups
(`(home)`, `(admin)`, `(staff)`, `(list)`, `(index)`) — no ancestor `loading.tsx`
wraps another. This prevents a parent skeleton (for example the dashboard home
loader or the public requests list loader) from flashing before the destination
page's own skeleton during navigation. The root `app/loading.tsx` was removed for
the same reason.

## Role-based route matrix

| Route | Donor | Admin | Volunteer |
| --- | --- | --- | --- |
| `/dashboard` | Yes | Yes | Yes |
| `/dashboard/my-donation-requests` | Yes | Yes | Yes |
| `/dashboard/create-donation-request` | Yes | Yes | Yes |
| `/dashboard/funding` | Yes | Yes | Yes |
| `/dashboard/all-users` | — | Yes | — |
| `/dashboard/all-blood-donation-request` | — | Yes | Yes |
| `/dashboard/edit-donation-request/[id]` | Own pending only | Any pending | — |
| `/dashboard/profile` | Yes | Yes | Yes |

On `/dashboard/all-blood-donation-request`, admins get View Details, Edit,
Delete, and Done/Cancel (while `inProgress`). Volunteers get **View Details** on
every row and Done/Cancel only while `inProgress` — no Edit, Delete, or
`pending → inProgress` transition.
