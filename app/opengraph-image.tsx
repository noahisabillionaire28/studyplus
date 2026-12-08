import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { business } from "@/content/site";

// Link preview image (texts, iMessage, Facebook, etc.): hero photo + logo + headline.
export const alt = "Study Plus, After-School Program & Tutoring in Cypress, CA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/video/hero-poster.jpg"), "base64"),
    readFile(join(process.cwd(), "public/images/logo-mark.png"), "base64"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} width={1200} height={656} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, rgba(12,47,74,0.92), rgba(12,47,74,0.75) 50%, rgba(27,90,135,0.05))" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", color: "white", width: 860 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/png;base64,${logo}`} width={72} height={72} alt="" />
            <div style={{ fontSize: 44, fontWeight: 700, marginLeft: 18 }}>{business.name}</div>
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.12, marginTop: 34 }}>After-School Program & Tutoring in Cypress, CA</div>
          <div style={{ fontSize: 28, marginTop: 26, opacity: 0.95 }}>{`K–12 · Real teachers · ${business.phone}`}</div>
        </div>
      </div>
    ),
    size
  );
}
