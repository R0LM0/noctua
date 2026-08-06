import type { ArticleCard as ArticleCardData } from "@/types/research";

export function ArticleCard({ card }: { card: ArticleCardData }) {
  return (
    <a
      href={card.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-surface-hover"
    >
      <span className="font-mono text-[11px] tracking-[0.15em] text-accent uppercase">
        {card.sourceName}
      </span>
      <h3 className="mt-2 font-semibold leading-snug text-balance">{card.title}</h3>
      <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">
        {card.snippet}
      </p>
      <span className="mt-auto pt-3 font-mono text-xs text-muted transition-colors group-hover:text-accent">
        Leer fuente ↗
      </span>
    </a>
  );
}
