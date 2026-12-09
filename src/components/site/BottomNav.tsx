import { Link, useLocation } from "@tanstack/react-router";
import { Home, Tv, Gamepad2, Sparkles, Heart } from "lucide-react";
const ITEMS = [
 {to:"/",label:"Home",Icon:Home},{to:"/netflix",label:"Netflix",Icon:Tv},{to:"/console-rentals",label:"Play",Icon:Gamepad2},{to:"/picks",label:"Picks",Icon:Sparkles},{to:"/my-axxess",label:"My Axxess",Icon:Heart},
] as const;
export function BottomNav() { const {pathname}=useLocation(); return <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl" aria-label="Primary"><ul className="mx-auto grid max-w-lg grid-cols-5 px-2 py-2">{ITEMS.map(({to,label,Icon})=>{const active=to==="/"?pathname==="/":pathname.startsWith(to);return <li key={to}><Link to={to} aria-current={active?"page":undefined} className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-[10px] font-semibold ${active?"bg-primary/10 text-primary":"text-muted-foreground"}`}><Icon className="size-5"/><span>{label}</span></Link></li>})}</ul></nav>; }
