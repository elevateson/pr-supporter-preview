import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

const titleSuffix: Record<Locale, string> = {
  sq: "Partia Republikane e Shqipërisë",
  en: "Republican Party of Albania",
};

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title: { absolute: `${title} · ${titleSuffix[locale]}` },
    description,
    alternates: alternatesFor(locale, path),
  };
}

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

/** path is "" for home or "/about", "/leadership", and so on. */
export function alternatesFor(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const code of routing.locales) {
    languages[code] = `/${code}${suffix}`;
  }
  languages["x-default"] = `/sq${suffix}`;
  return {
    canonical: `/${locale}${suffix}`,
    languages,
  };
}
