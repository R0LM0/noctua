"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar({ initialQuery = "", autoFocus = false }: { initialQuery?: string; autoFocus?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/research?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface p-2 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors focus-within:border-accent">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="¿Qué quieres investigar? Ej: agujeros negros, cocina oaxaqueña…"
          autoFocus={autoFocus}
          maxLength={200}
          className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-base text-foreground placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={!query.trim()}
          className="shrink-0 rounded-xl bg-accent px-6 py-2.5 font-mono text-sm font-semibold tracking-wide text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Investigar
        </button>
      </div>
    </form>
  );
}
