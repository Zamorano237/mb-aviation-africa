"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LightTrails } from "@/components/animations/LightTrails";
import { NewsSectionDecor } from "@/components/home/NewsSectionDecor";
import { PartnershipGraphic } from "@/components/about/PartnershipGraphic";
import { AboutSubNav } from "@/components/about/AboutSubNav";
import { BackToTop } from "@/components/ui/BackToTop";
import { images } from "@/lib/images";
import type { AboutSlug } from "@/content/about-slugs";

const SLUG_IMAGES: Record<AboutSlug, string> = {
  "qui-sommes-nous": images.about,
  "notre-mission": images.about,
  "notre-vision": images.areasOfOperation,
  "lien-mbaviation": images.presence,
  "notre-approche-afrique": images.areasOfOperation,
};

type AboutSubPageContentProps = { slug: AboutSlug };

export function AboutSubPageContent({ slug }: AboutSubPageContentProps) {
  const t = useTranslations(`aboutSubPages.${slug}`);

  return (
    <>
      <SubPageHero slug={slug} />

      <section className="section-dark py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
              <AboutSubNav activeSlug={slug} />
            </RevealOnScroll>

            <div className="min-w-0">
              {slug === "qui-sommes-nous" && <QuiSommesNousContent />}
              {slug === "notre-mission" && <NotreMissionContent />}
              {slug === "notre-vision" && <NotreVisionContent />}
              {slug === "lien-mbaviation" && <LienMbaviationContent />}
              {slug === "notre-approche-afrique" && <NotreApprocheContent />}
            </div>
          </div>
        </div>
      </section>

      <SubPageCta slug={slug} title={t("cta.title")} subtitle={t("cta.subtitle")} button={t("cta.button")} href={t("cta.href")} />
      <BackToTop />
    </>
  );
}

