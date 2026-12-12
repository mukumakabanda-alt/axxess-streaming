import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Gamepad2, MapPin } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Button } from "@/components/ui/button";
import consoleImage from "@/assets/ps4-detail.webp.asset.json";
import { RentalGames } from "@/components/site/RentalGames";
import { RentalRequest } from "@/components/site/RentalRequest";
import { GameplayClips } from "@/components/site/GameplayClips";

export const Route = createFileRoute("/console-rentals")({
  head: () => ({
    meta: [
      { title: "PS4 Console Rentals in Kitwe — Axxess" },
      { name: "description", content: "Rent a PS4 in Kitwe from K80 for 6 hours. 24 hours K120, 3 days K350, 7 days K700, up to 1 month K1500. Includes a controller, God of War, FC 27, Need for Speed Heat, GTA 5, Call of Duty MW3 and free Netflix during your rental. Netflix Lite K40/15 days, Netflix Personal K90/mo." },
      { property: "og:title", content: "PS4 Console Rentals in Kitwe — Axxess" },
      { property: "og:description", content: "Your living room. Your next arena. PS4 rentals from K120, with Netflix included. Kitwe only. Netflix Lite K40/15 days, Netflix Personal K90/mo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://axxess-streaming.lovable.app/console-rentals" },
    ],
    links: [{ rel: "canonical", href: "https://axxess-streaming.lovable.app/console-rentals" }],
  }),
  component: ConsoleRentalsPage,
});

function ConsoleRentalsPage() {
  const [selectedGame, setSelectedGame] = useState<{ title: string; selection: number }>();
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-3 text-muted-foreground">
          <Link to="/"><ArrowLeft /> Back to streaming</Link>
        </Button>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><MapPin className="size-3.5" /> Kitwe only</div>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">PS4 rentals</h1>
        <p className="mt-4 text-lg text-muted-foreground">Your living room. Your next arena.</p>
        <img src={consoleImage.url} alt="Black PlayStation 4 console and controller from the Axxess rental poster" width={680} height={584} className="mx-auto aspect-[680/584] w-full max-w-md rounded-lg object-cover mt-8 motion-safe:animate-[console-float_8s_ease-in-out_infinite]" />
        <RentalGames onSelectGame={title => setSelectedGame(previous => ({ title, selection: (previous?.selection ?? 0) + 1 }))} />

        <div className="mt-10 border-b border-border pb-8">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Gamepad2 className="size-5 text-primary" /> Your rental includes</h2>
          <p className="mt-4 leading-7 text-muted-foreground">PS4 Standard, one controller and all five games shown above.</p>
          <p className="mt-3 font-medium text-foreground">Netflix access is included during your rental.</p>
        </div>

        <GameplayClips selectedGame={selectedGame} />

        <RentalRequest />
        <div className="mb-6 rounded-lg border border-border bg-card p-5">
          <p className="font-medium">Already rented one?</p>
          <p className="mt-1 text-sm text-muted-foreground">Watch the quick guide to activate your PS4.</p>
          <Button asChild variant="outline" size="sm" className="mt-4"><Link to="/console-rentals/activate">How to activate <ArrowRight /></Link></Button>
        </div>
        <Button asChild variant="link" className="h-auto whitespace-normal px-0 text-left text-sm text-muted-foreground">
          <Link to="/netflix">Not in Kitwe? Streaming works anywhere in Zambia <ArrowRight /></Link>
        </Button>
      </section>
    </SiteShell>
  );
}