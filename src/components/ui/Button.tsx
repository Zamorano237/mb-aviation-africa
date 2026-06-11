import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const variants = {
  primary:
    "bg-brand-green text-white hover:bg-[#007025] border border-brand-green shadow-[0_0_20px_rgba(0,140,46,0.3)]",
  secondary:
    "bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/50",
  outline:
    "bg-transparent text-white border border-brand-green-light/40 hover:border-brand-green-light hover:bg-brand-green-light/5",
  ghost: "bg-transparent text-white/80 hover:text-brand-green-light",
  white:
    "bg-white text-navy hover:bg-white/90 border border-white shadow-lg font-bold",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200",
    variants[variant],
    disabled && "opacity-50 cursor-not-allowed",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
