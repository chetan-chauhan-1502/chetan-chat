// MOCK LAYER — demo data only. Replace with REST / Socket.IO calls (see README).
import type { ChatRequest, Message, Profile, User } from "../types"
const ago = (m: number) => new Date(Date.now() - m * 60000).toISOString()
const img = (n: number) => `https://i.pravatar.cc/150?img=${n}`
export const ME: Profile = { name: "Chetan Kumar", email: "chetan@example.com", phone: "+91 98765 43210", created: "2026-01-15T00:00:00.000Z", img: img(12) }
const u = (id: number, name: string, phone: string, online: boolean, i: number, about: string): User =>
  ({ id, name, email: `${name.split(" ")[0].toLowerCase()}@example.com`, phone, online, img: img(i), about, created: "2026-02-01T00:00:00.000Z" })
export const USERS: User[] = [
  u(1, "Rahul Sharma", "+91 98200 11111", true, 11, "Product designer · Mumbai"), u(2, "Priya Patel", "+91 98250 22222", true, 47, "Frontend engineer · Ahmedabad"),
  u(3, "Amit Verma", "+91 98110 33333", false, 15, "Backend developer · Delhi"), u(4, "Neha Singh", "+91 98990 44444", true, 45, "Marketing lead · Pune"),
  u(5, "Karan Shah", "+91 98791 55555", false, 33, "Startup founder · Surat"), u(6, "Sneha Mehta", "+91 98240 66666", true, 44, "UX researcher · Vadodara"),
]
export const REQUESTS: ChatRequest[] = [
  { userId: 1, dir: "in", status: "accepted" }, { userId: 2, dir: "out", status: "accepted" }, { userId: 3, dir: "in", status: "accepted" },
  { userId: 4, dir: "in", status: "pending" }, { userId: 5, dir: "out", status: "pending" },
]
const m = (id: number, from: "me" | "them", text: string, min: number): Message => ({ id, from, text, at: ago(min), status: "read" })
export const MESSAGES: Record<number, Message[]> = {
  1: [m(1, "them", "Hey Chetan! Did you see the new dashboard mockups?", 95), m(2, "me", "Just opened them — the blue gradients look great 🔥", 90), m(3, "them", "Thanks! Can we review them tomorrow at 11?", 4), m(4, "them", "I will send the Figma link too.", 3)],
  2: [m(1, "me", "Priya, the routing setup is merged.", 300), m(2, "them", "Perfect. I will start on the chat window now.", 295), m(3, "me", "Sounds good 👍", 290)],
  3: [m(1, "them", "Socket.IO server is ready on staging.", 1500), m(2, "them", "Auth tokens now expire after 15 minutes.", 1490), m(3, "me", "Great, I will wire the client tomorrow.", 1400), m(4, "them", "Ping me if the handshake fails.", 1380)],
}
export const UNREAD: Record<number, number> = { 1: 2, 2: 0, 3: 0 }
export const REPLIES = ["Sounds great!", "Got it, thanks 🙌", "Let me check and get back to you.", "Haha, exactly 😄", "Perfect, see you then."]
export const EMOJIS = ["😀", "😂", "😍", "🥳", "😎", "🤝", "👍", "🙏", "🔥", "🎉", "❤️", "💙", "✨", "🚀", "😅", "🤔", "😢", "👏", "💯", "✅"]
export const fmt = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
