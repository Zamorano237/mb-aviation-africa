import { ImageResponse } from "next/og";

export const alt = "MBAviation Africa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #050b16 0%, #0a1628 55%, #0d1f35 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 480,
            height: 480,
            background: "radial-gradient(circle, rgba(124,255,0,0.12) 0%, transparent 70%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 20,
              border: "2px solid rgba(124,255,0,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#071827",
            }}
          >
            <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 6.5 13.2 14.5H8.5l-1.2 1.8 5.8 2.2-2.2 7.5 2.8 1.4 2.4-6.8 4.8 1.8 1.2-1.8-4.5-1.7L18.8 6.5H16Z"
                fill="#7cff00"
              />
              <path d="M22.5 9.2 20.8 12l3.2 1.2 1.4-2.1-3-1.9Z" fill="#ffb000" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 56, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
              MBAviation
            </span>
            <span
              style={{
                fontSize: 44,
                fontWeight: 700,
                background: "linear-gradient(90deg, #7cff00, #ffb000, #e53900)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Africa
            </span>
          </div>
        </div>
        <p
          style={{
            marginTop: 36,
            maxWidth: 760,
            fontSize: 28,
            lineHeight: 1.45,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          Formation, solutions Amadeus, opérations aéroportuaires et certification digitale pour
          l&apos;aviation africaine.
        </p>
        <div
          style={{
            marginTop: 40,
            width: 72,
            height: 4,
            borderRadius: 2,
            background: "linear-gradient(90deg, #ffb000, transparent)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
