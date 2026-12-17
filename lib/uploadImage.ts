"use server"

// Server action for ImgBB uploads, following fixmate's single-place API pattern.
// The API key stays on the server; only the returned image URL reaches the client.
export async function uploadImage(file: File) {
  try {
    const apiKey = process.env.IMGBB_API_KEY

    if (!apiKey) {
      throw new Error("ImgBB API key is missing")
    }

    const formData = new FormData()
    formData.append("image", file)

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    })

    const result = await res.json()

    if (!res.ok || !result.success) {
      throw new Error("Image upload failed")
    }

    return {
      success: true,
      url: result.data.url as string,
    }
  } catch (error) {
    console.error("ImgBB upload error:", error)

    return {
      success: false,
      url: null,
      message:
        error instanceof Error ? error.message : "Image upload failed",
    }
  }
}
