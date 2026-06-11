import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PremiumDetailPageContent } from "@/components/pages/PremiumDetailPageContent";
import { FORMATION_SLUGS, isDetailSlug } from "@/content/detail-slugs";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return FORMATION_SLUGS.flatMap((slug) =>
    ["fr", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("formations", slug)) return {};
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: `detailPages.formations.${slug}` });
  return { title: t("metaTitle"), description: t("hero.subtitle") };
}

export default async function FormationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("formations", slug)) notFound();
  setRequestLocale(asLocale(localeParam));
  return <PremiumDetailPageContent section="formations" slug={slug} />;
}
