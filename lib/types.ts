export interface Profile { name: string; email: string; phone: string; img: string; created: string }
export interface User extends Profile { id: number; online: boolean; about: string }
export type MsgStatus = "sent" | "delivered" | "read"
export interface Message { id: number; from: "me" | "them"; text: string; at: string; status: MsgStatus }
export interface ChatRequest { userId: number; dir: "in" | "out"; status: "pending" | "accepted" | "rejected" }
