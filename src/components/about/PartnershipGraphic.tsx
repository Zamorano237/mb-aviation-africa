/** SVG illustration: MBAviation France ↔ Africa partnership */
export function PartnershipGraphic() {
  return (
    <svg viewBox="0 0 520 280" fill="none" className="mx-auto w-full max-w-md" aria-hidden>
      <circle cx="130" cy="140" r="72" stroke="#7cff00" strokeWidth="1.5" strokeOpacity="0.5" />
      <circle cx="390" cy="140" r="72" stroke="#7cff00" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M202 140 H318" stroke="#7cff00" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
      {/* Handshake */}
      <g transform="translate(260,140)">
        <circle r="28" fill="rgba(124,255,0,0.08)" stroke="#7cff00" strokeWidth="1.5" />
        <path
          d="M-12 4 L-4 -6 L4 -6 L12 4 L8 8 L4 4 L0 8 L-4 4 Z"
          fill="#7cff00"
          opacity="0.9"
        />
      </g>
      {/* France circle content */}
      <g transform="translate(130,125)">
        <circle r="14" stroke="#7cff00" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M-6 0 L6 0 M0 -4 L4 0 L0 4" stroke="#ffb000" strokeWidth="1.2" />
        <text x="0" y="28" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">
          MBA
        </text>
        <text x="0" y="40" textAnchor="middle" fill="#7cff00" fontSize="8" fontWeight="600">
          France
        </text>
      </g>
      {/* Africa circle content */}
      <g transform="translate(390,125)">
        <circle r="14" stroke="#7cff00" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M-6 0 L6 0 M0 -4 L4 0 L0 4" stroke="#ffb000" strokeWidth="1.2" />
        <text x="0" y="28" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">
          MBA
        </text>
        <text x="0" y="40" textAnchor="middle" fill="#7cff00" fontSize="8" fontWeight="600">
          Africa
        </text>
      </g>
      {/* Plane trail */}
      <path
        d="M380 50 Q440 70 480 90"
        stroke="#ffb000"
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.5"
      />
      <g transform="translate(478,88) rotate(20)">
        <path d="M0 0 L10 -3 L14 0 L10 3 Z" fill="#ffb000" />
      </g>
    </svg>
  );
}
