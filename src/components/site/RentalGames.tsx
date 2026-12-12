import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import godOfWar from "@/assets/god_of_war_poster.webp.asset.json";
import fc27 from "@/assets/fc27_poster.webp.asset.json";
import needForSpeed from "@/assets/nfs_heat_poster.webp.asset.json";
import gta from "@/assets/gta5_poster.webp.asset.json";
import modernWarfare from "@/assets/mw3_poster.webp.asset.json";

const games = [
  { title: "God of War", image: godOfWar.url },
  { title: "FC 27", image: fc27.url },
  { title: "Need for Speed Heat", image: needForSpeed.url },
  { title: "GTA 5", image: gta.url },
  { title: "Call of Duty: Modern Warfare 3", image: modernWarfare.url },
];

export function RentalGames({ onSelectGame }: { onSelectGame: (title: string) => void }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoplay] = useState(() =>
    Autoplay({ delay: 3500, playOnInit: false, stopOnInteraction: true, stopOnMouseEnter: true }),
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  useEffect(() => {
    const element = ref.current;
    if (!api || !element) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      setReducedMotion(media.matches);
      if (visible && !paused && !media.matches && !document.hidden) autoplay.play();
      else autoplay.stop();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      autoplay.stop();
    };
  }, [api, autoplay, paused]);

  return (
    <div ref={ref} className="mx-auto mt-12 w-full max-w-5xl min-w-0">
      <h2 className="mb-4 font-display text-2xl font-bold">Your next game night</h2>
      <Carousel
        opts={{ loop: true }}
        plugins={[autoplay]}
        setApi={setApi}
        aria-label="PS4 rental games"
        onPointerDown={() => setPaused(true)}
      >
        <CarouselContent>
          {games.map((game, index) => (
            <CarouselItem
              className="basis-[85%] sm:basis-1/2"
              key={game.title}
              aria-label={`${index + 1} of ${games.length}: ${game.title}`}
            >
              <Button
                variant="ghost"
                className="group h-auto w-full flex-col gap-0 overflow-hidden rounded-lg border border-primary/30 bg-card p-0 text-left shadow-glow-red"
                onClick={() => {
                  setPaused(true);
                  onSelectGame(game.title);
                }}
                aria-label={`Watch ${game.title} gameplay`}
              >
                <img
                  src={game.image}
                  alt={`${game.title} — included with your PS4 rental`}
                  width={768}
                  height={1366}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[768/1366] max-h-[540px] w-full bg-card object-contain"
                />
                <span className="flex min-h-20 w-full items-center justify-between gap-3 whitespace-normal border-t border-border px-4 py-4">
                  <span className="font-display text-lg font-bold">{game.title}</span>
                  <Play className="shrink-0 text-primary" />
                </span>
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="mt-4 flex min-h-14 flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] tabular-nums text-muted-foreground">
            {String(current + 1).padStart(2, "0")} / 05
          </p>
          <p className="min-h-10 text-sm font-medium leading-5">{games[current]?.title}</p>
        </div>
        <div className="flex shrink-0 gap-1">
          <Button
            variant="ghost"
            size="icon"
            disabled={!api}
            aria-label="Previous game"
            title="Previous game"
            onClick={() => {
              setPaused(true);
              api?.scrollPrev();
            }}
          >
            <ArrowLeft />
          </Button>
          {!reducedMotion && (
            <Button
              variant="ghost"
              size="icon"
              disabled={!api}
              aria-label={paused ? "Play game slideshow" : "Pause game slideshow"}
              title={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? <Play /> : <Pause />}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            disabled={!api}
            aria-label="Next game"
            title="Next game"
            onClick={() => {
              setPaused(true);
              api?.scrollNext();
            }}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
