"use client"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { toast as sonner } from "sonner"
import { ME, MESSAGES, REPLIES, REQUESTS, UNREAD, USERS } from "./mock/data"
import type { ChatRequest, Message, MsgStatus, Profile } from "./types"

type Kind = "ok" | "info" | "err"
interface AppCtx {
  ready: boolean; user: Profile | null; requests: ChatRequest[]; messages: Record<number, Message[]>; unread: Record<number, number>
  typing: Record<number, boolean>; newOpen: boolean; setNewOpen: (v: boolean) => void; toast: (m: string, k?: Kind) => void
  login: (p?: Partial<Profile>) => void; updateUser: (p: Partial<Profile>) => void; logout: () => void; isConnected: (id: number) => boolean
  sendRequest: (id: number) => void; respond: (id: number, accept: boolean) => void; sendMessage: (id: number, text: string) => void; markRead: (id: number) => void
}
const Ctx = createContext<AppCtx>(null as unknown as AppCtx)
export const useApp = () => useContext(Ctx)
function read<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d } catch { return d } }
function write(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [user, setUser] = useState<Profile | null>(null)
  const [requests, setRequests] = useState<ChatRequest[]>(REQUESTS)
  const [messages, setMessages] = useState<Record<number, Message[]>>(MESSAGES) // append-only: nothing ever removes a message
  const [unread, setUnread] = useState(UNREAD)
  const [typing, setTyping] = useState<Record<number, boolean>>({})
  const [newOpen, setNewOpen] = useState(false)

  useEffect(() => {
    const savedUser = read<Profile | null>("cc_user", null)
    setUser(savedUser ? { ...savedUser, img: ME.img } : null)
    setRequests(read("cc_req", REQUESTS))
    setMessages(read("cc_msgs", MESSAGES))
    setReady(true)
  }, [])
  useEffect(() => { if (ready) write("cc_msgs", messages) }, [messages, ready])
  useEffect(() => { if (ready) write("cc_req", requests) }, [requests, ready])

  const toast = (m: string, k: Kind = "ok") => (k === "ok" ? sonner.success(m) : k === "err" ? sonner.error(m) : sonner.info(m))
  const login = (p: Partial<Profile> = {}) => { const nu = { ...ME, ...p }; setUser(nu); write("cc_user", nu) }
  const updateUser = (p: Partial<Profile>) => { if (!user) return; const nu = { ...user, ...p }; setUser(nu); write("cc_user", nu) }
  const logout = () => { setUser(null); try { localStorage.removeItem("cc_user") } catch {} }
  const isConnected = (id: number) => requests.some((r) => r.userId === id && r.status === "accepted")
  const nameOf = (id: number) => USERS.find((u) => u.id === id)?.name

  const sendRequest = (id: number) => {
    setRequests((r) => [...r.filter((x) => x.userId !== id), { userId: id, dir: "out", status: "pending" }])
    toast(`Request sent to ${nameOf(id)}`)
    setTimeout(() => { // MOCK: recipient accepts after a few seconds
      setRequests((r) => r.map((x) => (x.userId === id && x.dir === "out" && x.status === "pending" ? { ...x, status: "accepted" } : x)))
      toast(`${nameOf(id)} accepted your request`)
    }, 6000)
  }
  const respond = (id: number, accept: boolean) => {
    setRequests((r) => r.map((x) => (x.userId === id && x.status === "pending" ? { ...x, status: accept ? "accepted" : "rejected" } : x)))
    accept ? toast(`You can now chat with ${nameOf(id)}`) : toast("Request rejected", "info")
  }
  const patch = (id: number, mid: number, status: MsgStatus) => setMessages((M) => ({ ...M, [id]: (M[id] ?? []).map((x) => (x.id === mid ? { ...x, status } : x)) }))
  const sendMessage = (id: number, text: string) => {
    if (!isConnected(id) || !text.trim()) return
    const mid = Date.now()
    setMessages((M) => ({ ...M, [id]: [...(M[id] ?? []), { id: mid, from: "me", text: text.trim(), at: new Date().toISOString(), status: "sent" }] }))
    setTimeout(() => patch(id, mid, "delivered"), 700)
    if (USERS.find((u) => u.id === id)?.online) { // MOCK: simulated read receipt, typing and reply
      setTimeout(() => patch(id, mid, "read"), 1800)
      setTimeout(() => setTyping((t) => ({ ...t, [id]: true })), 2300)
      setTimeout(() => {
        setTyping((t) => ({ ...t, [id]: false }))
        setMessages((M) => ({ ...M, [id]: [...(M[id] ?? []), { id: mid + 1, from: "them", text: REPLIES[Math.floor(Math.random() * REPLIES.length)], at: new Date().toISOString(), status: "read" }] }))
      }, 4500)
    }
  }
  const markRead = (id: number) => setUnread((u) => (u[id] ? { ...u, [id]: 0 } : u))
  return <Ctx.Provider value={{ ready, user, requests, messages, unread, typing, newOpen, setNewOpen, toast, login, updateUser, logout, isConnected, sendRequest, respond, sendMessage, markRead }}>{children}</Ctx.Provider>
}
