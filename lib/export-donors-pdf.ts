"use client"

// Converts a styled HTML report element into a multi-page A4 PDF and downloads
// it. Libraries are loaded on demand so they never bloat the initial page load.
export async function downloadElementAsPdf(
  element: HTMLElement,
  fileName: string
) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ])

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: "#ffffff",
    useCORS: true,
  })

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
  const margin = 10
  const contentWidth = pdf.internal.pageSize.getWidth() - margin * 2
  const contentHeight = pdf.internal.pageSize.getHeight() - margin * 2
  const pxPerMm = canvas.width / contentWidth
  const sliceHeightPx = Math.floor(contentHeight * pxPerMm)

  // Slice the tall HTML capture into A4-sized pages so long result sets fit.
  for (let y = 0; y < canvas.height; y += sliceHeightPx) {
    const sliceHeight = Math.min(sliceHeightPx, canvas.height - y)
    const slice = document.createElement("canvas")
    slice.width = canvas.width
    slice.height = sliceHeight

    const context = slice.getContext("2d")
    if (!context) throw new Error("Could not create canvas context")
    context.fillStyle = "#ffffff"
    context.fillRect(0, 0, slice.width, slice.height)
    context.drawImage(
      canvas,
      0,
      y,
      canvas.width,
      sliceHeight,
      0,
      0,
      canvas.width,
      sliceHeight
    )

    if (y > 0) pdf.addPage()
    pdf.addImage(
      slice.toDataURL("image/jpeg", 0.92),
      "JPEG",
      margin,
      margin,
      contentWidth,
      sliceHeight / pxPerMm
    )
  }

  pdf.save(fileName)
}
