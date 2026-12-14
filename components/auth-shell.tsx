"use client"
import { useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Logo } from "./brand"
import { useApp } from "@/lib/store"

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const isPhone = (v: string) => /^\d{7,12}$/.test(v.replace(/[\s-]/g, ""))

export function useRedirectIfAuthed() {
  const { ready, user } = useApp(), router = useRouter()
  useEffect(() => { if (ready && user) router.replace("/app") }, [ready, user, router])
}

export function Social() {
  const { toast } = useApp()
  return (<><div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or continue with<span className="h-px flex-1 bg-border" /></div>
    <div className="grid grid-cols-2 gap-3">{["Google", "GitHub"].map((p) => <Button key={p} type="button" variant="outline" onClick={() => toast(`${p} login needs backend OAuth keys`, "info")}>{p}</Button>)}</div></>)
}

export function AuthShell({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/40 blur-3xl" /><div className="absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-sky/20 blur-3xl" />
        <div className="relative"><Logo /></div>
        <div className="relative">
          <h2 className="text-5xl font-extrabold leading-tight">Connect.<br />Chat.<br />Communicate.</h2>
          <p className="mt-4 max-w-sm text-slate-400">Private conversations with people who have accepted your request. Every message is kept permanently.</p>
          <div className="mt-10 max-w-xs space-y-3">
            <div className="w-fit rounded-2xl rounded-bl-md bg-ink2 px-4 py-2.5 text-sm">Did you see the new mockups? 👀</div>
            <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-gradient-to-br from-brand to-sky px-4 py-2.5 text-sm">Yes — they look great!</div>
          </div>
        </div>
        <p className="relative text-xs text-slate-500">© 2026 CHETAN CHAT</p>
      </div>
      <div className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md"><div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-extrabold">{title}</h1><p className="mb-6 mt-1 text-sm text-muted-foreground">{sub}</p>{children}</div>
      </div>
    </div>
  )
}
