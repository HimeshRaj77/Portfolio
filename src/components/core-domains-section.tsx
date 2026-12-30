const skills = [
  { label: "Languages", items: "Python, TypeScript, JavaScript, Go, Java, SQL" },
  { label: "Application development", items: "FastAPI, React, Next.js, Node.js, PostgreSQL, Redis, Celery, WebSockets" },
  { label: "AI and speech", items: "Gemini, Vertex AI, LLM workflows, retrieval augmented generation, OCR, Whisper" },
  { label: "Platform and observability", items: "Docker, GitHub Actions, Nginx, Prometheus, Grafana" },
];

export function CoreDomainsSection() {
  return (
    <section id="systems" className="systems-section" aria-labelledby="systems-title">
      <p className="eyebrow">Skills / tools in practice</p>
      <h2 id="systems-title" className="systems-title">Systems I work across</h2>
      <div className="skills-grid">
        {skills.map((skill) => <div className="skill-row" key={skill.label}><h3>{skill.label}</h3><p>{skill.items}</p></div>)}
      </div>
    </section>
  );
}
