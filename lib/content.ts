import newsJson from "@/content/news.json";
import mediaJson from "@/content/media.json";
import linksJson from "@/content/links.json";
import type { Locale } from "@/i18n/routing";

export type Bilingual = Record<Locale, string>;

export type NewsItem = {
  id: string;
  sample: boolean;
  date: string;
  sourceName: string;
  sourceUrl: string;
  title: Bilingual;
  summary: Bilingual;
};

export type MediaType = "photo" | "video" | "press" | "event";

export type MediaItem = {
  id: string;
  sample: boolean;
  date: string;
  type: MediaType;
  sourceUrl: string;
  title: Bilingual;
  summary: Bilingual;
};

export type ExternalLink = {
  id: string;
  sample: boolean;
  date: string;
  sourceName: string;
  url: string;
  title: Bilingual;
  summary: Bilingual;
};

function byDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getNews(): NewsItem[] {
  return byDateDesc(newsJson as NewsItem[]);
}

export function getMedia(): MediaItem[] {
  return byDateDesc(mediaJson as MediaItem[]);
}

export function getLinks(): ExternalLink[] {
  return byDateDesc(linksJson as ExternalLink[]);
}

export function formatDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
  return new Intl.DateTimeFormat(locale === "sq" ? "sq-AL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
