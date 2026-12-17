# Navbar — homepage

Status: implemented. Component: `components/navbar.tsx`. Logo: `components/shared/logo.tsx`.

## PDF requirements covered

Signed out:
- logo
- Donation Requests link
- Login link (rendered as the primary pill button; no duplicate plain link)

Signed in:
- logo
- Donation Requests link
- Funding link
- user avatar with a dropdown containing Dashboard and Logout

## Design decisions

- Sticky header with a translucent blurred background and a hairline gradient
  accent along the top edge.
- The logo is a hand-built SVG: a blood drop with a care cross inside a
  rose-to-amber rounded square, followed by the `RoktoChai` wordmark and a small
  tagline. No image asset is needed.
- Login is a pill-shaped gradient button so the primary action reads clearly.
- The avatar is an initials circle (an image can be supplied through `user.image`).
  Its dropdown uses a native `<details>` element: accessible by keyboard, no extra
  dependency and no click-outside JavaScript needed.
- The active route gets a subtle underline and a soft background.
- A theme toggle button (`components/shared/theme-toggle.tsx`) sits in the navbar
  on all breakpoints and on the auth pages. The old `d` keyboard shortcut was
  removed because it crashed on paste/IME events with an undefined `event.key`.
- Motion is limited to CSS transitions and `tw-animate-css` entry animations, so the
  code stays simple for learning.

## Responsive behaviour

| Width | Behaviour |
| --- | --- |
| Mobile (< 768px) | Logo + hamburger button. Panel opens below the header with the same links and the login button / avatar. |
| Tablet (768px–1024px) | Links shown inline; avatar shows initials only; funding link visible. |
| Desktop (≥ 1024px) | Links inline; avatar also shows the user's first name. |

## Data contract

`Navbar` reads the real Better Auth session through `useSession()`. An explicit
`user` prop still overrides it for previews:

```ts
type NavbarProps = {
  user?: NavUser | null // null/undefined = signed out
  onLogout?: () => void
}
```

`NavUser`, `NavLink` and `NavbarProps` are defined in `types/index.ts`.
Links come from `lib/navigation.ts`. `DEMO_USER` there is only for forcing a preview
of the signed-in state. Logout calls Better Auth's `signOut()` and redirects home.

## Routes used by the navbar

These are provisional until the pages are created:

- `/` home
- `/donation-requests` public requests
- `/login`
- `/funding`
- `/dashboard`

## Not yet done

- Registration link in the navbar (the login and register pages link to each other).
- Search page and the rest of the homepage sections.
- Dashboard route guards.
