"use client";

/** Decorative Africa dot-map + plane for the news section header */
export function NewsSectionDecor() {
  return (
    <div
      className="pointer-events-none absolute right-0 top-0 hidden h-[420px] w-[min(55vw,680px)] opacity-70 lg:block"
      aria-hidden
    >
      <svg viewBox="0 0 680 420" fill="none" className="h-full w-full">
        {/* Light trails */}
        <path
          d="M40 320 C180 280, 320 200, 520 120"
          stroke="url(#newsTrailGold)"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <path
          d="M80 360 C220 300, 380 220, 560 160"
          stroke="url(#newsTrailGreen)"
          strokeWidth="1"
          opacity="0.35"
        />
        {/* Africa dot grid — simplified silhouette */}
        {AFRICA_DOTS.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 7 === 0 ? 2.2 : 1.4}
            fill="#7cff00"
            opacity={0.15 + (i % 5) * 0.08}
          />
        ))}
        {/* Plane */}
        <g transform="translate(480, 95) rotate(-18)">
          <path
            d="M0 0 L18 -4 L22 0 L18 4 Z M18 0 L28 0"
            fill="#ffb000"
            opacity="0.9"
          />
          <path
            d="M-8 0 C-20 -6, -32 -10, -48 -12"
            stroke="#ffb000"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.5"
          />
        </g>
        <defs>
          <linearGradient id="newsTrailGold" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#ffb000" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffb000" />
            <stop offset="1" stopColor="#ffb000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="newsTrailGreen" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#7cff00" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7cff00" />
            <stop offset="1" stopColor="#7cff00" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** Approximate Africa continent dot positions (viewBox 680×420) */
const AFRICA_DOTS: [number, number][] = [
  [420, 60], [440, 55], [460, 58], [480, 65], [500, 72], [515, 85], [525, 100],
  [400, 75], [415, 90], [430, 105], [445, 120], [460, 135], [475, 150], [490, 165],
  [505, 180], [515, 195], [520, 210], [518, 225], [510, 240], [495, 252], [478, 260],
  [460, 265], [442, 268], [425, 270], [408, 268], [392, 262], [378, 252], [368, 238],
  [362, 222], [358, 205], [355, 188], [352, 170], [350, 152], [352, 135], [358, 118],
  [368, 102], [382, 88], [398, 78], [410, 68], [435, 72], [455, 80], [470, 92],
  [485, 108], [498, 125], [508, 142], [512, 158], [510, 175], [502, 190], [488, 202],
  [472, 210], [455, 215], [438, 218], [420, 218], [405, 212], [392, 200], [385, 185],
  [382, 168], [384, 150], [390, 132], [400, 118], [415, 108], [432, 100], [448, 95],
  [465, 98], [478, 108], [488, 122], [492, 138], [490, 155], [482, 170], [468, 182],
  [450, 188], [432, 190], [415, 186], [402, 175], [395, 160], [394, 145], [400, 130],
  [412, 118], [428, 112], [445, 112], [460, 118], [472, 130], [476, 145], [472, 160],
  [462, 172], [448, 178], [430, 178], [415, 170], [408, 155], [410, 140], [418, 128],
  [430, 122], [442, 125], [450, 135], [448, 148], [440, 158], [428, 162], [416, 158],
  [410, 148], [412, 136], [422, 130], [432, 134], [436, 142], [432, 150], [424, 152],
  [418, 146], [420, 138], [426, 136], [430, 140],
];
