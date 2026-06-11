import fs from "fs";

const patch = {
  fr: {
    nav: {
      "institutions-autorites": "Institutions & autorités",
      "centres-formation": "Centres de formation",
    },
    solutionsPage: {
      heroSubtitle:
        "Compagnies aériennes, aéroports, assistants en escale, institutions et centres de formation — MBAviation Africa déploie des solutions de bout en bout pour accélérer la performance opérationnelle en Afrique.",
      profilesIntro:
        "Que vous soyez compagnie aérienne, aéroport, assistant en escale, institution ou centre de formation, nous adaptons notre accompagnement à vos enjeux spécifiques.",
      profiles: {
        institutions: {
          title: "Institutions & autorités",
          desc: "Conformité, certification digitale et gouvernance des compétences pour les acteurs institutionnels du secteur.",
          services: {
            s1: "Certification digitale et traçabilité",
            s2: "Structuration de référentiels compétences",
            s3: "Conformité réglementaire et audit",
          },
        },
        trainingCenters: {
          title: "Centres de formation",
          desc: "Co-construction de programmes certifiants, formation de formateurs et déploiement pédagogique.",
          services: {
            s1: "Programmes certifiants sur mesure",
            s2: "Formation de formateurs (ToT)",
            s3: "Supports pédagogiques et évaluation",
          },
        },
      },
    },
    pages: {
      "institutions-autorites": {
        metaTitle: "Solutions institutions & autorités — MBAviation Africa",
        hero: {
          label: "Solution",
          title: "Solutions pour institutions & autorités",
          subtitle:
            "Conformité, certification digitale et gouvernance des compétences — pour structurer et sécuriser le développement du secteur aviation en Afrique.",
        },
        intro: {
          title: "Accompagner la transformation institutionnelle",
          p1: "MBAviation Africa accompagne les institutions et autorités aviation en Afrique dans la structuration de dispositifs de certification, la gouvernance des compétences et la digitalisation des parcours de formation et d'évaluation.",
          p2: "Nous apportons une expertise reconnue pour renforcer la conformité réglementaire, la traçabilité des attestations et la modernisation des référentiels métier aviation.",
        },
        offers: {
          label: "Nos services",
          title: "Solutions institutionnelles complètes",
          items: {
            o1: { title: "Certification digitale", desc: "Attestations sécurisées, vérifiables et traçables pour les parcours de formation." },
            o2: { title: "Référentiels compétences", desc: "Structuration et alignement sur les standards IATA et internationaux." },
            o3: { title: "Audit & conformité", desc: "Accompagnement réglementaire et évaluation des dispositifs existants." },
            o4: { title: "Transformation digitale", desc: "Digitalisation des processus de certification et de gouvernance." },
          },
        },
        benefits: {
          label: "Bénéfices",
          title: "Valeur pour votre institution",
          items: {
            b1: { title: "Conformité renforcée", desc: "Dispositifs alignés sur les exigences réglementaires internationales." },
            b2: { title: "Traçabilité totale", desc: "Historique des certifications et attestations vérifiables." },
            b3: { title: "Modernisation durable", desc: "Outils digitaux pour piloter la montée en compétence du secteur." },
          },
        },
        program: {
          label: "Notre approche",
          title: "Accompagnement institutionnel en 4 phases",
          intro: "Une méthodologie adaptée aux enjeux de gouvernance et de conformité.",
          items: {
            p1: { title: "Diagnostic & cadrage", desc: "Analyse des dispositifs existants et des exigences réglementaires." },
            p2: { title: "Conception & structuration", desc: "Co-construction des référentiels et parcours de certification." },
            p3: { title: "Déploiement & formation", desc: "Mise en œuvre des outils digitaux et formation des équipes." },
            p4: { title: "Pilotage & audit", desc: "Suivi des indicateurs, audits et amélioration continue." },
          },
        },
        related: {
          label: "À découvrir aussi",
          title: "Expertises associées",
          items: {
            r1: { title: "Certification digitale", href: "/expertises/certification-digitale" },
            r2: { title: "Formation aviation", href: "/expertises/formation-aviation" },
            r3: { title: "Centres de formation", href: "/solutions/centres-formation" },
          },
        },
        cta: {
          title: "Modernisez vos dispositifs institutionnels",
          subtitle: "Contactez nos experts pour structurer la certification et la gouvernance des compétences.",
          button: "Parler à un expert",
          href: "/contact",
        },
      },
      "centres-formation": {
        metaTitle: "Solutions centres de formation — MBAviation Africa",
        hero: {
          label: "Solution",
          title: "Solutions pour centres de formation",
          subtitle:
            "Programmes certifiants, formation de formateurs et déploiement pédagogique — pour des centres de formation aviation d'excellence en Afrique.",
        },
        intro: {
          title: "Renforcer les capacités des centres de formation",
          p1: "MBAviation Africa partenaire avec les centres de formation aviation pour co-construire des programmes certifiants, former les formateurs et déployer des solutions pédagogiques alignées sur les standards internationaux MBAviation.",
          p2: "De la conception de parcours à la certification digitale des acquis, nous accompagnons votre centre dans le développement de capacités durables et reconnues.",
        },
        offers: {
          label: "Nos services",
          title: "Solutions pour centres de formation",
          items: {
            o1: { title: "Co-construction de programmes", desc: "Parcours certifiants Altéa, Amadeus, BRS et opérations aviation." },
            o2: { title: "Formation de formateurs (ToT)", desc: "Montée en compétence pédagogique de vos équipes de formation." },
            o3: { title: "Supports & évaluation", desc: "Contenus pédagogiques, cas pratiques et évaluation des acquis." },
            o4: { title: "Certification digitale", desc: "Attestations sécurisées pour vos apprenants et partenaires." },
          },
        },
        benefits: {
          label: "Bénéfices",
          title: "Valeur pour votre centre",
          items: {
            b1: { title: "Programmes reconnus", desc: "Contenus alignés sur les standards MBAviation et internationaux." },
            b2: { title: "Formateurs autonomes", desc: "Équipes pédagogiques formées et certifiées pour animer vos parcours." },
            b3: { title: "Attractivité renforcée", desc: "Offre certifiante différenciante pour vos clients et partenaires." },
          },
        },
        program: {
          label: "Notre approche",
          title: "Partenariat centre de formation en 4 phases",
          intro: "Un accompagnement complet de la conception au déploiement.",
          items: {
            p1: { title: "Analyse & cadrage", desc: "Diagnostic des capacités et définition des objectifs pédagogiques." },
            p2: { title: "Conception pédagogique", desc: "Co-construction des programmes, supports et grilles d'évaluation." },
            p3: { title: "Formation ToT & déploiement", desc: "Formation de vos formateurs et lancement des premières sessions." },
            p4: { title: "Certification & suivi", desc: "Attestations digitales et amélioration continue des parcours." },
          },
        },
        related: {
          label: "À découvrir aussi",
          title: "Formations et expertises associées",
          items: {
            r1: { title: "Catalogue formations", href: "/formations" },
            r2: { title: "Expertise formation aviation", href: "/expertises/formation-aviation" },
            r3: { title: "Certification digitale", href: "/expertises/certification-digitale" },
          },
        },
        cta: {
          title: "Développez l'excellence de votre centre",
          subtitle: "Construisons ensemble des programmes certifiants adaptés à vos ambitions.",
          button: "Demander un devis",
          href: "/contact",
        },
      },
    },
  },
  en: {
    nav: {
      "institutions-autorites": "Institutions & authorities",
      "centres-formation": "Training centers",
    },
    solutionsPage: {
      heroSubtitle:
        "Airlines, airports, ground handlers, institutions and training centers — MBAviation Africa deploys end-to-end solutions to accelerate operational performance in Africa.",
      profilesIntro:
        "Whether you are an airline, airport, ground handler, institution or training center, we adapt our support to your specific challenges.",
      profiles: {
        institutions: {
          title: "Institutions & authorities",
          desc: "Compliance, digital certification and skills governance for institutional aviation stakeholders.",
          services: {
            s1: "Digital certification and traceability",
            s2: "Skills framework structuring",
            s3: "Regulatory compliance and audit",
          },
        },
        trainingCenters: {
          title: "Training centers",
          desc: "Co-building certified programmes, trainer development and pedagogical deployment.",
          services: {
            s1: "Tailored certified programmes",
            s2: "Train-the-trainer (ToT)",
            s3: "Training materials and assessment",
          },
        },
      },
    },
    pages: {
      "institutions-autorites": {
        metaTitle: "Institutions & authorities solutions — MBAviation Africa",
        hero: {
          label: "Solution",
          title: "Solutions for institutions & authorities",
          subtitle:
            "Compliance, digital certification and skills governance — to structure and secure aviation sector development in Africa.",
        },
        intro: {
          title: "Supporting institutional transformation",
          p1: "MBAviation Africa supports aviation institutions and authorities in Africa in structuring certification systems, skills governance and digitalization of training and assessment pathways.",
          p2: "We bring recognised expertise to strengthen regulatory compliance, credential traceability and modernisation of aviation job frameworks.",
        },
        offers: {
          label: "Our services",
          title: "Complete institutional solutions",
          items: {
            o1: { title: "Digital certification", desc: "Secure, verifiable and traceable credentials for training pathways." },
            o2: { title: "Skills frameworks", desc: "Structuring and alignment with IATA and international standards." },
            o3: { title: "Audit & compliance", desc: "Regulatory support and evaluation of existing systems." },
            o4: { title: "Digital transformation", desc: "Digitalization of certification and governance processes." },
          },
        },
        benefits: {
          label: "Benefits",
          title: "Value for your institution",
          items: {
            b1: { title: "Enhanced compliance", desc: "Systems aligned with international regulatory requirements." },
            b2: { title: "Full traceability", desc: "Certification history and verifiable credentials." },
            b3: { title: "Lasting modernisation", desc: "Digital tools to drive sector skills development." },
          },
        },
        program: {
          label: "Our approach",
          title: "Institutional support in 4 phases",
          intro: "A methodology adapted to governance and compliance challenges.",
          items: {
            p1: { title: "Diagnosis & scoping", desc: "Analysis of existing systems and regulatory requirements." },
            p2: { title: "Design & structuring", desc: "Co-building frameworks and certification pathways." },
            p3: { title: "Deployment & training", desc: "Digital tool implementation and team training." },
            p4: { title: "Monitoring & audit", desc: "Indicator tracking, audits and continuous improvement." },
          },
        },
        related: {
          label: "Discover also",
          title: "Related expertise",
          items: {
            r1: { title: "Digital certification", href: "/expertises/certification-digitale" },
            r2: { title: "Aviation training", href: "/expertises/formation-aviation" },
            r3: { title: "Training centers", href: "/solutions/centres-formation" },
          },
        },
        cta: {
          title: "Modernise your institutional systems",
          subtitle: "Contact our experts to structure certification and skills governance.",
          button: "Talk to an expert",
          href: "/contact",
        },
      },
      "centres-formation": {
        metaTitle: "Training center solutions — MBAviation Africa",
        hero: {
          label: "Solution",
          title: "Solutions for training centers",
          subtitle:
            "Certified programmes, trainer development and pedagogical deployment — for excellence aviation training centers in Africa.",
        },
        intro: {
          title: "Strengthening training center capabilities",
          p1: "MBAviation Africa partners with aviation training centers to co-build certified programmes, train trainers and deploy learning solutions aligned with MBAviation international standards.",
          p2: "From pathway design to digital skills certification, we support your center in developing lasting, recognised capabilities.",
        },
        offers: {
          label: "Our services",
          title: "Solutions for training centers",
          items: {
            o1: { title: "Programme co-building", desc: "Certified Altéa, Amadeus, BRS and aviation operations pathways." },
            o2: { title: "Train-the-trainer (ToT)", desc: "Pedagogical upskilling for your training teams." },
            o3: { title: "Materials & assessment", desc: "Training content, practical cases and skills assessment." },
            o4: { title: "Digital certification", desc: "Secure credentials for your learners and partners." },
          },
        },
        benefits: {
          label: "Benefits",
          title: "Value for your center",
          items: {
            b1: { title: "Recognised programmes", desc: "Content aligned with MBAviation and international standards." },
            b2: { title: "Autonomous trainers", desc: "Pedagogical teams trained and certified to deliver your pathways." },
            b3: { title: "Enhanced attractiveness", desc: "Differentiating certified offer for your clients and partners." },
          },
        },
        program: {
          label: "Our approach",
          title: "Training center partnership in 4 phases",
          intro: "Complete support from design to deployment.",
          items: {
            p1: { title: "Analysis & scoping", desc: "Capacity diagnosis and pedagogical objective definition." },
            p2: { title: "Pedagogical design", desc: "Co-building programmes, materials and assessment grids." },
            p3: { title: "ToT training & deployment", desc: "Trainer development and launch of first sessions." },
            p4: { title: "Certification & follow-up", desc: "Digital credentials and continuous pathway improvement." },
          },
        },
        related: {
          label: "Discover also",
          title: "Related training and expertise",
          items: {
            r1: { title: "Training catalogue", href: "/formations" },
            r2: { title: "Aviation training expertise", href: "/expertises/formation-aviation" },
            r3: { title: "Digital certification", href: "/expertises/certification-digitale" },
          },
        },
        cta: {
          title: "Develop your center's excellence",
          subtitle: "Let's build certified programmes adapted to your ambitions together.",
          button: "Request a quote",
          href: "/contact",
        },
      },
    },
  },
};

for (const loc of ["fr", "en"]) {
  const file = `src/messages/${loc}.json`;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const p = patch[loc];

  Object.assign(data.detailPages.nav.solutions, p.nav);
  Object.assign(data.detailPages.solutions, p.pages);

  data.solutionsPage.hero.subtitle = p.solutionsPage.heroSubtitle;
  data.solutionsPage.profiles.intro = p.solutionsPage.profilesIntro;
  Object.assign(data.solutionsPage.profiles.items, p.solutionsPage.profiles);

  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log(`Patched ${file}`);
}
