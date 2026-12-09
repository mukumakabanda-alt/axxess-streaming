import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/reserve")({
  beforeLoad: () => { throw redirect({ to: "/console-rentals", statusCode: 301 }); },
  head: () => ({ meta: [{ title: "PS4 Rentals in Kitwe — Axxess" }, { name: "description", content: "Explore Axxess PS4 rentals in Kitwe, from 6 hours to a month." }, { property: "og:title", content: "Axxess PS4 Rentals" }, { property: "og:description", content: "Choose your game night and check availability on WhatsApp." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
});
