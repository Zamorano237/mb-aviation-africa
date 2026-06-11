"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";

gsap.registerPlugin(ScrollTrigger);

const AUDIENCE = [
  { key: "airline", href: "/solutions/compagnies-aeriennes", icon: "plane" },
  { key: "airport", href: "/solutions/aeroports", icon: "tower" },
  { key: "handler", href: "/solutions/assistants-en-escale", icon: "headset" },
  { key: "school", href: "/solutions/centres-formation", icon: "graduation" },
  { key: "institution", href: "/solutions/institutions-autorites", icon: "building" },
] as const;

export function AudienceSection() {
  const t = useTranslations("home.audience");
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".audience-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 82%",
            once: true,
          },
        },
      );

      grid.querySelectorAll(".orbit-ring").forEach((ring, i) => {
        gsap.to(ring, {
          rotation: 360,
          duration: 18 + i * 3,
          repeat: -1,
          ease: "none",
        });
      });

      const connector = grid.querySelector(".connector-path");
      if (connector) {
        const len = (connector as SVGPathElement).getTotalLength?.() ?? 1000;
        gsap.set(connector, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(connector, {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: grid, start: "top 75%", once: true },
        });
      }
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden bg-navy py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,255,0,0.06),transparent_55%)]" />
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl lg:text-[2.65rem]">
            {t("title")}{" "}
            <span className="text-gradient-green">{t("titleHighlight")}</span>
          </h2>
          <div className="gold-line mt-5" />
          {t("intro") && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/55">{t("intro")}</p>
          )}
        </RevealOnScroll>

        <div ref={gridRef} className="relative mt-16 md:mt-20">
          {/* Ligne de connexion desktop */}
          <svg
            className="pointer-events-none absolute left-[10%] right-[10%] top-[72px] hidden h-24 w-[80%] lg:block"
            viewBox="0 0 800 80"
            fill="none"
            aria-hidden
          >
            <path
              className="connector-path"
              d="M40 40 Q200 8 400 40 T760 40"
              stroke="url(#audience-line)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.5"
            />
            <defs>
              <linearGradient id="audience-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7cff00" stopOpacity="0" />
                <stop offset="30%" stopColor="#7cff00" />
                <stop offset="70%" stopColor="#ffb000" />
                <stop offset="100%" stopColor="#7cff00" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {AUDIENCE.map(({ key, href, icon }) => (
              <Link
                key={key}
                href={href}
                className="audience-card group relative flex flex-col items-center rounded-2xl border border-white/5 bg-navy-card/40 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-green-light/25 hover:bg-navy-card/70 hover:shadow-[0_8px_40px_rgba(124,255,0,0.12)]"
              >
                <div className="relative mb-6 flex h-[104px] w-[104px] items-center justify-center">
                  <svg
                    className="orbit-ring absolute inset-0 h-full w-full"
                    viewBox="0 0 104 104"
                    aria-hidden
                  >
                    <circle
                      cx="52"
                      cy="52"
                      r="48"
                      fill="none"
                      stroke="rgba(124,255,0,0.15)"
                      strokeWidth="1"
                      strokeDasharray="6 10"
                    />
                  </svg>
                  <svg
                    className="orbit-ring absolute inset-0 h-full w-full"
                    viewBox="0 0 104 104"
                    style={{ animationDirection: "reverse" }}
                    aria-hidden
                  >
                    <circle
                      cx="52"
                      cy="52"
                      r="42"
                      fill="none"
                      stroke="rgba(255,176,0,0.2)"
                      strokeWidth="0.75"
                      strokeDasharray="4 14"
                    />
                  </svg>
                  <div className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border border-brand-green-light/30 bg-gradient-to-br from-brand-green/15 via-navy-card/80 to-navy shadow-[0_0_24px_rgba(124,255,0,0.12)] transition duration-300 group-hover:border-brand-green-light/60 group-hover:shadow-[0_0_36px_rgba(124,255,0,0.25)]">
                    <AudienceIcon type={icon} />
                  </div>
                </div>

                <h3 className="text-sm font-bold leading-snug text-white transition group-hover:text-brand-green-light md:text-[0.95rem]">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-white/45 transition group-hover:text-white/65">
                  {t(`items.${key}.desc`)}
                </p>

                <span className="mt-5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-green-light/0 text-brand-yellow opacity-0 transition-all duration-300 group-hover:border-brand-green-light/30 group-hover:opacity-100">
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
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AudienceIcon({ type }: { type: string }) {
  const cls =
    "h-9 w-9 text-brand-green-light transition-transform duration-300 group-hover:scale-110";
  switch (type) {
    case "plane":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      );
    case "tower":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v4M8 6h8M10 10h4l-1 12h-2L10 10z" />
          <path d="M6 22h12" />
        </svg>
      );
    case "headset":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 11h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H3v-7zM21 11h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v-7z" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "graduation":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 21h18M6 21V7l6-4 6 4v14" />
          <path d="M9 21v-4h6v4" />
        </svg>
      );
  }
}
