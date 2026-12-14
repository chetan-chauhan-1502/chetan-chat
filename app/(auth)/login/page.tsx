"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { AuthShell, Social, isEmail, isPhone, useRedirectIfAuthed } from "@/components/auth-shell"
import { Field, Modal } from "@/components/chat-ui"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useApp } from "@/lib/store"

export default function LoginPage() {
  useRedirectIfAuthed()
  const { login, toast } = useApp(), router = useRouter()
  const [f, setF] = useState({ id: "", pw: "", rem: true }), [e, setE] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false), [forgot, setForgot] = useState(false), [fe, setFe] = useState("")
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const er: Record<string, string> = {}
    if (!f.id.trim()) er.id = "Enter your email or mobile number"
    else if (!isEmail(f.id) && !isPhone(f.id)) er.id = "Enter a valid email or mobile number"
    if (f.pw.length < 6) er.pw = "Password must be at least 6 characters"
    setE(er); if (Object.keys(er).length) return
    setBusy(true)
    setTimeout(() => { login(isEmail(f.id) ? { email: f.id } : {}); toast("Welcome back to CHETAN CHAT"); router.push("/app") }, 700) // MOCK auth
  }
  return (
    <AuthShell title="Welcome back" sub="Log in to continue your conversations.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Email or mobile number" value={f.id} error={e.id} onChange={(x) => setF({ ...f, id: x.target.value })} placeholder="you@example.com" />
        <Field label="Password" type="password" value={f.pw} error={e.pw} onChange={(x) => setF({ ...f, pw: x.target.value })} placeholder="••••••••" />
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2"><Checkbox id="rem" checked={f.rem} onCheckedChange={(c) => setF({ ...f, rem: c === true })} /><Label htmlFor="rem" className="font-normal">Remember me</Label></div>
          <button type="button" onClick={() => setForgot(true)} className="font-semibold text-primary">Forgot password?</button>
        </div>
        <Button className="w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
      </form>
      <Social />
      <p className="mt-6 text-center text-sm text-muted-foreground">New here? <Link href="/register" className="font-semibold text-primary">Create an account</Link></p>
      {forgot && <Modal title="Reset your password" onClose={() => setForgot(false)}>
        <Field label="Email address" value={fe} onChange={(x) => setFe(x.target.value)} placeholder="you@example.com" />
        <Button className="mt-4 w-full" onClick={() => { if (!isEmail(fe)) return toast("Enter a valid email address", "err"); setForgot(false); toast("Reset link sent to " + fe) }}>Send reset link</Button>
      </Modal>}
    </AuthShell>
  )
}
