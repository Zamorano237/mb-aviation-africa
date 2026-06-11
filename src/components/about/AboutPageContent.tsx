"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { PartnershipGraphic } from "@/components/about/PartnershipGraphic";
import { BackToTop } from "@/components/ui/BackToTop";
import { images } from "@/lib/images";

const HERO_FEATURES = ["globalStandards", "localExpertise", "operationalImpact"] as const;

const VALUE_KEYS = ["excellence", "local", "innovation", "transfer"] as const;

const BACKED_KEYS = ["sharedStandards", "sharedExpertise", "localDelivery", "globalReach"] as const;

const DELIVER_KEYS = [
  { key: "training", href: "/expertises/formation-aviation", image: images.expertise.training },
  { key: "amadeus", href: "/expertises/solutions-amadeus", image: images.expertise.amadeus },
  { key: "brs", href: "/expertises/brs-operations-bagages", image: images.expertise.operations },
  { key: "operations", href: "/expertises/brs-operations-bagages", image: images.cases.brs },
  { key: "certification", href: "/expertises/certification-digitale", image: images.expertise.certification },
  { key: "token", href: "/expertises/certification-digitale", image: images.expertise.token },
] as const;

const FOOTPRINT_FEATURES = ["regional", "panAfrican", "partnerships", "agile"] as const;

const FOOTPRINT_REGIONS = [
  { key: "west", image: images.presence },
  { key: "central", image: images.areasOfOperation },
  { key: "francophone", image: images.about },
  { key: "anglophone", image: images.hero },
] as const;

