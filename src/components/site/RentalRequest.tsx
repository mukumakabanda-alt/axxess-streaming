import { useState, useEffect } from "react";
import { MessageCircle, Minus, Plus, CalendarDays, MapPin, Clock3, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSiteConfig } from "@/lib/siteConfig";
import { rentalPrice, formatRentalDuration, RENTAL_STOPS } from "@/lib/rentalPricing";
import { rentalEnd, formatRentalEnd } from "@/lib/rentalSchedule";
import { getUser, rememberCustomer } from "@/lib/customer";
export function RentalRequest() {
  const cfg = useSiteConfig();
  const [index, setIndex] = useState(4);
  const [area, setArea] = useState("Riverside");
  const [otherArea, setOtherArea] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [today, setToday] = useState("");
  useEffect(() => {
    setName(getUser()?.name ?? "");
    setToday(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Lusaka",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date()),
    );
  }, []);
  const hours = RENTAL_STOPS[index] ?? 24;
  const price = rentalPrice(hours);
  const end = rentalEnd(date, time, hours);
  function request() {
    const location = area === "Other" ? otherArea.trim() : area;
    if (!name.trim() || !date || !time || !location || !end) {
      setError("Add your name, start date and area so we can confirm availability.");
      return;
    }
    if (date < today || new Date(`${date}T${time}:00+02:00`).getTime() < Date.now()) {
      setError("Choose a start date and time in the future.");
      return;
    }
    setError("");
    rememberCustomer(name);
    try {
      sessionStorage.setItem(
        "axxess_rental_enquiry",
        JSON.stringify({
          name: name.trim(),
          hours,
          price,
          start: `${date}T${time}:00+02:00`,
          end,
          area: location,
          payment: "on delivery",
        }),
      );
    } catch {
      /* WhatsApp still works when storage is unavailable. */
    }
    const text = `Hi Axxess! I'd like to check PS4 rental availability.\n\nName: ${name.trim()}\nDuration: ${formatRentalDuration(hours)}\nRental price: K${price}\nStart: ${date} at ${time} (Kitwe time)\nEnd: ${formatRentalEnd(end)} (Kitwe time)\nArea: ${location}\n\nIncludes PS4, one controller and the five listed games. Payment: on delivery, after I see the console. Please confirm availability and delivery arrangements. I found you through the PS4 page.`;
    window.open(
      `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <section id="rental-request" className="mx-auto max-w-5xl border-t border-border px-0 py-14">
      <p className="text-xs font-semibold uppercase text-primary">Make time for play</p>
      <h2 className="mt-3 font-display text-3xl font-bold">How long is your game night?</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="rental-console relative overflow-hidden rounded-lg border border-primary/30 bg-card p-5 sm:p-8">
          <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase text-primary">
            <Clock3 className="size-4" /> Your game time
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Your rental</p>
              <p className="mt-2 font-display text-2xl font-bold" aria-live="polite">
                {formatRentalDuration(hours)}
              </p>
            </div>
            <p
              className="rental-amount font-display text-5xl font-bold text-primary"
              data-testid="rental-price"
              aria-live="polite"
            >
              K{price}
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 rounded-lg border border-border bg-background/70 px-3 py-5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Shorter rental"
              disabled={index === 0}
              onClick={() => setIndex((v) => v - 1)}
            >
              <Minus />
            </Button>
            <Slider
              aria-label="Rental duration"
              min={0}
              max={RENTAL_STOPS.length - 1}
              step={1}
              value={[index]}
              onValueChange={(v) => setIndex(v[0] ?? 4)}
            />
            <Button
              variant="outline"
              size="icon"
              aria-label="Longer rental"
              disabled={index === RENTAL_STOPS.length - 1}
              onClick={() => setIndex((v) => v + 1)}
            >
              <Plus />
            </Button>
          </div>
          <div className="mt-3 flex justify-between text-xs text-muted-foreground">
            <span>6 hrs · K80</span>
            <span>1 month · K1,500</span>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-2">
            {[
              { h: 24, label: "24 hours", p: 120 },
              { h: 72, label: "3 days", p: 350 },
              { h: 168, label: "7 days", p: 700 },
            ].map((t) => (
              <Button
                key={t.h}
                variant={hours === t.h ? "default" : "outline"}
                className="h-auto flex-col gap-1 rounded-lg py-3"
                onClick={() => setIndex(RENTAL_STOPS.indexOf(t.h as 24 | 72 | 168))}
              >
                <span className="text-xs">{t.label}</span>
                <span className="text-base font-bold">K{t.p}</span>
              </Button>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            Slide to make it your own. Your rental price updates instantly; the fixed-day prices
            stay the same.
          </p>
          <div className="mt-6 border-t border-border pt-5" aria-live="polite">
            <p className="text-xs uppercase text-muted-foreground">Your rental ends</p>
            <p
              className="mt-2 min-h-14 font-display text-lg font-semibold"
              data-testid="rental-end"
            >
              {end ? `${formatRentalEnd(end)} · Kitwe time` : "Choose a start date and time →"}
            </p>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm font-medium text-primary">
            <Truck className="size-4" /> See the console. Pay on delivery.
          </p>
        </div>
        <div className="space-y-5">
          <div>
            <Label htmlFor="rental-name">Your name</Label>
            <Input
              id="rental-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="mt-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="rental-date" className="flex items-center gap-2">
                <CalendarDays className="size-3.5" /> Start date
              </Label>
              <Input
                id="rental-date"
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full min-w-0"
              />
            </div>
            <div>
              <Label htmlFor="rental-time">Start time</Label>
              <Input
                id="rental-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-2 w-full min-w-0"
              />
            </div>
          </div>
          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-3.5" /> Your area in Kitwe
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {["Riverside", "Parklands", "Nkana East", "Other"].map((a) => (
                <Button
                  key={a}
                  variant={area === a ? "default" : "outline"}
                  aria-pressed={area === a}
                  onClick={() => setArea(a)}
                >
                  {a}
                </Button>
              ))}
            </div>
            {area === "Other" && (
              <Input
                aria-label="Other Kitwe area"
                className="mt-3"
                value={otherArea}
                onChange={(e) => setOtherArea(e.target.value)}
                placeholder="Your area"
              />
            )}
          </fieldset>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button className="h-12 w-full whitespace-normal" onClick={request}>
            <MessageCircle /> Send rental request
          </Button>
          <p className="text-xs leading-5 text-muted-foreground">
            Review your request in WhatsApp and press Send. We confirm availability and delivery;
            you pay when the console arrives.
          </p>
        </div>
      </div>
    </section>
  );
}
