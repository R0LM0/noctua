import type { ResearchCard } from "@/types/research";

type TavilyResult = {
  title?: string;
  url?: string;
  content?: string;
};

type TavilyResponse = {
  results?: TavilyResult[];
};

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export async function searchTavily(query: string): Promise<ResearchCard[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) return [];

  try {
    const res = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: 10,
      }),
    });
    if (!res.ok) {
      console.error("[tavily] request failed:", res.status);
      return [];
    }

    const data = (await res.json()) as TavilyResponse;
    return (data.results ?? [])
      .filter((r): r is Required<TavilyResult> => Boolean(r.title && r.url && r.content))
      .map((r) => ({
        kind: "article" as const,
        title: r.title,
        snippet: r.content,
        sourceUrl: r.url,
        sourceName: hostnameOf(r.url),
      }));
  } catch (error) {
    console.error("[tavily] source failed:", error);
    return [];
  }
}
