"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { USE_CASE_HUB, USE_CASE_SLUGS, type UseCaseSlug } from "@/content/use-case-slugs";

export function UseCaseSubNav({ activeSlug }: { activeSlug: UseCaseSlug }) {
  const t = useTranslations("useCasePages");

  return (
    <nav aria-label={t("common.navTitle")} className="panel-dark glow-border rounded-2xl p-5 md:p-6">
      <Link
        href={USE_CASE_HUB}
        className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-green-light transition hover:text-brand-yellow"
      >
        ← {t("common.back")}
      </Link>
      <p className="text-xs font-bold uppercase tracking-wider text-white/40">{t("common.section")}</p>
      <ul className="mt-4 space-y-1">
        {USE_CASE_SLUGS.map((slug) => {
          const isActive = slug === activeSlug;
          return (
            <li key={slug}>
              <Link
                href={`/cas-d-usage/${slug}`}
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
                {t(`nav.${slug}`)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
