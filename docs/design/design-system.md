# RoktoChai design system

Status: in progress. This file records design decisions so the UI stays consistent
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
| `background` | `0.985 0.006 30` | `0.175 0.025 25` | Warm ivory / deep plum-charcoal |
| `foreground` | `0.23 0.035 25` | `0.96 0.008 30` | Main text |
| `primary` | `0.55 0.19 22` | `0.68 0.2 25` | Crimson / lifted coral |
| `primary-foreground` | `0.99 0.005 30` | `0.18 0.03 25` | Text on primary |
| `secondary` | `0.95 0.018 30` | `0.27 0.035 25` | Soft blush surfaces |
| `accent` | `0.94 0.03 60` | `0.29 0.045 45` | Warm amber highlight |
| `muted-foreground` | `0.52 0.03 25` | `0.72 0.03 30` | Secondary text |
| `border` | `0.9 0.015 30` | white / 12% | Hairline borders |

Supporting brand gradient: `from-rose-600 via-red-500 to-amber-400` — used in the
logo mark and primary call-to-action buttons. Radius token is `0.85rem`, giving
softer cards and inputs than the starter default.

## Typography

- Fonts: `Geist` for UI text, `Geist Mono` for code-like details (already configured).
- Headings: extrabold, tight tracking (`tracking-tight`).
- Eyebrow labels: small, bold, wide tracking (`tracking-[0.25em]`, uppercase).

## Components and conventions

- shadcn/ui (`base-nova` style) is the component library. Components live in
  `components/ui/` and are not hand-edited.
- Shared presentational pieces live in `components/shared/` (`Logo`, `ThemeToggle`, `SectionContainer`, `SectionHeading`, `BloodGroupBadge`).
- Feature components live in their own folders, for example `components/navbar.tsx`, `components/home/`, and `components/dashboard/` (see `docs/design/dashboard.md`).
- Shared types are kept in the single barrel `types/index.ts`.
- Shared domain constants live in `lib/constants.ts` (e.g. `BLOOD_GROUPS`), shared button recipes in `lib/styles.ts`, and navigation constants in `lib/navigation.ts`; future API clients go in `lib/api/*`, one file per concern (the fixmate pattern).
- Motion currently uses Tailwind/CSS transition utilities and `tw-animate-css`.
  `framer-motion` is not installed yet; add it only when a section benefits from it.
