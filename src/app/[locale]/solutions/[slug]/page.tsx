import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PremiumDetailPageContent } from "@/components/pages/PremiumDetailPageContent";
import { SOLUTION_SLUGS, isDetailSlug } from "@/content/detail-slugs";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return SOLUTION_SLUGS.flatMap((slug) =>
    ["fr", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("solutions", slug)) return {};
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: `detailPages.solutions.${slug}` });
  return { title: t("metaTitle"), description: t("hero.subtitle") };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isDetailSlug("solutions", slug)) notFound();
  setRequestLocale(asLocale(localeParam));
  return <PremiumDetailPageContent section="solutions" slug={slug} />;
}
