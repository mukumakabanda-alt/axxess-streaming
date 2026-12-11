import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/news")({
  beforeLoad: () => { throw redirect({ to: "/", hash: "watch-finder", statusCode: 301 }); },
  head: () => ({ meta: [{ title: "Axxess Picks — Entertainment Discovery" }, { name: "description", content: "Axxess News has become Axxess Picks. Find your next Netflix movie or series." }, { property: "og:title", content: "Axxess Picks" }, { property: "og:description", content: "Your next great watch starts with a mood." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
});
