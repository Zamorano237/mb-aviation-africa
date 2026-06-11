import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";

export async function PageCta() {
  const t = await getTranslations("pages");

  return (
    <section className="relative bg-navy pb-20 pt-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-green/30 bg-gradient-to-br from-brand-green/15 via-navy-card to-navy-light">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,255,0,0.1),transparent_60%)]" />
          <div className="relative grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <h2 className="text-2xl font-bold text-white md:text-3xl">{t("ctaTitle")}</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-white/70">{t("ctaSubtitle")}</p>
            </div>
            <Button href="/contact" variant="white" className="shrink-0 self-center">
              {t("ctaButton")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
