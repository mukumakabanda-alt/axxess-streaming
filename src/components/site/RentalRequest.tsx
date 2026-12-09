import { useState, useEffect } from "react";
import { MessageCircle, Minus, Plus, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSiteConfig } from "@/lib/siteConfig";
import { rentalPrice, formatRentalDuration, RENTAL_STOPS } from "@/lib/rentalPricing";
import { getUser, rememberCustomer } from "@/lib/customer";
export function RentalRequest() {
  const cfg = useSiteConfig();
  const [index,setIndex] = useState(4);
  const [area,setArea] = useState("Riverside");
  const [otherArea,setOtherArea] = useState("");
  const [date,setDate] = useState("");
  const [time,setTime] = useState("12:00");
  const [name,setName] = useState("");
  const [error,setError] = useState("");
  const [today,setToday] = useState("");
  useEffect(() => { setName(getUser()?.name ?? ""); const d=new Date();setToday(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`); }, []);
  const hours = RENTAL_STOPS[index] ?? 24;
  const price = rentalPrice(hours);
  function request() {
    const location = area === "Other" ? otherArea.trim() : area;
    if (!name.trim() || !date || !location) { setError("Add your name, start date and area so we can confirm availability."); return; }
    if (date < today) { setError("Choose today or a future date."); return; }
    setError("");rememberCustomer(name);
    const text = `Hi Axxess! I'd like to check PS4 rental availability.\n\nName: ${name.trim()}\nDuration: ${formatRentalDuration(hours)}\nRental price: K${price}\nStart: ${date} at ${time}\nArea: ${location}\n\nIncludes PS4, one controller and the five listed games. Please confirm availability and collection/delivery arrangements. I found you through the PS4 page.`;
    window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }
  return <section id="rental-request" className="mx-auto max-w-5xl px-5 py-14 sm:px-8"><p className="text-xs font-semibold uppercase text-primary">Make time for play</p><h2 className="mt-3 font-display text-3xl font-bold">How long is your game night?</h2><div className="mt-8 grid gap-10 lg:grid-cols-2"><div><div className="flex items-center justify-between gap-4"><div><p className="text-sm text-muted-foreground">Your rental</p><p className="mt-2 font-display text-2xl font-bold" aria-live="polite">{formatRentalDuration(hours)}</p></div><p className="font-display text-4xl font-bold text-primary" data-testid="rental-price" aria-live="polite">K{price}</p></div><div className="mt-8 flex items-center gap-3"><Button variant="outline" size="icon" aria-label="Shorter rental" disabled={index===0} onClick={()=>setIndex(v=>v-1)}><Minus /></Button><Slider aria-label="Rental duration" min={0} max={RENTAL_STOPS.length-1} step={1} value={[index]} onValueChange={v=>setIndex(v[0]??4)} /><Button variant="outline" size="icon" aria-label="Longer rental" disabled={index===RENTAL_STOPS.length-1} onClick={()=>setIndex(v=>v+1)}><Plus /></Button></div><div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>6 hrs · K80</span><span>1 month · K1,500</span></div><div className="mt-7 grid grid-cols-3 gap-2">{[{h:24,label:"24 hours",p:120},{h:72,label:"3 days",p:350},{h:168,label:"7 days",p:700}].map(t=><Button key={t.h} variant={hours===t.h?"default":"outline"} className="h-auto flex-col gap-1 rounded-lg py-3" onClick={()=>setIndex(RENTAL_STOPS.indexOf(t.h as 24|72|168))}><span className="text-xs">{t.label}</span><span className="text-base font-bold">K{t.p}</span></Button>)}</div><p className="mt-5 text-xs leading-6 text-muted-foreground">Fixed prices at 24 hours, 3 days and 7 days. Other durations scale between these rates. Rental availability and collection or delivery are confirmed by Axxess.</p></div><div className="space-y-5"><div><Label htmlFor="rental-name">Your name</Label><Input id="rental-name" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" className="mt-2" /></div><div className="grid grid-cols-2 gap-4"><div><Label htmlFor="rental-date" className="flex items-center gap-2"><CalendarDays className="size-3.5" /> Start date</Label><Input id="rental-date" type="date" min={today} value={date} onChange={e=>setDate(e.target.value)} className="mt-2 w-full min-w-0" /></div><div><Label htmlFor="rental-time">Start time</Label><Input id="rental-time" type="time" value={time} onChange={e=>setTime(e.target.value)} className="mt-2 w-full min-w-0" /></div></div><fieldset><legend className="mb-2 flex items-center gap-2 text-sm font-medium"><MapPin className="size-3.5" /> Your area in Kitwe</legend><div className="grid grid-cols-2 gap-2">{["Riverside","Parklands","Nkana East","Other"].map(a=><Button key={a} variant={area===a?"default":"outline"} aria-pressed={area===a} onClick={()=>setArea(a)}>{a}</Button>)}</div>{area==="Other"&&<Input aria-label="Other Kitwe area" className="mt-3" value={otherArea} onChange={e=>setOtherArea(e.target.value)} placeholder="Your area" />}</fieldset>{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<Button className="h-12 w-full whitespace-normal" onClick={request}><MessageCircle /> Check availability on WhatsApp</Button><p className="text-xs leading-5 text-muted-foreground">Opens your enquiry in WhatsApp. Press Send there; your rental isn't confirmed until we reply.</p></div></div></section>;
}
