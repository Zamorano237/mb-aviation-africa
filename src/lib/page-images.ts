import { images } from "@/lib/images";

export const hubHeroImages = {
  about: images.about,
  expertises: images.hero,
  formations: images.expertise.training,
  solutions: images.areasOfOperation,
  contact: images.presence,
  news: images.news.featured,
} as const;

export const slugImages: Record<string, string> = {
  "formation-aviation": images.expertise.training,
  "solutions-amadeus": images.expertise.amadeus,
  "brs-operations-bagages": images.expertise.operations,
  "certification-digitale": images.expertise.certification,
  "altea-customer-management": images.cases.altea,
  "altea-flight-management": images.cases.altea,
  "baggage-reconciliation-system": images.cases.brs,
  "amadeus-user-training": images.expertise.amadeus,
  "compagnies-aeriennes": images.hero,
  aeroports: images.presence,
  "assistants-en-escale": images.expertise.operations,
  "institutions-autorites": images.about,
  "centres-formation": images.expertise.training,
  "qui-sommes-nous": images.about,
  "notre-mission": images.about,
  "notre-vision": images.areasOfOperation,
  "lien-mbaviation": images.presence,
  "notre-approche-afrique": images.areasOfOperation,
};

export function getPageImage(slug: string, fallback: string = images.hero) {
  return slugImages[slug] ?? fallback;
}
