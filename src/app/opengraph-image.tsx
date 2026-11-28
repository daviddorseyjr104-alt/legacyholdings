import { ImageResponse } from "next/og";

export const alt = "Legacy Holdings — What you built deserves to endure.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(180deg, #080A0B 0%, #14181A 62%, #3b3326 88%, #a38b62 100%)",
          color: "#F2F0E9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="44" height="44" viewBox="0 0 40 40">
            <g fill="none" stroke="#F2F0E9" strokeWidth="2.4">
              <path d="M2.5 2.5V37.5H37.5" />
              <path d="M12.5 2.5V27.5H37.5" />
              <path d="M22.5 2.5V17.5H37.5" />
            </g>
            <rect x="29.5" y="2.5" width="8" height="8" fill="#A38B62" />
          </svg>
          <div style={{ display: "flex", gap: 14, fontSize: 22, letterSpacing: 8, textTransform: "uppercase" }}>
            <span style={{ fontWeight: 700 }}>Legacy</span>
            <span style={{ color: "#858B90" }}>Holdings</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 18, letterSpacing: 6, color: "#A38B62", textTransform: "uppercase" }}>Built for generations</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>What you built deserves to endure.</div>
        </div>
      </div>
    ),
    size,
  );
}
