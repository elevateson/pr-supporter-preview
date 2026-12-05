import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

type Fact = { text: string; cites: number[] };
type Source = { n: number; label: string; url: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata(locale, "/about", t("metaTitle"), t("metaDescription"));
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await takeLocale(params);
  const t = await getTranslations("about");
  const facts = t.raw("facts") as Fact[];
  const sources = t.raw("sources") as Source[];
  const byNumber = new Map(sources.map((source) => [source.n, source]));

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ol className="max-w-3xl list-decimal space-y-6 pl-5">
          {facts.map((fact) => (
            <li key={fact.text} className="leading-relaxed">
              {fact.text}{" "}
              {fact.cites.map((cite) => {
                const source = byNumber.get(cite);
                if (!source) return null;
                return (
                  <sup key={cite} className="ml-0.5">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy underline decoration-gold underline-offset-2"
                    >
                      [{cite}]
                    </a>
                  </sup>
                );
              })}
            </li>
          ))}
        </ol>
        <h2 className="mt-12 font-display text-2xl text-navy">{t("sourcesTitle")}</h2>
        <ol className="mt-4 max-w-3xl space-y-2 text-sm">
          {sources.map((source) => (
            <li key={source.n}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold underline-offset-4"
              >
                [{source.n}] {source.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
