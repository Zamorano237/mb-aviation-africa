import type { Locale } from "@/i18n/routing";

export type LocaleParams = { locale: string };
export type SlugParams = LocaleParams & { slug: string };

export function asLocale(locale: string): Locale {
  return (locale === "en" ? "en" : "fr") as Locale;
}
