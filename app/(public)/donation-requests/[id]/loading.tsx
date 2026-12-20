// The details page guards the session before rendering anything. The parent
// donation-requests/loading.tsx would otherwise flash its list skeleton for a
// moment when a logged-out visitor is redirected to /login. This nearest
// boundary intentionally renders nothing.
export default function RequestDetailsLoading() {
  return null
}
