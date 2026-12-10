# Architecture
- Console rentals use a dedicated lightweight content route linked from the hero and footer, keeping streaming as the homepage's primary offer.
- Hero decoration is progressive enhancement: render content immediately, skip WebGL for reduced motion/data-saving connections, and suspend animation work offscreen.
- Movie/series picks rank TMDB Netflix candidates server-side with embeddings, falling back to catalogue order so visitors always get results.
- PS4 rental prices come from one pure anchor-interpolation module shared by the page and admin, with tests.
- Retired public routes (/reserve, /news) redirect permanently instead of disappearing.
- Pricing groups Netflix choices only for display; checkout always receives the original selected service row to preserve its price, duration, and inventory.
- Rental games use the existing Embla carousel with autoplay paused offscreen, on interaction, and for reduced motion to keep the rental page lightweight and accessible.