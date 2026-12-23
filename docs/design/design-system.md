# RoktoChai design system — final

Status: complete. This file records design decisions so the UI stays consistent
across pages. No design is copied from fixmate or any external template.

## Visual direction

Warm, calm and humane — a blood-donation product should feel caring rather than
clinical. Rounded surfaces, generous spacing, soft shadows and a single vivid
accent keep the interface premium without becoming noisy.

## Colour palette

Defined as shadcn/Tailwind CSS variables in `app/globals.css`, so every component
uses the same tokens in light and dark mode.

| Token | Light (OKLCH) | Dark (OKLCH) | Role |
| --- | --- | --- | --- |
| `background` | `0.99 0.002 30` | `0.175 0.025 25` | Warm ivory / deep plum-charcoal |
| `foreground` | `0.2 0.02 25` | `0.96 0.008 30` | Main text |
| `primary` | `0.55 0.19 22` | `0.68 0.2 25` | Crimson / lifted coral |
| `primary-foreground` | `0.99 0.005 30` | `0.18 0.03 25` | Text on primary |
| `secondary` | `0.965 0.006 30` | `0.27 0.035 25` | Soft blush surfaces |
| `accent` | `0.955 0.012 30` | `0.29 0.045 45` | Warm amber highlight |
| `muted-foreground` | `0.5 0.02 25` | `0.72 0.03 30` | Secondary text |
| `border` | `0.91 0.006 30` | white / 12% | Hairline borders |

Supporting brand gradient: `from-rose-600 via-red-500 to-amber-400` — used in the
logo mark and primary call-to-action buttons. Radius token is `0.85rem`, giving
softer cards and inputs than the starter default.

## Typography

- Fonts: `Geist` for UI text, `Geist Mono` for code-like details (configured in
  `app/layout.tsx`).
- Headings: extrabold, tight tracking (`tracking-tight`).
- Eyebrow labels: small, bold, wide tracking (`tracking-[0.18em]`, uppercase).

## Components and conventions

- shadcn/ui (`base-nova` style) lives in `components/ui/`. Project customizations
  use `@base-ui/react` primitives for `Button`, `Select`, `DropdownMenu`, and
  `AlertDialog`; all interactive primitives enforce `cursor-pointer` and hover
  feedback (`buttonVariants`, `SelectTrigger`, `SelectItem`, menu items).
- A base rule in `app/globals.css` sets `cursor: pointer` on `a`, enabled
  `button`, `summary`, enabled `select`, and `[role="button"]` as a safety net.
- Shared presentational pieces live in `components/shared/` (`Logo`,
  `ThemeToggle`, `BloodGroupBadge`, `DonationStatusBadge`, `PaginationControls`,
  `SectionContainer`, `SectionHeading`, `BloodChatbot`).
- Feature components live in their own folders: `components/navbar.tsx`,
  `components/home/`, `components/public/`, `components/funding/`, and
  `components/dashboard/`.
- Shared types live in `types/index.ts`; domain constants in `lib/constants.ts`;
  pill-button recipes in `lib/styles.ts`; navigation constants in
  `lib/navigation.ts`; server-only readers in `lib/api/*` and mutations in
  `lib/action/*`.

## Interaction & feedback

- **Hover:** Buttons, pill links, icon buttons, sidebar links, table rows, and
  interactive cards all have visible hover states (border tint, background,
  shadow, or icon/chevron shift) with `transition` utilities.
- **Focus:** Visible focus rings via `focus-visible:border-ring` and
  `focus-visible:ring-3 focus-visible:ring-ring/50`.
- **Loading:** Each route has a dedicated leaf `loading.tsx` skeleton matched to
  its own content. No ancestor `loading.tsx` wraps another route's loader.
- **Empty states:** Dashed cards with a short explanation and, where useful, a
  single CTA.
- **Motion:** CSS transitions and `tw-animate-css` only; `framer-motion` is not
  installed.
