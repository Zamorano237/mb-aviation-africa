import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { articles, getArticle, tArticle } from "@/content/articles";
import { PageCta } from "@/components/pages/PageCta";
import { asLocale } from "@/lib/locale";

export function generateStaticParams() {
  return articles.flatMap((article) =>
    ["fr", "en"].map((locale) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = asLocale(localeParam);
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: tArticle(locale, article.title),
    description: tArticle(locale, article.excerpt),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = asLocale(localeParam);
  setRequestLocale(locale);
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <section className="relative bg-navy-light pt-24 pb-12 md:pt-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/actualites"
            className="text-sm font-medium text-brand-green-light transition hover:text-brand-yellow"
          >
            ← {locale === "fr" ? "Retour aux actualités" : "Back to news"}
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand-green-light">
            {tArticle(locale, article.category)}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
            {tArticle(locale, article.title)}
          </h1>
          <div className="mt-4 flex gap-4 text-sm text-white/45">
            <span>{tArticle(locale, article.date)}</span>
            <span>{tArticle(locale, article.readTime)}</span>
          </div>
        </div>
      </section>

      <section className="bg-navy pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={article.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <div className="space-y-5">
            {tArticle(locale, article.paragraphs).map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-white/75">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
      <PageCta />
    </>
  );
}
