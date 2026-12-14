"use client"
import Link from "next/link"
import { useState } from "react"
import { Bell, Lock, LogOut, Palette, Pencil, ShieldCheck, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EditProfileModal, NOTIF, PasswordModal, Prefs, Row, Section, ThemeRow } from "@/components/settings-parts"
import { useApp } from "@/lib/store"

export default function SettingsPage() {
  const { user, logout } = useApp(), [m, setM] = useState<"edit" | "pw" | null>(null)
  if (!user) return null
  return (
    <div className="scroll h-full overflow-y-auto p-4 md:p-8"><div className="mx-auto max-w-2xl">
      <h1 className="mb-5 text-2xl font-extrabold">Settings</h1>
      <Section icon={UserRound} title="Account"><Row title={user.email} sub="Your sign-in email" /><Row title="Message history" sub="Messages are permanent. They cannot be edited or deleted."><Lock size={18} className="text-muted-foreground" /></Row></Section>
      <Section icon={Pencil} title="Profile"><Row title={user.name} sub={user.phone}><Button variant="outline" onClick={() => setM("edit")}>Edit</Button></Row><Row title="Open profile page"><Button variant="outline" asChild><Link href="/app/profile">View</Link></Button></Row></Section>
      <Section icon={ShieldCheck} title="Security"><Row title="Change password"><Button variant="outline" onClick={() => setM("pw")}>Change</Button></Row><Prefs items={[["2fa", "Two-step verification", "Ask for an OTP on new devices", false]]} /></Section>
      <Section icon={Bell} title="Notifications"><Prefs items={NOTIF} /></Section>
      <Section icon={Palette} title="Appearance"><ThemeRow /></Section>
      <Section icon={Lock} title="Privacy"><Prefs items={[["on", "Show online status", "Let contacts see when you are online", true], ["rr", "Read receipts", "Show contacts when you read messages", true], ["dis", "Allow discovery", "Let people find you by email or mobile", true]]} /></Section>
      <Button variant="destructive" className="w-full" onClick={logout}><LogOut size={16} />Log out</Button>
      {m === "edit" && <EditProfileModal onClose={() => setM(null)} />}{m === "pw" && <PasswordModal onClose={() => setM(null)} />}
    </div></div>
  )
}
