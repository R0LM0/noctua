import type { OverviewCard } from "@/types/research";

export type TopicSynthesis = {
  card: OverviewCard;
  cleanQuery: string;
};

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
};

type SynthesisPayload = {
  cleanQuery?: string;
  title?: string;
  overview?: string;
  keyPoints?: string[];
  subtopics?: string[];
};

const MODEL = "gemini-flash-latest";
const TIMEOUT_MS = 15_000;

function buildPrompt(query: string): string {
  return `Eres un asistente de investigación. Para el tema: "${query}"

Responde ÚNICAMENTE con un objeto JSON válido (sin markdown, sin comentarios) con esta forma exacta:
{
  "cleanQuery": "el término de búsqueda limpio y específico del tema (sin muletillas, puntuación ni palabras de relleno)",
  "title": "el nombre canónico del tema",
  "overview": "síntesis del tema en español, 2 párrafos cortos, tono divulgativo y preciso",
  "keyPoints": ["5 puntos clave del tema, cada uno de una sola oración"],
  "subtopics": ["4 subtemas concretos para seguir investigando, de 2 a 5 palabras cada uno"]
}`;
}

export async function synthesizeTopic(query: string): Promise<TopicSynthesis | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          contents: [{ parts: [{ text: buildPrompt(query) }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.7,
            maxOutputTokens: 4096,
          },
        }),
      }
    );
    if (!res.ok) {
      console.error("[gemini] request failed:", res.status);
      return null;
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;

    const parsed = JSON.parse(text) as SynthesisPayload;
    if (!parsed.overview) return null;

    return {
      cleanQuery: parsed.cleanQuery?.trim() || query,
      card: {
        kind: "overview",
        title: parsed.title?.trim() || query,
        overview: parsed.overview,
        keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints.slice(0, 6) : [],
        subtopics: Array.isArray(parsed.subtopics) ? parsed.subtopics.slice(0, 5) : [],
      },
    };
  } catch (error) {
    console.error("[gemini] source failed:", error);
    return null;
  }
}
