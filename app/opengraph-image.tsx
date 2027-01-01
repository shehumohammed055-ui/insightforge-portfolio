import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = "InsightForge — Turning Data, Intelligence and Technology into Practical Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default Open Graph image for the site. */
export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #0b1f3a 0%, #12315c 60%, #1a5fa8 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#f8fafc",
              color: "#12315c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            IF
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
            InsightForge
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>
            Turning Data, Intelligence and Technology into Practical Solutions.
          </div>
          <div style={{ fontSize: 26, color: "#bfe0ff" }}>
            Data Analytics · Business Intelligence · Machine Learning · NLP · AI-Assisted Development
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#94a3b8" }}>
          {siteConfig.owner.displayName}
        </div>
      </div>
    ),
    size,
  );
}
