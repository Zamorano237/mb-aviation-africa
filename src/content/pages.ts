import type { Locale } from "@/i18n/routing";

export type LocalizedString = Record<Locale, string>;

export type ContentPage = {
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  intro: LocalizedString;
  sections?: {
    title: LocalizedString;
    body: LocalizedString;
    items?: LocalizedString[];
  }[];
  services?: LocalizedString[];
};

export const expertises: ContentPage[] = [
  {
    slug: "formation-aviation",
    title: {
      fr: "Formation aviation",
      en: "Aviation training",
    },
    description: {
      fr: "Conception et déploiement de formations aviation adaptées aux professionnels et aux organisations.",
      en: "Design and delivery of aviation training adapted to professionals and organizations.",
    },
    intro: {
      fr: "MBAviation Africa conçoit, organise et déploie des formations aviation adaptées aux besoins des professionnels, des compagnies, des aéroports, des assistants en escale et des centres de formation.",
      en: "MBAviation Africa designs, organizes and deploys aviation training tailored to professionals, airlines, airports, ground handlers and training centers.",
    },
    services: [
      {
        fr: "Formations métiers aviation et refresh training",
        en: "Aviation job training and refresh training",
      },
      {
        fr: "Formation des agents, superviseurs et formateurs",
        en: "Training for agents, supervisors and trainers",
      },
      {
        fr: "Supports pédagogiques et évaluation des acquis",
        en: "Training materials and skills assessment",
      },
      {
        fr: "Certification et attestation digitale",
        en: "Certification and digital credentials",
      },
    ],
  },
  {
    slug: "solutions-amadeus",
    title: {
      fr: "Intégration & accompagnement Amadeus",
      en: "Amadeus integration & support",
    },
    description: {
      fr: "Accompagnement à l'intégration, au déploiement et à l'optimisation des solutions Amadeus et Altéa.",
      en: "Support for integration, deployment and optimization of Amadeus and Altéa solutions.",
    },
    intro: {
      fr: "MBAviation Africa accompagne les acteurs aviation dans l'intégration, la prise en main, le déploiement et l'optimisation des solutions Amadeus utilisées dans les opérations passagers, vols et bagages.",
      en: "MBAviation Africa supports aviation stakeholders in integrating, adopting, deploying and optimizing Amadeus solutions used in passenger, flight and baggage operations.",
    },
    services: [
      {
        fr: "Analyse des besoins et accompagnement au déploiement",
        en: "Needs analysis and deployment support",
      },
      {
        fr: "Formation des utilisateurs et documentation",
        en: "User training and documentation",
      },
      {
        fr: "Cas pratiques opérationnels et conduite du changement",
        en: "Operational use cases and change management",
      },
      {
        fr: "Support post-formation et montée en compétence",
        en: "Post-training support and skills development",
      },
    ],
  },
  {
    slug: "brs-operations-bagages",
    title: {
      fr: "BRS & opérations bagages",
      en: "BRS & baggage operations",
    },
    description: {
      fr: "Maîtrise des processus bagages, réconciliation et traçabilité opérationnelle.",
      en: "Baggage process mastery, reconciliation and operational traceability.",
    },
    intro: {
      fr: "MBAviation Africa intervient sur les processus de réconciliation bagages, de traçabilité, de conformité et d'amélioration des opérations bagages.",
      en: "MBAviation Africa supports baggage reconciliation processes, traceability, compliance and baggage operations improvement.",
    },
    services: [
      {
        fr: "Formation BRS et processus bagages",
        en: "BRS and baggage process training",
      },
      {
        fr: "Réconciliation bagages et traçabilité",
        en: "Baggage reconciliation and traceability",
      },
      {
        fr: "Bonnes pratiques terrain et réduction des anomalies",
        en: "Field best practices and anomaly reduction",
      },
      {
        fr: "Conformité opérationnelle",
        en: "Operational compliance",
      },
    ],
  },
  {
    slug: "certification-digitale",
    title: {
      fr: "Certification digitale & tokenisation",
      en: "Digital certification & tokenization",
    },
    description: {
      fr: "Dispositifs sécurisés d'évaluation, certification et vérification des compétences aviation.",
      en: "Secure systems for aviation skills assessment, certification and verification.",
    },
    intro: {
      fr: "MBAviation Africa développe des dispositifs permettant de générer, sécuriser, tracer et vérifier les attestations de formation, avec une ouverture vers la tokenisation des certificats.",
      en: "MBAviation Africa develops systems to generate, secure, track and verify training certificates, with optional certificate tokenization.",
    },
    services: [
      {
        fr: "Attestation digitale et QR code de vérification",
        en: "Digital credentials and verification QR codes",
      },
      {
        fr: "Identifiant unique et preuve d'authenticité",
        en: "Unique ID and proof of authenticity",
      },
      {
        fr: "Historique de formation et tableaux de bord",
        en: "Training history and dashboards",
      },
      {
        fr: "Tokenisation des attestations selon dispositif retenu",
        en: "Certificate tokenization based on chosen system",
      },
    ],
  },
];

