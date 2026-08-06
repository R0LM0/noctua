import Image from "next/image";
import type { SummaryCard as SummaryCardData } from "@/types/research";

export function SummaryCard({ card }: { card: SummaryCardData }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-surface backdrop-blur-md">
      <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
        <div className="space-y-3">
          <span className="inline-block font-mono text-[11px] font-medium tracking-[0.2em] text-accent2 uppercase">
            Ficha · Wikipedia
          </span>
          <h2 className="font-display text-2xl leading-snug italic sm:text-3xl">
            {card.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted">{card.extract}</p>
          <a
            href={card.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block pt-1 font-mono text-xs tracking-wide text-accent2 hover:underline"
          >
            Leer artículo completo ↗
          </a>
        </div>
        {card.imageUrl && card.imageWidth && card.imageHeight && (
          <Image
            src={card.imageUrl}
            alt={card.title}
            width={card.imageWidth}
            height={card.imageHeight}
            className="h-48 w-full rounded-2xl border border-border object-cover sm:h-full sm:max-h-64 sm:w-52"
          />
        )}
      </div>
    </article>
  );
}
