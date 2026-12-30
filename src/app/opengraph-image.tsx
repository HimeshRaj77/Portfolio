import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Himesh Raj — Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#11120f", color: "#f3f0e7", padding: 62 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 14, height: 14, borderRadius: 999, background: "#d4ef58" }} />
        <p style={{ margin: 0, color: "#d4ef58", fontSize: 20, letterSpacing: "0.16em" }}>HIMESH RAJ · PORTFOLIO</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <h1 style={{ margin: 0, fontFamily: "Georgia", fontSize: 92, fontWeight: 500, fontStyle: "italic", letterSpacing: "-0.05em", lineHeight: 1 }}>Applied AI Engineer</h1>
        <p style={{ margin: 0, maxWidth: 960, color: "#c6c6b9", fontSize: 29, lineHeight: 1.35 }}>
          I make everyday work easier to get right, from a batch leaving the shop floor to a speech model finishing a sentence.
        </p>
      </div>
      <p style={{ margin: 0, color: "#a7a89d", fontSize: 18, letterSpacing: "0.08em" }}>MANUFACTURING · FINANCIAL REVIEW · REAL-TIME SPEECH</p>
    </div>,
    size,
  );
}
