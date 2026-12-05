import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageIntro } from "@/components/page-intro";
import { TestForm, type FormField } from "@/components/test-form";
import { takeLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

type Role = { id: string; label: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await takeLocale(params);
  const t = await getTranslations({ locale, namespace: "join" });
  return pageMetadata(locale, "/join", t("metaTitle"), t("metaDescription"));
}

function Block({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border border-line bg-white">
      <div className="h-1 bg-gold" aria-hidden="true" />
      <div className="p-6 sm:p-8">
        <h2 className="font-display text-2xl text-navy">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{note}</p>
        <div className="mt-6 max-w-xl">{children}</div>
      </div>
    </section>
  );
}

export default async function JoinPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await takeLocale(params);
  const t = await getTranslations("join");
  const roles = t.raw("roles") as Role[];

  const shared = {
    submitLabel: t("submit"),
    notice: t("notice"),
    requiredError: t("requiredError"),
    consentError: t("consentError"),
  };

  const donationFields: FormField[] = [
    { name: "name", type: "text", label: t("name"), required: true, autoComplete: "name" },
    { name: "email", type: "email", label: t("email"), required: true, autoComplete: "email" },
    { name: "message", type: "textarea", label: t("message"), required: true, autoComplete: "off" },
  ];

  const volunteerFields: FormField[] = [
    { name: "name", type: "text", label: t("name"), required: true, autoComplete: "name" },
    { name: "email", type: "email", label: t("email"), required: true, autoComplete: "email" },
    {
      name: "role",
      type: "select",
      label: t("role"),
      required: true,
      placeholder: t("rolePlaceholder"),
      options: roles.map((role) => ({ value: role.id, label: role.label })),
    },
    { name: "message", type: "textarea", label: t("message"), autoComplete: "off" },
  ];

  const memberFields: FormField[] = [
    { name: "name", type: "text", label: t("name"), required: true, autoComplete: "name" },
    { name: "email", type: "email", label: t("email"), required: true, autoComplete: "email" },
    { name: "city", type: "text", label: t("city"), required: true, autoComplete: "address-level2" },
    { name: "consent", type: "checkbox", label: t("consent"), required: true },
  ];

  return (
    <>
      <PageIntro title={t("title")} lede={t("lede")} />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <section id="privacy" className="max-w-3xl border border-line bg-white p-6">
          <h2 className="font-display text-xl text-navy">{t("privacyTitle")}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t("privacy")}</p>
        </section>
        <Block id="donation" title={t("donationTitle")} note={t("donationNote")}>
          <TestForm {...shared} fields={donationFields} />
        </Block>
        <Block id="volunteer" title={t("volunteerTitle")} note={t("volunteerNote")}>
          <p className="mb-4 text-sm text-muted">{t("rolesNote")}</p>
          <ul className="mb-6 list-disc space-y-1 pl-5 text-sm">
            {roles.map((role) => (
              <li key={role.id}>{role.label}</li>
            ))}
          </ul>
          <TestForm {...shared} fields={volunteerFields} />
        </Block>
        <Block id="membership" title={t("memberTitle")} note={t("memberNote")}>
          <TestForm {...shared} fields={memberFields} />
        </Block>
      </div>
    </>
  );
}
