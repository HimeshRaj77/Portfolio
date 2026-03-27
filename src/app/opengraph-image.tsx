import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Himesh Raj | AI/ML & Backend Systems Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(160deg, #050505 0%, #18140b 72%, #0f0d08 100%)",
          color: "#f5e7c2",
          padding: "56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "12px", height: "12px", borderRadius: "9999px", background: "#d4af37" }} />
          <p style={{ fontSize: 26, letterSpacing: "0.06em", margin: 0 }}>ENGINEERING PORTFOLIO</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1 style={{ margin: 0, fontSize: 72, fontWeight: 700, lineHeight: 1.04 }}>Himesh Raj</h1>
          <p style={{ margin: 0, fontSize: 34, color: "#d4af37" }}>AI/ML & Backend Systems Engineer</p>
          <p style={{ margin: 0, fontSize: 24, color: "#c5ab6d", maxWidth: "88%" }}>
            Spring Boot, RAG Pipelines, Distributed Architecture, and high-performance backend systems.
          </p>
        </div>

        <p style={{ margin: 0, fontSize: 20, color: "#c5ab6d" }}>github.com/HimeshRaj77</p>
      </div>
    ),
    size
  );
}
