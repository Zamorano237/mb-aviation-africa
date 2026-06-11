import { setRequestLocale, getTranslations } from "next-intl/server";
import { ExpertisesPageContent } from "@/components/expertises/ExpertisesPageContent";
import { asLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "expertisePage" });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function ExpertisesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  setRequestLocale(asLocale(localeParam));
  return <ExpertisesPageContent />;
}
