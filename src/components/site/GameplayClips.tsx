import { useEffect, useState } from "react";
import { Play, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import fc from "@/assets/fc_match_highlight.mp4.asset.json";
import fcPoster from "@/assets/fc_match_highlight.jpg.asset.json";
import gta from "@/assets/gta_heist_highlight.mp4.asset.json";
import gtaPoster from "@/assets/gta_heist_highlight.jpg.asset.json";
import chase from "@/assets/gta_chase_highlight.mp4.asset.json";
import chasePoster from "@/assets/gta_chase_highlight.jpg.asset.json";
import streets from "@/assets/gta_streets_highlight.mp4.asset.json";
import streetsPoster from "@/assets/gta_streets_highlight.jpg.asset.json";
import nfs from "@/assets/nfs_tunnel_highlight.mp4.asset.json";
import nfsPoster from "@/assets/nfs_tunnel_highlight.jpg.asset.json";
const clips = [
  { title: "FC 27", subtitle: "A match worth staying in for.", src: fc.url, poster: fcPoster.url },
  {
    title: "GTA 5",
    subtitle: "A little chaos. A lot of Los Santos.",
    src: gta.url,
    poster: gtaPoster.url,
  },
  {
    title: "Need for Speed Heat",
    subtitle: "Night drives hit different.",
    src: nfs.url,
    poster: nfsPoster.url,
  },
  { title: "GTA 5", subtitle: "The chase is on.", src: chase.url, poster: chasePoster.url },
  {
    title: "GTA 5",
    subtitle: "Your city. Your next adventure.",
    src: streets.url,
    poster: streetsPoster.url,
  },
];
export function GameplayClips({
  selectedGame,
}: {
  selectedGame: { title: string; selection: number } | undefined;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const d = new Date();
    setIndex(
      Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000) %
        clips.length,
    );
  }, []);
  const [missing, setMissing] = useState("");
  useEffect(() => {
    if (!selectedGame) return;
    const i = clips.findIndex((c) => c.title === selectedGame.title);
    setMissing(i < 0 ? selectedGame.title : "");
    setPlaying(i >= 0);
    if (i >= 0) setIndex(i);
    document
      .getElementById("gameplay")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
  }, [selectedGame]);
  const clip = clips[index];
  if (!clip) return null;
  const move = (amount: number) => {
    setPlaying(false);
    setMissing("");
    setIndex((i) => (i + amount + clips.length) % clips.length);
  };
  return (
    <section id="gameplay" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-14 sm:px-8">
      {missing && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
        >
          {missing} gameplay is coming soon. We do not have a clip for this title yet.
        </p>
      )}
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-primary">Highlight of the day</p>
          <h2 className="mt-3 font-display text-3xl font-bold">{missing || clip.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {missing ? "Included with your PS4 rental." : clip.subtitle}
          </p>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous highlight"
            title="Previous highlight"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next highlight"
            title="Next highlight"
            onClick={() => move(1)}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
      {!missing && (
        <>
          <div className="relative overflow-hidden rounded-lg bg-card">
            {playing ? (
              <video
                key={clip.src}
                src={clip.src}
                poster={clip.poster}
                controls
                autoPlay
                playsInline
                preload="none"
                className="aspect-video max-h-[70svh] w-full object-contain"
              />
            ) : (
              <>
                <img
                  src={clip.poster}
                  alt={`${clip.title} gameplay filmed on our console`}
                  className="aspect-video w-full object-contain"
                  loading="lazy"
                />
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  aria-label={`Play ${clip.title} highlight`}
                  onClick={() => setPlaying(true)}
                >
                  <Play className="size-6" />
                </Button>
              </>
            )}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Real footage from the Axxess console · {index + 1} / {clips.length}
          </p>
        </>
      )}
    </section>
  );
}
