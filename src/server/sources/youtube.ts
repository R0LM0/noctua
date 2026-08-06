import type { ResearchCard } from "@/types/research";

type YouTubeSearchItem = {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    thumbnails?: { medium?: { url?: string } };
  };
};

type YouTubeSearchResponse = {
  items?: YouTubeSearchItem[];
};

export async function searchYouTube(query: string): Promise<ResearchCard[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return [];

  try {
    const params = new URLSearchParams({
      part: "snippet",
      type: "video",
      maxResults: "5",
      q: query,
      key: apiKey,
    });
    const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
    if (!res.ok) {
      console.error("[youtube] request failed:", res.status);
      return [];
    }

    const data = (await res.json()) as YouTubeSearchResponse;
    return (data.items ?? [])
      .filter((item) => item.id?.videoId && item.snippet?.title)
      .map((item) => ({
        kind: "video" as const,
        videoId: item.id!.videoId!,
        title: item.snippet!.title!,
        channel: item.snippet!.channelTitle ?? "YouTube",
        thumbnailUrl:
          item.snippet!.thumbnails?.medium?.url ??
          `https://i.ytimg.com/vi/${item.id!.videoId}/mqdefault.jpg`,
      }));
  } catch (error) {
    console.error("[youtube] source failed:", error);
    return [];
  }
}
