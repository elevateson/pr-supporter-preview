import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Source = { n: number; label: string; url: string };

export async function MediuCard({
  kicker,
  showPageLink = false,
}: {
  kicker?: string;
  showPageLink?: boolean;
}) {
  const t = await getTranslations("leadership");
  const sources = t.raw("sources") as Source[];

  return (
    <article className="border border-line bg-white">
      <div className="h-1 bg-gold" aria-hidden="true" />
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
        <div
          className="grid h-40 w-32 shrink-0 place-items-center bg-placeholder text-center"
          role="img"
          aria-label={t("photoPending")}
        >
          <span>
            <span className="block font-display text-2xl text-navy">FM</span>
            <span className="mt-1 block px-2 text-[11px] uppercase tracking-wide text-muted">
              {t("photoPending")}
            </span>
          </span>
        </div>
        <div className="min-w-0">
          {kicker ? (
            <h2 className="font-display text-xl text-navy">{kicker}</h2>
          ) : null}
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
            {t("draftLabel")}
          </p>
          <p className={`font-display text-2xl text-navy ${kicker ? "mt-2" : "mt-1"}`}>
            {t("name")}
          </p>
          <p className="text-sm font-medium text-ink">{t("titleRole")}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">{t("bio")}</p>
          <ol className="mt-4 space-y-1 text-sm">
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
          {showPageLink ? (
            <Link href="/leadership" className="mt-4 inline-block text-sm font-semibold text-navy">
              {t("pageLink")}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
