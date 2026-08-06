import { searchUnsplash } from "@/server/sources/unsplash";
import { searchTavily } from "@/server/sources/tavily";
import { searchWikipedia } from "@/server/sources/wikipedia";
import { searchYouTube } from "@/server/sources/youtube";
import { synthesizeTopic } from "@/server/gemini";
import type { ResearchEvent } from "@/types/research";

export const dynamic = "force-dynamic";

const MAX_QUERY_LENGTH = 200;

const encoder = new TextEncoder();

function encodeEvent(event: ResearchEvent): Uint8Array {
  return encoder.encode(`${JSON.stringify(event)}\n`);
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";

  if (!query || query.length > MAX_QUERY_LENGTH) {
    const event: ResearchEvent = {
      type: "error",
      message: "Parámetro 'q' inválido: debe tener entre 1 y 200 caracteres.",
    };
    return new Response(`${JSON.stringify(event)}\n`, {
      status: 400,
      headers: { "Content-Type": "application/x-ndjson; charset=utf-8" },
    });
  }

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const sources = [searchWikipedia, searchTavily, searchYouTube, searchUnsplash];

      try {
        // 1) Síntesis con Gemini: emite la tarjeta overview y limpia el query
        const synthesis = await synthesizeTopic(query);
        if (synthesis) {
          controller.enqueue(encodeEvent({ type: "card", card: synthesis.card }));
        }
        const sourceQuery = synthesis?.cleanQuery ?? query;

        // 2) Fuentes en paralelo, emitiendo tarjetas a medida que llegan
        await Promise.all(
          sources.map(async (source) => {
            const cards = await source(sourceQuery);
            for (const card of cards) {
              controller.enqueue(encodeEvent({ type: "card", card }));
            }
          })
        );
        controller.enqueue(encodeEvent({ type: "done" }));
      } catch (error) {
        console.error("[research] stream failed:", error);
        controller.enqueue(
          encodeEvent({ type: "error", message: "Error interno al investigar el tema." })
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
