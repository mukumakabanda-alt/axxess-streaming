import { Link } from "@tanstack/react-router";
import { Tv, Gamepad2, Sparkles, ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";
const paths = [
  {
    to: "/netflix",
    hash: undefined,
    title: "Watch",
    subtitle: "Netflix Lite & Personal",
    detail: "From K40",
    icon: Tv,
  },
  {
    to: "/console-rentals",
    hash: undefined,
    title: "Play",
    subtitle: "PS4 rentals in Kitwe",
    detail: "6 hours to a month",
    icon: Gamepad2,
  },
  {
    to: "/",
    hash: "watch-finder",
    title: "Discover",
    subtitle: "Your next movie or series",
    detail: "Find what fits you",
    icon: Sparkles,
  },
] as const;
export function QuickPaths() {
  const cfg = useSiteConfig();
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold uppercase text-primary">One access. Every world.</p>
      <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
        What brings you here today?
      </h2>
      <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {paths.map((p) => (
          <Link
            key={p.title}
            to={p.to}
            hash={p.hash}
            className="group border-t border-border py-6 transition-colors hover:border-primary"
          >
            <div className="flex items-center justify-between">
              <p.icon className="size-6 text-primary" />
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform motion-safe:group-hover:-translate-y-1" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">{p.title}</h3>
            <p className="mt-2 text-sm">{p.subtitle}</p>
            <p className="mt-2 text-xs text-muted-foreground">{p.detail}</p>
          </Link>
        ))}
      </div>
      <Button asChild variant="link" className="mt-4 px-0 text-muted-foreground">
        <a href={cfg.whatsappGroupLink} target="_blank" rel="noopener noreferrer">
          Join the Axxess community <ArrowUpRight />
        </a>
      </Button>
    </section>
  );
}