function SubPageHero({ slug }: { slug: AboutSlug }) {
  const t = useTranslations(`aboutSubPages.${slug}`);

  return (
    <section className="relative overflow-hidden bg-navy pt-24 pb-14 md:pt-28 md:pb-16">
      <div className="absolute inset-0">
        <Image src={SLUG_IMAGES[slug]} alt="" fill className="object-cover opacity-20" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/75" />
      </div>
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
      <NewsSectionDecor />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionLabel>{t("hero.label")}</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{t("hero.subtitle")}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function SubPageCta({
  slug,
  title,
  subtitle,
  button,
  href,
}: {
  slug: AboutSlug;
  title: string;
  subtitle: string;
  button: string;
  href: string;
}) {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="absolute inset-0">
        <Image src={SLUG_IMAGES[slug]} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-navy/88" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
              <p className="mt-4 leading-relaxed text-white/65">{subtitle}</p>
            </div>
            <Link
              href={href}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-green px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#007025]"
            >
              {button}
              <span className="text-brand-yellow">→</span>
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function QuiSommesNousContent() {
  const t = useTranslations("aboutSubPages.qui-sommes-nous");
  const expertiseKeys = ["training", "amadeus", "operations", "brs", "certification", "consulting"] as const;
  const valueKeys = ["excellence", "local", "innovation", "transfer"] as const;
  const expertiseLinks: Record<(typeof expertiseKeys)[number], string> = {
    training: "/expertises/formation-aviation",
    amadeus: "/expertises/solutions-amadeus",
    operations: "/expertises/brs-operations-bagages",
    brs: "/expertises/brs-operations-bagages",
    certification: "/expertises/certification-digitale",
    consulting: "/contact",
  };

  return (
    <div className="space-y-16 md:space-y-20">
      <RevealOnScroll>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">{t("intro.title")}</h2>
            <div className="gold-line mt-4" />
            <p className="mt-6 leading-relaxed text-white/70">{t("intro.p1")}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t("intro.p2")}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t("intro.p3")}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glow-border">
            <Image src={images.about} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("role.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("role.title")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {(["r1", "r2", "r3", "r4"] as const).map((key) => (
            <div key={key} className="panel-dark rounded-xl p-5">
              <h3 className="font-bold text-white">{t(`role.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`role.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("expertise.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("expertise.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("expertise.intro")}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseKeys.map((key) => (
            <Link
              key={key}
              href={expertiseLinks[key]}
              className="group panel-dark glow-border rounded-xl p-5 transition hover:border-brand-green-light/30"
            >
              <h3 className="font-bold text-white group-hover:text-brand-green-light">
                {t(`expertise.items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`expertise.items.${key}.desc`)}</p>
              <span className="mt-3 inline-block text-xs font-semibold text-brand-green-light group-hover:text-brand-yellow">
                →
              </span>
            </Link>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="panel-dark glow-border rounded-2xl p-6 md:p-8">
          <SectionLabel>{t("values.label")}</SectionLabel>
          <h2 className="mt-4 text-2xl font-bold text-white">{t("values.title")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {valueKeys.map((key) => (
              <li key={key} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-green-light/30 bg-brand-green/10 text-xs text-brand-green-light">
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-white">{t(`values.items.${key}.title`)}</p>
                  <p className="mt-1 text-sm text-white/55">{t(`values.items.${key}.desc`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </RevealOnScroll>
    </div>
  );
}

function NotreMissionContent() {
  const t = useTranslations("aboutSubPages.notre-mission");
  const pillarKeys = ["skills", "tools", "processes", "certification"] as const;
  const stakeholderKeys = ["airlines", "airports", "handlers", "institutions"] as const;

  return (
    <div className="space-y-16 md:space-y-20">
      <RevealOnScroll>
        <div className="panel-dark glow-border rounded-2xl border-l-4 border-l-brand-green-light p-6 md:p-8">
          <p className="text-lg font-medium leading-relaxed text-white md:text-xl">{t("statement")}</p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("pillars.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("pillars.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("pillars.intro")}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {pillarKeys.map((key, i) => (
            <div key={key} className="panel-dark rounded-xl p-5">
              <span className="text-xs font-bold text-brand-green-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-bold text-white">{t(`pillars.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`pillars.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("stakeholders.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("stakeholders.title")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stakeholderKeys.map((key) => (
            <div key={key} className="flex gap-4 rounded-xl border border-white/8 bg-navy-card/50 p-5">
              <StakeholderIcon type={key} />
              <div>
                <h3 className="font-bold text-white">{t(`stakeholders.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`stakeholders.items.${key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="relative overflow-hidden rounded-2xl">
          <Image src={images.presence} alt="" fill className="object-cover opacity-30" sizes="800px" />
          <div className="absolute inset-0 bg-navy/80" />
          <div className="relative p-6 md:p-8">
            <h2 className="text-xl font-bold text-white md:text-2xl">{t("commitment.title")}</h2>
            <p className="mt-4 leading-relaxed text-white/70">{t("commitment.desc")}</p>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}

function NotreVisionContent() {
  const t = useTranslations("aboutSubPages.notre-vision");
  const ambitionKeys = ["competent", "structured", "digital", "connected"] as const;
  const priorityKeys = ["p1", "p2", "p3", "p4", "p5"] as const;

  return (
    <div className="space-y-16 md:space-y-20">
      <RevealOnScroll>
        <div className="panel-dark glow-border rounded-2xl p-6 md:p-8">
          <SectionLabel>{t("vision.label")}</SectionLabel>
          <p className="mt-4 text-lg font-medium leading-relaxed text-white md:text-xl">{t("vision.text")}</p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("ambition.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("ambition.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("ambition.intro")}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {ambitionKeys.map((key) => (
            <div key={key} className="panel-dark glow-border rounded-xl p-5">
              <AmbitionIcon type={key} />
              <h3 className="mt-4 font-bold text-white">{t(`ambition.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`ambition.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("priorities.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("priorities.title")}</h2>
        <ul className="mt-8 space-y-4">
          {priorityKeys.map((key, i) => (
            <li key={key} className="flex gap-4 panel-dark rounded-xl p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-sm font-bold text-brand-green-light">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-white">{t(`priorities.items.${key}.title`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/55">{t(`priorities.items.${key}.desc`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl glow-border">
            <Image src={images.areasOfOperation} alt="" fill className="object-cover" sizes="600px" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{t("future.title")}</h2>
            <p className="mt-4 leading-relaxed text-white/70">{t("future.p1")}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t("future.p2")}</p>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}

function LienMbaviationContent() {
  const t = useTranslations("aboutSubPages.lien-mbaviation");
  const benefitKeys = ["sharedStandards", "sharedExpertise", "localDelivery", "globalReach"] as const;

  return (
    <div className="space-y-16 md:space-y-20">
      <RevealOnScroll>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">{t("intro.title")}</h2>
            <div className="gold-line mt-4" />
            <p className="mt-6 leading-relaxed text-white/70">{t("intro.p1")}</p>
            <p className="mt-4 leading-relaxed text-white/70">{t("intro.p2")}</p>
          </div>
          <PartnershipGraphic />
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("group.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("group.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("group.intro")}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {(["g1", "g2"] as const).map((key) => (
            <div key={key} className="panel-dark rounded-xl p-5">
              <h3 className="font-bold text-white">{t(`group.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`group.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("benefits.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("benefits.title")}</h2>
        <ul className="mt-8 space-y-5">
          {benefitKeys.map((key) => (
            <li key={key} className="flex gap-4 panel-dark glow-border rounded-xl p-5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand-green-light/30 bg-brand-green/10 text-sm text-brand-green-light">
                ✓
              </span>
              <div>
                <p className="font-semibold text-white">{t(`benefits.items.${key}.title`)}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/55">{t(`benefits.items.${key}.desc`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="relative overflow-hidden rounded-2xl glow-border">
          <Image src={images.presence} alt="" width={1200} height={400} className="h-48 w-full object-cover opacity-40 md:h-56" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
          <div className="relative p-6 md:p-8">
            <h2 className="text-xl font-bold text-white md:text-2xl">{t("promise.title")}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-white/70">{t("promise.desc")}</p>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}

function NotreApprocheContent() {
  const t = useTranslations("aboutSubPages.notre-approche-afrique");
  const stepKeys = ["understand", "design", "deploy", "optimize"] as const;
  const principleKeys = ["field", "excellence", "innovation", "partnership"] as const;
  const regionKeys = ["west", "central", "francophone", "anglophone"] as const;
  const regionImages: Record<(typeof regionKeys)[number], string> = {
    west: images.presence,
    central: images.areasOfOperation,
    francophone: images.about,
    anglophone: images.hero,
  };

  return (
    <div className="space-y-16 md:space-y-20">
      <RevealOnScroll>
        <p className="text-lg leading-relaxed text-white/70">{t("intro")}</p>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("method.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("method.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("method.intro")}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {stepKeys.map((key, i) => (
            <div key={key} className="panel-dark glow-border rounded-xl p-5">
              <span className="text-xs font-bold text-brand-green-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-bold text-white">{t(`method.steps.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`method.steps.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("principles.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("principles.title")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {principleKeys.map((key) => (
            <div key={key} className="panel-dark rounded-xl p-5">
              <h3 className="font-bold text-white">{t(`principles.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`principles.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <SectionLabel>{t("regions.label")}</SectionLabel>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{t("regions.title")}</h2>
        <p className="mt-4 max-w-2xl text-white/60">{t("regions.intro")}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {regionKeys.map((key) => (
            <div key={key} className="panel-dark glow-border overflow-hidden rounded-xl">
              <div className="relative h-32">
                <Image src={regionImages[key]} alt="" fill className="object-cover opacity-50" sizes="400px" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-card to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-white">{t(`regions.items.${key}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{t(`regions.items.${key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="panel-dark glow-border rounded-2xl p-6 md:p-8">
          <h2 className="text-xl font-bold text-white md:text-2xl">{t("partnership.title")}</h2>
          <p className="mt-4 leading-relaxed text-white/70">{t("partnership.desc")}</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green-light transition hover:text-brand-yellow"
          >
            {t("partnership.cta")} →
          </Link>
        </div>
      </RevealOnScroll>
    </div>
  );
}

function StakeholderIcon({ type }: { type: "airlines" | "airports" | "handlers" | "institutions" }) {
  const cls = "h-6 w-6 shrink-0 text-brand-green-light";
  const icons = {
    airlines: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </svg>
    ),
    airports: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      </svg>
    ),
    handlers: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
    institutions: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  };
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}

function AmbitionIcon({ type }: { type: "competent" | "structured" | "digital" | "connected" }) {
  const cls = "h-6 w-6 text-brand-green-light";
  const icons = {
    competent: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      </svg>
    ),
    structured: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 21V14M4 10V3M12 21V12M12 8V3M20 21V16M20 12V3M1 14h6M9 8h6M17 16h6" />
      </svg>
    ),
    digital: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
      </svg>
    ),
    connected: (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
      </svg>
    ),
  };
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-green-light/20 bg-brand-green/10">
      {icons[type]}
    </div>
  );
}
