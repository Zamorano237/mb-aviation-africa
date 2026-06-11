import fs from "fs";

const pages = {
  fr: {
    common: { navTitle: "Navigation cas d'usage", back: "Retour aux cas d'usage", section: "Cas d'usage" },
    nav: {
      brs: "Mise en place d'un système BRS",
      "operations-aeroportuaires": "Opérations aéroportuaires",
      "certification-numerique": "Certification numérique",
      "renforcement-competences": "Renforcement des compétences",
    },
    brs: {
      metaTitle: "Cas d'usage BRS — MBAviation Africa",
      hero: {
        tag: "BRS",
        title: "Mise en place d'un système BRS",
        client: "Compagnie aérienne africaine — escale régionale",
        subtitle: "Déploiement d'un système de réconciliation bagages pour réduire les pertes, améliorer la traçabilité et renforcer la conformité opérationnelle.",
      },
      context: {
        label: "Contexte",
        title: "Des processus bagages à fiabiliser",
        p1: "Face à une hausse du trafic passagers et des exigences de traçabilité, une compagnie africaine devait structurer ses processus BRS et réduire les incidents bagages en escale.",
        p2: "Les équipes manquaient d'harmonisation sur les procédures de réconciliation et la conformité aux standards internationaux était difficile à démontrer.",
      },
      solution: {
        label: "Notre solution",
        title: "Un déploiement BRS complet",
        intro: "MBAviation Africa a accompagné la compagnie de l'audit initial à la montée en compétence des équipes.",
        items: {
          o1: { title: "Audit & cartographie", desc: "Analyse des flux bagages et identification des points de rupture." },
          o2: { title: "Déploiement BRS", desc: "Paramétrage, intégration et mise en service du système." },
          o3: { title: "Formation terrain", desc: "Parcours agents et superviseurs sur réconciliation et traçabilité." },
          o4: { title: "Suivi & optimisation", desc: "Indicateurs de performance et ajustements continus." },
        },
      },
      results: {
        label: "Résultats",
        title: "Impact mesurable",
        stats: {
          s1: { value: "-35%", label: "Incidents bagages" },
          s2: { value: "100%", label: "Traçabilité conforme" },
          s3: { value: "+120", label: "Agents formés" },
          s4: { value: "-18%", label: "Temps de traitement" },
        },
      },
      approach: {
        label: "Notre approche",
        title: "4 étapes clés du projet",
        items: {
          p1: { title: "Diagnostic", desc: "Analyse des processus existants et des contraintes opérationnelles." },
          p2: { title: "Conception", desc: "Définition du dispositif BRS et du plan de formation." },
          p3: { title: "Déploiement", desc: "Mise en service et accompagnement terrain des équipes." },
          p4: { title: "Consolidation", desc: "Évaluation des acquis et optimisation des procédures." },
        },
      },
      related: {
        label: "En savoir plus",
        title: "Expertises associées",
        items: {
          r1: { title: "Expertise BRS", href: "/expertises/brs-operations-bagages" },
          r2: { title: "Formation BRS", href: "/formations/baggage-reconciliation-system" },
          r3: { title: "Solutions handlers", href: "/solutions/assistants-en-escale" },
        },
      },
      cta: { title: "Un projet BRS similaire ?", subtitle: "Contactez nos experts pour évaluer vos processus bagages.", button: "Parler à un expert", href: "/contact" },
    },
    "operations-aeroportuaires": {
      metaTitle: "Cas d'usage opérations aéroportuaires — MBAviation Africa",
      hero: {
        tag: "Aéroport",
        title: "Optimisation des opérations aéroportuaires",
        client: "Plateforme aéroportuaire — Afrique de l'Ouest",
        subtitle: "Modernisation des opérations au sol, formation des équipes et amélioration de la ponctualité des vols.",
      },
      context: {
        label: "Contexte",
        title: "Moderniser les opérations au sol",
        p1: "Un aéroport en croissance devait améliorer ses processus d'escale, réduire les retards et structurer la montée en compétence de ses équipes au sol.",
        p2: "Les flux passagers et bagages nécessitaient une harmonisation des procédures et un renforcement de la coordination entre les acteurs de l'escale.",
      },
      solution: {
        label: "Notre solution",
        title: "Accompagnement opérationnel complet",
        intro: "De l'audit des processus à la formation des équipes, un déploiement structuré pour des gains durables.",
        items: {
          o1: { title: "Audit opérationnel", desc: "Analyse des flux passagers, vols et bagages." },
          o2: { title: "Optimisation processus", desc: "Redéfinition des procédures d'escale et des points clés." },
          o3: { title: "Formation équipes", desc: "Montée en compétence agents et superviseurs." },
          o4: { title: "Pilotage performance", desc: "Indicateurs de ponctualité et tableaux de bord." },
        },
      },
      results: {
        label: "Résultats",
        title: "Impact mesurable",
        stats: {
          s1: { value: "+18%", label: "Ponctualité" },
          s2: { value: "-22%", label: "Temps de traitement" },
          s3: { value: "+120", label: "Équipes formées" },
          s4: { value: "100%", label: "Conformité renforcée" },
        },
      },
      approach: {
        label: "Notre approche",
        title: "4 phases du projet",
        items: {
          p1: { title: "Comprendre", desc: "Immersion terrain et analyse des contraintes opérationnelles." },
          p2: { title: "Concevoir", desc: "Co-construction du plan d'optimisation et de formation." },
          p3: { title: "Déployer", desc: "Mise en œuvre sur site et transfert de compétences." },
          p4: { title: "Optimiser", desc: "Mesure des résultats et amélioration continue." },
        },
      },
      related: {
        label: "En savoir plus",
        title: "Solutions associées",
        items: {
          r1: { title: "Solutions aéroports", href: "/solutions/aeroports" },
          r2: { title: "Opérations aéroportuaires", href: "/expertises/brs-operations-bagages" },
          r3: { title: "Formations", href: "/formations" },
        },
      },
      cta: { title: "Optimisez vos opérations aéroportuaires", subtitle: "Discutons de vos enjeux de performance au sol.", button: "Nous contacter", href: "/contact" },
    },
    "certification-numerique": {
      metaTitle: "Cas d'usage certification numérique — MBAviation Africa",
      hero: {
        tag: "Certification",
        title: "Digitalisation des certificats de formation",
        client: "Gambia International Airlines — Banjul, Gambie",
        subtitle: "Première remise d'attestations de formation numériques vérifiables via QR code et blockchain pour des collaborateurs formés sur Altéa CM & FM.",
      },
      context: {
        label: "Contexte",
        title: "Sécuriser et vérifier les certifications",
        p1: "À l'aéroport de Banjul, MBAviation a remis des attestations numériques à des collaborateurs de Gambia International Airlines formés sur Altéa Customer Management et Flight Management.",
        p2: "Ce proof of concept avec Kepler Aviation vise à renforcer la traçabilité et la vérification instantanée des certifications professionnelles dans le secteur aérien africain.",
      },
      solution: {
        label: "Notre solution",
        title: "Certification digitale sécurisée",
        intro: "Un dispositif complet combinant formation, attestations numériques et vérification blockchain.",
        items: {
          o1: { title: "Formation Altéa CM/FM", desc: "Parcours certifiants pour les équipes opérationnelles GIA." },
          o2: { title: "Attestations QR code", desc: "Certificats vérifiables instantanément par scan." },
          o3: { title: "Blockchain AeroCert", desc: "Empreinte numérique garantissant l'intégrité du document." },
          o4: { title: "Gouvernance", desc: "Traçabilité pour employeurs, formateurs et autorités." },
        },
      },
      results: {
        label: "Résultats",
        title: "Impact du projet pilote",
        stats: {
          s1: { value: "100%", label: "Vérification instantanée" },
          s2: { value: "0", label: "Données personnelles en blockchain" },
          s3: { value: "1er", label: "PoC certification Afrique de l'Ouest" },
          s4: { value: "2018→", label: "Partenariat GIA durable" },
        },
      },
      approach: {
        label: "Notre approche",
        title: "Du proof of concept au déploiement",
        items: {
          p1: { title: "Formation", desc: "Modules Altéa CM et FM pour les équipes GIA." },
          p2: { title: "Digitalisation", desc: "Génération d'attestations numériques sécurisées." },
          p3: { title: "Validation", desc: "Démonstration de vérification à distance." },
          p4: { title: "Extension", desc: "Modèle réplicable pour d'autres compagnies africaines." },
        },
      },
      related: {
        label: "En savoir plus",
        title: "Aller plus loin",
        items: {
          r1: { title: "Article complet Banjul", href: "/actualites/banjul-certificats-numeriques-gia" },
          r2: { title: "Certification digitale", href: "/expertises/certification-digitale" },
          r3: { title: "Solutions compagnies", href: "/solutions/compagnies-aeriennes" },
        },
      },
      cta: { title: "Digitalisez vos certifications", subtitle: "Découvrez comment sécuriser vos parcours de formation.", button: "Parler à un expert", href: "/contact" },
    },
    "renforcement-competences": {
      metaTitle: "Cas d'usage renforcement compétences — MBAviation Africa",
      hero: {
        tag: "Formation",
        title: "Renforcement des compétences opérationnelles",
        client: "Acteur aviation africain — multi-sites",
        subtitle: "Structuration d'un programme de montée en compétence sur Altéa, Amadeus et opérations au sol pour des équipes réparties sur plusieurs sites.",
      },
      context: {
        label: "Contexte",
        title: "Harmoniser les compétences sur plusieurs sites",
        p1: "Un acteur aviation devait aligner les pratiques opérationnelles de ses équipes sur plusieurs escales, avec des niveaux de compétence hétérogènes et des standards internationaux exigeants.",
        p2: "L'enjeu : structurer un parcours certifiant, former les formateurs internes et garantir la traçabilité des acquis.",
      },
      solution: {
        label: "Notre solution",
        title: "Programme de montée en compétence",
        intro: "Un dispositif complet de formation, évaluation et certification digitale.",
        items: {
          o1: { title: "Diagnostic compétences", desc: "Évaluation des niveaux et cartographie des écarts." },
          o2: { title: "Parcours certifiants", desc: "Modules Altéa CM/FM, Amadeus et opérations au sol." },
          o3: { title: "Formation de formateurs", desc: "ToT pour autonomiser les équipes internes." },
          o4: { title: "Certification digitale", desc: "Attestations vérifiables pour chaque apprenant." },
        },
      },
      results: {
        label: "Résultats",
        title: "Impact mesurable",
        stats: {
          s1: { value: "+200", label: "Professionnels formés" },
          s2: { value: "15", label: "Formateurs certifiés" },
          s3: { value: "4", label: "Sites couverts" },
          s4: { value: "+25%", label: "Autonomie opérationnelle" },
        },
      },
      approach: {
        label: "Notre approche",
        title: "Méthodologie de déploiement",
        items: {
          p1: { title: "Analyser", desc: "Diagnostic des compétences et des besoins par site." },
          p2: { title: "Structurer", desc: "Co-construction du catalogue et des grilles d'évaluation." },
          p3: { title: "Former", desc: "Sessions présentielles et distancielles, cas pratiques terrain." },
          p4: { title: "Certifier", desc: "Évaluation des acquis et délivrance d'attestations digitales." },
        },
      },
      related: {
        label: "En savoir plus",
        title: "Formations associées",
        items: {
          r1: { title: "Catalogue formations", href: "/formations" },
          r2: { title: "Expertise formation", href: "/expertises/formation-aviation" },
          r3: { title: "Centres de formation", href: "/solutions/centres-formation" },
        },
      },
      cta: { title: "Montez en compétence vos équipes", subtitle: "Construisons un programme adapté à vos sites et objectifs.", button: "Demander un devis", href: "/contact" },
    },
  },
  en: {
    common: { navTitle: "Use case navigation", back: "Back to use cases", section: "Use cases" },
    nav: {
      brs: "BRS system implementation",
      "operations-aeroportuaires": "Airport operations",
      "certification-numerique": "Digital certification",
      "renforcement-competences": "Skills development",
    },
    brs: {
      metaTitle: "BRS use case — MBAviation Africa",
      hero: {
        tag: "BRS",
        title: "BRS system implementation",
        client: "African airline — regional turnaround",
        subtitle: "Baggage reconciliation system deployment to reduce losses, improve traceability and strengthen operational compliance.",
      },
      context: {
        label: "Context",
        title: "Baggage processes to be secured",
        p1: "Facing rising passenger traffic and traceability requirements, an African airline needed to structure BRS processes and reduce baggage incidents during turnaround.",
        p2: "Teams lacked harmonisation on reconciliation procedures and demonstrating compliance with international standards was difficult.",
      },
      solution: {
        label: "Our solution",
        title: "Complete BRS deployment",
        intro: "MBAviation Africa supported the airline from initial audit to team upskilling.",
        items: {
          o1: { title: "Audit & mapping", desc: "Baggage flow analysis and breakpoint identification." },
          o2: { title: "BRS deployment", desc: "Configuration, integration and system go-live." },
          o3: { title: "Field training", desc: "Agent and supervisor pathways on reconciliation and traceability." },
          o4: { title: "Monitoring & optimisation", desc: "Performance indicators and continuous adjustments." },
        },
      },
      results: {
        label: "Results",
        title: "Measurable impact",
        stats: {
          s1: { value: "-35%", label: "Baggage incidents" },
          s2: { value: "100%", label: "Compliant traceability" },
          s3: { value: "+120", label: "Agents trained" },
          s4: { value: "-18%", label: "Processing time" },
        },
      },
      approach: {
        label: "Our approach",
        title: "4 key project steps",
        items: {
          p1: { title: "Diagnosis", desc: "Analysis of existing processes and operational constraints." },
          p2: { title: "Design", desc: "BRS system and training plan definition." },
          p3: { title: "Deployment", desc: "Go-live and on-the-ground team support." },
          p4: { title: "Consolidation", desc: "Skills assessment and procedure optimisation." },
        },
      },
      related: {
        label: "Learn more",
        title: "Related expertise",
        items: {
          r1: { title: "BRS expertise", href: "/expertises/brs-operations-bagages" },
          r2: { title: "BRS training", href: "/formations/baggage-reconciliation-system" },
          r3: { title: "Handler solutions", href: "/solutions/assistants-en-escale" },
        },
      },
      cta: { title: "Similar BRS project?", subtitle: "Contact our experts to assess your baggage processes.", button: "Talk to an expert", href: "/contact" },
    },
    "operations-aeroportuaires": {
      metaTitle: "Airport operations use case — MBAviation Africa",
      hero: {
        tag: "Airport",
        title: "Airport operations optimisation",
        client: "Airport platform — West Africa",
        subtitle: "Ground operations modernisation, team training and improved flight punctuality.",
      },
      context: {
        label: "Context",
        title: "Modernising ground operations",
        p1: "A growing airport needed to improve turnaround processes, reduce delays and structure upskilling for ground teams.",
        p2: "Passenger and baggage flows required procedure harmonisation and stronger coordination between turnaround stakeholders.",
      },
      solution: {
        label: "Our solution",
        title: "Complete operational support",
        intro: "From process audit to team training, a structured deployment for lasting gains.",
        items: {
          o1: { title: "Operational audit", desc: "Passenger, flight and baggage flow analysis." },
          o2: { title: "Process optimisation", desc: "Turnaround procedure and key point redesign." },
          o3: { title: "Team training", desc: "Agent and supervisor upskilling." },
          o4: { title: "Performance monitoring", desc: "Punctuality indicators and dashboards." },
        },
      },
      results: {
        label: "Results",
        title: "Measurable impact",
        stats: {
          s1: { value: "+18%", label: "Punctuality" },
          s2: { value: "-22%", label: "Processing time" },
          s3: { value: "+120", label: "Teams trained" },
          s4: { value: "100%", label: "Enhanced compliance" },
        },
      },
      approach: {
        label: "Our approach",
        title: "4 project phases",
        items: {
          p1: { title: "Understand", desc: "Field immersion and operational constraint analysis." },
          p2: { title: "Design", desc: "Co-building optimisation and training plan." },
          p3: { title: "Deploy", desc: "On-site implementation and skills transfer." },
          p4: { title: "Optimise", desc: "Results measurement and continuous improvement." },
        },
      },
      related: {
        label: "Learn more",
        title: "Related solutions",
        items: {
          r1: { title: "Airport solutions", href: "/solutions/aeroports" },
          r2: { title: "Airport operations", href: "/expertises/brs-operations-bagages" },
          r3: { title: "Training", href: "/formations" },
        },
      },
      cta: { title: "Optimise your airport operations", subtitle: "Let's discuss your ground performance challenges.", button: "Contact us", href: "/contact" },
    },
    "certification-numerique": {
      metaTitle: "Digital certification use case — MBAviation Africa",
      hero: {
        tag: "Certification",
        title: "Training certificate digitalisation",
        client: "Gambia International Airlines — Banjul, The Gambia",
        subtitle: "First delivery of verifiable digital training credentials via QR code and blockchain for staff trained on Altéa CM & FM.",
      },
      context: {
        label: "Context",
        title: "Securing and verifying certifications",
        p1: "At Banjul airport, MBAviation issued digital certificates to Gambia International Airlines employees trained on Altéa Customer Management and Flight Management.",
        p2: "This proof of concept with Kepler Aviation aims to strengthen traceability and instant verification of professional certifications in the African aviation sector.",
      },
      solution: {
        label: "Our solution",
        title: "Secure digital certification",
        intro: "A complete system combining training, digital credentials and blockchain verification.",
        items: {
          o1: { title: "Altéa CM/FM training", desc: "Certified pathways for GIA operational teams." },
          o2: { title: "QR code credentials", desc: "Certificates instantly verifiable by scan." },
          o3: { title: "AeroCert blockchain", desc: "Digital fingerprint ensuring document integrity." },
          o4: { title: "Governance", desc: "Traceability for employers, trainers and authorities." },
        },
      },
      results: {
        label: "Results",
        title: "Pilot project impact",
        stats: {
          s1: { value: "100%", label: "Instant verification" },
          s2: { value: "0", label: "Personal data on blockchain" },
          s3: { value: "1st", label: "West Africa certification PoC" },
          s4: { value: "2018→", label: "Lasting GIA partnership" },
        },
      },
      approach: {
        label: "Our approach",
        title: "From proof of concept to deployment",
        items: {
          p1: { title: "Training", desc: "Altéa CM and FM modules for GIA teams." },
          p2: { title: "Digitalisation", desc: "Generation of secure digital credentials." },
          p3: { title: "Validation", desc: "Remote verification demonstration." },
          p4: { title: "Scale", desc: "Replicable model for other African airlines." },
        },
      },
      related: {
        label: "Learn more",
        title: "Go further",
        items: {
          r1: { title: "Full Banjul article", href: "/actualites/banjul-certificats-numeriques-gia" },
          r2: { title: "Digital certification", href: "/expertises/certification-digitale" },
          r3: { title: "Airline solutions", href: "/solutions/compagnies-aeriennes" },
        },
      },
      cta: { title: "Digitalise your certifications", subtitle: "Discover how to secure your training pathways.", button: "Talk to an expert", href: "/contact" },
    },
    "renforcement-competences": {
      metaTitle: "Skills development use case — MBAviation Africa",
      hero: {
        tag: "Training",
        title: "Operational skills development",
        client: "African aviation stakeholder — multi-site",
        subtitle: "Structured upskilling programme on Altéa, Amadeus and ground operations for teams across multiple sites.",
      },
      context: {
        label: "Context",
        title: "Harmonising skills across sites",
        p1: "An aviation stakeholder needed to align operational practices across multiple turnarounds, with heterogeneous skill levels and demanding international standards.",
        p2: "The challenge: structure a certified pathway, train internal trainers and guarantee skills traceability.",
      },
      solution: {
        label: "Our solution",
        title: "Upskilling programme",
        intro: "Complete training, assessment and digital certification system.",
        items: {
          o1: { title: "Skills diagnosis", desc: "Level assessment and gap mapping." },
          o2: { title: "Certified pathways", desc: "Altéa CM/FM, Amadeus and ground operations modules." },
          o3: { title: "Train-the-trainer", desc: "ToT to empower internal teams." },
          o4: { title: "Digital certification", desc: "Verifiable credentials for each learner." },
        },
      },
      results: {
        label: "Results",
        title: "Measurable impact",
        stats: {
          s1: { value: "+200", label: "Professionals trained" },
          s2: { value: "15", label: "Certified trainers" },
          s3: { value: "4", label: "Sites covered" },
          s4: { value: "+25%", label: "Operational autonomy" },
        },
      },
      approach: {
        label: "Our approach",
        title: "Deployment methodology",
        items: {
          p1: { title: "Assess", desc: "Skills and needs diagnosis per site." },
          p2: { title: "Structure", desc: "Co-building catalogue and assessment grids." },
          p3: { title: "Train", desc: "On-site and remote sessions, field practical cases." },
          p4: { title: "Certify", desc: "Skills assessment and digital credential issuance." },
        },
      },
      related: {
        label: "Learn more",
        title: "Related training",
        items: {
          r1: { title: "Training catalogue", href: "/formations" },
          r2: { title: "Training expertise", href: "/expertises/formation-aviation" },
          r3: { title: "Training centers", href: "/solutions/centres-formation" },
        },
      },
      cta: { title: "Upskill your teams", subtitle: "Let's build a programme adapted to your sites and goals.", button: "Request a quote", href: "/contact" },
    },
  },
};

for (const loc of ["fr", "en"]) {
  const file = `src/messages/${loc}.json`;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  data.useCasePages = pages[loc];
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log(`Patched ${file}`);
}
