import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { cosineSimilarity, type PickAnswers, type WatchPick, type PicksResult } from "./picks";

const schema = z.object({
  format: z.enum(["movie", "tv", "either"]), vibe: z.enum(["thrill", "laugh", "heart", "escape", "family"]),
  pace: z.enum(["easy", "deep", "balanced"]), discovery: z.enum(["popular", "hidden", "either"]),
});
type TmdbTitle = { id: number; title?: string; name?: string; overview?: string; poster_path?: string; vote_average?: number; release_date?: string; first_air_date?: string };
// Bounded, disposable Worker caches: no visitor identity or private information.
const cache = new Map<string, { at: number; result: PicksResult }>();
const pending = new Map<string, Promise<PicksResult>>();
let aiPausedUntil = 0;
const genre: Record<PickAnswers["vibe"], { movie: string; tv: string; description: string }> = {
  thrill: { movie: "53|28", tv: "9648|10759", description: "suspense, twists and action" },
  laugh: { movie: "35", tv: "35", description: "warm humour and laughter" },
  heart: { movie: "18|10749", tv: "18", description: "emotional characters and relationships" },
  escape: { movie: "878|14", tv: "10765", description: "imaginative worlds, fantasy and science fiction" },
  family: { movie: "10751", tv: "10751", description: "gentle family-friendly adventures" },
};

export const findWatchPicks = createServerFn({ method: "POST" }).inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }): Promise<PicksResult> => {
    const key = JSON.stringify(data);
    const saved = cache.get(key);
    if (saved && Date.now() - saved.at < 3600000) return saved.result;
    const inFlight = pending.get(key);
    if (inFlight) return inFlight;
    // Bound concurrent AI/catalogue work across this isolate.
    if (pending.size >= 4) return { picks: [], personalised: false, message: "Lots of movie nights being planned. Please try again in a moment." };
    const job = (async (): Promise<PicksResult> => {
      const apiKey = process.env["TMDB_API_KEY"];
      if (!apiKey) return { picks: [], personalised: false, message: "Our watchlist is temporarily unavailable. Please try again later." };
      const choices = genre[data.vibe];
      const types: ("movie" | "tv")[] = data.format === "either" ? ["movie", "tv"] : [data.format];
      const discover = async (type: "movie" | "tv", region: "ZM" | "US"): Promise<WatchPick[]> => {
        const q = new URLSearchParams({ api_key: apiKey, language: "en-US", watch_region: region, with_watch_providers: "8", with_watch_monetization_types: "flatrate", with_genres: choices[type], include_adult: "false", "vote_count.gte": "80", sort_by: data.discovery === "hidden" ? "vote_average.desc" : "popularity.desc" });
        if (data.discovery === "hidden") q.set("popularity.lte", "50");
        const res = await fetch(`https://api.themoviedb.org/3/discover/${type}?${q}`);
        if (!res.ok) return [];
        const body = await res.json() as { results?: TmdbTitle[] };
        return (body.results ?? []).filter(t => t.poster_path && t.overview).slice(0, 12).map(t => ({ id: t.id, type, title: t.title ?? t.name ?? "Untitled", overview: t.overview ?? "", poster: `https://image.tmdb.org/t/p/w342${t.poster_path}`, rating: t.vote_average ?? 0, year: (t.release_date ?? t.first_air_date ?? "").slice(0, 4), reason: `For your ${choices.description} mood.`, region }));
      };
      let candidates: WatchPick[];
      try {
        candidates = (await Promise.all(types.map(async type => {
          const local = await discover(type, "ZM");
          return local.length ? local : discover(type, "US");
        }))).flat();
      } catch { return { picks: [], personalised: false, message: "The movie catalogue couldn't be reached. Your answers are saved; try again." }; }
      if (!candidates.length) return { picks: [], personalised: false, message: "No matches for this mix just now. Try a different mood." };
      let personalised = false;
      if (Date.now() > aiPausedUntil) {
        try {
          const { generateEmbeddings } = await import("@lovable.dev/ai-gateway");
          const prompt = `Entertainment recommendation: ${choices.description}. ${data.pace === "easy" ? "Light, accessible, relaxing, easy to follow." : data.pace === "deep" ? "Thought-provoking, intricate, layered, intelligent storytelling." : "Engaging story with a balance of entertainment and substance."} ${data.discovery === "hidden" ? "A lesser-known discovery." : "A compelling quality favourite."}`;
          const vectors = await generateEmbeddings({ model: "google/gemini-embedding-2", input: [prompt, ...candidates.map(t => `${t.title}. ${t.overview}`)] });
          const query = vectors.data.find(v => v.index === 0)?.embedding;
          if (Array.isArray(query)) {
            const scored = candidates.map((t, i) => { const vector = vectors.data.find(v => v.index === i + 1)?.embedding; return { t, score: Array.isArray(vector) ? cosineSimilarity(query, vector) : 0 }; });
            candidates = scored.sort((a, b) => b.score - a.score).map(({ t }) => t);
            personalised = true;
          }
        } catch {
          // Do not automatically replay billed work. Catalogue matches remain usable.
          aiPausedUntil = Date.now() + 300000;
        }
      }
      const result = { picks: candidates.slice(0, 9), personalised, message: "" };
      if (cache.size >= 256) { const first = cache.keys().next().value; if (first) cache.delete(first); }
      cache.set(key, { at: Date.now(), result });
      return result;
    })();
    pending.set(key, job);
    try { return await job; } finally { pending.delete(key); }
  });
