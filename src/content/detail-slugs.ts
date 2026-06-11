export type DetailSection = "expertises" | "formations" | "solutions";

export const EXPERTISE_SLUGS = [
  "formation-aviation",
  "solutions-amadeus",
  "brs-operations-bagages",
  "certification-digitale",
] as const;

export const FORMATION_SLUGS = [
  "altea-customer-management",
  "altea-flight-management",
  "baggage-reconciliation-system",
  "amadeus-user-training",
] as const;

export const SOLUTION_SLUGS = [
  "compagnies-aeriennes",
  "aeroports",
  "assistants-en-escale",
  "institutions-autorites",
  "centres-formation",
] as const;

export type ExpertiseSlug = (typeof EXPERTISE_SLUGS)[number];
export type FormationSlug = (typeof FORMATION_SLUGS)[number];
export type SolutionSlug = (typeof SOLUTION_SLUGS)[number];
export type DetailSlug = ExpertiseSlug | FormationSlug | SolutionSlug;

export const DETAIL_SECTION_CONFIG: Record<
  DetailSection,
  { hubHref: string; hubKey: string; slugs: readonly string[] }
> = {
  expertises: { hubHref: "/expertises", hubKey: "expertises", slugs: EXPERTISE_SLUGS },
  formations: { hubHref: "/formations", hubKey: "formations", slugs: FORMATION_SLUGS },
  solutions: { hubHref: "/solutions", hubKey: "solutions", slugs: SOLUTION_SLUGS },
};

export function isDetailSlug(section: DetailSection, slug: string): slug is DetailSlug {
  return DETAIL_SECTION_CONFIG[section].slugs.includes(slug);
}
