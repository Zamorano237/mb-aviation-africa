import type { Locale } from "@/i18n/routing";
import { images } from "@/lib/images";

export type Article = {
  slug: string;
  image: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  date: Record<Locale, string>;
  readTime: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
};

export const FEATURED_ARTICLE_SLUG = "banjul-certificats-numeriques-gia";

export const articles: Article[] = [
  {
    slug: FEATURED_ARTICLE_SLUG,
    image: images.news.featured,
    title: {
      fr: "À Banjul, MBAviation remet des attestations de formation numériques à Gambia International Airlines",
      en: "In Banjul, MBAviation delivers digital training certificates to Gambia International Airlines",
    },
    category: {
      fr: "Certification digitale & tokenisation",
      en: "Digital certification & tokenization",
    },
    date: {
      fr: "22 mai 2025",
      en: "May 22, 2025",
    },
    readTime: {
      fr: "8 min de lecture",
      en: "8 min read",
    },
    excerpt: {
      fr: "À l'aéroport de Banjul (Gambie), MBAviation a remis des attestations de formation numériques à plusieurs collaborateurs de la compagnie Gambia International Airlines (GIA) ayant suivi les modules Altéa Customer Management et Flight Management.",
      en: "At Banjul airport (The Gambia), MBAviation issued digital training certificates to several Gambia International Airlines (GIA) employees who completed Altéa Customer Management and Flight Management modules.",
    },
    paragraphs: {
      fr: [
        "À l'aéroport de Banjul (Gambie), MBAviation a remis des attestations de formation numériques à plusieurs collaborateurs de la compagnie Gambia International Airlines (GIA) ayant suivi les modules Altéa Customer Management et Flight Management, deux outils de la suite Amadeus utilisés pour la gestion des passagers et des opérations de vol. Menée avec Kepler Aviation, cette opération s'inscrit dans le cadre d'un proof of concept visant à renforcer la traçabilité et la vérification des certifications professionnelles dans le secteur aérien.",
        "Concrètement, les certificats délivrés intègrent un QR code permettant de vérifier instantanément leur authenticité et leur provenance. Développé par Kepler Aviation sur la base du protocole AeroCert, le dispositif s'appuie sur la blockchain pour enregistrer une empreinte numérique du document et garantir son intégrité dans le temps. Lors de la démonstration réalisée à distance, les participants ont pu constater qu'un simple scan permet d'accéder aux principales informations du certificat et d'en confirmer la validité. Les données personnelles des titulaires ne sont pas enregistrées dans la blockchain.",
        "Pour Pierre Beunardeau, dirigeant de Kepler Aviation, cette approche répond à une problématique récurrente de vérification des diplômes et certifications. « Aujourd'hui, lorsqu'une personne souhaite vérifier un diplôme ou un certificat, elle doit souvent envoyer un e-mail ou passer un appel. Avec cette technologie, il suffit de scanner un QR code pour vérifier sa validité et sa provenance ». Les employeurs, organismes de formation et autorités peuvent ainsi accéder instantanément à une preuve fiable et vérifiable.",
        "Cette remise d'attestations marque l'aboutissement d'un projet pilote associant MBAviation, Kepler Aviation et Gambia International Airlines. « Nous sommes extrêmement fiers de participer à ce proof of concept pionnier et de devenir l'une des premières organisations à explorer l'avenir de la certification numérique », se réjouit Claire Maisongrande, Training & Airport Supervision Manager chez MBAviation.",
        "Pour Frédéric Meyer, pdg du groupe VIMPACI, l'enjeu ne se limite pas à la délivrance d'un certificat de formation. « Ces certificats ne sont pas seulement la preuve d'une réussite. Ils sont conçus pour rester vérifiables, fiables et immédiatement authentifiables tout au long de la carrière professionnelle de leurs titulaires. »",
        "Partenaire de GIA depuis 2018, MBAviation voit dans cette expérimentation une nouvelle étape de sa coopération avec la compagnie gambienne. « C'est un partenariat de long terme qui franchit aujourd'hui une nouvelle étape », souligne Thierry Rosolin, directeur général de MBAviation. Cette initiative pourrait également contribuer au développement de nouveaux parcours de formation et de réseaux de formateurs accrédités en Afrique de l'Ouest.",
      ],
      en: [
        "At Banjul airport (The Gambia), MBAviation issued digital training certificates to several Gambia International Airlines (GIA) employees who completed Altéa Customer Management and Flight Management — two Amadeus suite tools used for passenger and flight operations management. Conducted with Kepler Aviation, this operation is part of a proof of concept to strengthen traceability and verification of professional certifications in the aviation sector.",
        "The certificates include a QR code to instantly verify authenticity and origin. Built by Kepler Aviation on the AeroCert protocol, the system uses blockchain to record a digital fingerprint of the document and ensure its integrity over time. During a remote demonstration, participants saw that a simple scan provides key certificate information and confirms validity. Holders' personal data is not stored on the blockchain.",
        "For Pierre Beunardeau, CEO of Kepler Aviation, this approach addresses a recurring verification challenge. « Today, when someone wants to verify a diploma or certificate, they often have to send an email or make a phone call. With this technology, a QR code scan is enough to verify validity and origin. » Employers, training organizations and authorities can instantly access reliable, verifiable proof.",
        "This certificate handover marks the completion of a pilot project involving MBAviation, Kepler Aviation and Gambia International Airlines. « We are extremely proud to participate in this pioneering proof of concept and to be among the first organizations exploring the future of digital certification », said Claire Maisongrande, Training & Airport Supervision Manager at MBAviation.",
        "For Frédéric Meyer, CEO of the VIMPACI group, the challenge goes beyond issuing a training certificate. « These certificates are not just proof of success. They are designed to remain verifiable, reliable and immediately authenticatable throughout holders' professional careers. »",
        "A GIA partner since 2018, MBAviation sees this experiment as a new step in its cooperation with the Gambian airline. « This is a long-term partnership reaching a new milestone today », noted Thierry Rosolin, CEO of MBAviation. This initiative could also help develop new training pathways and accredited trainer networks in West Africa.",
      ],
    },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function tArticle<T extends string | string[]>(
  locale: string,
  value: Record<Locale, T>,
): T {
  return value[locale as Locale] ?? value.fr;
}
