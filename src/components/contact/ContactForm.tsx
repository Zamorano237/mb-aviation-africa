"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

const requestTypes = [
  "training",
  "amadeus",
  "certification",
  "partnership",
  "brs",
  "tokenization",
  "institutional",
  "support",
  "other",
] as const;

const countryKeys = [
  "senegal",
  "coteIvoire",
  "cameroon",
  "gabon",
  "ghana",
  "nigeria",
  "kenya",
  "ethiopia",
  "southAfrica",
  "morocco",
  "tunisia",
  "gambia",
  "other",
] as const;

export function ContactForm({ id = "contact-form" }: { id?: string }) {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const schema = z.object({
    name: z.string().min(2),
    organization: z.string().min(1),
    country: z.string().min(1),
    email: z.string().email(),
    requestType: z.enum(requestTypes),
    message: z.string().min(10),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { requestType: "training", country: "senegal" },
  });

  const onSubmit = async (data: FormData) => {
    setError(null);
    const parts = data.name.trim().split(/\s+/);
    const firstName = parts[0] ?? data.name;
    const lastName = parts.slice(1).join(" ") || "—";

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        firstName,
        lastName,
        country: t(`countries.${data.country as (typeof countryKeys)[number]}`),
        consent: true,
      }),
    });
    if (!res.ok) {
      setError(t("error"));
      return;
    }
    setSubmitted(true);
  };

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-navy/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-brand-green-light/50 focus:ring-2 focus:ring-brand-green-light/15";

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand-green-light/30 bg-brand-green/10 p-8 text-center">
        <p className="text-lg font-medium text-white">{t("success")}</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} required error={errors.name}>
          <input id="name" className={fieldClass} placeholder={t("namePlaceholder")} {...register("name")} />
        </Field>
        <Field label={t("organization")} required error={errors.organization}>
          <input
            id="organization"
            className={fieldClass}
            placeholder={t("organizationPlaceholder")}
            {...register("organization")}
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("country")} required error={errors.country}>
          <select id="country" className={fieldClass} {...register("country")}>
            {countryKeys.map((key) => (
              <option key={key} value={key}>
                {t(`countries.${key}`)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t("email")} required error={errors.email}>
          <input
            id="email"
            type="email"
            className={fieldClass}
            placeholder={t("emailPlaceholder")}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label={t("requestType")} required error={errors.requestType}>
        <select id="requestType" className={fieldClass} {...register("requestType")}>
          {requestTypes.map((type) => (
            <option key={type} value={type}>
              {t(`types.${type}`)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t("message")} required error={errors.message}>
        <textarea
          id="message"
          rows={5}
          className={cn(fieldClass, "resize-y")}
          placeholder={t("messagePlaceholder")}
          {...register("message")}
        />
      </Field>

      {error && <p className="text-sm text-brand-red">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-green py-3.5 text-sm font-semibold text-white transition hover:bg-[#007025] disabled:opacity-50"
      >
        {isSubmitting ? "..." : t("submit")}
        <span className="text-brand-yellow">→</span>
      </button>

      <p className="flex items-center justify-center gap-2 text-center text-xs text-white/40">
        <LockIcon />
        {t("privacyNote")}
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: { message?: string };
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-white/70">
        {label}
        {required && " *"}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-brand-red">{error.message ?? "Required"}</p>}
    </div>
  );
}

function LockIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
