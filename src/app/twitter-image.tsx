import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Himesh Raj | AI/ML & Backend Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #050505 0%, #141109 100%)",
          color: "#f5e7c2",
          padding: "56px",
        }}
      >
        <p style={{ fontSize: 24, letterSpacing: "0.06em", margin: 0, color: "#c5ab6d" }}>SYSTEM DESIGN • RAG • BACKEND ARCHITECTURE</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1 style={{ margin: 0, fontSize: 66, fontWeight: 700, lineHeight: 1.04 }}>Himesh Raj</h1>
          <p style={{ margin: 0, fontSize: 32, color: "#d4af37" }}>AI/ML & Backend Systems Engineer</p>
        </div>

        <p style={{ margin: 0, fontSize: 20, color: "#c5ab6d" }}>engineering-portfolio-himesh</p>
      </div>
    ),
    size
  );
}
