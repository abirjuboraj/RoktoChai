import type { ApiActionResult, CreateDonationRequestPayload } from "@/types"

// Boilerplate client API function for creating a blood donation request.
// Once the Express endpoint POST /api/v1/donation-requests is ready, replace
// the placeholder return below with a real fetch() call and JWT Bearer token.
export async function createDonationRequest(
  payload: CreateDonationRequestPayload
): Promise<ApiActionResult> {
  try {
    // Example for later server integration:
    // const apiUrl = process.env.NEXT_PUBLIC_API_URL
    // const res = await fetch(`${apiUrl}/api/v1/donation-requests`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${token}`,
    //   },
    //   body: JSON.stringify(payload),
    // })
    // const data = await res.json()
    // if (!res.ok) throw new Error(data.message || "Failed to create request")

    void payload

    return {
      success: true,
      message:
        "Boilerplate submit ready! Connect POST /api/v1/donation-requests to save in MongoDB.",
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not submit donation request",
    }
  }
}
