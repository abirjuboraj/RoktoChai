// All shared TypeScript types for the frontend live in this single file.
// Components import them with `import type { ... } from "@/types"`.

export type UserRole = "admin" | "donor" | "volunteer"

export type UserStatus = "active" | "blocked"

export type DistrictOption = {
  id: string
  name: string
}

export type NavLink = {
  label: string
  href: string
}

// The signed-in user shape the navbar needs. When Better Auth is added,
// map its session user into this shape before passing it to <Navbar />.
export type NavUser = {
  name: string
  email: string
  image?: string | null
  role: UserRole
}

export type NavbarProps = {
  user?: NavUser | null
  onLogout?: () => void
}
