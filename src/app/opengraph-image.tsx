import { readFileSync } from "node:fs";
import path from "node:path";

import { ImageResponse } from "next/og";

export const alt = "Quadgentics — We Build for the Future";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoDataUrl = `data:image/png;base64,${readFileSync(path.join(process.cwd(), "public", "logo-icon.png")).toString("base64")}`;

/** Typographic social card shared by all pages unless a route overrides it. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#101827",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og requires a plain <img> */}
          <img src={logoDataUrl} width={48} height={52} alt="" />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Quadgentics</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>We Build</div>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1, color: "#9b7cf0" }}>
            for the Future.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#A3ACBD" }}>AI &bull; Web &bull; Mobile &bull; Cloud &bull; Automation</div>
      </div>
    ),
    size,
  );
}
