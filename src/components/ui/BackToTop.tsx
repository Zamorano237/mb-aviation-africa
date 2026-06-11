"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-brand-green-light/30 bg-navy-card/90 text-brand-green-light shadow-lg backdrop-blur transition hover:border-brand-green-light/60 hover:bg-brand-green-light/10"
      aria-label="Retour en haut"
    >
      ↑
    </button>
  );
}
