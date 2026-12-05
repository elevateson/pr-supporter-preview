"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("language");

  const itemClass = (code: "sq" | "en") =>
    locale === code ? "font-semibold text-white" : "text-white/70";

  return (
    <nav aria-label={t("label")} className="flex shrink-0 items-center gap-1.5 text-sm">
      <Link
        href={pathname}
        locale="sq"
        hrefLang="sq"
        lang="sq"
        className={itemClass("sq")}
        aria-current={locale === "sq" ? "page" : undefined}
      >
        SQ
      </Link>
      <span aria-hidden="true">|</span>
      <Link
        href={pathname}
        locale="en"
        hrefLang="en"
        lang="en"
        className={itemClass("en")}
        aria-current={locale === "en" ? "page" : undefined}
      >
        EN
      </Link>
    </nav>
  );
}
