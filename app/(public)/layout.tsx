import { Footer } from "@/components/home/footer"
import { Navbar } from "@/components/navbar"
import { BloodChatbot } from "@/components/shared/blood-chatbot"

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
      <BloodChatbot />
    </div>
  )
}
