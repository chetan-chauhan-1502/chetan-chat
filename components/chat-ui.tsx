"use client"
import Link from "next/link"
import { useState, type ComponentProps, type ElementType, type ReactNode } from "react"
import { Check, CheckCheck, Eye, EyeOff, Inbox, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { UserAvatar } from "./brand"
import { fmt } from "@/lib/mock/data"
import type { Message, User } from "@/lib/types"

export const NotificationBadge = ({ n }: { n: number }) => (n > 0 ? <Badge>{n}</Badge> : null)

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle className="mb-4 pr-8 text-lg font-bold">{title}</DialogTitle>
        <DialogDescription className="sr-only">{title}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  )
}

export const EmptyState = ({ icon: I = Inbox, title, text, children }: { icon?: ElementType; title: string; text: string; children?: ReactNode }) => (
  <div className="grid place-items-center p-10 text-center"><div>
    <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary"><I size={28} /></div>
    <h3 className="font-bold">{title}</h3><p className="mx-auto mt-1 max-w-xs text-sm text-muted-foreground">{text}</p><div className="mt-4">{children}</div>
  </div></div>
)

export const ChatSkeleton = () => (
  <div className="space-y-4 p-4">{[1, 2, 3, 4].map((i) => <div key={i} className="flex gap-3"><Skeleton className="h-11 w-11 rounded-full" /><div className="flex-1 space-y-2 pt-1"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-3 w-2/3" /></div></div>)}</div>
)

export const SearchBar = ({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) => (
  <div className="relative"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="pl-10" /></div>
)

export function Field({ label, error, type = "text", ...p }: ComponentProps<typeof Input> & { label: string; error?: string }) {
  const [show, setShow] = useState(false), pw = type === "password"
  return (
    <div className="space-y-1.5"><Label>{label}</Label>
      <div className="relative"><Input {...p} type={pw && show ? "text" : type} className={`${error ? "border-red-500" : ""} ${pw ? "pr-11" : ""}`} />
        {pw && <button type="button" aria-label="Show or hide password" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
      </div>{error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

export function ChatCard({ u, last, unread, active, typing }: { u: User; last?: Message; unread: number; active: boolean; typing: boolean }) {
  return (
    <Link href={`/app/chats/${u.id}`} className={`flex items-center gap-3 rounded-xl p-3 transition ${active ? "bg-primary/10" : "hover:bg-accent"}`}>
      <UserAvatar u={u} dot />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2"><b className="truncate text-sm">{u.name}</b><span className="shrink-0 text-[11px] text-muted-foreground">{last && fmt(last.at)}</span></div>
        <div className="mt-0.5 flex items-center justify-between gap-2"><p className={`truncate text-xs ${typing ? "text-primary" : "text-muted-foreground"}`}>{typing ? "typing…" : last ? `${last.from === "me" ? "You: " : ""}${last.text}` : "Say hello 👋"}</p><NotificationBadge n={unread} /></div>
      </div>
    </Link>
  )
}

export function MessageBubble({ m }: { m: Message }) {
  const me = m.from === "me", Tick = m.status === "sent" ? Check : CheckCheck
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm shadow-sm sm:max-w-[65%] ${me ? "rounded-br-md bg-gradient-to-br from-brand to-sky text-white" : "rounded-bl-md border bg-card"}`}>
        <p className="whitespace-pre-wrap break-words">{m.text}</p>
        <div className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${me ? "text-white/80" : "text-muted-foreground"}`}>{fmt(m.at)}{me && <Tick size={14} className={m.status === "read" ? "text-white" : "opacity-60"} aria-label={m.status} />}</div>
      </div>
    </div>
  )
}

export const ContactRequestCard = ({ u, sub, children }: { u: User; sub: string; children: ReactNode }) => (
  <div className="flex flex-wrap items-center gap-3 rounded-xl p-3 hover:bg-accent">
    <UserAvatar u={u} dot /><div className="min-w-0 flex-1"><b className="block truncate text-sm">{u.name}</b><span className="block truncate text-xs text-muted-foreground">{sub}</span></div>
    <div className="flex gap-2">{children}</div>
  </div>
)
