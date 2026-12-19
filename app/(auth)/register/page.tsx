"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowRight, ImagePlus, Loader2, MapPin, User } from "lucide-react"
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
import { getDistricts, getUpazilasByDistrict } from "@/lib/api/locations"
import { signUp } from "@/lib/auth-client"
import { BLOOD_GROUPS } from "@/lib/constants"
import { uploadImage } from "@/lib/uploadImage"

const selectClass =
  "flex h-9 w-full items-center justify-between rounded-lg border border-input bg-transparent px-3 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"

export default function RegisterPage() {
  const router = useRouter()
  const districts = getDistricts()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState("")
  const [avatarName, setAvatarName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [bloodGroup, setBloodGroup] = useState<string>("A+")
  const [district, setDistrict] = useState("")
  const [upazila, setUpazila] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const upazilas = district ? getUpazilasByDistrict(district) : []

  // Only preview locally here. The real ImgBB upload happens on form submit.
  useEffect(() => {
    return () => {
      if (avatarPreview.startsWith("blob:")) URL.revokeObjectURL(avatarPreview)
    }
  }, [avatarPreview])

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    setAvatarName(file.name)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!avatarFile) {
      toast.error("Please upload a profile image")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    setIsLoading(true)

    try {
      let avatarImage: string | undefined

      if (avatarFile) {
        const result = await uploadImage(avatarFile)
        if (!result.success || !result.url) {
          toast.error(
            result.message || "Image upload failed. Try again please!"
          )
          return
        }
        avatarImage = result.url
      }

      const { error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: avatarImage,
        bloodGroup,
        district,
        upazila,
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

          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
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
            <Label htmlFor="avatar">
              Profile Image <span className="text-destructive">*</span>
            </Label>
            <div className="flex items-center gap-3">
              <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-rose-500 to-amber-400 text-xs font-bold text-white">
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Avatar preview"
                    width={48}
                    height={48}
                    unoptimized
                    className="size-full object-cover"
                  />
                ) : (
                  <ImagePlus className="size-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Input
                  id="avatar"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  required
                  className="cursor-pointer"
                />
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {avatarName}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="blood-group">Blood group</Label>
            <select
              id="blood-group"
              value={bloodGroup}
              onChange={(event) => setBloodGroup(event.target.value)}
              className={selectClass}
              required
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
                <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <select
                  id="district"
                  value={district}
                  onChange={(event) => {
                    setDistrict(event.target.value)
                    setUpazila("")
                  }}
                  className={`${selectClass} pl-9`}
                  required
                >
                  <option value="">Select district</option>
                  {districts.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="upazila">Upazila</Label>
              <select
                id="upazila"
                value={upazila}
                onChange={(event) => setUpazila(event.target.value)}
                className={selectClass}
                disabled={!district}
                required
              >
                <option value="">
                  {district ? "Select upazila" : "Select a district first"}
                </option>
                {upazilas.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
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

          <Button
            type="submit"
            className="w-full rounded-full bg-linear-to-br from-rose-600 to-red-500 text-white shadow-lg shadow-rose-500/20 hover:from-rose-500 hover:to-red-400 cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Creating account...
              </>
            ) : (
              <>
                Create account
                <ArrowRight className="size-4" />
              </>
            )}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already a member?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Login
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
