import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { UseCasePageContent } from "@/components/use-cases/UseCasePageContent";
import { isUseCaseSlug, type UseCaseSlug } from "@/content/use-case-slugs";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return ["brs", "operations-aeroportuaires", "certification-numerique", "renforcement-competences"].flatMap(
    (slug) => ["fr", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isUseCaseSlug(slug)) return {};
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: `useCasePages.${slug}` });
  return { title: t("metaTitle"), description: t("hero.subtitle") };
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isUseCaseSlug(slug)) notFound();
  setRequestLocale(asLocale(localeParam));
  return <UseCasePageContent slug={slug as UseCaseSlug} />;
}