export function AboutPageContent() {
  const t = useTranslations("aboutPage");
  const common = useTranslations("common");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0">
          <Image src={images.presence} alt="" fill className="object-cover opacity-20" priority sizes="100vw" />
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
                  <div>
                    <p className="text-sm font-semibold text-white">{t(`hero.features.${key}.title`)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">
                      {t(`hero.features.${key}.desc`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="section-dark py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <RevealOnScroll>
            <SectionLabel>{t("whoWeAre.label")}</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
              {t("whoWeAre.title")}
            </h2>
            <div className="gold-line mt-4" />
            <p className="mt-6 leading-relaxed text-white/70">{t("whoWeAre.text1")}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t("whoWeAre.text2")}</p>
            <Link
              href="/expertises"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-green-light/40 px-6 py-3 text-sm font-semibold text-brand-green-light transition hover:border-brand-green-light hover:bg-brand-green-light/5"
            >
              {t("whoWeAre.cta")}
              <span className="text-brand-yellow">→</span>
            </Link>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glow-border bg-navy-card">
              <Image src={images.about} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Mission, vision, valeurs */}
      <section className="relative overflow-hidden bg-navy py-16 md:py-24">
        <div className="absolute inset-0">
          <Image src={images.areasOfOperation} alt="" fill className="object-cover opacity-10" sizes="100vw" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <SectionLabel>{t("purpose.label")}</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">{t("purpose.title")}</h2>
            <div className="gold-line mt-4" />
            <p className="mt-6 max-w-2xl leading-relaxed text-white/65">{t("purpose.intro")}</p>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <RevealOnScroll delay={0.05}>
              <PurposeCard
                icon="mission"
                title={t("purpose.mission.title")}
                desc={t("purpose.mission.desc")}
              />
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <PurposeCard
                icon="vision"
                title={t("purpose.vision.title")}
                desc={t("purpose.vision.desc")}
              />
            </RevealOnScroll>
            <RevealOnScroll delay={0.15}>
              <div className="panel-dark glow-border flex h-full flex-col rounded-2xl p-6 md:p-8">
                <PurposeIcon type="values" />
                <h3 className="mt-4 text-xl font-bold text-white">{t("purpose.values.title")}</h3>
                <div className="gold-line mt-3" />
                <ul className="mt-5 space-y-3">
                  {VALUE_KEYS.map((key) => (
                    <li key={key} className="flex items-center gap-2 text-sm text-white/75">
                      <span className="text-brand-green-light">✓</span>
                      {t(`purpose.values.items.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Soutenu par MBAviation */}
      <section className="section-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="panel-dark glow-border overflow-hidden rounded-2xl p-6 md:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
              <RevealOnScroll>
                <SectionLabel>{t("backed.label")}</SectionLabel>
                <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                  {t("backed.titleLine1")}{" "}
                  <span className="text-gradient-green">{t("backed.titleHighlight")}</span>
                </h2>
                <p className="mt-5 leading-relaxed text-white/65">{t("backed.desc")}</p>
                <Link
                  href="/expertises"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-light transition hover:text-brand-yellow"
                >
                  {common("discoverSolutions")} →
                </Link>
              </RevealOnScroll>

              <RevealOnScroll delay={0.08}>
                <PartnershipGraphic />
              </RevealOnScroll>

              <RevealOnScroll delay={0.12}>
                <ul className="space-y-5">
                  {BACKED_KEYS.map((key) => (
                    <li key={key} className="flex gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-green-light/30 bg-brand-green/10 text-xs text-brand-green-light">
                        ✓
                      </span>
                      <div>
                        <p className="font-semibold text-white">{t(`backed.items.${key}.title`)}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/55">
                          {t(`backed.items.${key}.desc`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Ce que nous déployons */}
      <section className="bg-navy py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="text-center">
              <SectionLabel>{t("deliver.label")}</SectionLabel>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">
                {t("deliver.title")}
              </h2>
              <div className="gold-line mx-auto mt-4" />
            </div>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVER_KEYS.map(({ key, href, image }, i) => (
              <RevealOnScroll key={key} delay={i * 0.05}>
                <Link
                  href={href}
                  className="group panel-dark glow-border flex h-full flex-col overflow-hidden rounded-2xl transition hover:border-brand-green-light/30"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={image}
                      alt=""
                      fill
                      className="object-cover opacity-60 transition duration-500 group-hover:scale-105 group-hover:opacity-75"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-card via-navy-card/40 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <DeliverIcon type={key} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="text-base font-bold leading-snug text-white md:text-lg">
                      {t(`deliver.items.${key}.title`)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                      {t(`deliver.items.${key}.desc`)}
                    </p>
                    <span className="mt-5 inline-flex h-8 w-8 items-center justify-center self-end rounded-lg border border-brand-green-light/30 text-brand-green-light transition group-hover:border-brand-green-light group-hover:bg-brand-green-light/10">
                      →
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Empreinte africaine */}
      <section className="section-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <RevealOnScroll>
              <SectionLabel>{t("footprint.label")}</SectionLabel>
              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">{t("footprint.title")}</h2>
              <p className="mt-5 leading-relaxed text-white/65">{t("footprint.intro")}</p>
              <ul className="mt-8 space-y-4">
                {FOOTPRINT_FEATURES.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <FootprintFeatureIcon type={key} />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {t(`footprint.features.${key}.title`)}
                      </p>
                      <p className="text-xs text-white/55">{t(`footprint.features.${key}.desc`)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>

            <div className="grid gap-4 sm:grid-cols-2">
              {FOOTPRINT_REGIONS.map(({ key, image }, i) => (
                <RevealOnScroll key={key} delay={i * 0.06}>
                  <div className="panel-dark glow-border flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="relative h-36 overflow-hidden">
                      <Image src={image} alt="" fill className="object-cover opacity-60" sizes="300px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-card to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-bold text-white">{t(`footprint.regions.${key}.title`)}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                        {t(`footprint.regions.${key}.desc`)}
                      </p>
                      <Link
                        href="/contact"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green-light hover:text-brand-yellow"
                      >
                        {t("footprint.learnMore")} →
                      </Link>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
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

function PurposeCard({ icon, title, desc }: { icon: "mission" | "vision"; title: string; desc: string }) {
  return (
    <div className="panel-dark glow-border flex h-full flex-col rounded-2xl p-6 md:p-8">
      <PurposeIcon type={icon} />
      <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
      <div className="gold-line mt-3" />
      <p className="mt-5 flex-1 text-sm leading-relaxed text-white/65">{desc}</p>
    </div>
  );
}

function PurposeIcon({ type }: { type: "mission" | "vision" | "values" }) {
  const cls = "h-6 w-6 text-brand-green-light";
  const icons = {
    mission: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v4M12 18v4" />
      </svg>
    ),
    vision: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    values: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-green-light/25 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function HeroIcon({ type }: { type: (typeof HERO_FEATURES)[number] }) {
  const cls = "h-5 w-5 shrink-0 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    globalStandards: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    localExpertise: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    operationalImpact: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  };
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function DeliverIcon({ type }: { type: (typeof DELIVER_KEYS)[number]["key"] }) {
  const cls = "h-5 w-5 text-brand-yellow";
  const icons: Record<typeof type, React.ReactNode> = {
    training: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      </svg>
    ),
    amadeus: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
      </svg>
    ),
    brs: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      </svg>
    ),
    operations: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      </svg>
    ),
    certification: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    token: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function FootprintFeatureIcon({ type }: { type: (typeof FOOTPRINT_FEATURES)[number] }) {
  const cls = "h-4 w-4 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    regional: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2" />
      </svg>
    ),
    panAfrican: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
      </svg>
    ),
    partnerships: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
    agile: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-green-light/25 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}
