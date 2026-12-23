// All shared TypeScript types for the frontend live in this single file.
// Components import them with `import type { ... } from "@/types"`.

export type UserRole = "admin" | "donor" | "volunteer"

export type UserStatus = "active" | "blocked"

export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"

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

export type DashboardUser = {
  id: string
  name: string
  email: string
  image?: string | null
  role: UserRole
  status: UserStatus
}

export type UserProfile = DashboardUser & {
  bloodGroup?: BloodGroup | "" | null
  district?: string | null
  upazila?: string | null
}

export type UpdateProfilePayload = {
  name: string
  image?: string
  bloodGroup?: BloodGroup | ""
  district?: string
  upazila?: string
}

export type DashboardNavIcon =
  | "home"
  | "profile"
  | "my-requests"
  | "create-request"
  | "funding"
  | "all-users"
  | "all-requests"

export type DashboardNavItem = {
  label: string
  href: string
  icon: DashboardNavIcon
  roles: UserRole[]
}

export type DonationStatus = "pending" | "inProgress" | "done" | "cancelled"

export type DonationStatusFilter = "all" | DonationStatus

export type DonationRequest = {
  _id: string
  requesterId: string
  requesterName: string
  requesterEmail: string
  recipientName: string
  recipientDistrict: string
  recipientUpazila: string
  hospitalName: string
  fullAddressLine: string
  bloodGroup: BloodGroup
  donationDate: string
  donationTime: string
  requestMessage: string
  donationStatus: DonationStatus
  donorId: string | null
  donorName: string | null
  donorEmail: string | null
  createdAt: string
  updatedAt: string
}

export type CreateDonationRequestPayload = {
  requesterName: string
  requesterEmail: string
  recipientName: string
  recipientDistrict: string
  recipientUpazila: string
  hospitalName: string
  fullAddressLine: string
  bloodGroup: BloodGroup
  donationDate: string
  donationTime: string
  requestMessage: string
  donationStatus: "pending"
}

export type DonationRequestFormValues = Omit<
  CreateDonationRequestPayload,
  "requesterName" | "requesterEmail" | "donationStatus"
>

export type UpdateDonationRequestPayload = DonationRequestFormValues

export type ApiActionResult = {
  success: boolean
  message: string
}

// A row in the dedicated `fundings` collection (Stripe-verified payments).
export type FundingRecord = {
  _id: string
  userId: string
  userName: string
  userEmail: string
  amount: number
  currency: string
  stripeSessionId: string
  transactionId: string
  paymentStatus: "pending" | "paid"
  paidAt: string | null
  createdAt: string
  updatedAt: string
}

export type FundingCheckoutResult = {
  success: boolean
  message: string
  url?: string
  sessionId?: string
}

export type FundingVerificationResult = {
  paid: boolean
  funding: FundingRecord | null
  status?: string
  message?: string
}

export type DashboardChartBucket = {
  label: string
  count: number
}

export type DashboardChartData = {
  daily: DashboardChartBucket[]
  weekly: DashboardChartBucket[]
  monthly: DashboardChartBucket[]
}

export type DashboardStatusCounts = {
  pending: number
  inProgress: number
  done: number
  cancelled: number
}

// One compact payload for the admin/volunteer dashboard home.
export type DashboardOverview = {
  totalDonors: number
  totalFunding: number
  totalRequests: number
  statusCounts: DashboardStatusCounts
  charts: DashboardChartData
}

// Result-page guard: only a real, JWT-owned funding Checkout Session passes.
export type FundingCheckoutStatus = {
  exists: boolean
  owned: boolean
  isFundingSession: boolean
  paymentStatus: string | null
}

export type SectionContainerProps = {
  id?: string
  children: React.ReactNode
  className?: string
  innerClassName?: string
}

export type SectionHeadingProps = {
  eyebrow?: string
  title: string
  highlight?: string
  description?: string
  align?: "left" | "center"
  as?: "h1" | "h2"
  className?: string
}

export type HeroHighlight = {
  value: string
  label: string
}

export type BloodGroupCompatibility = {
  group: BloodGroup
  label: string
}
