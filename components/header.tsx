import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/logo";
import { Nav } from "@/components/nav";
import { XLink } from "@/components/x-link";

export async function Header() {
  const t = await getTranslations("common");

  return (
    <header className="relative border-b-[3px] border-gold bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Logo alt="" className="h-12 sm:h-14" />
          <span className="min-w-0">
            <span className="block font-display text-sm leading-tight text-navy sm:text-base">
              {t("partyName")}
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-navy">
              {t("supporterLabel")}
            </span>
          </span>
        </Link>
        <Nav />
        <XLink label={t("xLabel")} className="text-navy" />
      </div>
    </header>
  );
}
