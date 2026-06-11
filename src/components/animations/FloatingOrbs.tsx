"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function FloatingOrbs({ count = 5 }: { count?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const orbs = el.querySelectorAll(".float-orb");
    const ctx = gsap.context(() => {
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: "+=12",
          x: "+=6",
          duration: 2.5 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.4,
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="float-orb absolute left-[10%] top-[20%] h-32 w-32 rounded-full bg-brand-green/5 blur-3xl"
      />
      <div
        className="float-orb absolute right-[15%] top-[40%] h-48 w-48 rounded-full bg-brand-yellow/5 blur-3xl"
      />
      <div
        className="float-orb absolute bottom-[20%] left-[30%] h-24 w-24 rounded-full bg-brand-green-light/5 blur-2xl"
      />
    </div>
  );
}
