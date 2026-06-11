import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050b16",
          borderRadius: 36,
          border: "3px solid rgba(124,255,0,0.35)",
        }}
      >
        <svg width="96" height="96" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 6.5 13.2 14.5H8.5l-1.2 1.8 5.8 2.2-2.2 7.5 2.8 1.4 2.4-6.8 4.8 1.8 1.2-1.8-4.5-1.7L18.8 6.5H16Z"
            fill="#7cff00"
          />
          <path d="M22.5 9.2 20.8 12l3.2 1.2 1.4-2.1-3-1.9Z" fill="#ffb000" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
