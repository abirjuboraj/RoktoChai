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

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (!hasSessionCookie(request)) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackURL", `${pathname}${search}`)
    loginUrl.searchParams.set("reason", "auth-required")
    return NextResponse.redirect(loginUrl)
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
