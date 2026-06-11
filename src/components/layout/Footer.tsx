import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { images } from "@/lib/images";

const quickLinks = [
  { href: "/", key: "home" },
  { href: "/a-propos", key: "about" },
  { href: "/expertises", key: "expertise" },
  { href: "/formations", key: "training" },
  { href: "/solutions", key: "solutions" },
  { href: "/contact", key: "contact" },
] as const;

const solutionLinks = [
  { href: "/expertises/solutions-amadeus", label: "Amadeus & Altéa" },
  { href: "/expertises/brs-operations-bagages", label: "Opérations aéroportuaires" },
  { href: "/expertises/certification-digitale", label: "Certification digitale" },
  { href: "/expertises/formation-aviation", label: "Formation aviation" },
] as const;

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#030810] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src={images.logo}
              alt="MBAviation Africa"
              width={200}
              height={54}
              className="mb-5 h-11 w-auto"
            />
            <p className="max-w-xs text-sm leading-relaxed text-white/60">{t("description")}</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand-green-light">
              {t("follow")}
            </p>
            <div className="mt-3 flex gap-3">
              {["linkedin", "youtube", "x"].map((social) => (
                <span
                  key={social}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-xs text-white/50"
                >
                  {social[0].toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-green-light">
              {t("quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              {quickLinks.map(({ href, key }) => (
                <li key={key}>
                  <Link href={href} className="transition hover:text-brand-green-light">
                    → {nav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-green-light">
              {t("solutionsTitle")}
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              {solutionLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-brand-green-light">
                    → {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand-green-light">
              {t("contactTitle")}
            </h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li>{t("address")}</li>
              <li>
                <a href="mailto:africa@mbaviation.eu" className="hover:text-brand-green-light">
                  africa@mbaviation.eu
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-green-light/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-brand-green-light/60"
            >
              {nav("cta")}
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/5 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>{t("copyright", { year })}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/mentions-legales" className="hover:text-white/70">
              {t("legal")}
            </Link>
            <Link href="/politique-de-confidentialite" className="hover:text-white/70">
              {t("privacy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
