"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, type ElementType, type ReactNode } from "react"
import { LayoutDashboard, LogOut, MessagesSquare, Plus, Settings as Cog, UserPlus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo, UserAvatar } from "./brand"
import { Modal } from "./chat-ui"
import { USERS } from "@/lib/mock/data"
import { useApp } from "@/lib/store"

const NAV: [string, string, ElementType][] = [["/app", "Dashboard", LayoutDashboard], ["/app/chats", "My Chats", MessagesSquare]]
const NAV2: [string, string, ElementType][] = [["/app/requests", "Contact Requests", UserPlus], ["/app/contacts", "Contacts", Users], ["/app/settings", "Settings", Cog]]

function Sidebar() {
  const { user, logout, setNewOpen, requests } = useApp(), path = usePathname()
  const pending = requests.filter((r) => r.dir === "in" && r.status === "pending").length
  const active = (to: string) => (to === "/app" ? path === "/app" : path.startsWith(to))
  const cls = (to: string) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition md:justify-center lg:justify-start ${active(to) ? "bg-brand text-white shadow-lg shadow-brand/30" : "text-slate-300 hover:bg-white/10"}`
  const link = ([to, l, I]: [string, string, ElementType]) => (
    <Link key={to} href={to} title={l} className={cls(to)}><I size={18} /><span className="hidden lg:inline">{l}</span>
      {l === "Contact Requests" && pending > 0 && <span className="ml-auto hidden rounded-full bg-sky px-2 text-xs font-bold text-ink lg:inline">{pending}</span>}</Link>
  )
  return (
    <aside className="hidden w-20 shrink-0 flex-col bg-ink p-3 text-white md:flex lg:w-64">
      <div className="mb-6 px-1 pt-2"><div className="hidden lg:block"><Logo /></div><div className="lg:hidden"><Logo small /></div></div>
      <Link href="/app/profile" className="mb-5 flex items-center gap-3 rounded-xl bg-white/5 p-2.5 md:justify-center lg:justify-start"><UserAvatar u={user!} size={38} /><div className="hidden min-w-0 lg:block"><b className="block truncate text-sm">{user!.name}</b><span className="text-xs text-ok">● Online</span></div></Link>
      <nav className="flex-1 space-y-1">
        {NAV.map(link)}
        <button onClick={() => setNewOpen(true)} title="New Chat" className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 md:justify-center lg:justify-start"><Plus size={18} /><span className="hidden lg:inline">New Chat</span></button>
        {NAV2.map(link)}
      </nav>
      <button onClick={logout} title="Logout" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-red-500/20 md:justify-center lg:justify-start"><LogOut size={18} /><span className="hidden lg:inline">Logout</span></button>
    </aside>
  )
}

function BottomNav() {
  const { setNewOpen } = useApp(), path = usePathname()
  const item = (to: string, l: string, I: ElementType, on: boolean) => <Link key={to} href={to} className={`grid flex-1 place-items-center gap-0.5 py-2 text-[10px] font-medium ${on ? "text-primary" : "text-muted-foreground"}`}><I size={20} />{l}</Link>
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-card/95 backdrop-blur md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      {item("/app", "Chats", MessagesSquare, path === "/app" || path === "/app/chats")}
      {item("/app/requests", "Requests", UserPlus, path.startsWith("/app/requests"))}
      <button onClick={() => setNewOpen(true)} aria-label="New chat" className="grid flex-1 place-items-center"><span className="-mt-5 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white shadow-lg shadow-brand/40"><Plus size={22} /></span></button>
      {item("/app/contacts", "Contacts", Users, path.startsWith("/app/contacts"))}
      {item("/app/settings", "Settings", Cog, path.startsWith("/app/settings") || path.startsWith("/app/profile"))}
    </nav>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const { ready, user, newOpen, setNewOpen, requests } = useApp(), router = useRouter(), path = usePathname()
  useEffect(() => { if (ready && !user) router.replace("/login") }, [ready, user, router])
  if (!ready || !user) return (
    <div className="grid h-dvh place-items-center bg-white text-neutral-900">
      <div className="flex flex-col items-center">
        <span className="font-serif text-4xl font-medium italic tracking-tight sm:text-5xl">Chetan-chat</span>
        <div className="mt-10 h-[3px] w-56 overflow-hidden bg-slate-200" role="progressbar" aria-label="Loading Chetan-chat">
          <div className="brand-loading-progress h-full bg-blue-600" />
        </div>
      </div>
    </div>
  )
  const inChat = /^\/app\/chats\/\d+/.test(path)
  const contacts = requests.filter((r) => r.status === "accepted").map((r) => USERS.find((u) => u.id === r.userId)!)
  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className={`min-w-0 flex-1 overflow-hidden ${inChat ? "" : "pb-16 md:pb-0"}`}>{children}</main>
      {!inChat && <BottomNav />}
      {newOpen && (
        <Modal title="New chat" onClose={() => setNewOpen(false)}>
          <p className="mb-3 text-sm text-muted-foreground">You can only message people who accepted your request.</p>
          <div className="space-y-1">{contacts.map((u) => <button key={u.id} onClick={() => { setNewOpen(false); router.push(`/app/chats/${u.id}`) }} className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left hover:bg-accent"><UserAvatar u={u} dot /><span className="text-sm font-semibold">{u.name}</span></button>)}</div>
          <Button variant="outline" className="mt-4 w-full" onClick={() => { setNewOpen(false); router.push("/app/requests") }}><UserPlus size={16} />Find people</Button>
        </Modal>
      )}
    </div>
  )
}
