"use client"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import {
  Droplet,
  Loader2,
  Lock,
  Mail,
  Pencil,
  Save,
  User,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { BloodGroupBadge } from "@/components/shared/blood-group-badge"
import { LocationSelectFields } from "@/components/shared/location-select-fields"
import { Badge } from "@/components/ui/badge"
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
import { updateMyProfile } from "@/lib/action/users"
import { authClient } from "@/lib/auth-client"
import { BLOOD_GROUPS } from "@/lib/constants"
import { getPrimaryPillButtonClass, SELECT_FIELD_CLASS } from "@/lib/styles"
import { uploadImage } from "@/lib/uploadImage"
import type {
  BloodGroup,
  UpdateProfilePayload,
  UserProfile,
} from "@/types"

export function ProfileClient({ user }: { user: UserProfile }) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [name, setName] = useState(user.name)
  const [image, setImage] = useState(user.image ?? "")
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | "">(
    user.bloodGroup ?? ""
  )
  const [district, setDistrict] = useState(user.district ?? "")
  const [upazila, setUpazila] = useState(user.upazila ?? "")

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview)
    }
    setAvatarFile(file)
    setAvatarPreview(file ? URL.createObjectURL(file) : null)
  }

  function handleCancelEdit() {
    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    setName(user.name)
    setImage(user.image ?? "")
    setAvatarFile(null)
    setAvatarPreview(null)
    setBloodGroup(user.bloodGroup ?? "")
    setDistrict(user.district ?? "")
    setUpazila(user.upazila ?? "")
    setIsEditing(false)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isEditing) return

    if (!name.trim()) {
      toast.error("Name cannot be empty.")
      return
    }

    setIsSaving(true)
    try {
      let nextImageUrl = image.trim()

      if (avatarFile) {
        const uploaded = await uploadImage(avatarFile)
        if (!uploaded.success || !uploaded.url) {
          toast.error(uploaded.message ?? "Could not upload profile image.")
          return
        }
        nextImageUrl = uploaded.url
        setImage(uploaded.url)
      }

      // Only send fields that have a value. The backend rejects empty strings,
      // and omitting `image` keeps the existing avatar when the user picks none.
      const payload: UpdateProfilePayload = { name: name.trim() }
      if (nextImageUrl) payload.image = nextImageUrl
      if (bloodGroup) payload.bloodGroup = bloodGroup
      if (district) payload.district = district
      if (upazila) payload.upazila = upazila

      const result = await updateMyProfile(payload)

      if (!result.success) {
        toast.error(result.message)
        return
      }

      // The Express API writes straight to MongoDB, but the navbar and sidebar
      // read the avatar from Better Auth's cached session. Updating through the
      // auth client refreshes that cache and broadcasts the change to them.
      const sessionUpdate = await authClient.updateUser({
        name: name.trim(),
        ...(nextImageUrl ? { image: nextImageUrl } : {}),
        ...(bloodGroup ? { bloodGroup } : {}),
        ...(district ? { district } : {}),
        ...(upazila ? { upazila } : {}),
      })
      if (sessionUpdate.error) {
        toast.error("Profile saved, but please sign in again to refresh your profile image.")
      } else {
        toast.success(result.message)
      }

      setAvatarFile(null)
      setAvatarPreview(null)
      setIsEditing(false)
      router.refresh()
    } catch {
      toast.error("Could not update profile")
    } finally {
      setIsSaving(false)
    }
  }

  const initial = name.trim().charAt(0).toUpperCase() || "U"

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-bold tracking-[0.16em] text-primary uppercase">
            Account Profile
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            My Profile
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            View and update your personal details, blood group, and location.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="capitalize">
            {user.role}
          </Badge>
          <Badge
            variant="outline"
            className={
              user.status === "active"
                ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 capitalize dark:text-emerald-300"
                : "border-rose-500/30 bg-rose-500/12 text-rose-700 capitalize dark:text-rose-300"
            }
          >
            {user.status}
          </Badge>
        </div>
      </div>

      {/* Profile form card */}
      <Card className="mx-auto max-w-3xl border-border/75 bg-card/90 shadow-xs">
        <form onSubmit={handleSubmit}>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-5">
            <div className="flex items-center gap-4">
              <div className="relative">
                {avatarPreview || image.trim() ? (
                  <img
                    src={avatarPreview ?? image.trim()}
                    alt={name}
                    className="size-14 rounded-full border border-border/70 object-cover"
                  />
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-lg font-bold text-primary">
                    {initial}
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  disabled={!isEditing || isSaving}
                  className="hidden"
                  aria-label="Upload profile image"
                />

                {isEditing ? (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Change profile image"
                    className="absolute -right-1 -bottom-1 flex size-6 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground shadow-xs transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Pencil className="size-3" />
                  </button>
                ) : null}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-bold">{name}</CardTitle>
                  {bloodGroup ? (
                    <BloodGroupBadge bloodGroup={bloodGroup} size="sm" />
                  ) : null}
                </div>
                <CardDescription>{user.email}</CardDescription>
              </div>
            </div>

            {/* Edit / Save / Cancel buttons on top of the form */}
            <div className="flex items-center gap-2">
              {!isEditing ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                  className="cursor-pointer rounded-full px-5"
                >
                  <Pencil className="size-4" />
                  Edit
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={isSaving}
                    onClick={handleCancelEdit}
                    className="cursor-pointer rounded-full"
                  >
                    <X className="size-4" />
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSaving}
                    className={getPrimaryPillButtonClass(
                      "default",
                      "h-9 cursor-pointer px-5 text-sm font-semibold"
                    )}
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="size-4" />
                        Save
                      </>
                    )}
                  </Button>
                </>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-5 pt-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="profile-name">Full Name</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="profile-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing || isSaving}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              {/* Email (never editable) */}
              <div className="space-y-2">
                <Label htmlFor="profile-email">
                  Email Address{" "}
                  <span className="inline-flex items-center gap-1 text-xs font-normal text-muted-foreground">
                    <Lock className="size-3" />
                  </span>
                </Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="profile-email"
                    type="email"
                    value={user.email}
                    disabled
                    readOnly
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Blood Group */}
              <div className="space-y-2">
                <Label htmlFor="profile-blood-group">Blood Group</Label>
                <div className="relative">
                  <Droplet className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <select
                    id="profile-blood-group"
                    value={bloodGroup}
                    onChange={(e) =>
                      setBloodGroup(e.target.value as BloodGroup | "")
                    }
                    disabled={!isEditing || isSaving}
                    className={`${SELECT_FIELD_CLASS} pl-9`}
                  >
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* District & Upazila */}
            <LocationSelectFields
              district={district}
              upazila={upazila}
              onDistrictChange={setDistrict}
              onUpazilaChange={setUpazila}
              disabled={!isEditing || isSaving}
            />
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
