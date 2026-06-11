import { setRequestLocale, getTranslations } from "next-intl/server";
import { SolutionsPageContent } from "@/components/solutions/SolutionsPageContent";
import { asLocale } from "@/lib/locale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: "solutionsPage" });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function SolutionsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  setRequestLocale(asLocale(localeParam));
  return <SolutionsPageContent />;
}
