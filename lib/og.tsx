import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Shared share-image layout: big title in Departure Mono, blue accent.
export async function ogImage(title: string, subtitle: string) {
  const font = await fs.readFile(
    path.join(process.cwd(), "public/assets/DepartureMono-Regular.otf")
  );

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
          background: "#fbfbfb",
          borderLeft: "24px solid #0043ff",
          fontFamily: "Departure Mono",
        }}
      >
        <div style={{ fontSize: 32, color: "#0043ff" }}>TOFARA MUSUSA</div>
        <div style={{ fontSize: title.length > 60 ? 56 : 72, color: "#222222", lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ fontSize: 28, color: "#666666" }}>{subtitle}</div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Departure Mono", data: font, style: "normal" }] }
  );
}
