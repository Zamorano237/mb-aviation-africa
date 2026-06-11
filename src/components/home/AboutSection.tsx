"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { images } from "@/lib/images";

export function AboutSection() {
  const t = useTranslations("home.about");
  const common = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-navy py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <RevealOnScroll>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glow-border bg-navy-card">
            <Image
              src={images.about}
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <div className="gold-line mt-4" />
          <p className="mt-6 leading-relaxed text-white/70">{t("text1")}</p>
          <p className="mt-4 leading-relaxed text-white/70">{t("text2")}</p>
          <Link
            href="/a-propos"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-light transition hover:text-brand-yellow"
          >
            {common("learnMore")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
