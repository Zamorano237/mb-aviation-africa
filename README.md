# MBAviation Africa — Site web (Phase 1 MVP)

Site corporate **MBAviation Africa** — Next.js 16, TypeScript, Tailwind CSS 4, next-intl (FR/EN), GSAP + Lenis, Sanity CMS (configuré).

## Démarrage

```bash
cd mb-aviation-africa
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) → redirection vers `/fr`.

## Pages livrées (Phase 1)

| Section | Routes |
|---------|--------|
| Accueil | `/fr`, `/en` |
| À propos | hub + 5 sous-pages |
| Expertises | hub + 4 fiches |
| Formations | hub + 4 fiches |
| Solutions | hub + 3 profils |
| Contact | formulaire 9 types de demande |
| Légal | mentions légales, confidentialité |

**55 pages** statiques générées (FR + EN).

## Scripts

- `npm run dev` — développement
- `npm run build` — build production
- `npm run start` — serveur production
- `npm run sanity` — Sanity Studio (après configuration `.env`)

## Configuration

Copier `.env.example` vers `.env.local` :

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=votre_project_id
NEXT_PUBLIC_SANITY_DATASET=production
CONTACT_EMAIL=africa@mbaviation.eu
```

Sans Sanity, le site fonctionne avec le contenu statique dans `src/content/pages.ts`.

## Contact form

POST `/api/contact` — log console en dev. Brancher Resend/SMTP pour envoi vers `africa@mbaviation.eu`.

## Structure

```
src/
  app/[locale]/     # Pages i18n
  components/       # UI, layout, animations
  content/          # Contenu statique FR/EN
  messages/         # Traductions interface
  sanity/           # Client Sanity
sanity/             # Schémas CMS
public/images/      # Logo MBAviation Africa
```

## Prochaines étapes (Phase 2)

- Cas d'usage, actualités, zones d'intervention
- Envoi email production
- Sanity Studio déployé + contenu éditorial
- Brochures PDF
