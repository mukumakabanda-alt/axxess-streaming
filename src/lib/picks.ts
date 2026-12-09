export const PICK_QUESTIONS = [
  { key: "format", title: "What kind of night is it?", choices: [ { id: "movie", label: "One great movie", icon: "🎬" }, { id: "tv", label: "A series to get lost in", icon: "📺" }, { id: "either", label: "Surprise me", icon: "🎲" } ] },
  { key: "vibe", title: "Choose your world.", choices: [ { id: "thrill", label: "Edge of my seat", icon: "⚡" }, { id: "laugh", label: "Make me laugh", icon: "😂" }, { id: "heart", label: "All the feelings", icon: "♥" }, { id: "escape", label: "Somewhere extraordinary", icon: "🚀" }, { id: "family", label: "Family night", icon: "🍿" } ] },
  { key: "pace", title: "How much brainpower tonight?", choices: [ { id: "easy", label: "Keep it light", icon: "☁️" }, { id: "deep", label: "Give me something clever", icon: "🧩" }, { id: "balanced", label: "A little of both", icon: "✨" } ] },
  { key: "discovery", title: "Last one. What catches your eye?", choices: [ { id: "popular", label: "What everyone is watching", icon: "🔥" }, { id: "hidden", label: "An underrated discovery", icon: "💎" }, { id: "either", label: "Just make it good", icon: "🎯" } ] },
] as const;
export type PickAnswers = { format: "movie" | "tv" | "either"; vibe: "thrill" | "laugh" | "heart" | "escape" | "family"; pace: "easy" | "deep" | "balanced"; discovery: "popular" | "hidden" | "either" };
export type WatchPick = { id: number; type: "movie" | "tv"; title: string; overview: string; poster: string; rating: number; year: string; reason: string; region: "ZM" | "US" };
export type PicksResult = { picks: WatchPick[]; personalised: boolean; message: string };
export const DEFAULT_PICK_ANSWERS: PickAnswers = { format: "either", vibe: "thrill", pace: "balanced", discovery: "popular" };
export function cosineSimilarity(a: number[], b: number[]) {
  if (!a.length || a.length !== b.length) return 0;
  let dot = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) { const x = a[i] ?? 0, y = b[i] ?? 0; dot += x * y; aa += x * x; bb += y * y; }
  return aa && bb ? dot / Math.sqrt(aa * bb) : 0;
}
