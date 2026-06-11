"use client";

import { useTranslations } from "next-intl";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Button } from "@/components/ui/Button";

const CTA_FEATURES = ["training", "amadeus", "operations", "certification"] as const;

export function CtaBannerSection() {
  const t = useTranslations("home.ctaBanner");

  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl border border-brand-green/30 bg-gradient-to-br from-brand-green/20 via-navy-card to-navy">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,255,0,0.12),transparent_60%)]" />

            <div className="relative grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12 lg:p-14">
              <div>
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-brand-green-light/40 bg-brand-green/10 shadow-[0_0_30px_rgba(124,255,0,0.2)]">
                  <svg className="h-7 w-7 text-brand-green-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white md:text-3xl">{t("title")}</h2>
                <p className="mt-4 max-w-xl leading-relaxed text-white/75">{t("subtitle")}</p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {CTA_FEATURES.map((key) => (
                    <div key={key} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="text-brand-green-light">✓</span>
                      {t(`features.${key}`)}
                    </div>
                  ))}
                </div>
              </div>

              <Button href="/contact" variant="white" className="shrink-0 self-center">
                {t("button")}
              </Button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
