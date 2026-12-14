"use client"
import { useState, type ElementType, type ReactNode } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Field, Modal } from "./chat-ui"
import { isEmail, isPhone } from "./auth-shell"
import { useApp } from "@/lib/store"

export const Row = ({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) => <div className="flex items-center justify-between gap-4 py-3"><div><b className="text-sm">{title}</b>{sub && <p className="text-xs text-muted-foreground">{sub}</p>}</div>{children}</div>
export const Section = ({ icon: I, title, children }: { icon: ElementType; title: string; children: ReactNode }) => <div className="mb-4 rounded-2xl border bg-card p-5 shadow-sm"><h3 className="mb-2 flex items-center gap-2 font-bold"><I size={18} className="text-primary" />{title}</h3><div className="divide-y">{children}</div></div>

export function ThemeRow() {
  const { resolvedTheme, setTheme } = useTheme(), dark = resolvedTheme === "dark"
  return <Row title="Dark mode" sub="Switch between light and dark themes"><Button variant="outline" size="sm" onClick={() => setTheme(dark ? "light" : "dark")}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</Button></Row>
}
export type Pref = [key: string, title: string, sub: string, initial: boolean]
export function Prefs({ items }: { items: Pref[] }) {
  const { toast } = useApp(), [s, setS] = useState<Record<string, boolean>>(() => Object.fromEntries(items.map(([k, , , d]) => [k, d])))
  return <>{items.map(([k, t, sub]) => <Row key={k} title={t} sub={sub}><Switch aria-label={t} checked={s[k]} onCheckedChange={(v) => { setS({ ...s, [k]: v }); toast(`${t} ${v ? "on" : "off"}`, "info") }} /></Row>)}</>
}
export const NOTIF: Pref[] = [["msg", "Message alerts", "Notify me about new messages", true], ["req", "Contact requests", "Notify me about new requests", true], ["snd", "Sounds", "Play a sound for new messages", false]]

export function EditProfileModal({ onClose }: { onClose: () => void }) {
  const { user, updateUser, toast } = useApp()
  const [f, setF] = useState({ name: user!.name, email: user!.email, phone: user!.phone }), [e, setE] = useState<Record<string, string>>({})
  const save = () => {
    const er: Record<string, string> = {}
    if (f.name.trim().length < 2) er.name = "Enter your full name"; if (!isEmail(f.email)) er.email = "Enter a valid email"; if (!isPhone(f.phone)) er.phone = "Enter a valid mobile number"
    setE(er); if (Object.keys(er).length) return; updateUser(f); toast("Profile updated"); onClose()
  }
  const fields: [keyof typeof f, string][] = [["name", "Full name"], ["email", "Email address"], ["phone", "Mobile number"]]
  return <Modal title="Edit profile" onClose={onClose}><div className="space-y-3">{fields.map(([k, l]) => <Field key={k} label={l} value={f[k]} error={e[k]} onChange={(x) => setF({ ...f, [k]: x.target.value })} />)}<Button className="w-full" onClick={save}>Save changes</Button></div></Modal>
}
export function PasswordModal({ onClose }: { onClose: () => void }) {
  const { toast } = useApp(), [f, setF] = useState({ cur: "", pw: "", cpw: "" }), [e, setE] = useState<Record<string, string>>({})
  const save = () => {
    const er: Record<string, string> = {}
    if (f.cur.length < 6) er.cur = "Enter your current password"; if (f.pw.length < 8 || !/\d/.test(f.pw)) er.pw = "Use 8+ characters including a number"; if (f.cpw !== f.pw) er.cpw = "Passwords do not match"
    setE(er); if (Object.keys(er).length) return; toast("Password changed"); onClose()
  }
  const fields: [keyof typeof f, string][] = [["cur", "Current password"], ["pw", "New password"], ["cpw", "Confirm new password"]]
  return <Modal title="Change password" onClose={onClose}><div className="space-y-3">{fields.map(([k, l]) => <Field key={k} type="password" label={l} value={f[k]} error={e[k]} onChange={(x) => setF({ ...f, [k]: x.target.value })} />)}<Button className="w-full" onClick={save}>Update password</Button></div></Modal>
}
