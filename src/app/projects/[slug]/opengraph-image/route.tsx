import { ImageResponse } from "next/og";

import { getProjectBySlug } from "@/data/portfolio";

export const runtime = "edge";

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
          justifyContent: "space-between",
          background: "#11120f",
          color: "#f3f0e7",
          padding: "56px",
        }}
      >
        <p style={{ margin: 0, fontSize: 22, color: "#d4ef58", letterSpacing: "0.12em" }}>HIMESH RAJ · AELYX INTERNSHIP</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1 style={{ margin: 0, fontSize: 68, fontWeight: 500, fontFamily: "Georgia", fontStyle: "italic", lineHeight: 1.02 }}>{project.project_title}</h1>
          <p style={{ margin: 0, fontSize: 27, color: "#c6c6b9", maxWidth: "92%" }}>{project.summary}</p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {project.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              style={{
                border: "1px solid #42443a",
                padding: "8px 12px",
                fontSize: 18,
                color: "#d4ef58",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
