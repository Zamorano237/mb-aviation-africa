import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { ActualitesPageContent } from "@/components/actualites/ActualitesPageContent";
import { asLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "newsPage" });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function NewsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  setRequestLocale(asLocale(localeParam));
  return <ActualitesPageContent />;
}
