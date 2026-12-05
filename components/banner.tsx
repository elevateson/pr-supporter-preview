import { getTranslations } from "next-intl/server";
import { LanguageSwitch } from "@/components/language-switch";

export async function Banner() {
  const t = await getTranslations("common");

  return (
    <div className="bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-4 px-4 py-2 sm:px-6">
        <p className="text-sm leading-snug">{t("banner")}</p>
        <LanguageSwitch />
      </div>
    </div>
  );
}
