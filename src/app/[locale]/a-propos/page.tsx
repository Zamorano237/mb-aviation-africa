import { setRequestLocale, getTranslations } from "next-intl/server";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { asLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function AboutHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  setRequestLocale(asLocale(localeParam));
  return <AboutPageContent />;
}
