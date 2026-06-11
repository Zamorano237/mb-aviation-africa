"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { images } from "@/lib/images";

const KPI_KEYS = ["clients", "countries", "projects", "impact"] as const;

const CASES = [
  { key: "altea" as const, image: images.cases.altea },
  { key: "brs" as const, image: images.cases.brs },
  { key: "certification" as const, image: images.cases.certification },
  { key: "token" as const, image: images.cases.token },
] as const;

const CASE_LINKS: Record<(typeof CASES)[number]["key"], string> = {
  altea: "/cas-d-usage/renforcement-competences",
  brs: "/cas-d-usage/brs",
  certification: "/cas-d-usage/certification-numerique",
  token: "/cas-d-usage/certification-numerique",
};

export function CaseStudiesSection() {
  const t = useTranslations("home.cases");

  return (
    <section className="relative overflow-hidden bg-navy py-24 md:py-32">
      <div className="absolute inset-0">
        <Image src={images.hero} alt="" fill className="object-cover opacity-15" sizes="100vw" />
        <div className="absolute inset-0 bg-navy/85" />
      </div>
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">{t("title")}</h2>
          <div className="gold-line mt-4" />
          <p className="mt-6 max-w-2xl text-white/65">{t("intro")}</p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {KPI_KEYS.map((key) => (
              <div
                key={key}
                className="glass-card flex items-center gap-3 rounded-xl p-4"
              >
                <KpiIcon type={key} />
                <div>
                  <p className="text-lg font-bold text-brand-green-light">{t(`kpis.${key}.value`)}</p>
                  <p className="text-xs text-white/55">{t(`kpis.${key}.label`)}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CASES.map(({ key, image }, i) => (
            <RevealOnScroll key={key} delay={i * 0.08}>
              <div className="group glass-card glow-border overflow-hidden rounded-xl">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-card via-navy-card/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-white">{t(`items.${key}.title`)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/55">
                    {t(`items.${key}.desc`)}
                  </p>
                  <Link
                    href={CASE_LINKS[key]}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-green-light hover:text-brand-yellow"
                  >
                    {t("viewCase")} →
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/actualites"
              className="glow-border inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-brand-yellow/70"
            >
              <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
              {t("cta")}
              <span className="text-brand-yellow">→</span>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function KpiIcon({ type }: { type: (typeof KPI_KEYS)[number] }) {
  const cls = "h-8 w-8 shrink-0 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    clients: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    countries: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    projects: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    impact: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  };
  return icons[type];
}
