"use client"
import Link from "next/link"
import { useState } from "react"
import { UserPlus, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ContactRequestCard, EmptyState, SearchBar } from "./chat-ui"
import { USERS } from "@/lib/mock/data"
import { useApp } from "@/lib/store"
import type { ChatRequest, User } from "@/lib/types"

type Tab = "discover" | "received" | "sent" | "accepted"
export function RequestsView({ contacts }: { contacts?: boolean }) {
  const { requests, sendRequest, respond } = useApp()
  const [tab, setTab] = useState<Tab>(contacts ? "accepted" : "discover"), [q, setQ] = useState("")
  const by = (dir: ChatRequest["dir"] | null, st: ChatRequest["status"]) => requests.filter((r) => r.status === st && (!dir || r.dir === dir)).map((r) => USERS.find((u) => u.id === r.userId)!)
  const known = new Set(requests.filter((r) => r.status !== "rejected").map((r) => r.userId))
  const match = (u: User) => [u.name, u.email, u.phone].join(" ").toLowerCase().includes(q.toLowerCase().trim())
  const lists: Record<Tab, User[]> = { discover: USERS.filter((u) => !known.has(u.id) && match(u)), received: by("in", "pending"), sent: by("out", "pending"), accepted: by(null, "accepted") }
  const tabs: [Tab, string][] = [["discover", "Find people"], ["received", "Received"], ["sent", "Sent"], ["accepted", "Accepted"]]
  const rows = lists[tab]
  return (
    <div className="scroll h-full overflow-y-auto p-4 md:p-8"><div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-extrabold">{contacts ? "Contacts" : "Contact requests"}</h1>
      <p className="mb-5 text-sm text-muted-foreground">Messaging unlocks when the other person accepts your request.</p>
      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="mb-4">
        <TabsList>{tabs.filter(([k]) => !contacts || k === "accepted").map(([k, l]) => <TabsTrigger key={k} value={k}>{l}{k !== "discover" && <span className="rounded-full bg-primary/10 px-1.5 text-xs">{lists[k].length}</span>}</TabsTrigger>)}</TabsList>
      </Tabs>
      {tab === "discover" && <div className="mb-4"><SearchBar value={q} onChange={setQ} placeholder="Search by name, email or mobile number" /></div>}
      <div className="rounded-2xl border bg-card p-2 shadow-sm">
        {rows.length === 0 ? <EmptyState icon={Users} title="Nothing here yet" text={tab === "discover" ? "No registered users match your search." : "New activity will show up here."} /> :
          rows.map((u) => (
            <ContactRequestCard key={u.id} u={u} sub={tab === "discover" ? u.phone : u.email}>
              {tab === "discover" && <Button size="sm" onClick={() => sendRequest(u.id)}><UserPlus size={15} />Send request</Button>}
              {tab === "received" && <><Button size="sm" onClick={() => respond(u.id, true)}>Accept</Button><Button size="sm" variant="outline" onClick={() => respond(u.id, false)}>Reject</Button></>}
              {tab === "sent" && <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Pending</span>}
              {tab === "accepted" && <Button size="sm" asChild><Link href={`/app/chats/${u.id}`}>Message</Link></Button>}
            </ContactRequestCard>))}
      </div>
    </div></div>
  )
}
