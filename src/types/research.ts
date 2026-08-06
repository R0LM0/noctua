export type OverviewCard = {
  kind: "overview";
  title: string;
  overview: string;
  keyPoints: string[];
  subtopics: string[];
};

export type SummaryCard = {
  kind: "summary";
  title: string;
  extract: string;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  sourceUrl: string;
};

export type ArticleCard = {
  kind: "article";
  title: string;
  snippet: string;
  sourceUrl: string;
  sourceName: string;
};

export type ImageCard = {
  kind: "image";
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  credit: string;
  sourceUrl: string;
};

export type VideoCard = {
  kind: "video";
  videoId: string;
  title: string;
  channel: string;
  thumbnailUrl: string;
};

export type ResearchCard =
  | OverviewCard
  | SummaryCard
  | ArticleCard
  | ImageCard
  | VideoCard;

export type ResearchEvent =
  | { type: "card"; card: ResearchCard }
  | { type: "done" }
  | { type: "error"; message: string };