export const formations: ContentPage[] = [
  {
    slug: "altea-customer-management",
    title: {
      fr: "Altéa Customer Management",
      en: "Altéa Customer Management",
    },
    description: {
      fr: "Maîtrise des processus passagers, enregistrement et embarquement.",
      en: "Master passenger processes, check-in and boarding.",
    },
    intro: {
      fr: "Formation ciblée sur Altéa Customer Management pour renforcer la maîtrise des processus passagers et des opérations client.",
      en: "Focused training on Altéa Customer Management to strengthen passenger process and customer operations mastery.",
    },
    sections: [
      {
        title: { fr: "Public cible", en: "Target audience" },
        body: {
          fr: "Agents d'escale, superviseurs, équipes opérations passagers.",
          en: "Ground agents, supervisors, passenger operations teams.",
        },
      },
      {
        title: { fr: "Durée & format", en: "Duration & format" },
        body: {
          fr: "Sur mesure — présentiel, distanciel ou hybride.",
          en: "Custom — on-site, remote or hybrid.",
        },
      },
    ],
  },
  {
    slug: "altea-flight-management",
    title: {
      fr: "Altéa Flight Management",
      en: "Altéa Flight Management",
    },
    description: {
      fr: "Maîtrise des processus vols et coordination opérationnelle.",
      en: "Master flight processes and operational coordination.",
    },
    intro: {
      fr: "Formation sur Altéa Flight Management pour renforcer la maîtrise des processus liés aux vols et à la coordination opérationnelle.",
      en: "Training on Altéa Flight Management to strengthen flight process and operational coordination mastery.",
    },
    sections: [
      {
        title: { fr: "Public cible", en: "Target audience" },
        body: {
          fr: "Agents opérations vols, superviseurs, équipes dispatch.",
          en: "Flight operations agents, supervisors, dispatch teams.",
        },
      },
    ],
  },
  {
    slug: "baggage-reconciliation-system",
    title: {
      fr: "Baggage Reconciliation System",
      en: "Baggage Reconciliation System",
    },
    description: {
      fr: "Formation BRS, réconciliation bagages et traçabilité.",
      en: "BRS training, baggage reconciliation and traceability.",
    },
    intro: {
      fr: "Permettre aux équipes de maîtriser les processus BRS, la réconciliation bagages et les exigences de traçabilité opérationnelle.",
      en: "Enable teams to master BRS processes, baggage reconciliation and operational traceability requirements.",
    },
    sections: [
      {
        title: { fr: "Compétences visées", en: "Target skills" },
        body: {
          fr: "Réconciliation, traçabilité, conformité et bonnes pratiques terrain.",
          en: "Reconciliation, traceability, compliance and field best practices.",
        },
      },
    ],
  },
  {
    slug: "amadeus-user-training",
    title: {
      fr: "Amadeus Solutions User Training",
      en: "Amadeus Solutions User Training",
    },
    description: {
      fr: "Formation utilisateurs des environnements Amadeus et Altéa.",
      en: "User training for Amadeus and Altéa environments.",
    },
    intro: {
      fr: "Permettre aux utilisateurs opérationnels de maîtriser les fonctionnalités essentielles des environnements Amadeus et Altéa dans le cadre des opérations passagers, vols et bagages.",
      en: "Enable operational users to master essential Amadeus and Altéa features for passenger, flight and baggage operations.",
    },
    sections: [
      {
        title: { fr: "Programme", en: "Program" },
        body: {
          fr: "Introduction aux environnements, processus passagers/vols/bagages, cas pratiques et évaluation des acquis.",
          en: "Environment introduction, passenger/flight/baggage processes, practical cases and assessment.",
        },
        items: [
          {
            fr: "Certification digitale possible",
            en: "Digital certification available",
          },
        ],
      },
    ],
  },
];

