"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react"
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
import { signIn } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

// Quick test accounts for local development and role-based testing.
const QUICK_ACCOUNTS = [
  {
    role: "Admin",
    email: "admin@gmail.com",
    password: "Admin@10",
    badgeClass:
      "border-rose-500/25 bg-rose-500/12 text-rose-600 dark:text-rose-300",
  },
  {
    role: "Volunteer",
    email: "volunteerru@gmail.com",
    password: "volunteerRU@",
    badgeClass:
      "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300",
  },
  {
    role: "Donor",
    email: "donorshafiq@gmail.com",
    password: "donorShafiq@",
    badgeClass: "border-primary/25 bg-primary/10 text-primary",
  },
] as const

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}

function LoginForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const rawCallback = searchParams.get("callbackURL") || "/dashboard"
  const callbackURL =
    rawCallback.startsWith("/") && !rawCallback.startsWith("//")
      ? rawCallback
      : "/dashboard"

  const reason = searchParams.get("reason")

  useEffect(() => {
    if (reason === "auth-required") {
      toast.warning("Account login required", {
        id: "auth-required",
        description: "Please sign in to access that page.",
      })
    }
  }, [reason])

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingRole, setLoadingRole] = useState<string | null>(null)

  async function loginWith(emailValue: string, passwordValue: string) {
    setIsLoading(true)

    try {
      const { error } = await signIn.email({
        email: emailValue,
        password: passwordValue,
        rememberMe: true,
        callbackURL,
      })

      if (error) {
        toast.error(error.message || "Invalid email or password")
        return
      }

      toast.success("Welcome back!")
      router.push(callbackURL)
      router.refresh()
    } catch (error) {
      console.error("Login failed:", error)
      toast.error("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
      setLoadingRole(null)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await loginWith(email.trim(), password)
  }

  return (
    <div className="space-y-4">
      <Card className="border-border/70 shadow-xl shadow-primary/5">
        <CardHeader className="space-y-4 pb-6 text-center">
          <div className="flex justify-center">
            <Logo />
          </div>
          <div className="space-y-1.5">
            <CardTitle className="text-2xl font-extrabold tracking-tight">
              Welcome back
            </CardTitle>
            <CardDescription>
              Login to continue your blood donation journey.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="pl-9"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  autoComplete="current-password"
                  className="px-9"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full bg-linear-to-br from-rose-600 to-red-500 text-white shadow-lg shadow-rose-500/20 hover:from-rose-500 hover:to-red-400"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
              <ArrowRight className="size-4" />
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            New to RoktoChai?{" "}
            <Link
              href="/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>

      {/* One-click test logins for each role */}
      <div className="space-y-2">
        <p className="text-center text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
          Quick login for testing
        </p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {QUICK_ACCOUNTS.map((account) => (
            <button
              key={account.role}
              type="button"
              disabled={isLoading}
              onClick={() => {
                setLoadingRole(account.role)
                void loginWith(account.email, account.password)
              }}
              className="group flex cursor-pointer flex-col gap-2 rounded-2xl border border-border/70 bg-card/90 p-3 text-left shadow-xs transition-all hover:border-primary/40 hover:bg-secondary/60 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                    account.badgeClass
                  )}
                >
                  {account.role}
                </span>
                {loadingRole === account.role ? (
                  <Loader2 className="size-3.5 animate-spin text-primary" />
                ) : (
                  <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                )}
              </div>
              <span
                className="truncate text-[11px] font-medium text-muted-foreground"
                title={account.email}
              >
                {account.email}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
