import { setRequestLocale } from "next-intl/server";
import { PageHero, PageSection } from "@/components/ui/ContentCard";

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content =
    locale === "fr"
      ? {
          title: "Mentions légales",
          body: `MBAviation Africa — Entité africaine de MBAviation.

Éditeur du site : MBAviation Africa
Contact : africa@mbaviation.eu

L'ensemble du contenu de ce site (textes, visuels, structure) est protégé par le droit de la propriété intellectuelle. Toute reproduction non autorisée est interdite.

Le site est hébergé conformément aux exigences en vigueur. Pour toute question relative au site, contactez africa@mbaviation.eu.`,
        }
      : {
          title: "Legal notice",
          body: `MBAviation Africa — African entity of MBAviation.

Website publisher: MBAviation Africa
Contact: africa@mbaviation.eu

All content on this website is protected by intellectual property law. Unauthorized reproduction is prohibited.

For any questions regarding this website, please contact africa@mbaviation.eu.`,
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
