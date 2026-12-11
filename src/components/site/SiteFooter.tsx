import { Link } from "@tanstack/react-router";
import { useSiteConfig } from "@/lib/siteConfig";
import { MessageCircle } from "lucide-react";

export function SiteFooter() {
  const cfg = useSiteConfig();
  const display = `+${cfg.whatsappNumber.slice(0,3)} ${cfg.whatsappNumber.slice(3,5)} ${cfg.whatsappNumber.slice(5,8)} ${cfg.whatsappNumber.slice(8)}`;
  return (
    <footer className="border-t border-border bg-card pb-28">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-3">

          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-bold tracking-tight">
              Axxess<span className="text-primary">.</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Watch. Play. Discover. Netflix, PS4 rentals in Kitwe and entertainment worth coming back for.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Navigate
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/netflix" className="text-foreground/70 transition-colors hover:text-foreground">Netflix</Link></li>
              <li><Link to="/console-rentals" className="text-foreground/70 transition-colors hover:text-foreground">PS4 rentals</Link></li>
              <li><a href="/#how" className="text-foreground/70 transition-colors hover:text-foreground">How it works</a></li>
              <li><Link to="/rewards" className="text-foreground/70 transition-colors hover:text-foreground">Rewards</Link></li>
              <li><Link to="/" hash="watch-finder" className="text-foreground/70 transition-colors hover:text-foreground">Find a watch</Link></li><li><Link to="/my-axxess" className="text-foreground/70 transition-colors hover:text-foreground">My Axxess</Link></li>
              <li><Link to="/contact" className="text-foreground/70 transition-colors hover:text-foreground">Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="text-foreground/70">{display}</li>
              <li>
                <a
                  href={`https://wa.me/${cfg.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-xs text-muted-foreground/40 transition-colors hover:text-muted-foreground"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-border pt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Axxess Entertainment. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
              }
