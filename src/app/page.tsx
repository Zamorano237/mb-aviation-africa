import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";

function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return routing.defaultLocale;

  for (const part of acceptLanguage.split(",")) {
    const lang = part.trim().split(";")[0]?.toLowerCase() ?? "";
    if (lang.startsWith("fr")) return "fr";
    if (lang.startsWith("en")) return "en";
  }

  return routing.defaultLocale;
}

export default async function RootPage() {
  const headersList = await headers();
  const locale = detectLocale(headersList.get("accept-language"));
  redirect(`/${locale}`);
}
