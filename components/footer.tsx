import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/logo";
import { XLink } from "@/components/x-link";

export async function Footer() {
  const t = await getTranslations("footer");
  const common = await getTranslations("common");

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo alt="" onDark className="h-10" />
            <p className="font-display text-base leading-snug text-white sm:text-lg">
              {common("partyName")}
              <span className="text-white/80"> · {common("supporterLabel")}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <XLink label={common("xLabel")} />
            <Link href="/join#privacy" className="text-white">
              {t("privacy")}
            </Link>
            <a href="#about-this-site" className="text-white">
              {t("aboutThisPage")}
            </a>
            <Link href="/contact" className="text-white">
              {t("contact")}
            </Link>
          </div>
        </div>
        <p id="about-this-site" className="mt-6 max-w-4xl text-sm leading-relaxed text-white/80">
          {t("disclaimer")}
        </p>
      </div>
    </footer>
  );
}
