import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LightTrails } from "@/components/animations/LightTrails";

export function PageHero({
  title,
  description,
  label,
  backgroundImage,
}: {
  title: string;
  description?: string;
  label?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-light pt-24 pb-16 md:pt-28 md:pb-20">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-light/70 via-navy-light/90 to-navy" />
        </>
      )}
      <LightTrails className="pointer-events-none absolute inset-0 h-full w-full opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {label && <p className="section-label">{label}</p>}
          <div className={cn("gold-line", label ? "mt-4" : "mb-4")} />
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h1>
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-white/70">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative bg-navy py-16 md:py-24", className)}>{children}</section>
  );
}

export function HubCard({
  href,
  title,
  description,
  image,
}: {
  href: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <Link
      href={href}
      className="group glass-card glow-border flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
    >
      {image && (
        <div className="relative h-36 overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            className="object-cover opacity-50 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-card via-navy-card/40 to-transparent" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 h-0.5 w-10 rounded-full bg-brand-green-light/60 transition-all group-hover:w-14" />
        <h3 className="text-lg font-bold text-white transition group-hover:text-brand-green-light">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">{description}</p>
        <span className="mt-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-green-light/30 text-brand-green-light transition group-hover:border-brand-green-light group-hover:bg-brand-green-light/10">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export function ServiceList({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-white/80">
          <span className="mt-0.5 shrink-0 text-brand-green-light">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ContentSections({
  sections,
}: {
  sections: {
    title: string;
    body: string;
    items?: string[];
  }[];
}) {
  return (
    <>
      {sections.map((section) => (
        <div key={section.title} className="mt-10 border-t border-white/10 pt-10">
          <h2 className="text-xl font-bold text-white">{section.title}</h2>
          <p className="mt-3 leading-relaxed text-white/65">{section.body}</p>
          {section.items && section.items.length > 0 && (
            <ul className="mt-4 space-y-2">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 text-white/65">
                  <span className="text-brand-green-light">•</span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

