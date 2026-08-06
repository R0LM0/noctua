import Image from "next/image";
import type { ImageCard as ImageCardData } from "@/types/research";

export function ImageCard({ card }: { card: ImageCardData }) {
  return (
    <a
      href={card.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-border bg-surface backdrop-blur-md"
    >
      <Image
        src={card.imageUrl}
        alt={card.alt}
        width={card.imageWidth}
        height={card.imageHeight}
        className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="px-4 py-3">
        <p className="truncate font-mono text-[11px] text-muted">
          {card.alt} · {card.credit}
        </p>
      </div>
    </a>
  );
}