export const solutions: ContentPage[] = [
  {
    slug: "compagnies-aeriennes",
    title: {
      fr: "Solutions pour compagnies aériennes",
      en: "Solutions for airlines",
    },
    description: {
      fr: "Montée en compétence, outils métiers et certification digitale.",
      en: "Skills development, operational tools and digital certification.",
    },
    intro: {
      fr: "MBAviation Africa accompagne les compagnies aériennes dans la montée en compétence de leurs équipes, la maîtrise des outils métiers et la digitalisation des parcours de certification.",
      en: "MBAviation Africa supports airlines in upskilling teams, mastering operational tools and digitizing certification pathways.",
    },
    services: [
      {
        fr: "Formation Altéa CM/FM et Amadeus",
        en: "Altéa CM/FM and Amadeus training",
      },
      {
        fr: "Support opérationnel et évaluation des compétences",
        en: "Operational support and skills assessment",
      },
      {
        fr: "Certification digitale sécurisée",
        en: "Secure digital certification",
      },
    ],
  },
  {
    slug: "aeroports",
    title: {
      fr: "Solutions pour aéroports",
      en: "Solutions for airports",
    },
    description: {
      fr: "Renforcement des compétences et structuration des dispositifs de formation.",
      en: "Skills strengthening and training program structuring.",
    },
    intro: {
      fr: "MBAviation Africa accompagne les aéroports dans le renforcement des compétences opérationnelles, l'amélioration des processus au sol et la structuration de dispositifs de formation adaptés.",
      en: "MBAviation Africa supports airports in strengthening operational skills, improving ground processes and structuring tailored training programs.",
    },
    services: [
      {
        fr: "Formation opérations aéroportuaires",
        en: "Airport operations training",
      },
      {
        fr: "Processus escale et bagages",
        en: "Turnaround and baggage processes",
      },
      {
        fr: "Digitalisation des formations",
        en: "Training digitalization",
      },
    ],
  },
  {
    slug: "assistants-en-escale",
    title: {
      fr: "Solutions pour assistants en escale",
      en: "Solutions for ground handlers",
    },
    description: {
      fr: "Formation agents, superviseurs et équipes opérationnelles.",
      en: "Training for agents, supervisors and operational teams.",
    },
    intro: {
      fr: "MBAviation Africa accompagne les assistants en escale dans la formation des agents, des superviseurs et des équipes opérationnelles sur les processus passagers, vols et bagages.",
      en: "MBAviation Africa supports ground handlers in training agents, supervisors and operational teams on passenger, flight and baggage processes.",
    },
    services: [
      {
        fr: "Passenger Handling & Baggage Operations",
        en: "Passenger Handling & Baggage Operations",
      },
      {
        fr: "BRS, Altéa CM et Altéa FM",
        en: "BRS, Altéa CM and Altéa FM",
      },
      {
        fr: "Formation superviseurs et évaluation terrain",
        en: "Supervisor training and field assessment",
      },
    ],
  },
  {
    slug: "institutions-autorites",
    title: {
      fr: "Solutions pour institutions & autorités",
      en: "Solutions for institutions & authorities",
    },
    description: {
      fr: "Conformité, certification et transformation digitale du secteur aviation.",
      en: "Compliance, certification and digital transformation of the aviation sector.",
    },
    intro: {
      fr: "MBAviation Africa accompagne les institutions et autorités aviation en Afrique dans la structuration de dispositifs de certification, la gouvernance des compétences et la digitalisation des parcours de formation.",
      en: "MBAviation Africa supports aviation institutions and authorities in Africa in structuring certification systems, skills governance and training pathway digitalization.",
    },
    services: [
      {
        fr: "Certification digitale et traçabilité",
        en: "Digital certification and traceability",
      },
      {
        fr: "Structuration de référentiels compétences",
        en: "Skills framework structuring",
      },
      {
        fr: "Conformité réglementaire et audit",
        en: "Regulatory compliance and audit",
      },
    ],
  },
  {
    slug: "centres-formation",
    title: {
      fr: "Solutions pour centres de formation",
      en: "Solutions for training centers",
    },
    description: {
      fr: "Programmes certifiants, renforcement des capacités et partenariats pédagogiques.",
      en: "Certified programmes, capacity building and pedagogical partnerships.",
    },
    intro: {
      fr: "MBAviation Africa partenaire avec les centres de formation aviation pour co-construire des programmes certifiants, former les formateurs et déployer des solutions pédagogiques alignées sur les standards internationaux.",
      en: "MBAviation Africa partners with aviation training centers to co-build certified programmes, train trainers and deploy learning solutions aligned with international standards.",
    },
    services: [
      {
        fr: "Co-construction de programmes certifiants",
        en: "Co-building certified programmes",
      },
      {
        fr: "Formation de formateurs (ToT)",
        en: "Train-the-trainer (ToT)",
      },
      {
        fr: "Supports pédagogiques et évaluation",
        en: "Training materials and assessment",
      },
    ],
  },
];

