"use client"
import { useState } from "react"
import { Bell, KeyRound, LogOut, Palette, Pencil } from "lucide-react"
import { UserAvatar } from "@/components/brand"
import { Button } from "@/components/ui/button"
import { EditProfileModal, NOTIF, PasswordModal, Prefs, Row, Section, ThemeRow } from "@/components/settings-parts"
import { useApp } from "@/lib/store"

export default function ProfilePage() {
  const { user, logout } = useApp(), [m, setM] = useState<"edit" | "pw" | null>(null)
  if (!user) return null
  return (
    <div className="scroll h-full overflow-y-auto p-4 md:p-8"><div className="mx-auto max-w-2xl">
      <div className="mb-4 overflow-hidden rounded-2xl border bg-card shadow-sm"><div className="h-24 bg-gradient-to-r from-ink via-brand to-sky" />
        <div className="-mt-12 flex flex-wrap items-end gap-4 px-5 pb-5"><div className="rounded-full border-4 border-card"><UserAvatar u={user} size={88} /></div>
          <div className="flex-1"><h1 className="text-xl font-extrabold">{user.name}</h1><p className="text-sm text-muted-foreground">Member since {new Date(user.created).toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" })}</p></div>
          <Button onClick={() => setM("edit")}><Pencil size={15} />Edit profile</Button></div>
        <dl className="grid gap-3 border-t p-5 text-sm sm:grid-cols-2"><div><dt className="text-muted-foreground">Email</dt><dd className="font-semibold">{user.email}</dd></div><div><dt className="text-muted-foreground">Mobile</dt><dd className="font-semibold">{user.phone}</dd></div></dl></div>
      <Section icon={KeyRound} title="Security"><Row title="Password" sub="Update your password regularly"><Button variant="outline" onClick={() => setM("pw")}>Change</Button></Row></Section>
      <Section icon={Bell} title="Notification preferences"><Prefs items={NOTIF} /></Section>
      <Section icon={Palette} title="Theme"><ThemeRow /></Section>
      <Button variant="destructive" className="w-full" onClick={logout}><LogOut size={16} />Log out</Button>
      {m === "edit" && <EditProfileModal onClose={() => setM(null)} />}{m === "pw" && <PasswordModal onClose={() => setM(null)} />}
    </div></div>
  )
}
