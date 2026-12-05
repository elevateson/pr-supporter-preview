import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MediaHub, type LinkCard, type MediaCard } from "@/components/media-hub";
import { PageIntro } from "@/components/page-intro";
import { formatDate, getLinks, getMedia } from "@/lib/content";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "media" });
  return pageMetadata(locale, "/media", t("metaTitle"), t("metaDescription"));
}

export default async function MediaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await takeLocale(params);
  const t = await getTranslations("media");
  const common = await getTranslations("common");

  const items: MediaCard[] = getMedia().map((item) => ({
    id: item.id,
    type: item.type,
    sample: item.sample,
    url: item.sourceUrl,
    title: item.title[locale],
    summary: item.summary[locale],
    dateLabel: formatDate(item.date, locale),
  }));

  const links: LinkCard[] = getLinks().map((item) => ({
    id: item.id,
    sample: item.sample,
    sourceName: item.sourceName,
    url: item.url,
    title: item.title[locale],
    summary: item.summary[locale],
    dateLabel: formatDate(item.date, locale),
  }));

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <MediaHub
          items={items}
          links={links}
          labels={{
            all: t("all"),
            photo: t("photo"),
            video: t("video"),
            press: t("press"),
            event: t("event"),
            sample: common("sample"),
            curated: t("curated"),
            empty: t("empty"),
            filtersLabel: t("filtersLabel"),
          }}
        />
      </div>
    </>
  );
}
