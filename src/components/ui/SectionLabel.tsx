import { cn } from "@/lib/utils";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-green-light",
        className,
      )}
    >
      <span className="block h-4 w-[3px] shrink-0 rounded-sm bg-brand-green-light" aria-hidden />
      {children}
    </p>
  );
}
