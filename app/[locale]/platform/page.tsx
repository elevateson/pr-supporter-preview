import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "platform" });
  return pageMetadata(locale, "/platform", t("metaTitle"), t("metaDescription"));
}

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await takeLocale(params);
  const t = await getTranslations("platform");

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <section className="max-w-3xl border border-line bg-white">
          <div className="h-1 bg-gold" aria-hidden="true" />
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">{t("soon")}</p>
            <p className="mt-3 text-lg leading-relaxed">{t("body")}</p>
          </div>
        </section>
      </div>
    </>
  );
}
