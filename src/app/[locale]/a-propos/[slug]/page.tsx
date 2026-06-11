import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { AboutSubPageContent } from "@/components/about/AboutSubPageContent";
import { ABOUT_SLUGS, type AboutSlug } from "@/content/about-slugs";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return ABOUT_SLUGS.flatMap((slug) =>
    ["fr", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!ABOUT_SLUGS.includes(slug as AboutSlug)) return {};
  const locale = asLocale(localeParam);
  const t = await getTranslations({ locale, namespace: `aboutSubPages.${slug}` });
  return {
    title: t("metaTitle"),
    description: t("hero.subtitle"),
  };
}

export default async function AboutDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!ABOUT_SLUGS.includes(slug as AboutSlug)) notFound();
  setRequestLocale(asLocale(localeParam));
  return <AboutSubPageContent slug={slug as AboutSlug} />;
}
