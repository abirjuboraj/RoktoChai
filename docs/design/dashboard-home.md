# Dashboard Home — design

Status: **donor home implemented to the corrected design; admin and volunteer
homes still proposed.** The layout shell and role-scoped routes are implemented
(see `docs/design/dashboard.md`). `app/dashboard/page.tsx` passes `userId`,
`userName` and the donor's saved `district`/`upazila` to `DonorHomeView`;
`AdminHomeView` and `VolunteerHomeView` are still `DashboardPagePlaceholder`
instances.

Source: `Assignment-10_CAT_0002.pdf` — §4.1 Donor Dashboard, §4.2 Admin
Dashboard, §4.3 Volunteer Dashboard, "Dashboard UI Requirements" (page 10),
and Optional Task 3 (daily/weekly/monthly donation chart). Note that the PDF
spells statuses `inprogress` / `canceled`; the project uses `inProgress` /
`cancelled` per the earlier decisions.

## Design direction

- One primary action per role — no wall of competing buttons.
- Do not duplicate the profile block: `DashboardSidebar` already owns the
  avatar / name / role / status spotlight.
- Full-width, calm density: warm ivory / crimson / amber tokens, rounded 2xl
  cards, soft borders, consistent with `DashboardShell`.
- Charts must earn their space: use flow and rhythm visualizations, not plain
  bar charts or percentage donuts.

## Shared welcome band (all roles)

```text
┌──────────────────────────────────────────────────────────────┐
│ GOOD AFTERNOON, ABIR                              [ + New request ] │
│ Welcome back, Abir                                                │
│ Your next act of kindness starts with one clear request.          │
└──────────────────────────────────────────────────────────────┘
```

- Eyebrow: time-aware greeting; `h1`: "Welcome back, {firstName}"; one-line
  contextual subtitle per role.
- Right side CTA: donor → Create request; admin → New request / All users;
  volunteer → All requests.
- Small active/blocked chip reuses the status-badge styling.

## Donor home (`/dashboard`)

```text
┌ Welcome band ────────────────────────────────────────────────┐

┌ Your recent requests                         [ View all → ] ┐
│ DonationRequestsTable, max 3 rows, own requests only        │
└──────────────────────────────────────────────────────────────┘
        [ View my all request ]   ← required by the PDF

┌ Your giving journey ────────────┬── Open requests for you ──┐
│ ● confirmed → ● completed       │ in Dhaka · by blood group │
│ requests where YOU are the donor│ A+ Rahim · Best match     │
│ (donorId = current user)        │ B- Karim · View details    │
└─────────────────────────────────┴────────────────────────────┘
```

### Requirement mapping

| PDF requirement | Implementation |
| --- | --- |
| Welcome message with donor's name | Shared welcome band |
| Max 3 recent own requests in tabular form | `DonationRequestsTable` with `requests.slice(0, 3)` |
| Hide the section when the donor has no requests | Conditional render in the Server Component, not the table's empty card |
| Recipient, location, date, time, blood group, status, donor info | Already in `DonationRequestsTable` |
| Done/Cancel only while `inProgress` | Already in the table's actions dropdown |
| Edit / delete (with confirmation) / view actions | Already in the table |
| "View my all request" button below the table | `getSecondaryPillButtonClass` pill → `/dashboard/my-donation-requests` |

### Relevant extras (both are additions, not PDF requirements)

#### Your giving journey

This is about **donations the user committed to**, not requests the user
created. Those are different sets of data:

- "Your recent requests" (required) = rows where `requesterId = user.id`.
- "Your giving journey" (extra) = rows where `donorId = user.id`. A row enters
  this set only after the user confirms a donation on someone else's details
  page, which writes `donorId`, `donorName` and `donorEmail` from the JWT.

Status meaning on this card:

| Status shown | Meaning for the donor |
| --- | --- |
| `inProgress` | "You confirmed — waiting to complete". Donor name/email are visible to the requester. |
| `done` | "Completed" — the requester marked the donation done. |
| `cancelled` | "Cancelled" — the donation did not happen. |

Layout: a connected-dot timeline of up to 3 most recent pledged donations,
each with recipient name, blood group badge, status and a link to the details
page. Use the existing status colors; this is a small data visualization, not
a chart. Empty state: "You haven't confirmed any donation yet" with a button
to browse open requests.

Data: the existing `/mine` endpoint filters on `requesterId`, so a new
`GET /api/v1/donation-requests/donated` endpoint (query on `donorId`) is needed.

#### Open requests for you (nearby, smart-ranked)

