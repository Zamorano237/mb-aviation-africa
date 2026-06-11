export const ABOUT_SLUGS = [
  "qui-sommes-nous",
  "notre-mission",
  "notre-vision",
  "lien-mbaviation",
  "notre-approche-afrique",
] as const;

export type AboutSlug = (typeof ABOUT_SLUGS)[number];

export const ABOUT_NAV: { slug: AboutSlug; navKey: string }[] = [
  { slug: "qui-sommes-nous", navKey: "who" },
  { slug: "notre-mission", navKey: "mission" },
  { slug: "notre-vision", navKey: "vision" },
  { slug: "lien-mbaviation", navKey: "link" },
  { slug: "notre-approche-afrique", navKey: "approach" },
];
