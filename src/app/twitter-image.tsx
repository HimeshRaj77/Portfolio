import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Himesh Raj — Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#11120f", color: "#f3f0e7", padding: 62 }}>
      <p style={{ margin: 0, color: "#d4ef58", fontSize: 20, letterSpacing: "0.16em" }}>HIMESH RAJ · SELECTED WORK</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 17 }}>
        <h1 style={{ margin: 0, fontFamily: "Georgia", fontSize: 96, fontWeight: 500, fontStyle: "italic", letterSpacing: "-0.05em", lineHeight: 1 }}>Applied AI Engineer</h1>
        <p style={{ margin: 0, maxWidth: 950, color: "#c6c6b9", fontSize: 28, lineHeight: 1.4 }}>
          Thoughtful systems for manufacturing, financial review and real-time speech.
        </p>
      </div>
      <p style={{ margin: 0, color: "#a7a89d", fontSize: 18 }}>Indore, India · github.com/HimeshRaj77</p>
    </div>,
    size,
  );
}
