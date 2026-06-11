"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { ContactForm } from "@/components/contact/ContactForm";
import { BackToTop } from "@/components/ui/BackToTop";
import { cn } from "@/lib/utils";
import { images } from "@/lib/images";

const HERO_FEATURES = ["panAfrican", "localPartners", "adaptedSolutions", "responsiveness"] as const;

const REGIONS = [
  { key: "west", color: "bg-brand-green-light" },
  { key: "central", color: "bg-brand-yellow" },
  { key: "east", color: "bg-sky-400" },
  { key: "south", color: "bg-brand-orange" },
] as const;

export function ContactPageContent() {
  const t = useTranslations("contactPage");

  return (
    <>
      {/* Hero — Présence africaine */}
      <section className="relative overflow-hidden bg-navy pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="absolute inset-0">
          <Image src={images.presence} alt="" fill className="object-cover opacity-15" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/75" />
        </div>
        <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
        <NewsSectionDecor />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <RevealOnScroll>
              <SectionLabel>{t("hero.label")}</SectionLabel>
              <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
                {t("hero.titleLine1")}{" "}
                <span className="text-gradient-green">{t("hero.titleHighlight")}</span>
              </h1>
              <p className="mt-6 max-w-lg leading-relaxed text-white/65">{t("hero.subtitle")}</p>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6">
                {HERO_FEATURES.map((key) => (
                  <div key={key} className="flex items-start gap-3">
                    <HeroFeatureIcon type={key} />
                    <p className="text-sm leading-snug text-white/70">{t(`hero.features.${key}`)}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Présence + formulaire */}
      <section className="section-dark py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Régions */}
            <RevealOnScroll>
              <div className="panel-dark glow-border h-full rounded-2xl p-6 md:p-8">
                <SectionLabel>{t("regions.label")}</SectionLabel>
                <h2 className="mt-4 text-xl font-bold text-white">{t("regions.title")}</h2>

                <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl bg-navy">
                  <Image src={images.presence} alt="" fill className="object-cover opacity-60" sizes="400px" />
                  <div className="absolute inset-0 bg-navy/40" />
                  {REGIONS.map(({ key, color }, i) => (
                    <span
                      key={key}
                      className={cn(
                        "absolute h-3 w-3 rounded-full ring-2 ring-white/30",
                        color,
                        REGION_MARKER_POS[key],
                      )}
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>

                <ul className="mt-6 space-y-5">
                  {REGIONS.map(({ key, color }) => (
                    <li key={key} className="flex gap-3">
                      <span className={cn("mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full", color)} />
                      <div>
                        <p className="font-semibold text-white">{t(`regions.items.${key}.title`)}</p>
                        <p className="mt-1 text-sm leading-relaxed text-white/60">
                          {t(`regions.items.${key}.desc`)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Formulaire */}
            <RevealOnScroll delay={0.08}>
              <div className="panel-dark glow-border h-full rounded-2xl p-6 md:p-8">
                <SectionLabel>{t("form.label")}</SectionLabel>
                <h2 className="mt-4 text-xl font-bold text-white">{t("form.title")}</h2>
                <p className="mt-2 text-sm text-white/60">{t("form.subtitle")}</p>
                <div className="mt-6">
                  <ContactForm />
                </div>
                <a
                  href="mailto:africa@mbaviation.eu"
                  className="mt-6 inline-block text-sm text-brand-green-light transition hover:text-brand-yellow"
                >
                  africa@mbaviation.eu
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div className="absolute inset-0">
          <Image src={images.hero} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-navy/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-white md:text-3xl">
                  {t("cta.titleLine1")}{" "}
                  <span className="text-gradient-green">{t("cta.titleHighlight")}</span>
                </h2>
                <p className="mt-4 leading-relaxed text-white/65">{t("cta.subtitle")}</p>
              </div>
              <Link
                href="#contact-form"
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

const REGION_MARKER_POS: Record<(typeof REGIONS)[number]["key"], string> = {
  west: "left-[28%] top-[42%]",
  central: "left-[48%] top-[48%]",
  east: "right-[22%] top-[38%]",
  south: "left-[52%] bottom-[18%]",
};

function HeroFeatureIcon({ type }: { type: (typeof HERO_FEATURES)[number] }) {
  const cls = "h-5 w-5 shrink-0 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    panAfrican: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    localPartners: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    adaptedSolutions: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    responsiveness: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}
