import { setRequestLocale, getTranslations } from "next-intl/server";
import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { asLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  setRequestLocale(asLocale(localeParam));
  return <ContactPageContent />;
}
