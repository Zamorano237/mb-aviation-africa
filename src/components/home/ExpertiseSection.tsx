"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { images } from "@/lib/images";

const EXPERTISE_KEYS = [
  { key: "training", href: "/expertises/formation-aviation", image: images.expertise.training },
  { key: "amadeus", href: "/expertises/solutions-amadeus", image: images.expertise.amadeus },
  { key: "operations", href: "/expertises/brs-operations-bagages", image: images.expertise.operations },
  { key: "certification", href: "/expertises/certification-digitale", image: images.expertise.certification },
  { key: "token", href: "/expertises/certification-digitale", image: images.expertise.token },
] as const;

export function ExpertiseSection() {
  const t = useTranslations("home.expertise");
  const common = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-navy-light py-24 md:py-32">
      <div className="absolute inset-0">
        <Image src={images.hero} alt="" fill className="object-cover opacity-20" sizes="100vw" />
        <div className="absolute inset-0 bg-navy-light/90" />
      </div>
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold text-white md:text-4xl">{t("title")}</h2>
          <div className="gold-line mt-4" />
          <p className="mt-6 max-w-2xl leading-relaxed text-white/65">{t("intro")}</p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {EXPERTISE_KEYS.map(({ key, href, image }, i) => (
            <RevealOnScroll key={key} delay={i * 0.06}>
              <Link
                href={href}
                className="group glass-card glow-border flex h-full flex-col overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-28 overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover opacity-60 transition group-hover:scale-105 group-hover:opacity-80"
                    sizes="240px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-card to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <ExpertiseIcon type={key} />
                  <h3 className="mt-3 text-sm font-bold uppercase tracking-wide text-brand-green-light">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-white/55">
                    {t(`items.${key}.desc`)}
                  </p>
                  <span className="mt-4 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-green-light/30 text-brand-green-light transition group-hover:border-brand-green-light group-hover:bg-brand-green-light/10">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/expertises"
              className="glow-border inline-flex items-center gap-3 rounded-full border border-brand-green-light/30 bg-navy-card/80 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-brand-green-light/60 hover:bg-brand-green-light/5"
            >
              <svg className="h-4 w-4 text-brand-green-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              {common("discoverSolutions")}
              <span className="text-brand-yellow">→</span>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function ExpertiseIcon({ type }: { type: (typeof EXPERTISE_KEYS)[number]["key"] }) {
  const cls = "h-5 w-5 text-brand-yellow";
  const icons: Record<typeof type, React.ReactNode> = {
    training: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
    amadeus: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    operations: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    certification: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    token: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
  };
  return icons[type];
}
