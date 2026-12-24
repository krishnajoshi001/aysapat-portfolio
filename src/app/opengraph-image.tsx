import { ImageResponse } from "next/og";

export const alt = "AYSAPAT: Digital experiences. Real business impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#101114", color: "#F5F5F5" }}>
        <div style={{ display: "flex", fontSize: 34, letterSpacing: 4 }}>AYSAPAT</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: -3 }}>
          <span>Digital experiences.</span>
          <span>Real business impact.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 28, color: "#999BA3" }}>
          <div style={{ width: 80, height: 8, background: "#FF7138" }} />
          Web Design &amp; Development Studio
        </div>
      </div>
    ),
    size,
  );
}