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
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata(locale, "/contact", t("metaTitle"), t("metaDescription"));
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await takeLocale(params);
  const t = await getTranslations("contact");

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <section className="max-w-3xl border border-line bg-white">
          <div className="h-1 bg-gold" aria-hidden="true" />
          <p className="p-6 text-lg leading-relaxed sm:p-8">{t("body")}</p>
        </section>
      </div>
    </>
  );
}
