"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { BackToTop } from "@/components/ui/BackToTop";
import { images } from "@/lib/images";

const HERO_FEATURES = ["localApproach", "globalExpertise", "lastingResults"] as const;

const DOMAIN_KEYS = [
  { key: "operations", href: "/expertises/brs-operations-bagages", image: images.expertise.operations },
  { key: "brs", href: "/expertises/brs-operations-bagages", image: images.cases.brs },
  { key: "certification", href: "/expertises/certification-digitale", image: images.expertise.certification },
  { key: "training", href: "/expertises/formation-aviation", image: images.expertise.training },
  { key: "consulting", href: "/contact", image: images.about },
  { key: "technology", href: "/expertises/solutions-amadeus", image: images.expertise.amadeus },
] as const;

const APPROACH_STEPS = ["understand", "design", "deploy", "optimize"] as const;

const WHY_KEYS = ["expertise", "field", "custom", "impact", "commitment"] as const;

const USE_CASE_KEYS = [
  { key: "brs", href: "/cas-d-usage/brs", image: images.cases.brs },
  { key: "airport", href: "/cas-d-usage/operations-aeroportuaires", image: images.hero },
  { key: "certification", href: "/cas-d-usage/certification-numerique", image: images.cases.certification },
  { key: "training", href: "/cas-d-usage/renforcement-competences", image: images.expertise.training },
] as const;

export function ExpertisesPageContent() {
  const t = useTranslations("expertisePage");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0">
          <Image src={images.hero} alt="" fill className="object-cover opacity-25" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/70" />
        </div>
        <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-25" />
        <NewsSectionDecor />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <SectionLabel>{t("hero.label")}</SectionLabel>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-white/65">{t("hero.subtitle")}</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {HERO_FEATURES.map((key) => (
                <div key={key} className="flex items-start gap-3">
                  <HeroIcon type={key} />
                  <p className="text-sm leading-snug text-white/70">{t(`hero.features.${key}`)}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Domaines d'expertise — max 3 par ligne */}
      <section className="section-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <SectionLabel>{t("domains.label")}</SectionLabel>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold text-white md:text-4xl">{t("domains.title")}</h2>
            <div className="gold-line mt-4" />
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOMAIN_KEYS.map(({ key, href, image }, i) => (
              <RevealOnScroll key={key} delay={i * 0.05}>
                <Link
                  href={href}
                  className="group panel-dark glow-border flex h-full flex-col overflow-hidden rounded-2xl transition hover:border-brand-green-light/30"
                >
                  <div className="flex items-start gap-4 p-5 pb-0">
                    <DomainIcon type={key} />
                    <h3 className="pt-1 text-lg font-bold leading-snug text-white">
                      {t(`domains.items.${key}.title`)}
                    </h3>
                  </div>
                  <div className="relative mx-5 mt-4 aspect-[16/9] overflow-hidden rounded-xl">
                    <Image
                      src={image}
                      alt=""
                      fill
                      className="object-cover opacity-70 transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-card/60 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="flex-1 text-sm leading-relaxed text-white/55">
                      {t(`domains.items.${key}.desc`)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-light transition group-hover:gap-3 group-hover:text-brand-yellow">
                      {t("domains.discover")}
                      →
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Notre approche */}
      <section className="bg-navy py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <RevealOnScroll>
              <SectionLabel>{t("approach.label")}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">{t("approach.title")}</h2>
              <p className="mt-5 leading-relaxed text-white/65">{t("approach.desc")}</p>
              <Link
                href="/a-propos/notre-approche-afrique"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-green-light/40 px-6 py-3 text-sm font-semibold text-brand-green-light transition hover:border-brand-green-light hover:bg-brand-green-light/5"
              >
                {t("approach.cta")}
                <span className="text-brand-yellow">→</span>
              </Link>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="panel-dark glow-border rounded-2xl p-6 md:p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  {APPROACH_STEPS.map((key, i) => (
                    <div key={key} className="relative">
                      <ApproachStepIcon type={key} />
                      <p className="mt-1 text-xs font-bold text-brand-green-light">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 font-bold text-white">{t(`approach.steps.${key}.title`)}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/55">
                        {t(`approach.steps.${key}.desc`)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="section-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center">
              <SectionLabel>{t("why.label")}</SectionLabel>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">
                {t("why.title")}
              </h2>
            </div>
          </RevealOnScroll>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_KEYS.map((key, i) => (
              <RevealOnScroll key={key} delay={i * 0.05}>
                <div className="panel-dark flex h-full flex-col rounded-2xl p-5 text-center">
                  <WhyIcon type={key} />
                  <h3 className="mt-4 text-sm font-bold text-white">{t(`why.items.${key}.title`)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/55">{t(`why.items.${key}.desc`)}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Cas d'usage */}
      <section className="bg-navy py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>{t("useCases.label")}</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">{t("useCases.title")}</h2>
                <p className="mt-4 max-w-xl text-white/60">{t("useCases.intro")}</p>
              </div>
              <Link
                href="/actualites"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-yellow transition hover:gap-3"
              >
                {t("useCases.viewAll")} →
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASE_KEYS.map(({ key, href, image }, i) => (
              <RevealOnScroll key={key} delay={i * 0.06}>
                <Link
                  href={href}
                  className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-2xl border border-white/8"
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/20" />
                  <div className="relative flex flex-1 flex-col p-5">
                    <span className="inline-flex w-fit rounded-md bg-brand-green/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-green-light">
                      {t(`useCases.items.${key}.tag`)}
                    </span>
                    <h3 className="mt-3 flex-1 text-base font-bold leading-snug text-white">
                      {t(`useCases.items.${key}.title`)}
                    </h3>
                    <span className="mt-4 text-sm font-semibold text-brand-green-light group-hover:text-brand-yellow">
                      {t("useCases.viewCase")} →
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0">
          <Image src={images.hero} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-white md:text-3xl">{t("cta.title")}</h2>
                <p className="mt-4 leading-relaxed text-white/65">{t("cta.subtitle")}</p>
              </div>
              <Link
                href="/contact"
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

function HeroIcon({ type }: { type: (typeof HERO_FEATURES)[number] }) {
  const cls = "h-5 w-5 shrink-0 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    localApproach: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    globalExpertise: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
      </svg>
    ),
    lastingResults: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function DomainIcon({ type }: { type: (typeof DOMAIN_KEYS)[number]["key"] }) {
  const cls = "h-5 w-5 shrink-0 text-brand-yellow";
  const icons: Record<typeof type, React.ReactNode> = {
    operations: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      </svg>
    ),
    brs: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      </svg>
    ),
    certification: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    training: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      </svg>
    ),
    consulting: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    technology: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
      </svg>
    ),
  };
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/25 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function ApproachStepIcon({ type }: { type: (typeof APPROACH_STEPS)[number] }) {
  const cls = "h-6 w-6 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    understand: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    design: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
    deploy: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      </svg>
    ),
    optimize: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  };
  return (
    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function WhyIcon({ type }: { type: (typeof WHY_KEYS)[number] }) {
  const cls = "mx-auto h-6 w-6 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    expertise: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    field: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
      </svg>
    ),
    custom: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 21V14M4 10V3M12 21V12M12 8V3M20 21V16M20 12V3M1 14h6M9 8h6M17 16h6" />
      </svg>
    ),
    impact: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    commitment: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  };
  return (
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-brand-green-light/25 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}
