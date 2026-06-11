"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { images } from "@/lib/images";
import { FEATURED_ARTICLE_SLUG } from "@/content/articles";

const NEWS_ITEMS = [
  { key: "formation", image: images.news.formation, href: "/formations" },
  { key: "amadeus", image: images.news.amadeus, href: "/expertises/solutions-amadeus" },
  { key: "brs", image: images.news.brs, href: "/expertises/brs-operations-bagages" },
  { key: "certification", image: images.news.certification, href: "/expertises/certification-digitale" },
] as const;

export function NewsSection() {
  const t = useTranslations("home.news");

  return (
    <section className="relative overflow-hidden bg-navy py-24 md:py-32">
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
      <NewsSectionDecor />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <RevealOnScroll>
          <div className="relative max-w-2xl">
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-[2.65rem] md:leading-[1.15]">
              {t("titleLine1")}{" "}
              <span className="text-gradient-green">{t("titleHighlight")}</span>
              <br />
              {t("titleLine2")}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-[17px]">
              {t("intro")}
            </p>
          </div>
        </RevealOnScroll>

        {/* Cards grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Featured — left */}
          <RevealOnScroll className="lg:col-span-5">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-navy-card/60">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={images.news.featured}
                  alt=""
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-card/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-brand-green px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white">
                  <span className="text-brand-yellow">★</span>
                  {t("featured.badge")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center gap-4 text-xs text-white/45">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarIcon />
                    {t("featured.date")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon />
                    {t("featured.readTime")}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-white md:text-[1.35rem]">
                  {t("featured.title")}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/55">
                  {t("featured.desc")}
                </p>

                <Link
                  href={`/actualites/${FEATURED_ARTICLE_SLUG}`}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-yellow transition hover:gap-3"
                >
                  {t("readFull")}
                  <ArrowIcon />
                </Link>
              </div>
            </article>
          </RevealOnScroll>

          {/* Secondary — 2×2 right */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {NEWS_ITEMS.map(({ key, image, href }, i) => (
              <RevealOnScroll key={key} delay={i * 0.06}>
                <Link
                  href={href}
                  className="group flex h-full gap-4 overflow-hidden rounded-2xl border border-white/8 bg-navy-card/50 p-4 transition hover:border-brand-green-light/25 hover:bg-navy-card/80 md:p-5"
                >
                  <div className="flex min-w-0 flex-1 flex-col">
                    <NewsCardIcon type={key} />
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-brand-green-light">
                      {t(`items.${key}.category`)}
                    </p>
                    <h4 className="mt-1.5 text-sm font-bold leading-snug text-white md:text-[15px]">
                      {t(`items.${key}.title`)}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/45">
                      {t(`items.${key}.desc`)}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-brand-yellow">
                      {t("readMore")}
                      <ArrowIcon className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-xl md:h-[100px] md:w-[100px]">
                    <Image
                      src={image}
                      alt=""
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="100px"
                    />
                    <div className="absolute inset-0 bg-navy/20" />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        {/* View all */}
        <RevealOnScroll delay={0.15}>
          <div className="mt-14 flex justify-center">
            <Link
              href="/actualites"
              className="glow-border inline-flex items-center gap-3 rounded-full border border-brand-yellow/40 bg-navy-card/60 px-10 py-4 text-sm font-semibold text-white transition hover:border-brand-yellow/70 hover:bg-navy-card"
            >
              <svg
                className="h-4 w-4 text-brand-green-light"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
              {t("viewAll")}
              <span className="text-brand-yellow">→</span>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function NewsCardIcon({ type }: { type: (typeof NEWS_ITEMS)[number]["key"] }) {
  const icons: Record<typeof type, React.ReactNode> = {
    formation: (
      <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
    amadeus: (
      <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    brs: (
      <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    certification: (
      <svg className="h-4 w-4 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  };

  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-green-light/25 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-brand-green-light/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-brand-green-light/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function ArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
