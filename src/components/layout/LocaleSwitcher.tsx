"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";

const LOCALES: { code: Locale; label: string; Flag: typeof FlagFr }[] = [
  { code: "fr", label: "Français", Flag: FlagFr },
  { code: "en", label: "English", Flag: FlagEn },
];

type LocaleSwitcherProps = {
  className?: string;
  onSelect?: () => void;
};

export function LocaleSwitcher({ className, onSelect }: LocaleSwitcherProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div className={cn("flex items-center gap-1.5", className)} role="group" aria-label="Language">
      {LOCALES.map(({ code, label, Flag }) => {
        const isActive = locale === code;
        return (
          <Link
            key={code}
            href={pathname}
            locale={code}
            aria-label={label}
            aria-current={isActive ? "true" : undefined}
            title={label}
            onClick={onSelect}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border transition",
              isActive
                ? "border-brand-green-light/60 bg-brand-green/15 ring-1 ring-brand-green-light/30"
                : "border-white/10 bg-white/5 opacity-70 hover:border-brand-green-light/40 hover:opacity-100",
            )}
          >
            <Flag className="h-4 w-5 rounded-[2px] shadow-sm" />
          </Link>
        );
      })}
    </div>
  );
}

function FlagFr({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" aria-hidden>
      <rect width="6.67" height="14" fill="#002395" />
      <rect x="6.67" width="6.66" height="14" fill="#fff" />
      <rect x="13.33" width="6.67" height="14" fill="#ED2939" />
    </svg>
  );
}

function FlagEn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" aria-hidden>
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#fff" strokeWidth="2.2" />
      <path d="M0 0 20 14M20 0 0 14" stroke="#C8102E" strokeWidth="1.2" />
      <path d="M10 0v14M0 7h20" stroke="#fff" strokeWidth="3.2" />
      <path d="M10 0v14M0 7h20" stroke="#C8102E" strokeWidth="1.8" />
    </svg>
  );
}
