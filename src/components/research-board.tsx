"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArticleCard } from "@/components/cards/article-card";
import { ImageCard } from "@/components/cards/image-card";
import { OverviewCard } from "@/components/cards/overview-card";
import { SummaryCard } from "@/components/cards/summary-card";
import { VideoCard } from "@/components/cards/video-card";
import { SearchBar } from "@/components/search-bar";
import type { ResearchCard, ResearchEvent } from "@/types/research";

type BoardStatus = "loading" | "done" | "error";

const EMPTY_QUERY_MESSAGE = "No se indicó ningún tema para investigar.";

function cardKey(card: ResearchCard, index: number): string {
  switch (card.kind) {
    case "overview":
      return `overview-${card.title}`;
    case "summary":
      return `summary-${card.sourceUrl}`;
    case "article":
      return `article-${card.sourceUrl}`;
    case "image":
      return `image-${card.imageUrl}`;
    case "video":
      return `video-${card.videoId}-${index}`;
  }
}

function Reveal({ cardKeyValue, children }: { cardKeyValue: string; children: React.ReactNode }) {
  return (
    <motion.div
      key={cardKeyValue}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Section({ label, title, count, children }: { label: string; title: string; count: number; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex flex-col gap-5"
    >
      <div className="flex items-baseline gap-4 border-b border-border pb-3">
        <span className="font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
          {label}
        </span>
        <h2 className="font-display text-2xl italic sm:text-3xl">{title}</h2>
        <span className="ml-auto font-mono text-xs text-muted">{count}</span>
      </div>
      {children}
    </motion.section>
  );
}

export function ResearchBoard({ query }: { query: string }) {
  const [cards, setCards] = useState<ResearchCard[]>([]);
  const [status, setStatus] = useState<BoardStatus>(query ? "loading" : "error");
  const [errorMessage, setErrorMessage] = useState<string | null>(
    query ? null : EMPTY_QUERY_MESSAGE
  );
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!query) return;

    const requestId = ++requestIdRef.current;
    const abortController = new AbortController();

    async function run() {
      try {
        const response = await fetch(`/api/research?q=${encodeURIComponent(query)}`, {
          signal: abortController.signal,
        });
        if (!response.ok || !response.body) {
          throw new Error(`La búsqueda falló (HTTP ${response.status}).`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line) as ResearchEvent;
            if (requestIdRef.current !== requestId) return;

            if (event.type === "card") {
              setCards((previous) => [...previous, event.card]);
            } else if (event.type === "error") {
              setStatus("error");
              setErrorMessage(event.message);
            } else if (event.type === "done") {
              setStatus("done");
            }
          }
        }

        if (requestIdRef.current === requestId) {
          setStatus((current) => (current === "error" ? current : "done"));
        }
      } catch (error) {
        if (abortController.signal.aborted) return;
        console.error("[research-board] stream failed:", error);
        setStatus("error");
        setErrorMessage("No se pudo completar la investigación. Intenta de nuevo.");
      }
    }

    run();
    return () => abortController.abort();
  }, [query]);

  const overviewCards = cards.filter((card) => card.kind === "overview");
  const summaryCards = cards.filter((card) => card.kind === "summary");
  const articleCards = cards.filter((card) => card.kind === "article");
  const videoCards = cards.filter((card) => card.kind === "video");
  const imageCards = cards.filter((card) => card.kind === "image");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-8 sm:px-6">
      <header className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono text-xs tracking-[0.2em] text-accent uppercase hover:underline"
          >
            ← noctua
          </Link>
          <span className="font-mono text-xs text-muted">
            {status === "loading"
              ? "● Investigando…"
              : `${cards.length} resultado${cards.length === 1 ? "" : "s"}`}
          </span>
        </div>
        <div className="max-w-xl">
          <SearchBar initialQuery={query} />
        </div>
        {query && (
          <h1 className="font-display text-4xl leading-tight tracking-tight text-balance italic sm:text-5xl">
            {query}
          </h1>
        )}
      </header>

      {status === "error" && (
        <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-5 text-sm text-red-300">
          {errorMessage ?? "Ocurrió un error inesperado."}
        </div>
      )}

      {status !== "error" && cards.length === 0 && (
        <div className="flex flex-col gap-6">
          <div className="h-56 animate-pulse rounded-3xl border border-border bg-surface" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-44 animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        </div>
      )}

      {overviewCards.map((card, index) => (
        <Reveal key={cardKey(card, index)} cardKeyValue={cardKey(card, index)}>
          <OverviewCard card={card} />
        </Reveal>
      ))}

      {summaryCards.map((card, index) => (
        <Reveal key={cardKey(card, index)} cardKeyValue={cardKey(card, index)}>
          <SummaryCard card={card} />
        </Reveal>
      ))}

      {articleCards.length > 0 && (
        <Section label="Fuentes" title="Referencias" count={articleCards.length}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articleCards.map((card, index) => (
              <Reveal key={cardKey(card, index)} cardKeyValue={cardKey(card, index)}>
                <ArticleCard card={card} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {videoCards.length > 0 && (
        <Section label="Ver" title="Videos" count={videoCards.length}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {videoCards.map((card, index) => (
              <Reveal key={cardKey(card, index)} cardKeyValue={cardKey(card, index)}>
                <VideoCard card={card} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {imageCards.length > 0 && (
        <Section label="Explorar" title="Imágenes" count={imageCards.length}>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {imageCards.map((card, index) => (
              <motion.div
                key={cardKey(card, index)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mb-4 break-inside-avoid"
              >
                <ImageCard card={card} />
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {status === "done" && cards.length === 0 && (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted backdrop-blur-md">
          No se encontraron resultados para este tema. Prueba con otra búsqueda.
        </div>
      )}
    </div>
  );
}