"Nearby" is **location-based matching**, not a geographic radius: the project
only has district and upazila names (`bangladesh-geocode`), no coordinates.
The donor's `district`, `upazila` and `bloodGroup` come from `getSession()`.

Hard filters:
- `getPublicDonationRequests()` — already `pending` only.
- `requesterId !== user.id` — keeps the self-donation rule.
- `recipientDistrict === donorDistrict` (trimmed, lowercased) — any upazila
  inside the donor's district qualifies; upazila is a ranker, not a filter.

Ranking (lower tier first; newest `createdAt` breaks ties):

| Tier | Condition |
| --- | --- |
| 0 | same blood group + same upazila — labelled "Best match" |
| 1 | same blood group + another upazila of the district |
| 2 | different blood group + same upazila |
| 3 | different blood group + another upazila of the district |

Cap: **5** results. Blood group takes priority over distance by decision —
the donor can actually help with those requests.

Display: heading "Open Requests For You" with a subtitle showing the district
and the ranking rule; rows show blood group badge, recipient, upazila/district
and a View link, with a "Best match" pill on tier-0 rows. Empty states: no
saved location → "Update profile" link (the profile must have district, upazila
and blood group); no same-district requests → message-only, with the single
header "Browse all" link.

## Admin & Volunteer home (`/dashboard`)

PDF §4.3 says the volunteer home page is the same as the admin home page, so
both roles get the three stat cards.

```text
┌ Welcome band ────────────────────────────────────────────────┐

┌ Total donors ─┐ ┌ Total funding ─┐ ┌ Total requests ─┐
│ 128      ⤴    │ │ ৳ 84,500   ⤴   │ │ 342        ⤴   │
│ icon + tiny SVG sparkline (8 weeks) — no bars/percent │
└───────────────┘ └────────────────┘ └─────────────────┘

┌ Request flow ribbon ─────────────────────────────────────────┐
│  pending ●━━━ in progress ●━━ done ● ━━ cancelled ●          │
│  band thickness = count; click a stage to filter below       │
└──────────────────────────────────────────────────────────────┘

┌ Request rhythm            [ Daily | Weekly | Monthly ] ┐
│ ▢ ▢ ▢ ▣ ▥ ▢ ▣ ▢ ▥ ▣ ▢ ▣ ▢ ▢ ▥ ▣ ▢ ▣ ▢ ▢ ▢ ▣ ▥       │
│ calendar-style heatmap of requests created                │
│ legend: Less ▢▢▢▣▣▥ More                                 │
└────────────────────────────────────────────────────────────┘

┌ Blood group demand ────────┬── Needs attention ────────────┐
│ 8 glowing orbs sized by    │ A+ Rahim · pending · Review   │
│ pending demand per group   │ O- Nasim · in progress ·View  │
└────────────────────────────┴───────────────────────────────┘
```

### Requirement mapping

| PDF requirement | Implementation |
| --- | --- |
| Same welcome section as donor home | Shared welcome band |
| 3 stat cards: total donors, total funding, total requests | Stat tiles with icon, count, title and a small SVG sparkline |
| Charts / graphs for quick data visualization | Request flow ribbon + request rhythm heatmap |
| Optional task 3: daily, weekly, monthly donation chart | Segmented Daily / Weekly / Monthly control on the heatmap |
| Volunteer restricted to view + status update | "Needs attention" is read-only with links to the all-requests page; no edit/delete actions on the home page |

### Why these visualizations

- **Request flow ribbon**: Sankey-inspired connected band across the four
  statuses; thickness encodes count. Shows the lifecycle and where requests
  pile up — information a bar chart hides. SVG paths + gradients use the
  existing `--chart-1` … `--chart-5` tokens.
- **Request rhythm heatmap**: calendar-style density grid answering "when do
  requests arrive?", with Daily / Weekly / Monthly bucketing. Compact and
  fresh, and it satisfies the optional task.
- **Blood group demand constellation**: eight soft orbs, one per blood group,
  sized/glowing by pending request count; reuses `BLOOD_GROUPS`.

## Reuse map

| Need | Reuse |
| --- | --- |
| Layout, mobile drawer, profile spotlight | `DashboardShell`, `DashboardSidebar` |
| Typography and pill buttons | `getPrimaryPillButtonClass`, `getSecondaryPillButtonClass`, existing section-header pattern |
| Recent-requests table | `DonationRequestsTable` unchanged |
| Status / blood-group visuals | `DonationStatusBadge`, `BloodGroupBadge`, `BLOOD_GROUPS`, `DONATION_STATUS_FILTERS` |
| Cards, buttons, badges, tables | existing shadcn `components/ui/*` only |
| Data | `getMyDonationRequests`, `getPublicDonationRequests`, `getAllDonationRequests`, `getAllUsers`; new `getDonatedRequests` and `getStats` readers |
| Icons | `lucide-react` (already a project dependency) |

