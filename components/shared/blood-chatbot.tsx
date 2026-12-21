"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bot,
  MessageCircleHeart,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from "lucide-react"
import ReactMarkdown from "react-markdown"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
const CHAT_STORAGE_KEY = "roktochai_chat_history"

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
]

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the RoktoChai Blood Donation Assistant. Ask me anything about donor eligibility, preparation, the donation process, or aftercare.",
}

export function BloodChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Load saved conversation history from localStorage on mount.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY)
      if (!saved) return
      const parsed = JSON.parse(saved) as ChatMessage[]
      if (Array.isArray(parsed) && parsed.length > 0) {
        setMessages(parsed)
      }
    } catch {
      // Ignore malformed storage data.
    }
  }, [])

  // Persist conversation history whenever messages change.
  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Ignore storage quota errors.
    }
  }, [messages])

  function handleClearHistory() {
    setMessages([INITIAL_MESSAGE])
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY)
    } catch {
      // Ignore storage errors.
    }
  }

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading, isOpen])

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    }

    const history = messages
      .filter((m) => m.id !== "welcome" && m.content.trim().length > 0)
      .map((m) => ({ role: m.role, content: m.content }))

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    const assistantId = `assistant-${Date.now()}`

    try {
      const res = await fetch(`${API_URL}/api/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
      })

      const data = (await res.json()) as {
        success?: boolean
        reply?: string
        data?: { reply?: string }
        message?: string
      }

      const fullReply =
        data.reply ??
        data.data?.reply ??
        (res.ok
          ? "I couldn't generate a response right now. Please try again."
          : data.message ??
            "The AI assistant is currently unavailable. Please try again shortly.")

      // Stream the reply word-by-word for a real-time AI feel.
      setIsLoading(false)
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ])

      const words = fullReply.split(" ")
      for (let i = 0; i < words.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 25))
        const partial = words.slice(0, i + 1).join(" ")
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: partial } : m
          )
        )
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content:
            "Unable to reach the assistant right now. Please check your connection or try again in a moment.",
        },
      ])
    } finally {
      setIsLoading(false)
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
            {messages.length === 1 && !isLoading ? (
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

          {/* Medical disclaimer */}
          <div className="flex items-center gap-2 border-t border-border/60 bg-muted/30 px-4 py-2 text-[11px] text-muted-foreground">
            <ShieldAlert className="size-3.5 shrink-0 text-amber-500" />
            <span>
              General info only. Consult a healthcare professional for medical
              advice.
            </span>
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
              disabled={isLoading}
              className="h-10 rounded-full"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="size-10 shrink-0 cursor-pointer rounded-full"
            >
              <Send className="size-4" />
            </Button>
          </form>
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
