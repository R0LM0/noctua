"use client";

import Image from "next/image";
import { useState } from "react";
import type { VideoCard as VideoCardData } from "@/types/research";

export function VideoCard({ card }: { card: VideoCardData }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface backdrop-blur-md">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube.com/embed/${card.videoId}?autoplay=1`}
          title={card.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="group relative block w-full cursor-pointer"
          aria-label={`Reproducir video: ${card.title}`}
        >
          <Image
            src={card.thumbnailUrl}
            alt={card.title}
            width={480}
            height={360}
            className="aspect-video w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 transition-colors group-hover:bg-black/25">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-xl text-black shadow-lg transition-transform group-hover:scale-110">
              ▶
            </span>
          </span>
        </button>
      )}
      <div className="space-y-1 p-4">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
          {card.title}
        </h3>
        <p className="font-mono text-[11px] text-muted">{card.channel}</p>
      </div>
    </article>
  );
}
