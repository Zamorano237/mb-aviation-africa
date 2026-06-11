import { setRequestLocale } from "next-intl/server";
import { PageHero, PageSection } from "@/components/ui/ContentCard";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content =
    locale === "fr"
      ? {
          title: "Politique de confidentialité",
          body: `MBAviation Africa s'engage à protéger les données personnelles collectées via le formulaire de contact.

Données collectées : nom, prénom, organisation, fonction, pays, email, téléphone, type de demande et message.

Finalité : traiter votre demande et vous recontacter.

Base légale : consentement et intérêt légitime dans le cadre de la relation commerciale.

Durée de conservation : le temps nécessaire au traitement de la demande et aux obligations légales applicables.

Destinataires : équipes MBAviation Africa et MBAviation, dans la limite du besoin d'en connaître.

Vos droits : accès, rectification, suppression, opposition — contact : africa@mbaviation.eu`,
        }
      : {
          title: "Privacy policy",
          body: `MBAviation Africa is committed to protecting personal data collected through the contact form.

Data collected: name, organization, role, country, email, phone, request type and message.

Purpose: process your request and respond to you.

Legal basis: consent and legitimate interest in the business relationship.

Retention: as long as necessary to process the request and meet legal obligations.

Recipients: MBAviation Africa and MBAviation teams, on a need-to-know basis.

Your rights: access, rectification, deletion, objection — contact: africa@mbaviation.eu`,
        };

  return (
    <>
      <PageHero title={content.title} />
      <PageSection>
        <div className="mx-auto max-w-3xl whitespace-pre-line px-4 leading-relaxed text-white/70 sm:px-6 lg:px-8">
          {content.body}
        </div>
      </PageSection>
    </>
  );
}
