import { PageHero, PageSection, ServiceList, ContentSections } from "@/components/ui/ContentCard";
import { PageCta } from "@/components/pages/PageCta";
import { Button } from "@/components/ui/Button";
import type { ContentPage } from "@/content/pages";
import { t as translate } from "@/content/pages";
import { getPageImage } from "@/lib/page-images";

type ContentDetailPageProps = {
  locale: string;
  page: ContentPage;
  label?: string;
  ctaLabel?: string;
  ctaHref?: string;
  servicesTitle?: string;
};

export function ContentDetailPage({
  locale,
  page,
  label,
  ctaLabel = "Contact",
  ctaHref = "/contact",
  servicesTitle,
}: ContentDetailPageProps) {
  const title = translate(locale, page.title);
  const description = translate(locale, page.description);
  const intro = translate(locale, page.intro);
  const image = getPageImage(page.slug);

  const services = page.services?.map((item) => translate(locale, item));
  const sections = page.sections?.map((section) => ({
    title: translate(locale, section.title),
    body: translate(locale, section.body),
    items: section.items?.map((item) => translate(locale, item)),
  }));

  return (
    <>
      <PageHero
        title={title}
        description={description}
        label={label}
        backgroundImage={image}
      />
      <PageSection>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-lg leading-relaxed text-white/75">{intro}</p>

          {services && services.length > 0 && (
            <>
              {servicesTitle && (
                <h2 className="mt-10 text-xl font-bold text-white">{servicesTitle}</h2>
              )}
              <ServiceList items={services} />
            </>
          )}

          {sections && sections.length > 0 && <ContentSections sections={sections} />}

          <Button href={ctaHref} className="mt-10">
            {ctaLabel}
          </Button>
        </div>
      </PageSection>
      <PageCta />
    </>
  );
}
