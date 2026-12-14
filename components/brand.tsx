import { MessageCircle } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export const Logo = ({ small }: { small?: boolean }) => (
  <div className="flex items-center gap-2.5">
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white shadow-lg shadow-brand/40"><MessageCircle size={22} /></div>
    {!small && <div className="leading-tight"><b className="block tracking-wide">CHETAN CHAT</b><span className="text-[10px] text-muted-foreground">Connect. Chat. Communicate.</span></div>}
  </div>
)

export function UserAvatar({ u, size = 44, dot }: { u: { name: string; img?: string; online?: boolean }; size?: number; dot?: boolean }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <Avatar className="h-full w-full">
        <AvatarImage src={u.img} alt={u.name} />
        <AvatarFallback className="bg-gradient-to-br from-brand to-sky font-bold text-white" style={{ fontSize: size / 3 }}>{u.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</AvatarFallback>
      </Avatar>
      {dot && <span title={u.online ? "Online" : "Offline"} className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${u.online ? "bg-ok" : "bg-slate-400"}`} />}
    </div>
  )
}
