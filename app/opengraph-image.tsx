import { ImageResponse } from "next/og";
import { business } from "@/content/site";

// Placeholder OG image — REPLACE with a real branded photo (public/og.jpg) if desired.
export const alt = "Study Plus — After-School Program & Tutoring in Cypress, CA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#FFFFFF", borderLeft: "24px solid #8B2E3A" }}>
        <div style={{ fontSize: 88, fontWeight: 700, color: "#8B2E3A" }}>{business.name}</div>
        <div style={{ width: 120, height: 8, background: "#C9A961", marginTop: 16 }} />
        <div style={{ fontSize: 46, color: "#2B2B2B", marginTop: 32 }}>After-School Program & Tutoring in Cypress, CA</div>
        <div style={{ fontSize: 32, color: "#2B2B2B", marginTop: 24 }}>{`K–12 · Real Teachers · ${business.phone}`}</div>
      </div>
    ),
    size
  );
}
