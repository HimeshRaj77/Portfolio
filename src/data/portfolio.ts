export type HeroContent = {
  name: string;
  title: string;
  subtitle: string;
  profile_image: string;
  resume_link: string;
};

export type CoreDomainsContent = {
  AI_ML_Systems: string[];
  Backend_Systems: string[];
  Databases: string[];
  Languages_and_Tools: string[];
};

export type ProjectItem = {
  slug: string;
  project_title: string;
  problem_statement: string;
  tech_stack: string[];
  architecture_description: string;
  outcomes: string;
  github_link: string;
};

export type ExperienceProject = {
  name: string;
  summary: string;
  tech_stack: string[];
  status: string;
};

export type ExperienceItem = {
  organization: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  projects: ExperienceProject[];
};

export type GithubContent = {
  github_profile_link: string;
  highlighted_repos: string[];
};

export type AboutContent = {
  short_description: string;
  areas_of_interest: string[];
  profile_image: string;
};

export type ContactContent = {
  email: string;
  linkedin: string;
  phone: string;
};

export const portfolioContent = {
  navItems: ["Experience", "Projects", "Systems", "About", "Contact"],
  hero: {
    name: "Himesh Raj",
    title: "AI/ML & Backend Systems Engineer",
    subtitle:
      "Building resilient AI/ML platforms, low-latency backends, and fault-tolerant data pipelines.",
    profile_image: "/images/headshot.jpg",
    resume_link: "/resume-himesh-raj.pdf",
  } satisfies HeroContent,
  coreDomains: {
    AI_ML_Systems: [
      "RAG Pipelines",
      "Gemini / Vertex AI",
      "Multimodal OCR",
      "Embeddings",
      "LoRA / PEFT",
      "Hugging Face",
    ],
    Backend_Systems: [
      "Java 17 / 21",
      "Spring Boot",
      "Python / FastAPI",
      "Celery / Redis",
      "REST APIs",
      "JWT / RBAC",
      "WebSocket / SSE",
    ],
    Databases: ["PostgreSQL", "SQLite", "H2 Database", "ChromaDB (Vector)", "MinIO / S3"],
    Languages_and_Tools: [
      "Python",
      "TypeScript",
      "SQL",
      "Maven",
      "Docker Compose",
      "Git",
      "GitHub Actions",
      "Prometheus / Grafana",
    ],
  } satisfies CoreDomainsContent,
  experience: [
    {
      organization: "Aelyx Pvt Ltd",
      role: "AI/ML Intern",
      period: "Apr 2026 - Present",
      summary:
        "Building production-oriented AI, backend, and data systems across document processing, voice infrastructure, language technology, and enterprise workflows.",
      highlights: [
        "Built an institutional loan platform with 88 REST endpoints, asynchronous PDF processing, multi-stage approvals, and a nine-service Docker Compose deployment with MinIO, Prometheus, and Grafana.",
        "Improved a Voice AI backend by repairing Redis pub/sub handling, consolidating Gemini routing through Vertex AI, stabilizing ICE signaling, and integrating Asterisk SIP telephony.",
        "Engineered an end-to-end ETL pipeline that transformed religious manuscripts into high-quality datasets for AI transcription model training.",
        "Led the end-to-end design of an AI-integrated ERP system for a paint manufacturer.",
      ],
      projects: [
        {
          name: "AI-Assisted Loan Verification",
          summary:
            "Designed a document-heavy verification workflow with PDF extraction, AI risk insights, background processing, and multi-stage approval paths.",
          tech_stack: ["FastAPI", "Celery", "Redis", "PyMuPDF", "Gemini", "Docker Compose"],
          status: "Deployed",
        },
        {
          name: "Voice AI Infrastructure",
          summary:
            "Hardened real-time voice workflows across message brokering, model routing, WebRTC signaling, and SIP telephony integration.",
          tech_stack: ["Node.js", "Redis", "Vertex AI", "WebRTC", "Asterisk SIP"],
          status: "Real-time optimized",
        },
        {
          name: "Low-Resource Language Pipeline",
          summary:
            "Built a fault-tolerant translation and speech-data pipeline using dictionary retrieval, subword tokenization, model adaptation, and quality filtering.",
          tech_stack: ["Python", "BPE Tokenization", "RAG Retrieval", "Gemini / Groq", "Qwen LoRA"],
          status: "Production ETL",
        },
        {
          name: "AI-Native ERP Architecture",
          summary:
            "Led a service-oriented ERP design connecting OCR, workflow approvals, inventory, and AI-assisted operations for a paint manufacturing business.",
          tech_stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "OCR / LLM", "Docker Compose"],
          status: "Architected",
        },
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      slug: "codereviewer",
      project_title: "CodeReviewer",
      problem_statement:
        "Reducing manual code review time while maintaining strict data privacy.",
      tech_stack: ["JavaParser", "Ollama LLM", "JavaFX"],
      architecture_description:
        "Decoupled client-server system using AST-based static analysis and privacy-first local LLM integration.",
      outcomes:
        "Reduced manual code review time by ~40% and processed files 3x faster than cloud-based API solutions without data egress.",
      github_link: "https://github.com/HimeshRaj77/Java Code Reviewer.git",
    },
    {
      slug: "floatchat",
      project_title: "FloatChat",
      problem_statement:
        "Optimizing querying and storage for raw NetCDF datasets for scientific analysis.",
      tech_stack: ["SQLite", "ChromaDB", "RAG"],
      architecture_description:
        "Hybrid architecture with SQLite indexing for geospatial lookups and an ETL pipeline converting datasets into partitioned Parquet files.",
      outcomes:
        "Achieved 10-100x faster query performance and reduced storage footprint by 60-80% via ChromaDB compression.",
      github_link: "https://github.com/HimeshRaj77/FloatChat.git",
    },
    {
      slug: "streamhub",
      project_title: "StreamHub",
      problem_statement:
        "Managing high-load media streaming with minimal client-side buffering latency.",
      tech_stack: ["Java NIO", "FFmpeg", "HTTP Byte-Range"],
      architecture_description:
        "Resilient media server utilizing Non-blocking I/O and automated metadata extraction.",
      outcomes:
        "Handled 500+ concurrent sessions with constant memory footprint and reduced client buffering latency by 35%.",
      github_link: "https://github.com/HimeshRaj77/MediaHub.git",
    },
    {
      slug: "zerovault",
      project_title: "ZeroVault",
      problem_statement:
        "Providing secure, privacy-compliant data collaboration for the Indian market.",
      tech_stack: [
        "Spring Boot",
        "Distributed Systems",
        "Privacy-Preserving Tech",
      ],
      architecture_description:
        "A privacy-focused data clean room designed to allow organizations to analyze shared datasets without exposing underlying PII.",
      outcomes:
        "Ongoing development for a highly secure, localized data aggregation platform.",
      github_link: "Pending",
    },
  ] satisfies ProjectItem[],
  github: {
    github_profile_link: "https://github.com/HimeshRaj77",
    highlighted_repos: ["Java Code Reviewer", "FloatChat", "MediaHub"],
  } satisfies GithubContent,
  about: {
    short_description:
      "Computer Science engineering student at IPS Academy Institute of Engineering and Science (expected 2027) and AI/ML Intern at Aelyx. I build resilient backend systems, privacy-first AI integrations, and high-performance data pipelines, with hands-on experience across Spring Boot, FastAPI, RAG, document intelligence, voice systems, and distributed architecture.",
    areas_of_interest: [
      "Distributed Systems",
      "Data Engineering",
      "Applied Machine Learning",
      "AI Infrastructure",
    ],
    profile_image: "/images/headshot.jpg",
  } satisfies AboutContent,
  contact: {
    email: "mailforhimesh@gmail.com",
    linkedin: "www.linkedin.com/in/himesh-raj-778834319",
    phone: "+91 7667883137",
  } satisfies ContactContent,
};

export function getProjectBySlug(slug: string) {
  return portfolioContent.projects.find((project) => project.slug === slug);
}
