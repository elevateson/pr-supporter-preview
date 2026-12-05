import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MediuCard } from "@/components/mediu-card";
import { PageIntro } from "@/components/page-intro";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "leadership" });
  return pageMetadata(locale, "/leadership", t("metaTitle"), t("metaDescription"));
}

export default async function LeadershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await takeLocale(params);
  const t = await getTranslations("leadership");

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <MediuCard />
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((slot) => (
            <li key={slot} className="border border-dashed border-line bg-white p-5">
              <div className="grid h-40 place-items-center bg-placeholder text-sm text-muted">
                {t("photoPending")}
              </div>
              <h2 className="mt-4 font-display text-xl text-navy">{t("unconfirmed")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t("unconfirmedNote")}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
