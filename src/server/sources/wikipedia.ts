import type { ResearchCard } from "@/types/research";

const USER_AGENT = "research-canvas/0.1 (https://localhost; research-mvp)";

type WikiSummary = {
  title?: string;
  extract?: string;
  content_urls?: { desktop?: { page?: string } };
  thumbnail?: { source?: string; width?: number; height?: number };
  type?: string;
};

async function resolveTitle(query: string, lang: string): Promise<string | null> {
  // 1) Coincidencia directa por título (opensearch)
  const openSearchUrl = `https://${lang}.wikipedia.org/w/api.php?action=opensearch&format=json&origin=*&limit=1&search=${encodeURIComponent(query)}`;
  const openSearchRes = await fetch(openSearchUrl, { headers: { "User-Agent": USER_AGENT } });
  if (openSearchRes.ok) {
    const data = (await openSearchRes.json()) as [string, string[]];
    if (data[1]?.[0]) return data[1][0];
  }

  // 2) Búsqueda de texto completo (para consultas tipo frase, ej. "la historia de la IA")
  const searchUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=1&srsearch=${encodeURIComponent(query)}`;
  const searchRes = await fetch(searchUrl, { headers: { "User-Agent": USER_AGENT } });
  if (!searchRes.ok) return null;
  const data = (await searchRes.json()) as { query?: { search?: { title?: string }[] } };
  return data.query?.search?.[0]?.title ?? null;
}

async function fetchSummary(query: string, lang: string): Promise<ResearchCard | null> {
  const title = await resolveTitle(query, lang);
  if (!title) return null;

  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return null;

  const data = (await res.json()) as WikiSummary;
  const page = data.content_urls?.desktop?.page;
  if (!data.extract || !page) return null;

  return {
    kind: "summary",
    title: data.title ?? title,
    extract: data.extract,
    imageUrl: data.thumbnail?.source,
    imageWidth: data.thumbnail?.width,
    imageHeight: data.thumbnail?.height,
    sourceUrl: page,
  };
}

export async function searchWikipedia(query: string): Promise<ResearchCard[]> {
  try {
    const card = (await fetchSummary(query, "es")) ?? (await fetchSummary(query, "en"));
    return card ? [card] : [];
  } catch (error) {
    console.error("[wikipedia] source failed:", error);
    return [];
  }
}
