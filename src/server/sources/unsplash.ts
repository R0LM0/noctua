import type { ResearchCard } from "@/types/research";

type UnsplashPhoto = {
  width?: number;
  height?: number;
  alt_description?: string | null;
  urls?: { regular?: string };
  links?: { html?: string };
  user?: { name?: string };
};

type UnsplashResponse = {
  results?: UnsplashPhoto[];
};

export async function searchUnsplash(query: string): Promise<ResearchCard[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) return [];

  try {
    const params = new URLSearchParams({ query, per_page: "9" });
    const res = await fetch(`https://api.unsplash.com/search/photos?${params}`, {
      headers: { Authorization: `Client-ID ${accessKey}` },
    });
    if (!res.ok) {
      console.error("[unsplash] request failed:", res.status);
      return [];
    }

    const data = (await res.json()) as UnsplashResponse;
    return (data.results ?? [])
      .filter((p) => p.urls?.regular && p.width && p.height)
      .map((p) => ({
        kind: "image" as const,
        imageUrl: p.urls!.regular!,
        imageWidth: p.width!,
        imageHeight: p.height!,
        alt: p.alt_description ?? query,
        credit: p.user?.name ?? "Unsplash",
        sourceUrl: p.links?.html ?? "https://unsplash.com",
      }));
  } catch (error) {
    console.error("[unsplash] source failed:", error);
    return [];
  }
}
