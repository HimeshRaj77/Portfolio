import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Himesh Raj — Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const motifLines = Array.from({ length: 26 }, (_, index) => {
  let color = index % 2 === 0 ? "#1E4236" : "#26392F";
  if (index === 4) color = "#93E0BE";
  if (index === 9 || index === 17 || index === 23) color = "#C98257";
  return { top: index * 9, color };
});

function Motif() {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 240, display: "flex" }}>
      {motifLines.map((line) => (
        <div
          key={line.top}
          style={{ position: "absolute", top: line.top, left: 0, width: "100%", height: 1.5, background: line.color }}
        />
      ))}
    </div>
  );
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", position: "relative", background: "#0B1713", color: "#E6F1EB", padding: 72 }}>
      <Motif />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h1 style={{ margin: 0, fontSize: 120, fontWeight: 400, letterSpacing: "-0.045em", lineHeight: 1 }}>Himesh Raj</h1>
        <p style={{ margin: 0, marginTop: 28, maxWidth: 960, color: "#8FA89C", fontSize: 30, lineHeight: 1.35 }}>
          Applied AI Engineer. I make everyday work easier to get right, from a batch leaving the shop floor to a speech model finishing a sentence.
        </p>
        <p style={{ margin: 0, marginTop: 24, color: "#8FA89C", fontSize: 22 }}>
          Manufacturing · Financial review · Real-time speech
        </p>
      </div>
    </div>,
    size,
  );
}
