import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { Pricing } from "@/components/site/Pricing";
import { HowItWorks } from "@/components/site/HowItWorks";
export const Route = createFileRoute("/netflix")({
  head: () => ({ meta: [{ title: "Netflix Lite & Personal in Zambia — Axxess" }, { name: "description", content: "Choose Netflix Lite K40 for 15 days or Personal K90 per month. Explore your access options and order with Axxess on WhatsApp." }, { property: "og:title", content: "Netflix Lite & Personal — Axxess" }, { property: "og:description", content: "Two Netflix options, one simple choice. Lite K40/15 days, Personal K90/mo." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://axxess-streaming.lovable.app/netflix" }] }),
  component: () => <SiteShell><div className="mx-auto max-w-5xl px-5 pt-12"><p className="text-xs font-semibold uppercase text-primary">Stream with Axxess</p><h1 className="mt-4 font-display text-4xl font-bold">Netflix. Your way.</h1><p className="mt-4 max-w-xl leading-7 text-muted-foreground">A short pass or your own profile. Choose what fits, and we'll confirm your access on WhatsApp.</p></div><Pricing /><HowItWorks /></SiteShell>,
});