No new chart library, no framer-motion. Subtle motion uses the existing
`tw-animate-css` setup.

## Current implementation vs design

### Donor home — implemented

`components/dashboard/donor/donor-home-view.tsx` is a Server Component with:
the time-aware greeting / "Welcome back, {firstName}" band and New Request CTA;
up to 3 recent own requests via `getMyDonationRequests()` and
`DonationRequestsTable`, hidden when empty; a single PDF-required **"View my all
request"** pill button, right-aligned below the table (no duplicate header
link); and the lower two-card grid. The nearby card keeps only its header
"Browse all" link — its empty state is message-only, with no second button.

The earlier gaps against the corrected design are closed:

1. **Your Giving Journey** now renders `getDonatedRequests()` — rows where
   `donorId = user.id` — with blood group badge, status badge, recipient and a
   details link. `inProgress` rows show "You confirmed — waiting to complete".
   Empty state links to the public requests page.
2. **Open Requests For You** filters to the donor's district, then ranks by
   same blood group first and same upazila second (four tiers, newest as the
   tie-breaker), capped at 5. Tier-0 rows get a "Best match" pill. Heading,
   subtitle and empty-state copy describe the match now.
3. The donor's `district`, `upazila` and `bloodGroup` come from the cached
   `getSession()` call in `app/dashboard/page.tsx`; `DashboardUser` itself is
   unchanged.
4. `GET /api/v1/donation-requests/donated` exists (route before `/:id`) with
   `findDonationRequestsByDonor()` in the model and `getDonatedRequests()` in
   `lib/api/donation-requests.ts`.

### Admin and volunteer home — proposed only

Both still render `DashboardPagePlaceholder`. The three stat cards, flow
ribbon, rhythm heatmap, demand orbs and needs-attention list are not built.
The backend count endpoint (`/stats`) that the volunteer home needs also does
not exist yet.

## Backend additions

1. `GET /api/v1/donation-requests/donated` — **implemented.** Token-guarded,
   returns requests where `donorId = req.user.id`, newest first; declared
   before `/:id` so "donated" is not parsed as an id. Uses
   `findDonationRequestsByDonor()` in the model and `getDonatedRequests()` in
   `lib/api/donation-requests.ts`.
2. `GET /api/v1/stats` — **still to do.** `GET /api/v1/users` is admin-only, but
   the volunteer home also needs the donor count. Guard this one with `verifyStaff` and return
   `{ totalDonors, totalFunding, totalRequests }` from the existing
   `countUsers`, `countDonationRequests` and `totalFunding` model functions,
   plus a `lib/api/stats.ts` reader. This avoids sending a full user list to
   volunteers.

The donor's `district`, `upazila` and `bloodGroup` for "Open requests nearby"
already exist as Better Auth additional fields; read them from `getSession()`
(or a small profile helper) — `DashboardUser` currently maps only id/name/email/
image/role/status. Time buckets and demand counts are derived from `createdAt`
and `bloodGroup` already present in API responses, via `lib/dashboard-metrics.ts`.

## Component split

- `app/dashboard/page.tsx` stays the role router.
- `components/dashboard/{donor,admin,volunteer}/*-home-view.tsx` become Server
  Components that fetch and compute data.
- Visualizations are Server Components by default. Only the Daily/Weekly/Monthly
  control and flow-stage filtering need a thin Client Component wrapper that
  receives precomputed bucket data.

## Responsive rules

- Stat cards: 1 column on mobile → 3 columns at `md`.
- Flow ribbon: horizontal with scroll on mobile; vertical steps below `sm`.
- Heatmap: `overflow-x-auto` with a minimum grid width; hide day labels below `sm`.
- Lower card grid: 1 column mobile → 2 at `lg`.
- Keep the existing full-width `DashboardShell` behavior unchanged.

## Implementation order

1. ~~Backend `GET /api/v1/donation-requests/donated` + donor-view fixes~~ — **done**.
2. Backend `GET /api/v1/stats` + `lib/api/stats.ts`.
3. `lib/dashboard-metrics.ts` (status counts, funding total, time buckets, demand by group).
4. Admin/Volunteer home: stat cards + flow ribbon + rhythm heatmap + demand orbs + needs-attention.
5. Responsive polish, then typecheck and lint.

The optional extras (giving journey, nearby requests, blood-group constellation)
can be dropped for a strictly requirement-only version.
