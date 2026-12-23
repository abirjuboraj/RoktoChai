# Dashboard Home — final design

Status: **implemented for all three roles.** `app/dashboard/page.tsx` reads the
cached session and renders `DonorHomeView`, `AdminHomeView`, or
`VolunteerHomeView` accordingly.

Source: `Assignment-10_CAT_0002.pdf` — §4.1 Donor Dashboard, §4.2 Admin
Dashboard, §4.3 Volunteer Dashboard, "Dashboard UI Requirements" (page 10), and
Optional Task 3 (daily/weekly/monthly donation chart). The project uses the
status spellings `inProgress` / `cancelled`.

## Design direction

- One primary action per role — no wall of competing buttons.
- Do not duplicate the profile block: `DashboardSidebar` already owns the
  avatar / name / role / status spotlight.
- Full-width, calm density: warm ivory / crimson / amber tokens, rounded 2xl
  cards, soft borders, consistent with `DashboardShell`.

## Shared welcome band (all roles)

- Eyebrow: time-aware greeting rendered by the client component
  `components/shared/dashboard-greeting.tsx` using the visitor's local clock
  (so deployed UTC server time never affects it); `h1`: "Welcome back,
  {firstName}"; one-line contextual subtitle per role.
- Right-side CTA: donor → **New Request** (`/dashboard/create-donation-request`);
  admin → **Manage Requests**; volunteer → **View All Requests**
  (`/dashboard/all-blood-donation-request`).

## Donor home (`/dashboard`)

```text
┌ Welcome band ────────────────────────────────────────────────┐
│ [ + New Request ]                                             │

┌ Your recent requests (hidden if none) ───────────────────────┐
│ DonationRequestsTable, max 3 rows, own requests only         │
└──────────────────────────────────────────────────────────────┘
        [ View my all request ]   ← required by the PDF

┌ Your giving journey ────────────┬── Open requests for you ──┐
│ requests where YOU are the donor│ in Dhaka · ranked by group │
│ (donorId = current user)        │ A+ Rahim · Best match     │
└─────────────────────────────────┴────────────────────────────┘
```

### Requirement mapping

| PDF requirement | Implementation |
| --- | --- |
| Welcome message with donor's name | Shared welcome band |
| Max 3 recent own requests in tabular form | `DonationRequestsTable` with `requests.slice(0, 3)` |
| Hide the section when the donor has no requests | Conditional render in the Server Component |
| Recipient, location, date, time, blood group, status, donor info | `DonationRequestsTable` |
| Done/Cancel only while `inProgress` | Table actions dropdown |
| Edit / delete (with confirmation) / view actions | Table actions dropdown |
| "View my all request" button below the table | `getSecondaryPillButtonClass` pill → `/dashboard/my-donation-requests` |

### Extras

**Your giving journey** — requests where `donorId = user.id`, distinct from
requests the user created (`requesterId = user.id`). A row enters this set after
the user confirms a donation on someone else's details page, which writes
`donorId`, `donorName` and `donorEmail` from the JWT. Up to 3 rows show blood
group badge, status badge, recipient, location/date and a details link;
`inProgress` rows show "You confirmed — waiting to complete". Empty state links
to `/donation-requests`. Data comes from `GET /api/v1/donation-requests/donated`.

**Open requests for you** — location-based matching (district/upazila names only,
no coordinates). The donor's `district`, `upazila` and `bloodGroup` come from
`getSession()`. Hard filters: `getPublicDonationRequests()` (pending only),
`requesterId !== user.id`, and `recipientDistrict === donorDistrict`
(trimmed/lowercased). Ranking (lower tier first, newest `createdAt` tie-break):

| Tier | Condition |
| --- | --- |
| 0 | same blood group + same upazila — labelled "Best match" |
| 1 | same blood group + another upazila in the district |
| 2 | different blood group + same upazila |
| 3 | different blood group + another upazila in the district |

Capped at 5 results. Empty states: no saved location → "Update profile" link to
`/dashboard/profile`; no same-district requests → message-only.

## Admin & Volunteer home (`/dashboard`)

Both roles share the same overview powered by `GET /api/v1/stats/overview` via
`getDashboardOverview()`:

```text
┌ Welcome band ────────────────────────────────────────────────┐
│ [ Manage Requests / View All Requests ]                      │

┌ Total Users (Donors) ─┐ ┌ Total Funding ─┐ ┌ Total Requests ─┐
│ count + icon          │ │ ৳ total + icon │ │ count + icon    │
└───────────────────────┘ └────────────────┘ └─────────────────┘

┌ Request Activity (area chart) ──────┬─ Status Breakdown ────┐
│ [ Daily | Weekly | Monthly ]        │ Pending / In Progress │
│ AdminChartsClient                    │ Done / Cancelled      │
└──────────────────────────────────────┴───────────────────────┘
```

### Requirement mapping

| PDF requirement | Implementation |
| --- | --- |
| Same welcome section as donor home | Shared welcome band |
| 3 stat cards | `AdminHomeView` / `VolunteerHomeView` stat tiles |
| Charts / graphs | `AdminChartsClient` area chart (daily/weekly/monthly) |
| Optional task 3: daily, weekly, monthly chart | Segmented control over pre-aggregated `$facet` buckets from `/stats/overview` |
| Volunteer restricted to view + status update | Read-only overview; status updates happen on `/dashboard/all-blood-donation-request` |

## Data & component split

- `app/dashboard/page.tsx` — role router.
- `components/dashboard/donor/donor-home-view.tsx` — Server Component fetching
  `getMyDonationRequests()`, `getDonatedRequests()`, and
  `getPublicDonationRequests()` in parallel.
- `components/dashboard/admin/admin-home-view.tsx` and
  `components/dashboard/volunteer/volunteer-home-view.tsx` — Server Components
  calling `getDashboardOverview()`.
- `components/dashboard/admin/admin-charts-client.tsx` — Client Component for
  the Daily/Weekly/Monthly chart toggle.
- `lib/api/stats.ts` — `getDashboardOverview()` reader.

## Responsive rules

- Stat cards: 1 column on mobile → 3 columns at `md`.
- Admin/volunteer chart row: stacked on mobile → 2 columns (`lg:col-span-2` +
  breakdown card) at `lg`.
- Donor lower card grid: 1 column on mobile → 2 at `lg`.
- Tables use horizontal scroll on narrow screens.

## Status

All planned work is complete: `/donated`, `/stats`, `/stats/overview`,
`lib/api/stats.ts`, donor home, and admin/volunteer home views are implemented.
