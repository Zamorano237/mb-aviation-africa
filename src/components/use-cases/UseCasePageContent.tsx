"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { FeatureColumns } from "@/components/ui/FeatureColumns";
import { UseCaseSubNav } from "@/components/use-cases/UseCaseSubNav";
import { BackToTop } from "@/components/ui/BackToTop";
import { images } from "@/lib/images";
import type { UseCaseSlug } from "@/content/use-case-slugs";

const SLUG_IMAGES: Record<UseCaseSlug, string> = {
  brs: images.cases.brs,
  "operations-aeroportuaires": images.hero,
  "certification-numerique": images.cases.certification,
  "renforcement-competences": images.expertise.training,
};

const SOLUTION_KEYS = ["o1", "o2", "o3", "o4"] as const;
const STAT_KEYS = ["s1", "s2", "s3", "s4"] as const;
const STEP_KEYS = ["p1", "p2", "p3", "p4"] as const;
const RELATED_KEYS = ["r1", "r2", "r3"] as const;

type UseCasePageContentProps = { slug: UseCaseSlug };

export function UseCasePageContent({ slug }: UseCasePageContentProps) {
  const t = useTranslations(`useCasePages.${slug}`);
  const image = SLUG_IMAGES[slug];

  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-24 pb-14 md:pt-28 md:pb-16">
        <div className="absolute inset-0">
          <Image src={image} alt="" fill className="object-cover opacity-25" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/75" />
        </div>
        <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
        <NewsSectionDecor />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <span className="inline-flex rounded-md bg-brand-green/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-green-light">
              {t("hero.tag")}
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="mt-4 text-sm font-medium text-brand-yellow">{t("hero.client")}</p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/65">{t("hero.subtitle")}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section-dark py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
              <UseCaseSubNav activeSlug={slug} />
            </RevealOnScroll>

            <div className="min-w-0 space-y-16 md:space-y-20">
              <RevealOnScroll>
                <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
                  <div>
                    <SectionLabel>{t("context.label")}</SectionLabel>
                    <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("context.title")}</h2>
                    <div className="gold-line mt-4" />
                    <p className="mt-6 leading-relaxed text-white/70">{t("context.p1")}</p>
                    <p className="mt-4 leading-relaxed text-white/70">{t("context.p2")}</p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glow-border">
                    <Image src={image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <SectionLabel>{t("solution.label")}</SectionLabel>
                <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("solution.title")}</h2>
                <p className="mt-4 max-w-2xl text-white/60">{t("solution.intro")}</p>
                <div className="mt-8">
                  <FeatureColumns
                    items={SOLUTION_KEYS.map((key, i) => ({
                      icon: (
                        <span className="text-sm font-bold text-brand-green-light">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      ),
                      title: t(`solution.items.${key}.title`),
                      description: t(`solution.items.${key}.desc`),
                    }))}
                  />
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <SectionLabel>{t("results.label")}</SectionLabel>
                <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("results.title")}</h2>
                <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {STAT_KEYS.map((key) => (
                    <div key={key} className="panel-dark glow-border rounded-xl p-5 text-center">
                      <p className="text-2xl font-bold text-brand-green-light">{t(`results.stats.${key}.value`)}</p>
                      <p className="mt-2 text-xs leading-relaxed text-white/55">{t(`results.stats.${key}.label`)}</p>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>

              <RevealOnScroll>
                <SectionLabel>{t("approach.label")}</SectionLabel>
                <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("approach.title")}</h2>
                <ul className="mt-8 space-y-4">
                  {STEP_KEYS.map((key, i) => (
                    <li key={key} className="flex gap-4 panel-dark rounded-xl p-5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-sm font-bold text-brand-green-light">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-white">{t(`approach.items.${key}.title`)}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/55">{t(`approach.items.${key}.desc`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>

              <RevealOnScroll>
                <div className="panel-dark glow-border rounded-2xl p-6 md:p-8">
                  <SectionLabel>{t("related.label")}</SectionLabel>
                  <h2 className="mt-4 text-xl font-bold text-white">{t("related.title")}</h2>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {RELATED_KEYS.map((key) => (
                      <Link
                        key={key}
                        href={t(`related.items.${key}.href`)}
                        className="inline-flex items-center gap-2 rounded-full border border-brand-green-light/30 px-4 py-2 text-sm font-semibold text-brand-green-light transition hover:border-brand-green-light hover:bg-brand-green/10"
                      >
                        {t(`related.items.${key}.title`)} →
                      </Link>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0">
          <Image src={image} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-navy/88" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-white md:text-3xl">{t("cta.title")}</h2>
                <p className="mt-4 leading-relaxed text-white/65">{t("cta.subtitle")}</p>
              </div>
              <Link
                href={t("cta.href")}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-green px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#007025]"
              >
                {t("cta.button")}
                <span className="text-brand-yellow">→</span>
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <BackToTop />
    </>
  );
}
