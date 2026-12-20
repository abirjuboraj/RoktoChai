"use client"

import { useEffect } from "react"
import { toast } from "sonner"

export function RouteNoticeToast({
  type,
  title,
  description,
}: {
  type: "error" | "warning" | "info"
  title: string
  description: string
}) {
  useEffect(() => {
    toast[type](title, { id: `${type}-${title}`, description })
  }, [type, title, description])

  return null
}
