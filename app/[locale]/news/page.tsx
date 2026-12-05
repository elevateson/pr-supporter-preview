import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { formatDate, getNews } from "@/lib/content";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMetadata(locale, "/news", t("metaTitle"), t("metaDescription"));
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await takeLocale(params);
  const t = await getTranslations("news");
  const common = await getTranslations("common");
  const news = getNews();

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {news.map((item) => (
            <li key={item.id} className="py-6">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-navy">
                {item.sample ? `${common("sample")} · ` : ""}
                {formatDate(item.date, locale)}
                {" · "}
                {item.sourceName}
              </p>
              <h2 className="mt-2 font-display text-2xl text-navy">{item.title[locale]}</h2>
              <p className="mt-2 leading-relaxed">{item.summary[locale]}</p>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-navy underline decoration-gold underline-offset-4"
              >
                {t("readSource")}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
