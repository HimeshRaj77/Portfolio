export type HeroContent = {
  name: string;
  title: string;
  subtitle: string;
  profile_image: string;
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
  navItems: ["Projects", "Systems", "About", "Contact"],
  hero: {
    name: "Himesh Raj",
    title: "AI/ML & Backend Systems Engineer",
    subtitle:
      "Computer Science Major specializing in Spring Boot, RAG Pipelines, and Distributed Architecture.",
    profile_image: "/images/headshot.jpg",
  } satisfies HeroContent,
  coreDomains: {
    AI_ML_Systems: [
      "RAG Pipelines",
      "LLM Integration",
      "Natural Language to SQL",
      "Pandas",
      "NumPy",
      "LangChain",
    ],
    Backend_Systems: [
      "Java",
      "Spring Boot 3.x",
      "Spring Security",
      "Spring Data JPA",
      "RESTful APIs",
      "JWT Authentication",
    ],
    Databases: ["MySQL", "SQLite", "H2 Database", "ChromaDB (Vector)"],
    Languages_and_Tools: [
      "C",
      "C++",
      "Python",
      "Maven",
      "Docker",
      "Git",
      "JavaParser",
    ],
  } satisfies CoreDomainsContent,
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
      "Computer Science engineering student at IPS Academy Institute of Engineering and Science (Expected 2027). I focus on building resilient backend systems, integrating local LLMs for privacy-first AI solutions, and engineering high-performance data pipelines. Known for calm problem breakdown, reliable end-to-end ownership, and consistent care for code quality.",
    areas_of_interest: [
      "Distributed Systems",
      "Data Engineering",
      "Machine Learning",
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
