"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bot,
  MessageCircleHeart,
  Send,
  ShieldAlert,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react"
import ReactMarkdown from "react-markdown"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
const CHAT_STORAGE_KEY = "roktochai_chat_history"
const LEGACY_CHAT_STORAGE_KEY = "roktochai_chat_history"
const GUEST_STORAGE_KEY = `${CHAT_STORAGE_KEY}:guest`
const MAX_STORED_MESSAGES = 40
const MAX_HISTORY_MESSAGES = 30
const MAX_MESSAGE_CHARS = 4000

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
}

const QUICK_PROMPTS = [
  "Who is eligible to donate blood?",
  "How should I prepare before donating?",
  "What happens during the donation process?",
  "What aftercare should I follow?",
  "Where can I find the FAQs?",
]

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the RoktoChai Blood Donation Assistant. Ask me about donor eligibility, using the site, donating, or funding — or browse the FAQs link in the footer for more answers.",
}

function getChatStorageKey(userId: string | null): string {
  return userId ? `${CHAT_STORAGE_KEY}:${userId}` : GUEST_STORAGE_KEY
}

function newMessageId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`
  return `${prefix}-${random}`
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false
  const message = value as Record<string, unknown>
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.length <= MAX_MESSAGE_CHARS
  )
}

// Keep the greeting plus the newest turns so the model still has enough recent
// context to understand short replies, without growing localStorage forever.
function trimForStorage(list: ChatMessage[]): ChatMessage[] {
  const conversation = list.filter((message) => message.id !== "welcome")
  return [INITIAL_MESSAGE, ...conversation.slice(-(MAX_STORED_MESSAGES - 1))]
}

function readStoredChat(key: string): ChatMessage[] {
  try {
    let raw = localStorage.getItem(key)

    // Migrate the old single-key history into the guest scope once.
    if (!raw && key === GUEST_STORAGE_KEY) {
      raw = localStorage.getItem(LEGACY_CHAT_STORAGE_KEY)
      if (raw) {
        localStorage.setItem(key, raw)
        localStorage.removeItem(LEGACY_CHAT_STORAGE_KEY)
      }
    }

    if (!raw) return [INITIAL_MESSAGE]
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return [INITIAL_MESSAGE]

    const valid = parsed.filter(isChatMessage)
    return valid.length > 0 ? trimForStorage(valid) : [INITIAL_MESSAGE]
  } catch {
    // Ignore malformed or unavailable storage data.
    return [INITIAL_MESSAGE]
  }
}

function writeStoredChat(key: string, list: ChatMessage[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(trimForStorage(list)))
  } catch {
    // Ignore storage quota errors.
  }
}

function clearStoredChat(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Ignore storage errors.
  }
}

// Last-resort answer when even the backend can't be reached. Still gives
// RoktoChai guidance instead of a technical error message.
function getOfflineReply(message: string): string {
  const text = message.toLowerCase()
  if (/faq|frequently asked|help center/.test(text)) {
    return "You can find the FAQs by clicking the **FAQs** link in the footer of any page. It covers registration, donating, donation requests, donor search, funding and roles — or ask me here."
  }
  if (/fund|money|payment|stripe|contribute/.test(text)) {
    return "To give funds on RoktoChai, log in, click **Funding** in the navbar, then click **Give Fund** and complete the payment through Stripe Checkout."
  }
  if (/register|sign up|create account|join/.test(text)) {
    return "Click the **Register** button in the navbar (or **Join as a donor** on the home page) to create your donor account."
  }
  if (/search|find|donor/.test(text)) {
    return "Click **Search Donors** in the home banner, choose a blood group, district and upazila, then click **Search**."
  }
  if (/request|blood|donat/.test(text)) {
    return "Click **Donation Requests** in the navbar to browse pending requests, or use **Create Donation Request** in the dashboard to post one."
  }
  return "I don't have a specific answer for that, but I can help with registration, blood donation requests, donor search, donating, funding, and donation guidance. For more questions, visit the **FAQs** link in the footer or use **Contact Us** on the home page."
}

export function BloodChatbot() {
  const { data: session, isPending, error: sessionError } = useSession()
  const userId = session?.user?.id ?? null
  const storageKey = getChatStorageKey(userId)

  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const previousUserIdRef = useRef<string | null | undefined>(undefined)
  const loadedStorageKeyRef = useRef<string | null>(null)
  const requestIdRef = useRef(0)
  const abortRef = useRef<AbortController | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const busy = isLoading || isStreaming

  function clearWatchdog() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  // Load the conversation for the current account once the session resolves.
  // Switching accounts loads that account's own history; logging out deletes
  // both the signed-in history and the guest fallback so the chat starts clean.
  useEffect(() => {
    if (isPending) return

    const previousUserId = previousUserIdRef.current
    // Only a confirmed sign-out clears history — a failed session fetch must
    // never be mistaken for a logout and delete a signed-in conversation.
    if (
      !sessionError &&
      previousUserId !== undefined &&
      previousUserId !== null &&
      userId === null
    ) {
      abortRef.current?.abort()
      abortRef.current = null
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
      requestIdRef.current += 1
      clearStoredChat(getChatStorageKey(previousUserId))
      clearStoredChat(GUEST_STORAGE_KEY)
      setIsLoading(false)
      setIsStreaming(false)
    }
    if (!sessionError) previousUserIdRef.current = userId

    if (loadedStorageKeyRef.current !== storageKey) {
      loadedStorageKeyRef.current = storageKey
      setMessages(readStoredChat(storageKey))
    }
  }, [isPending, sessionError, userId, storageKey])

  // Persist conversation history so a reload never wipes it.
  useEffect(() => {
    if (loadedStorageKeyRef.current !== storageKey) return
    writeStoredChat(storageKey, messages)
  }, [messages, storageKey])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading, isOpen])

  function handleClearHistory() {
    clearWatchdog()
    abortRef.current?.abort()
    abortRef.current = null
    requestIdRef.current += 1
    setIsLoading(false)
    setIsStreaming(false)
    setMessages([INITIAL_MESSAGE])
    clearStoredChat(storageKey)
  }

  function handleCancel() {
    clearWatchdog()
    abortRef.current?.abort()
    abortRef.current = null
    requestIdRef.current += 1
    setIsLoading(false)
    setIsStreaming(false)
    setMessages((prev) => [
      ...prev,
      {
        id: newMessageId("cancelled"),
        role: "assistant",
        content: "Response cancelled.",
      },
    ])
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || busy) return

    const userMsg: ChatMessage = {
      id: newMessageId("user"),
      role: "user",
      content: trimmed,
    }

    // Send the newest turns so one/two-word replies are interpreted against
    // the assistant's previous question instead of in isolation.
    const history = messages
      .filter(
        (message) =>
          message.id !== "welcome" &&
          !message.id.startsWith("cancelled-") &&
          message.content.trim()
      )
      .slice(-MAX_HISTORY_MESSAGES)
      .map((message) => ({ role: message.role, content: message.content }))

    const requestId = ++requestIdRef.current
    const controller = new AbortController()
    abortRef.current = controller

    // Never leave the typing indicator up forever: if the backend or the
    // network stalls, stop and answer from the built-in RoktoChai knowledge.
    timeoutRef.current = setTimeout(() => {
      if (requestId !== requestIdRef.current) return
      abortRef.current?.abort()
      abortRef.current = null
      timeoutRef.current = null
      requestIdRef.current += 1
      setIsLoading(false)
      setIsStreaming(false)
      setMessages((prev) => [
        ...prev,
        {
          id: newMessageId("fallback"),
          role: "assistant",
          content: getOfflineReply(trimmed),
        },
      ])
    }, 20_000)

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    const assistantId = newMessageId("assistant")

    try {
      const res = await fetch(`${API_URL}/api/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
        signal: controller.signal,
      })

      const data = (await res.json()) as {
        success?: boolean
        reply?: string
        data?: { reply?: string }
        message?: string
      }

      if (requestId !== requestIdRef.current) return
      clearWatchdog()

      const fullReply =
        data.reply ??
        data.data?.reply ??
        (res.ok
          ? getOfflineReply(trimmed)
          : data.message ?? getOfflineReply(trimmed))
      const replyText = fullReply.trim() ? fullReply : getOfflineReply(trimmed)

      // Stream the reply word-by-word for a real-time AI feel.
      setIsLoading(false)
      setIsStreaming(true)
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ])

      const words = replyText.split(" ")
      for (let i = 0; i < words.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 25))
        if (requestId !== requestIdRef.current) return
        const partial = words.slice(0, i + 1).join(" ")
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId ? { ...message, content: partial } : message
          )
        )
      }
    } catch {
      if (requestId !== requestIdRef.current) return
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: getOfflineReply(trimmed),
        },
      ])
    } finally {
      if (requestId === requestIdRef.current) clearWatchdog()
      if (abortRef.current === controller) abortRef.current = null
      if (requestId === requestIdRef.current) {
        setIsLoading(false)
        setIsStreaming(false)
      }
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage(input)
  }

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {/* Chat panel */}
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Blood Donation AI Assistant"
          className="flex h-[520px] max-h-[calc(100vh-6rem)] w-[calc(100vw-2.5rem)] animate-in flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl shadow-primary/15 duration-200 fade-in slide-in-from-bottom-4 sm:w-[390px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-linear-to-r from-rose-600 to-red-500 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
                <Bot className="size-5" />
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-sm font-bold">
                  RoktoChai AI
                  <Sparkles className="size-3.5 text-amber-200" />
                </p>
                <p className="text-[11px] text-white/85">
                  Blood Donation Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {messages.length > 1 ? (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  aria-label="Clear chat history"
                  title="Clear chat history"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <Trash2 className="size-3.5" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm border border-border/70 bg-muted/50 text-foreground"
                  )}
                >
                  {msg.role === "assistant" ? (
                    <div className="space-y-2 [&_li]:ml-4 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:leading-relaxed [&_strong]:font-semibold [&_ul]:space-y-1">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}

            {/* Quick prompts (shown before user sends first message) */}
            {messages.length === 1 && !busy ? (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="cursor-pointer rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 text-left text-xs font-medium text-primary transition hover:bg-primary/15"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {isLoading ? (
              <div className="flex justify-start">
                <div
                  aria-label="Assistant is typing"
                  className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border/70 bg-muted/50 px-4 py-3"
                >
                  <span className="size-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-primary/70" />
                </div>
              </div>
            ) : null}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border/70 bg-background p-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about eligibility, aftercare..."
              disabled={busy}
              className="h-10 rounded-full"
            />
            {busy ? (
              <Button
                type="button"
                variant="destructive"
                onClick={handleCancel}
                aria-label="Cancel response"
                className="h-10 shrink-0 cursor-pointer gap-1.5 rounded-full px-3.5 text-xs font-semibold"
              >
                <Square className="size-3 fill-current" />
                Cancel
              </Button>
            ) : (
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim()}
                aria-label="Send message"
                className="size-10 shrink-0 cursor-pointer rounded-full"
              >
                <Send className="size-4" />
              </Button>
            )}
          </form>

          {/* Medical disclaimer */}
          <div className="flex items-center gap-2 border-t border-border/50 bg-muted/20 px-4 py-2 text-[11px] text-muted-foreground">
            <ShieldAlert className="size-3.5 shrink-0 text-amber-500" />
            <span>
              General info only. Consult a healthcare professional for medical
              advice.
            </span>
          </div>
        </div>
      ) : null}

      {/* Floating launcher button */}
      <Button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        className="h-13 cursor-pointer gap-2.5 rounded-full bg-linear-to-r from-rose-600 to-red-500 px-5 text-sm font-semibold text-white shadow-xl shadow-rose-600/30 transition hover:scale-[1.02] hover:brightness-110"
      >
        {isOpen ? (
          <X className="size-5" />
        ) : (
          <MessageCircleHeart className="size-5" />
        )}
        <span className="hidden sm:inline">Ask AI</span>
      </Button>
    </div>
  )
}
