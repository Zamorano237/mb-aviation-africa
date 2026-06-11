import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getLocalizedPath(
  locale: string,
  segments: string[] = [],
): string {
  return `/${locale}/${segments.filter(Boolean).join("/")}`;
}
