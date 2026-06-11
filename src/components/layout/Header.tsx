"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { images } from "@/lib/images";

const navItems = [
  { href: "/", key: "home" },
  {
    href: "/a-propos",
    key: "about",
    children: [
      { href: "/a-propos/qui-sommes-nous", key: "who" },
      { href: "/a-propos/notre-mission", key: "mission" },
      { href: "/a-propos/notre-vision", key: "vision" },
      { href: "/a-propos/lien-mbaviation", key: "link" },
      { href: "/a-propos/notre-approche-afrique", key: "approach" },
    ],
  },
  { href: "/expertises", key: "expertise" },
  { href: "/formations", key: "training" },
  { href: "/solutions", key: "solutions" },
  { href: "/actualites", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const switchLocale = locale === "fr" ? "en" : "fr";
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-white/5 bg-navy/95 shadow-lg backdrop-blur-md"
          : isHome
            ? "bg-gradient-to-b from-navy/80 via-navy/30 to-transparent"
            : "border-b border-white/5 bg-navy/90 backdrop-blur-md",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand-green focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src={images.logo}
            alt="MBAviation Africa"
            width={180}
            height={48}
            className="h-9 w-auto md:h-11"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
          {navItems.map((item) =>
            "children" in item && item.children ? (
              <div key={item.key} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "text-sm font-medium text-white/70 transition hover:text-brand-green-light",
                    pathname.startsWith(item.href) && "text-brand-green-light",
                  )}
                >
                  {t(item.key)}
                </Link>
                <div className="invisible absolute left-0 top-full z-50 min-w-[220px] pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="glass-card rounded-xl p-2 shadow-xl">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-brand-green-light"
                      >
                        {t(`aboutSub.${child.key}`)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "text-sm font-medium text-white/70 transition hover:text-brand-green-light",
                  (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) &&
                    "text-brand-green-light",
                )}
              >
                {t(item.key)}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href={pathname}
            locale={switchLocale}
            className="text-sm font-medium text-white/50 hover:text-brand-green-light"
          >
            {switchLocale.toUpperCase()}
          </Link>
          <Button href="/contact" variant="outline" className="px-5 py-2.5">
            {t("cta")}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex flex-col gap-1.5 p-2 xl:hidden"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={cn("block h-0.5 w-6 bg-white transition", open && "translate-y-2 rotate-45")} />
          <span className={cn("block h-0.5 w-6 bg-white transition", open && "opacity-0")} />
          <span className={cn("block h-0.5 w-6 bg-white transition", open && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/5 bg-navy/98 px-4 py-4 backdrop-blur-md xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) =>
              "children" in item && item.children ? (
                <div key={item.key} className="py-1">
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-base font-medium text-white/80 hover:bg-white/5"
                    onClick={() => setOpen(false)}
                  >
                    {t(item.key)}
                  </Link>
                  <ul className="ml-3 border-l border-white/10 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-white/55 hover:bg-white/5 hover:text-brand-green-light"
                          onClick={() => setOpen(false)}
                        >
                          {t(`aboutSub.${child.key}`)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  key={item.key}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-base font-medium text-white/80 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {t(item.key)}
                </Link>
              ),
            )}
            <Link
              href={pathname}
              locale={switchLocale}
              className="px-3 py-2 text-sm font-medium text-brand-green-light"
              onClick={() => setOpen(false)}
            >
              {switchLocale.toUpperCase()}
            </Link>
            <Button href="/contact" className="mt-2 w-full">
              {t("cta")}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
