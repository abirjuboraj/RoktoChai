import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
]

function hasSessionCookie(request: NextRequest) {
  return SESSION_COOKIE_NAMES.some((name) =>
    Boolean(request.cookies.get(name)?.value)
  )
}

const ROLE_RULES: { prefix: string; roles: string[] }[] = [
  {
    prefix: "/dashboard/create-donation-request",
    roles: ["donor", "admin", "volunteer"],
  },
  {
    prefix: "/dashboard/my-donation-requests",
    roles: ["donor", "admin", "volunteer"],
  },
  { prefix: "/dashboard/all-users", roles: ["admin"] },
  {
    prefix: "/dashboard/all-blood-donation-request",
    roles: ["admin", "volunteer"],
  },
  { prefix: "/dashboard/edit-donation-request", roles: ["donor", "admin"] },
]

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (!hasSessionCookie(request)) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackURL", `${pathname}${search}`)
    loginUrl.searchParams.set("reason", "auth-required")
    return NextResponse.redirect(loginUrl)
  }

  if (
    (pathname === "/funding/success" || pathname === "/funding/cancel") &&
    !request.nextUrl.searchParams.get("session_id")?.trim()
  ) {
    return NextResponse.redirect(new URL("/unauthorized", request.url))
  }

  const rule = ROLE_RULES.find((r) => pathname.startsWith(r.prefix))
  if (rule) {
    try {
      const res = await fetch(new URL("/api/auth/get-session", request.url), {
        headers: { cookie: request.headers.get("cookie") ?? "" },
      })
      if (res.ok) {
        const data = (await res.json()) as { user?: { role?: string } }
        const role = data?.user?.role
        if (role && !rule.roles.includes(role)) {
          return NextResponse.redirect(new URL("/unauthorized", request.url))
        }
      }
    } catch {
      // Fall back to Server Component role guards if session fetch fails.
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/funding/:path*",
    "/donation-requests/:id+",
  ],
}
