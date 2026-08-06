import Link from "next/link";
import type { OverviewCard as OverviewCardData } from "@/types/research";

export function OverviewCard({ card }: { card: OverviewCardData }) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-accent/30 bg-surface backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-soft blur-3xl"
      />
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <span className="inline-block font-mono text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
            Síntesis · IA
          </span>
          <h2 className="font-display text-3xl leading-tight text-balance italic sm:text-4xl">
            {card.title}
          </h2>
          <p className="max-w-prose text-sm leading-relaxed text-muted sm:text-base">
            {card.overview}
          </p>
          {card.subtopics.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {card.subtopics.map((subtopic) => (
                <Link
                  key={subtopic}
                  href={`/research?q=${encodeURIComponent(subtopic)}`}
                  className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {subtopic}
                </Link>
              ))}
            </div>
          )}
        </div>
        {card.keyPoints.length > 0 && (
          <div className="space-y-3 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              Puntos clave
            </span>
            <ul className="space-y-3">
              {card.keyPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
