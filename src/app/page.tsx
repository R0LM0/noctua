import Link from "next/link";
import { ParticleCanvas } from "@/components/particle-canvas";
import { SearchBar } from "@/components/search-bar";

const EXAMPLE_TOPICS = ["fotosíntesis", "historia del café", "inteligencia artificial"];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
      <ParticleCanvas />
      <div className="w-full max-w-3xl space-y-10 text-center">
        <div className="space-y-6">
          <span
            className="rise inline-block rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-[11px] tracking-[0.25em] text-accent uppercase backdrop-blur-md"
            style={{ animationDelay: "0.05s" }}
          >
            Investigación visual asistida
          </span>
          <h1
            className="rise font-display text-5xl leading-[1.05] tracking-tight text-balance sm:text-7xl"
            style={{ animationDelay: "0.15s" }}
          >
            Investiga cualquier tema,{" "}
            <em className="text-accent">de un vistazo</em>
          </h1>
          <p
            className="rise mx-auto max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "0.3s" }}
          >
            Escribe un tema y obtén un tablero con síntesis, referencias,
            imágenes y videos — no una lista de enlaces.
          </p>
        </div>
        <div className="rise" style={{ animationDelay: "0.45s" }}>
          <SearchBar autoFocus />
        </div>
        <div
          className="rise flex flex-wrap items-center justify-center gap-2 text-xs text-muted"
          style={{ animationDelay: "0.6s" }}
        >
          <span className="font-mono tracking-wide">Prueba con:</span>
          {EXAMPLE_TOPICS.map((topic) => (
            <Link
              key={topic}
              href={`/research?q=${encodeURIComponent(topic)}`}
              className="rounded-full border border-border bg-surface px-3 py-1 backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              {topic}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
