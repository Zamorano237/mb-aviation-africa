import { cn } from "@/lib/utils";

export type FeatureColumn = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

type FeatureColumnsProps = {
  items: FeatureColumn[];
  className?: string;
};

function cellDividers(index: number, total: number) {
  const isLast = index === total - 1;
  const isLeftCol = index % 2 === 0;

  return cn(
    isLast ? "" : "border-b border-brand-green-light/10 sm:border-b-0",
    !isLast && isLeftCol && "sm:border-r sm:border-brand-green-light/10",
    total === 4 && index < 2 && "sm:border-b sm:border-brand-green-light/10 lg:border-b-0",
    !isLast && "lg:border-r lg:border-brand-green-light/10",
    isLast && "lg:border-r-0",
  );
}

export function FeatureColumns({ items, className }: FeatureColumnsProps) {
  const cols = items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-brand-green-light/20 bg-[#071827]/95 shadow-[0_12px_40px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <div className={cn("grid grid-cols-1", cols)}>
        {items.map((item, index) => (
          <div
            key={item.title}
            className={cn(
              "flex flex-col gap-3 px-6 py-8 md:px-8 md:py-10",
              cellDividers(index, items.length),
            )}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-green-light/25 bg-brand-green/10">
              {item.icon}
            </div>
            <p className="text-base font-bold leading-snug text-white">{item.title}</p>
            <p className="text-sm leading-relaxed text-white/50">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
