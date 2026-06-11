import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PremiumDetailPageContent } from "@/components/pages/PremiumDetailPageContent";
import { EXPERTISE_SLUGS, isDetailSlug } from "@/content/detail-slugs";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return EXPERTISE_SLUGS.flatMap((slug) =>
    ["fr", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("expertises", slug)) return {};
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: `detailPages.expertises.${slug}` });
  return { title: t("metaTitle"), description: t("hero.subtitle") };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("expertises", slug)) notFound();
  setRequestLocale(asLocale(localeParam));
  return <PremiumDetailPageContent section="expertises" slug={slug} />;
}
