import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { RefreshCw, Gamepad2, MessageCircle, ArrowRight, Heart } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Button } from "@/components/ui/button";
import { useSiteConfig } from "@/lib/siteConfig";
import { getUser } from "@/lib/customer";
export const Route = createFileRoute("/my-axxess")({
  head: () => ({
    meta: [
      { title: "My Axxess — Renew & Get Support" },
      {
        name: "description",
        content:
          "Welcome back to Axxess. Renew your Netflix subscription, get help and activate your rental PS4.",
      },
      { property: "og:title", content: "My Axxess — Welcome Back" },
      {
        property: "og:description",
        content: "Keep watching, get personal support or start your PS4. Your access made simple.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://axxess-streaming.lovable.app/my-axxess" }],
  }),
  component: MyAxxess,
});
function MyAxxess() {
  const cfg = useSiteConfig();
  const [name, setName] = useState("");
  useEffect(() => {
    setName(getUser()?.name ?? "");
  }, []);
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <Heart className="neon-pulse size-8 text-primary" />
        <p className="mt-5 text-xs font-semibold uppercase text-primary">Always part of Axxess</p>
        <h1 className="mt-4 font-display text-4xl font-bold">
          {name ? `Welcome back, ${name.split(" ")[0]}.` : "Welcome to My Axxess"}
        </h1>
        <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
          Good to have you here. Keep your access going, or reach us whenever you need a hand.
        </p>
        <div className="mt-10 border-y border-border py-8">
          <RefreshCw className="size-7 text-primary" />
          <h2 className="mt-4 font-display text-2xl font-bold">Ready to keep watching?</h2>
          <p className="mt-3 text-muted-foreground">
            Enter your WhatsApp number to find your subscription and renew.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link to="/renew">
              Renew my Netflix <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-8 py-10 sm:grid-cols-2">
          <div>
            <MessageCircle className="size-6 text-primary" />
            <h2 className="mt-4 text-xl font-bold">We're here for you</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Trouble signing in or a question about your account? Talk to Axxess.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <a
                href={`https://wa.me/${cfg.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get support <ArrowRight />
              </a>
            </Button>
          </div>
          <div>
            <Gamepad2 className="size-6 text-primary" />
            <h2 className="mt-4 text-xl font-bold">Your PS4, ready to play</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Already renting? Your console's start-up video is right here.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/console-rentals/activate">
                Activate my PS4 <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
