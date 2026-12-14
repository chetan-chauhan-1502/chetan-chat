"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { AuthShell, isEmail, isPhone, useRedirectIfAuthed } from "@/components/auth-shell"
import { Field } from "@/components/chat-ui"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useApp } from "@/lib/store"

export default function RegisterPage() {
  useRedirectIfAuthed()
  const { login, toast } = useApp(), router = useRouter()
  const [f, setF] = useState({ name: "", email: "", cc: "+91", phone: "", pw: "", cpw: "", terms: false }), [e, setE] = useState<Record<string, string>>({})
  const [step, setStep] = useState(1), [otp, setOtp] = useState(""), [oe, setOe] = useState("")
  const set = (k: string) => (x: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: x.target.value })
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const er: Record<string, string> = {}
    if (f.name.trim().length < 2) er.name = "Enter your full name"
    if (!isEmail(f.email)) er.email = "Enter a valid email address"
    if (!isPhone(f.phone)) er.phone = "Enter a valid mobile number"
    if (f.pw.length < 8 || !/\d/.test(f.pw)) er.pw = "Use 8+ characters including a number"
    if (f.cpw !== f.pw) er.cpw = "Passwords do not match"
    if (!f.terms) er.terms = "Accept the terms to continue"
    setE(er); if (!Object.keys(er).length) { setStep(2); toast("OTP sent (demo code: 123456)", "info") }
  }
  const verify = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (otp !== "123456") return setOe("Incorrect code. Use 123456 in this demo.") // MOCK OTP
    login({ name: f.name, email: f.email, phone: `${f.cc} ${f.phone}`, created: new Date().toISOString() }); toast("Account created. Welcome!"); router.push("/app")
  }
  if (step === 2) return (
    <AuthShell title="Verify your number" sub={`Enter the 6-digit code sent to ${f.cc} ${f.phone}.`}>
      <form onSubmit={verify} className="space-y-4">
        <Field label="Verification code" value={otp} error={oe} inputMode="numeric" maxLength={6} onChange={(x) => { setOtp(x.target.value.replace(/\D/g, "")); setOe("") }} placeholder="123456" />
        <Button className="w-full">Verify and continue</Button>
        <Button type="button" variant="outline" className="w-full" onClick={() => toast("New OTP sent (demo code: 123456)", "info")}>Resend code</Button>
        <button type="button" className="w-full text-sm text-muted-foreground" onClick={() => setStep(1)}>Edit details</button>
      </form>
    </AuthShell>
  )
  return (
    <AuthShell title="Create your account" sub="Join CHETAN CHAT in under a minute.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Full name" value={f.name} error={e.name} onChange={set("name")} placeholder="Chetan Kumar" />
        <Field label="Email address" value={f.email} error={e.email} onChange={set("email")} placeholder="you@example.com" />
        <div className="space-y-1.5"><Label>Mobile number</Label>
          <div className="flex gap-2"><select value={f.cc} onChange={set("cc")} className="h-10 w-24 rounded-xl border border-input bg-card px-2 text-sm">{["+91", "+1", "+44", "+61", "+971"].map((c) => <option key={c}>{c}</option>)}</select>
            <Input className={e.phone ? "border-red-500" : ""} value={f.phone} onChange={set("phone")} placeholder="98765 43210" /></div>
          {e.phone && <p className="text-xs text-red-500">{e.phone}</p>}</div>
        <Field label="Password" type="password" value={f.pw} error={e.pw} onChange={set("pw")} />
        <Field label="Confirm password" type="password" value={f.cpw} error={e.cpw} onChange={set("cpw")} />
        <div><div className="flex items-start gap-2"><Checkbox id="terms" className="mt-0.5" checked={f.terms} onCheckedChange={(c) => setF({ ...f, terms: c === true })} /><Label htmlFor="terms" className="text-sm font-normal leading-snug">I agree to the Terms and Conditions and understand that messages cannot be deleted.</Label></div>{e.terms && <p className="mt-1 text-xs text-red-500">{e.terms}</p>}</div>
        <Button className="w-full">Create account</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">Already have an account? <Link href="/login" className="font-semibold text-primary">Log in</Link></p>
    </AuthShell>
  )
}
