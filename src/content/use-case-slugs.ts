export const USE_CASE_SLUGS = [
  "brs",
  "operations-aeroportuaires",
  "certification-numerique",
  "renforcement-competences",
] as const;

export type UseCaseSlug = (typeof USE_CASE_SLUGS)[number];

export const USE_CASE_HUB = "/actualites";

export function isUseCaseSlug(slug: string): slug is UseCaseSlug {
  return USE_CASE_SLUGS.includes(slug as UseCaseSlug);
}
