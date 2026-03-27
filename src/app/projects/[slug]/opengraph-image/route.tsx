import { ImageResponse } from "next/og";

import { getProjectBySlug } from "@/data/portfolio";

export const runtime = "edge";

export async function GET(
  request: Request,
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
          background: "linear-gradient(160deg, #050505 0%, #18140b 72%, #0f0d08 100%)",
          color: "#f5e7c2",
          padding: "56px",
        }}
      >
        <p style={{ margin: 0, fontSize: 22, color: "#c5ab6d", letterSpacing: "0.06em" }}>PROJECT CASE STUDY</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1 style={{ margin: 0, fontSize: 64, fontWeight: 700, lineHeight: 1.06 }}>{project.project_title}</h1>
          <p style={{ margin: 0, fontSize: 28, color: "#d4af37", maxWidth: "92%" }}>{project.problem_statement}</p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {project.tech_stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              style={{
                border: "1px solid #6f5a2b",
                borderRadius: "8px",
                padding: "8px 12px",
                fontSize: 18,
                color: "#c5ab6d",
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
