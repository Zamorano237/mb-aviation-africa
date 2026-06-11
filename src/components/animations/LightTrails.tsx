"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const TRAILS = [
  {
    d: "M-20 420 Q180 280 420 180 T820 80",
    stroke: "#ffb000",
    width: 1.5,
    opacity: 0.7,
  },
  {
    d: "M-40 480 Q200 320 480 200 T900 120",
    stroke: "#7cff00",
    width: 1,
    opacity: 0.5,
  },
  {
    d: "M0 520 Q240 360 520 240 T960 160",
    stroke: "#ffffff",
    width: 0.8,
    opacity: 0.25,
  },
  {
    d: "M100 600 Q320 400 600 280 T1100 180",
    stroke: "#ffb000",
    width: 0.6,
    opacity: 0.35,
  },
];

export function LightTrails({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const paths = svg.querySelectorAll<SVGPathElement>(".trail-path");
    const dots = svg.querySelectorAll<SVGCircleElement>(".trail-dot");

    const ctx = gsap.context(() => {
      paths.forEach((path, i) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2.5 + i * 0.4,
          ease: "power2.inOut",
          delay: i * 0.3,
        });
        gsap.to(path, {
          strokeDashoffset: -length,
          duration: 8 + i * 2,
          ease: "none",
          repeat: -1,
          delay: 3 + i * 0.5,
        });
      });

      dots.forEach((dot, i) => {
        gsap.to(dot, {
          opacity: 0.9,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.4,
        });
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 1200 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <filter id="trail-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {TRAILS.map((trail, i) => (
        <path
          key={i}
          className="trail-path"
          d={trail.d}
          stroke={trail.stroke}
          strokeWidth={trail.width}
          strokeLinecap="round"
          opacity={trail.opacity}
          filter="url(#trail-glow)"
        />
      ))}
      {[
        { cx: 420, cy: 180, fill: "#ffb000" },
        { cx: 600, cy: 240, fill: "#7cff00" },
        { cx: 820, cy: 120, fill: "#ffb000" },
        { cx: 520, cy: 280, fill: "#ffffff" },
      ].map((dot, i) => (
        <circle
          key={i}
          className="trail-dot"
          cx={dot.cx}
          cy={dot.cy}
          r={3}
          fill={dot.fill}
          opacity={0.4}
          filter="url(#trail-glow)"
        />
      ))}
    </svg>
  );
}
