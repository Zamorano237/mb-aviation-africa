"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function NewsletterForm() {
  const t = useTranslations("newsPage.newsletter");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes("@")) setDone(true);
  };

  if (done) {
    return (
      <p className="text-sm font-medium text-brand-green-light">{t("success")}</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("placeholder")}
        className="w-full rounded-full border border-white/15 bg-navy/80 px-5 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-brand-green-light/50 sm:min-w-[260px]"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#007025]"
      >
        {t("submit")}
        <span className="text-brand-yellow">→</span>
      </button>
    </form>
  );
}
