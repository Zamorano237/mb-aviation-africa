"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ABOUT_NAV, type AboutSlug } from "@/content/about-slugs";

export function AboutSubNav({ activeSlug }: { activeSlug: AboutSlug }) {
  const t = useTranslations("aboutSubPages");
  const nav = useTranslations("nav");

  return (
    <nav aria-label={t("nav.title")} className="panel-dark glow-border rounded-2xl p-5 md:p-6">
      <Link
        href="/a-propos"
        className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-green-light transition hover:text-brand-yellow"
      >
        ← {t("nav.back")}
      </Link>
      <p className="text-xs font-bold uppercase tracking-wider text-white/40">{nav("about")}</p>
      <ul className="mt-4 space-y-1">
        {ABOUT_NAV.map(({ slug, navKey }) => {
          const isActive = slug === activeSlug;
          return (
            <li key={slug}>
              <Link
                href={`/a-propos/${slug}`}
                className={cn(
                  "relative block rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-green/15 text-brand-green-light"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-brand-green-light" />
                )}
                {nav(`aboutSub.${navKey}`)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
