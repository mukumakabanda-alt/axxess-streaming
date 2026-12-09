import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Sparkles, RotateCcw, ExternalLink, Loader2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PICK_QUESTIONS, DEFAULT_PICK_ANSWERS, type PickAnswers, type PicksResult } from "@/lib/picks";
import { findWatchPicks } from "@/lib/picks.functions";
import { Link } from "@tanstack/react-router";

export function WatchFinder() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<PickAnswers>(DEFAULT_PICK_ANSWERS);
  const [result, setResult] = useState<PicksResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState("");
  const find = useServerFn(findWatchPicks);
  const question = PICK_QUESTIONS[step];
  async function submit(next: PickAnswers) {
    setLoading(true); setError("");
    try { const r = await find({ data: next }); setResult(r); setOffset(0); }
    catch { setError("Couldn't find your matches just now. Your choices are saved."); }
    finally { setLoading(false); }
  }
  const restart = () => { setResult(null); setStep(0); setOffset(0); setError(""); };
  return (
    <section id="watch-finder" className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
      <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase text-primary"><Sparkles className="size-4" /> Axxess Picks</div>
      {!started ? (
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Your next obsession<br />starts with a mood.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">Movie night or your next binge? Find something that feels like you.</p>
          <Button className="mt-7 h-12 gap-3 px-6" onClick={() => setStarted(true)}><Sparkles /> Find my next watch <ArrowRight /></Button>
        </div>
      ) : loading ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-4 text-center" role="status" aria-live="polite"><Loader2 className="size-8 animate-spin text-primary" /><h2 className="font-display text-2xl font-bold">Reading your movie-night mood…</h2><p className="text-muted-foreground">Matching stories, not just star ratings.</p></div>
      ) : result?.picks.length ? (
        <>
          <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="font-display text-3xl font-bold">Your kind of watch.</h2><p className="mt-2 text-sm text-muted-foreground">{result.personalised ? "AI-matched to your taste" : "Matched to your Netflix genre choices"} · {answers.format === "either" ? "Movies & series" : answers.format === "tv" ? "Series" : "Movies"}</p></div><Button variant="ghost" onClick={restart}><RotateCcw /> Change my mood</Button></div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {result.picks.slice(offset, offset + 3).map(pick => (
              <article key={`${pick.type}-${pick.id}`} className="min-w-0">
                <img src={pick.poster} alt={pick.title} loading="lazy" className="aspect-[2/3] w-full rounded-lg bg-card object-cover" />
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground"><span>{pick.type === "tv" ? "Series" : "Movie"} · {pick.year}</span><span className="inline-flex items-center gap-1"><Star className="size-3 text-primary" /> {pick.rating.toFixed(1)}</span></div>
                <h3 className="mt-2 font-display text-xl font-bold">{pick.title}</h3>
                <p className="mt-2 text-xs font-medium text-primary">{pick.reason}</p>
                <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted-foreground">{pick.overview}</p>
                <p className="mt-3 text-xs text-muted-foreground">{pick.region === "ZM" ? "Netflix Zambia · TMDB listing" : "Netflix US listing · check your Zambia catalogue"}</p>
                <Button asChild variant="outline" className="mt-4 w-full"><a href={`https://www.themoviedb.org/${pick.type}/${pick.id}`} target="_blank" rel="noopener noreferrer">Title & trailers <ExternalLink className="size-4" /></a></Button>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3"><Button variant="outline" onClick={() => setOffset(value => value + 3 < result.picks.length ? value + 3 : 0)}><RotateCcw /> More matches</Button><Button asChild><Link to="/netflix">Explore Netflix <ArrowRight /></Link></Button></div>
          <p className="mt-6 text-xs leading-5 text-muted-foreground">Availability changes by country and date. Check the title in your Netflix app before subscribing. Family suggestions aren't a substitute for checking the age rating.</p>
        </>
      ) : (
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3"><span className="text-xs font-semibold text-muted-foreground">{step + 1} / 4</span><div className="flex flex-1 gap-2">{PICK_QUESTIONS.map((q, i) => <span key={q.key} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-border"}`} />)}</div></div>
          <h2 className="font-display text-3xl font-bold">{question?.title}</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {question?.choices.map(choice => <Button key={choice.id} variant="outline" className="h-auto min-h-20 justify-start gap-4 whitespace-normal rounded-lg px-5 py-4 text-left text-base hover:border-primary" onClick={() => {
              const next = { ...answers, [question.key]: choice.id } as PickAnswers;
              setAnswers(next);
              if (step === 3) void submit(next); else setStep(value => value + 1);
            }}><span className="text-2xl" aria-hidden>{choice.icon}</span>{choice.label}</Button>)}
          </div>
          {step > 0 && <Button variant="ghost" className="mt-5" onClick={() => setStep(value => value - 1)}><ArrowLeft /> Back</Button>}
          {(error || result?.message) && <div role="alert" className="mt-5 border-l-2 border-primary pl-4"><p className="text-sm text-muted-foreground">{error || result?.message}</p><Button variant="link" className="px-0" onClick={() => void submit(answers)}>Try again <ArrowRight /></Button><Button variant="ghost" onClick={restart}>Change choices</Button></div>}
        </div>
      )}
    </section>
  );
}
