"use client"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Lock, MessagesSquare, Plus, Send, Smile, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Logo, UserAvatar } from "./brand"
import { ChatCard, ChatSkeleton, EmptyState, MessageBubble, Modal, SearchBar } from "./chat-ui"
import { EMOJIS, USERS } from "@/lib/mock/data"
import { useApp } from "@/lib/store"
import type { User } from "@/lib/types"

let booted = false

function Welcome() {
  const { requests, unread } = useApp()
  const online = requests.filter((r) => r.status === "accepted" && USERS.find((u) => u.id === r.userId)?.online).length
  const stats: [string, number][] = [["Unread messages", Object.values(unread).reduce((a, b) => a + b, 0)], ["Contacts online", online], ["Pending requests", requests.filter((r) => r.dir === "in" && r.status === "pending").length]]
  return (
    <div className="grid h-full place-items-center overflow-y-auto p-6 text-center"><div className="w-full max-w-lg">
      <div className="flex justify-center"><Logo /></div><h2 className="mt-8 text-2xl font-extrabold">Pick a conversation</h2><p className="mt-1 text-sm text-muted-foreground">Choose a chat from the list or start a new one.</p>
      <div className="mt-6 grid grid-cols-3 gap-3">{stats.map(([l, n]) => <div key={l} className="rounded-2xl border bg-card p-4 shadow-sm"><b className="text-3xl text-primary">{n}</b><p className="mt-1 text-xs text-muted-foreground">{l}</p></div>)}</div>
      <Button asChild className="mt-6"><Link href="/app/requests"><UserPlus size={16} />Manage contact requests</Link></Button>
    </div></div>
  )
}

function ChatWindow({ u }: { u: User }) {
  const { messages, typing, sendMessage, markRead } = useApp()
  const [text, setText] = useState(""), [emoji, setEmoji] = useState(false), [info, setInfo] = useState(false)
  const end = useRef<HTMLDivElement>(null), msgs = messages[u.id] ?? []
  useEffect(() => { markRead(u.id) }, [u.id, msgs.length]) // eslint-disable-line
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }) }, [msgs.length, typing[u.id]])
  const send = (e: React.FormEvent) => { e.preventDefault(); sendMessage(u.id, text); setText(""); setEmoji(false) }
  return (
    <>
      <header className="flex items-center gap-3 border-b bg-card px-3 py-3 md:px-5">
        <Link href="/app/chats" className="rounded-lg p-1.5 md:hidden" aria-label="Back"><ArrowLeft size={20} /></Link>
        <button onClick={() => setInfo(true)} className="flex min-w-0 items-center gap-3 text-left"><UserAvatar u={u} dot /><div className="min-w-0"><b className="block truncate text-sm">{u.name}</b><span className={`text-xs ${typing[u.id] ? "text-primary" : u.online ? "text-ok" : "text-muted-foreground"}`}>{typing[u.id] ? "typing…" : u.online ? "Online" : "Offline"}</span></div></button>
      </header>
      <div className="scroll flex-1 space-y-2 overflow-y-auto bg-background p-3 md:p-5">
        <p className="mx-auto w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] text-primary"><Lock size={10} className="mr-1 inline" />Messages are stored permanently</p>
        {msgs.map((m) => <MessageBubble key={m.id} m={m} />)}
        {typing[u.id] && <div className="w-fit rounded-2xl rounded-bl-md border bg-card px-4 py-3"><span className="flex gap-1">{[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.15}s` }} />)}</span></div>}
        <div ref={end} />
      </div>
      <form onSubmit={send} className="relative flex items-center gap-2 border-t bg-card p-3">
        {emoji && <div className="absolute bottom-16 left-3 grid w-64 grid-cols-5 gap-1 rounded-2xl border bg-card p-2 shadow-xl">{EMOJIS.map((x) => <button type="button" key={x} onClick={() => setText((t) => t + x)} className="rounded-lg p-1.5 text-xl hover:bg-accent">{x}</button>)}</div>}
        <Button type="button" variant="ghost" size="icon" aria-label="Emoji" onClick={() => setEmoji(!emoji)}><Smile size={20} /></Button>
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" />
        <Button disabled={!text.trim()} size="icon" aria-label="Send"><Send size={18} /></Button>
      </form>
      {info && <Modal title="Profile" onClose={() => setInfo(false)}><div className="text-center"><div className="flex justify-center"><UserAvatar u={u} size={88} dot /></div><h4 className="mt-3 text-lg font-bold">{u.name}</h4><p className="text-sm text-muted-foreground">{u.about}</p>
        <dl className="mt-4 space-y-2 text-left text-sm">{([["Email", u.email], ["Mobile", u.phone], ["Status", u.online ? "Online" : "Offline"]] as const).map(([k, v]) => <div key={k} className="flex justify-between"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}</dl></div></Modal>}
    </>
  )
}

export function ChatsView({ id }: { id?: number }) {
  const { requests, messages, unread, typing, isConnected, setNewOpen } = useApp()
  const [q, setQ] = useState(""), [loading, setLoading] = useState(!booted)
  useEffect(() => { const t = setTimeout(() => { booted = true; setLoading(false) }, 500); return () => clearTimeout(t) }, [])
  const list = requests.filter((r) => r.status === "accepted").map((r) => USERS.find((u) => u.id === r.userId)!).map((u) => ({ u, last: (messages[u.id] ?? []).slice(-1)[0] }))
    .filter((x) => x.u.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => +new Date(b.last?.at ?? 0) - +new Date(a.last?.at ?? 0))
  const sel = USERS.find((u) => u.id === id)
  return (
    <div className="flex h-full">
      <section className={`${id ? "hidden md:flex" : "flex"} w-full shrink-0 flex-col border-r bg-card md:w-80 lg:w-96`}>
        <div className="space-y-3 p-4"><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold">Chats</h2><Button size="sm" onClick={() => setNewOpen(true)}><Plus size={16} />New</Button></div><SearchBar value={q} onChange={setQ} placeholder="Search conversations" /></div>
        <div className="scroll flex-1 overflow-y-auto px-2 pb-2">
          {loading ? <ChatSkeleton /> : list.length ? list.map(({ u, last }) => <ChatCard key={u.id} u={u} last={last} unread={unread[u.id] ?? 0} typing={!!typing[u.id]} active={u.id === id} />)
            : <EmptyState icon={MessagesSquare} title="No conversations found" text="Accepted contacts appear here.">{!q && <Button asChild><Link href="/app/requests">Find people</Link></Button>}</EmptyState>}
        </div>
      </section>
      <section className={`${id ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col`}>
        {!sel ? <Welcome /> : isConnected(sel.id) ? <ChatWindow u={sel} key={sel.id} /> :
          <EmptyState icon={Lock} title="Chat request required" text={`You and ${sel.name} can message each other once the request is accepted.`}><Button asChild><Link href="/app/requests">Go to requests</Link></Button></EmptyState>}
      </section>
    </div>
  )
}
