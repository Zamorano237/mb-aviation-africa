"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { images } from "@/lib/images";

export function ZonesSection() {
  const t = useTranslations("home.zones");

  return (
    <section className="relative min-h-[560px] overflow-hidden md:min-h-[640px] lg:min-h-[720px]">
      <Image
        src={images.areasOfOperation}
        alt=""
        fill
        className="object-cover object-[center_right] md:object-right"
        sizes="100vw"
        quality={90}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/25 md:from-navy md:via-navy/75 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-20 sm:px-6 md:min-h-[640px] lg:min-h-[720px] lg:px-8">
        <RevealOnScroll className="max-w-lg lg:max-w-xl">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-[2.75rem]">
            {t("title")}{" "}
            <span className="text-gradient-green">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-6 leading-relaxed text-white/75">{t("text1")}</p>
          <p className="mt-4 leading-relaxed text-white/75">{t("text2")}</p>
          <Link
            href="/a-propos/notre-approche-afrique"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,140,46,0.45)] transition hover:bg-[#007025] hover:shadow-[0_0_32px_rgba(124,255,0,0.35)]"
          >
            <span className="text-brand-green-light">→</span>
            {t("cta")}
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
