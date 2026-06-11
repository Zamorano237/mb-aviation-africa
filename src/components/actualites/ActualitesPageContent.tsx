"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { NewsletterForm } from "@/components/actualites/NewsletterForm";
import { BackToTop } from "@/components/ui/BackToTop";
import { images } from "@/lib/images";
import { FEATURED_ARTICLE_SLUG } from "@/content/articles";

const CASE_KEYS = ["amadeus", "baggage", "certification", "programs"] as const;
const CASE_LINKS: Record<(typeof CASE_KEYS)[number], string> = {
  amadeus: "/cas-d-usage/renforcement-competences",
  baggage: "/cas-d-usage/brs",
  certification: "/cas-d-usage/certification-numerique",
  programs: "/cas-d-usage/renforcement-competences",
};

const CASE_IMAGES: Record<(typeof CASE_KEYS)[number], string> = {
  amadeus: images.cases.altea,
  baggage: images.cases.brs,
  certification: images.cases.certification,
  programs: images.expertise.training,
};

const INSIGHT_KEYS = [
  "smartAirports",
  "talent",
  "digitalization",
  "cooperation",
  "banjul",
] as const;

const INSIGHT_IMAGES: Record<(typeof INSIGHT_KEYS)[number], string> = {
  smartAirports: images.presence,
  talent: images.news.formation,
  digitalization: images.expertise.certification,
  cooperation: images.areasOfOperation,
  banjul: images.news.featured,
};

const INSIGHT_LINKS: Record<(typeof INSIGHT_KEYS)[number], string> = {
  smartAirports: "/contact",
  talent: "/formations",
  digitalization: "/expertises/certification-digitale",
  cooperation: "/a-propos/notre-approche-afrique",
  banjul: `/actualites/${FEATURED_ARTICLE_SLUG}`,
};

const FEATURED_STATS = ["punctuality", "processing", "compliance", "teams"] as const;

export function ActualitesPageContent() {
  const t = useTranslations("newsPage");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0">
          <Image src={images.hero} alt="" fill className="object-cover opacity-20" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/70" />
        </div>
        <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-25" />
        <NewsSectionDecor />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white md:text-5xl">
              {t("hero.titleLine1")}{" "}
              <span className="text-gradient-green">{t("hero.titleHighlight")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">{t("hero.subtitle")}</p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Featured case study */}
      <section className="relative bg-navy pb-16 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <p className="section-label">{t("featured.badge")}</p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-brand-green-light/20 bg-navy-card/40">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[280px] lg:min-h-[420px]">
                  <Image
                    src={images.hero}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-card/90 via-navy-card/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-card/30" />
                  <Link
                    href="/cas-d-usage/operations-aeroportuaires"
                    className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-brand-green-light/40 bg-navy/80 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-brand-green-light hover:bg-brand-green/20"
                  >
                    {t("featured.cta")}
                    <ArrowIcon />
                  </Link>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-green-light">
                    {t("featured.category")}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold leading-snug text-white md:text-3xl">
                    {t("featured.title")}
                  </h2>
                  <p className="mt-4 leading-relaxed text-white/60">{t("featured.desc")}</p>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
                    {FEATURED_STATS.map((key) => (
                      <div key={key} className="text-center sm:text-left">
                        <StatIcon type={key} />
                        <p className="mt-2 text-lg font-bold text-brand-green-light">
                          {t(`featured.stats.${key}.value`)}
                        </p>
                        <p className="text-xs leading-snug text-white/50">
                          {t(`featured.stats.${key}.label`)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Case studies grid */}
      <section className="section-dark py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_KEYS.map((key, i) => (
              <RevealOnScroll key={key} delay={i * 0.06}>
                <Link
                  href={CASE_LINKS[key]}
                  className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-white/8"
                >
                  <Image
                    src={CASE_IMAGES[key]}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" />
                  <div className="relative flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green-light">
                      {t("cases.category")}
                    </p>
                    <h3 className="mt-2 text-base font-bold leading-snug text-white">
                      {t(`cases.items.${key}.title`)}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-white/55">
                      {t(`cases.items.${key}.desc`)}
                    </p>
                    <span className="mt-4 inline-flex h-8 w-8 items-center justify-center self-end rounded-lg border border-brand-green-light/30 text-brand-green-light transition group-hover:border-brand-green-light group-hover:bg-brand-green-light/10">
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* News & insights */}
      <section className="relative overflow-hidden bg-navy py-16 md:py-24">
        <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>{t("insights.label")}</SectionLabel>
                <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">{t("insights.title")}</h2>
              </div>
              <Link
                href="#insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow transition hover:gap-3"
              >
                {t("insights.viewAll")}
                <ArrowIcon />
              </Link>
            </div>
          </RevealOnScroll>

          <div id="insights" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {INSIGHT_KEYS.map((key, i) => (
              <RevealOnScroll key={key} delay={i * 0.05}>
                <Link
                  href={INSIGHT_LINKS[key]}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-navy-card/40 transition hover:border-brand-green-light/25"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={INSIGHT_IMAGES[key]}
                      alt=""
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="240px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-card/80 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-md bg-navy/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-green-light backdrop-blur-sm">
                      {t(`insights.items.${key}.tag`)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs text-white/40">{t(`insights.items.${key}.date`)}</p>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-white">
                      {t(`insights.items.${key}.title`)}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-white/50">
                      {t(`insights.items.${key}.desc`)}
                    </p>
                    <span className="mt-4 inline-flex h-7 w-7 items-center justify-center self-end rounded-md border border-brand-green-light/30 text-brand-green-light transition group-hover:bg-brand-green-light/10">
                      <ArrowIcon className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-dark py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="panel-dark glow-border overflow-hidden rounded-2xl p-6 md:p-10 lg:p-12">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex max-w-xl gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-brand-green-light/30 bg-brand-green/10">
                    <svg className="h-6 w-6 text-brand-green-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m2 7 10 7 10-7" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white md:text-2xl">
                      {t("newsletter.titleLine1")}{" "}
                      <span className="text-gradient-green">{t("newsletter.titleHighlight")}</span>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{t("newsletter.subtitle")}</p>
                  </div>
                </div>
                <div className="w-full lg:max-w-md lg:shrink-0">
                  <NewsletterForm />
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <BackToTop />
    </>
  );
}

function StatIcon({ type }: { type: (typeof FEATURED_STATS)[number] }) {
  const cls = "mx-auto h-6 w-6 text-brand-green-light sm:mx-0";
  const icons: Record<typeof type, React.ReactNode> = {
    punctuality: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    processing: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    compliance: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    teams: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  };
  return icons[type];
}

function ArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
