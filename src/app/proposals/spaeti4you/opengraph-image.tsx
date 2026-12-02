import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Späti 4 You / 24U: Digital Platform Foundation & Website Development Proposal by Ahamed Web Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const icon = await readFile(join(process.cwd(), "public", "icon.png"));
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#101F35",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 600 }}>
          <img src={iconSrc} width={44} height={44} alt="" />
          Ahamed Web Studio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#F08AE8", marginBottom: 22 }}>Späti 4 You / 24U · Phase 1 proposal</div>
          <div style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 980 }}>
            Digital Platform Foundation &amp; Website Development
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "rgba(255,255,255,0.65)", borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: 26 }}>
          <span>Berlin, Germany</span>
          <span>German · English</span>
          <span>December 2026</span>
        </div>
      </div>
    ),
    size
  );
}
