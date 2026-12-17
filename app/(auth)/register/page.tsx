"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowRight, MapPin, User } from "lucide-react"
import { toast } from "sonner"

import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { signUp } from "@/lib/auth-client"

const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [bloodGroup, setBloodGroup] = useState<string>("A+")
  const [district, setDistrict] = useState("")
  const [upazila, setUpazila] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    setIsLoading(true)

    try {
      const { error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        bloodGroup,
        district: district.trim(),
        upazila: upazila.trim(),
        callbackURL: "/dashboard",
      })

      if (error) {
        toast.error(error.message || "Could not create your account")
        return
      }

      toast.success("Your account is ready")
      router.push("/dashboard")
      router.refresh()
    } catch (error) {
      console.error("Sign up failed:", error)
      toast.error("Sign up failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border/70 shadow-xl shadow-primary/5">
      <CardHeader className="space-y-4 pb-6 text-center">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="space-y-1.5">
          <CardTitle className="text-2xl font-extrabold tracking-tight">
            Join RoktoChai
          </CardTitle>
          <CardDescription>
            Register as a donor and start making a difference.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="name"
                placeholder="Your name"
                autoComplete="name"
                className="pl-9"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm-password">Confirm password</Label>
              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="blood-group">Blood group</Label>
            <select
              id="blood-group"
              value={bloodGroup}
              onChange={(event) => setBloodGroup(event.target.value)}
              className="flex h-9 w-full items-center justify-between rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="district">District</Label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="district"
                  placeholder="e.g. Dhaka"
                  className="pl-9"
                  value={district}
                  onChange={(event) => setDistrict(event.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="upazila">Upazila</Label>
              <Input
                id="upazila"
                placeholder="e.g. Dhanmondi"
                value={upazila}
                onChange={(event) => setUpazila(event.target.value)}
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full rounded-full bg-linear-to-br from-rose-600 to-red-500 text-white shadow-lg shadow-rose-500/20 hover:from-rose-500 hover:to-red-400"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Create account"}
            <ArrowRight className="size-4" />
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already a member?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