export const aboutPages: ContentPage[] = [
  {
    slug: "qui-sommes-nous",
    title: { fr: "Qui sommes-nous ?", en: "Who we are" },
    description: {
      fr: "La branche africaine de MBAviation.",
      en: "The African branch of MBAviation.",
    },
    intro: {
      fr: "MBAviation Africa est la branche africaine de MBAviation. Elle a pour vocation de déployer sur le continent africain l'ensemble des expertises MBAviation dans les domaines de la formation aviation, des solutions Amadeus, des opérations aéroportuaires, de l'accompagnement métier, de la digitalisation et de la certification des compétences.",
      en: "MBAviation Africa is the African branch of MBAviation, dedicated to deploying MBAviation expertise across the continent in aviation training, Amadeus solutions, airport operations, business support, digitalization and skills certification.",
    },
  },
  {
    slug: "notre-mission",
    title: { fr: "Notre mission", en: "Our mission" },
    description: {
      fr: "Accompagner la montée en compétence aviation en Afrique.",
      en: "Support aviation skills development in Africa.",
    },
    intro: {
      fr: "Accompagner les acteurs africains de l'aviation dans la montée en compétence, l'intégration des outils opérationnels, l'amélioration des processus et la sécurisation des parcours de formation.",
      en: "Support African aviation stakeholders in skills development, operational tool integration, process improvement and secure training pathways.",
    },
  },
  {
    slug: "notre-vision",
    title: { fr: "Notre vision", en: "Our vision" },
    description: {
      fr: "Une aviation africaine connectée aux standards internationaux.",
      en: "African aviation connected to international standards.",
    },
    intro: {
      fr: "Contribuer à l'émergence d'une aviation africaine plus compétente, plus structurée, plus digitale et connectée aux standards internationaux.",
      en: "Contribute to a more skilled, structured, digital African aviation connected to international standards.",
    },
  },
  {
    slug: "lien-mbaviation",
    title: { fr: "Le lien avec MBAviation", en: "Link with MBAviation" },
    description: {
      fr: "Expertise internationale, solutions adaptées à l'Afrique.",
      en: "International expertise, Africa-adapted solutions.",
    },
    intro: {
      fr: "MBAviation Africa s'appuie sur l'expertise de MBAviation pour proposer aux acteurs africains des solutions adaptées aux réalités locales et alignées sur les exigences internationales du secteur aviation.",
      en: "MBAviation Africa leverages MBAviation expertise to offer African stakeholders solutions adapted to local realities and aligned with international aviation requirements.",
    },
  },
  {
    slug: "notre-approche-afrique",
    title: {
      fr: "Notre approche en Afrique",
      en: "Our approach in Africa",
    },
    description: {
      fr: "Excellence opérationnelle et partenariats durables.",
      en: "Operational excellence and lasting partnerships.",
    },
    intro: {
      fr: "Notre approche combine expertise métier aviation, accompagnement terrain, innovation digitale et adaptation au contexte africain, au service de partenariats durables.",
      en: "Our approach combines aviation expertise, field support, digital innovation and adaptation to the African context for lasting partnerships.",
    },
    services: [
      {
        fr: "Excellence opérationnelle et transfert de compétences",
        en: "Operational excellence and knowledge transfer",
      },
      {
        fr: "Approche terrain et innovation digitale",
        en: "Field approach and digital innovation",
      },
      {
        fr: "Adaptation au contexte africain",
        en: "Adaptation to the African context",
      },
      {
        fr: "Partenariats durables",
        en: "Lasting partnerships",
      },
    ],
  },
];

export function getBySlug<T extends { slug: string }>(items: T[], slug: string) {
  return items.find((item) => item.slug === slug);
}

export function t(locale: string, value: LocalizedString) {
  return value[locale === "en" ? "en" : "fr"];
}
