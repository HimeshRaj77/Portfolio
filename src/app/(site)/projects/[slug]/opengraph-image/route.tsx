import { ImageResponse } from "next/og";

import { getProjectBySlug } from "@/data/portfolio";

export const runtime = "edge";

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

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return new Response("Not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          position: "relative",
          background: "#0B1713",
          color: "#E6F1EB",
          padding: 72,
        }}
      >
        <Motif />

        <p style={{ margin: 0, marginBottom: 18, fontSize: 22, color: "#8FA89C" }}>{`Himesh Raj · ${project.eyebrow ?? project.context}`}</p>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <h1 style={{ margin: 0, fontSize: 104, fontWeight: 400, letterSpacing: "-0.045em", lineHeight: 1 }}>{project.project_title}</h1>
          <p style={{ margin: 0, marginTop: 28, maxWidth: 960, fontSize: 30, lineHeight: 1.35, color: "#8FA89C" }}>{project.summary}</p>
          <p style={{ margin: 0, marginTop: 20, fontSize: 22, color: "#8FA89C" }}>{project.tech_stack.slice(0, 4).join(" · ")}</p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
