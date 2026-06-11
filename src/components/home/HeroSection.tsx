"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { FeatureColumns } from "@/components/ui/FeatureColumns";
import { LightTrails } from "@/components/animations/LightTrails";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { images } from "@/lib/images";

const FEATURES = ["expertise", "amadeus", "certification", "partners"] as const;

export function HeroSection() {
  const t = useTranslations("home.hero");
  const common = useTranslations("common");

  const featureItems = FEATURES.map((key) => ({
    icon: <FeatureIcon type={key} />,
    title: t(`features.${key}.title`),
    description: t(`features.${key}.desc`),
  }));

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <Image
          src={images.hero}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
      </div>

      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-4 pt-24 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-col justify-center py-10 md:py-14">
          <RevealOnScroll>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
              {t("titleLine1")}{" "}
              <span className="text-gradient-green">{t("titleHighlight")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{t("subtitle")}</p>
            <div className="relative z-20 mt-10 flex flex-wrap gap-4">
              <Button href="/solutions" variant="primary">
                {common("discoverSolutions")}
              </Button>
              <Button href="/contact" variant="outline">
                {common("contactUs")}
              </Button>
            </div>
          </RevealOnScroll>
        </div>

        <div className="relative z-10 pb-8 pt-4">
          <RevealOnScroll delay={0.15}>
            <FeatureColumns items={featureItems} />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ type }: { type: (typeof FEATURES)[number] }) {
  const cls = "h-5 w-5 text-brand-green-light";
  const icons: Record<typeof type, React.ReactNode> = {
    expertise: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    amadeus: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    certification: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    partners: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C8 2 4 6 4 10c0 5 8 12 8 12s8-7 8-12c0-4-4-8-8-8z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  };
  return icons[type];
}
