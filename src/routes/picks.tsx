import { createFileRoute, redirect } from "@tanstack/react-router";
// Picks lives on the homepage; the old page redirects there permanently.
export const Route = createFileRoute("/picks")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "watch-finder", statusCode: 301 });
  },
});
