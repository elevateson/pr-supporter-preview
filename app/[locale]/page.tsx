import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MediuCard } from "@/components/mediu-card";
import { MediaHub, type LinkCard, type MediaCard } from "@/components/media-hub";
import { formatDate, getLinks, getMedia, getNews } from "@/lib/content";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata(locale, "/", t("metaTitle"), t("metaDescription"));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await takeLocale(params);
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  const mediaCopy = await getTranslations("media");
  const news = getNews();

  const mediaItems: MediaCard[] = getMedia().map((item) => ({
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
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{t("eyebrow")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl text-white sm:text-5xl">
            {common("partyName")}
          </h1>
          <p className="mt-3 font-display text-xl text-white/90">{common("partyNameOther")}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{t("headline")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-gold px-5 py-3 text-sm font-semibold text-ink"
            >
              {t("learnMore")}
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center border border-white px-5 py-3 text-sm font-semibold text-white"
            >
              {t("joinVolunteer")}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        <section aria-label={t("tilesLabel")}>
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <Link href="/news" className="block border border-line bg-white">
              <div className="h-1 bg-gold" aria-hidden="true" />
              <div className="p-5">
                <h2 className="font-display text-xl text-navy">{t("newsTile")}</h2>
                <p className="mt-2 text-sm leading-relaxed">{t("newsTileText")}</p>
                <p className="mt-4 text-sm font-semibold text-navy">{t("newsTileCta")}</p>
              </div>
            </Link>
            <Link href="/media" className="block border border-line bg-white">
              <div className="h-1 bg-gold" aria-hidden="true" />
              <div className="p-5">
                <h2 className="font-display text-xl text-navy">{t("mediaTile")}</h2>
                <p className="mt-2 text-sm leading-relaxed">{t("mediaTileText")}</p>
                <p className="mt-4 text-sm font-semibold text-navy">{t("mediaTileCta")}</p>
              </div>
            </Link>
            <div className="lg:col-span-2">
              <MediuCard kicker={t("snapshotTitle")} showPageLink />
            </div>
          </div>
        </section>

        <section aria-labelledby="latest-news">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="latest-news" className="font-display text-3xl text-navy">
                {t("latestNews")}
              </h2>
              <p className="mt-1 text-sm text-muted">{t("latestNewsLede")}</p>
            </div>
            <Link href="/news" className="shrink-0 text-sm font-semibold text-navy">
              {t("allNews")}
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {news.map((item) => (
              <li key={item.id}>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col border border-line bg-white"
                >
                  <div className="h-1 bg-gold" aria-hidden="true" />
                  <div className="aspect-[16/10] bg-placeholder" />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-navy">
                      {common("sample")} · {formatDate(item.date, locale)}
                    </p>
                    <h3 className="mt-2 font-display text-lg text-navy">{item.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{item.summary[locale]}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="latest-media">
          <h2 id="latest-media" className="font-display text-3xl text-navy">
            {t("latestMedia")}
          </h2>
          <p className="mt-1 text-sm text-muted">{t("latestMediaLede")}</p>
          <div className="mt-6">
            <MediaHub
              items={mediaItems}
              links={links}
              labels={{
                all: mediaCopy("all"),
                photo: mediaCopy("photo"),
                video: mediaCopy("video"),
                press: mediaCopy("press"),
                event: mediaCopy("event"),
                sample: common("sample"),
                curated: mediaCopy("curated"),
                empty: mediaCopy("empty"),
                filtersLabel: mediaCopy("filtersLabel"),
              }}
            />
          </div>
        </section>

        <section className="border-l-4 border-gold bg-white">
          <div className="flex flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl text-navy">{t("volunteerTitle")}</h2>
              <p className="mt-1 text-sm text-muted">{t("volunteerText")}</p>
            </div>
            <Link
              href="/join"
              className="inline-flex items-center justify-center bg-gold px-5 py-2.5 text-sm font-semibold text-ink"
            >
              {t("volunteerCta")}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
