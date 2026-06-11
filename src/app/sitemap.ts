import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { expertises, formations, solutions, aboutPages } from "@/content/pages";
import { USE_CASE_SLUGS } from "@/content/use-case-slugs";

const staticPaths = [
  "",
  "/a-propos",
  "/expertises",
  "/formations",
  "/solutions",
  "/contact",
  "/mentions-legales",
  "/politique-de-confidentialite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = [
    ...aboutPages.map((p) => `/a-propos/${p.slug}`),
    ...expertises.map((p) => `/expertises/${p.slug}`),
    ...formations.map((p) => `/formations/${p.slug}`),
    ...solutions.map((p) => `/solutions/${p.slug}`),
    ...USE_CASE_SLUGS.map((slug) => `/cas-d-usage/${slug}`),
  ];

  const paths = [...staticPaths, ...slugs];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `https://mbaviationafrica.com/${locale}${path}`,
      lastModified: new Date(),
    })),
  );
}
