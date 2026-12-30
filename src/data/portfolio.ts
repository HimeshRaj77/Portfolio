export type ProjectSection = {
  heading: string;
  paragraphs: string[];
};

export type ProjectItem = {
  slug: string;
  project_title: string;
  summary: string;
  role: string;
  tech_stack: string[];
  sections: ProjectSection[];
};

export const portfolioContent = {
  hero: {
    name: "Himesh Raj",
    title: "Applied AI Engineer",
    subtitle:
      "I make everyday work easier to get right, from a batch leaving the shop floor to a speech model finishing a sentence.",
    profile_image: "/images/headshot.jpg",
    resume_link: "/resume-himesh-raj.pdf",
  },
  contact: {
    email: "mailforhimesh@gmail.com",
    linkedin: "https://www.linkedin.com/in/1himeshraj",
  },
  github: {
    github_profile_link: "https://github.com/HimeshRaj77",
  },
  projects: [
    {
      slug: "manufacturing-erp",
      project_title: "Manufacturing ERP",
      summary: "I made production and stock transitions safer and cut median order-pricing response time from 64 ms to 14 ms.",
      role: "AI/ML Intern · led two developers on a shared product team",
      tech_stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis"],
      sections: [
        {
          heading: "The work",
          paragraphs: [
            "Paint manufacturing batches move through quality checks, intermediate stock, packing and dispatch. I made the final quality check and stock update a single transaction. A retry can’t add the same batch twice. I routed output into semi-finished stock, and constrained intermediates to labelled drums and later-batch use.",
            "I tightened multipack conversion and stock-first label printing, added WhatsApp order drafts for staff review, and linked billing events to TallyPrime.",
            "Connection reuse and lookup caching also made order pricing respond faster.",
          ],
        },
        {
          heading: "AI with a human in control",
          paragraphs: [
            "I built 13 ERP agents with permission-checked, read-only tools and cited evidence. The assistant proposes an action and waits for the employee to confirm under their own permissions.",
          ],
        },
      ],
    },
    {
      slug: "loan-verification",
      project_title: "Loan verification",
      summary: "I kept applicant figures out of underwriting until a reviewer approved them.",
      role: "AI/ML Intern · application review and financial analysis",
      tech_stack: ["FastAPI", "Next.js", "Gemini", "Celery", "PostgreSQL", "Docker"],
      sections: [
        {
          heading: "The review boundary",
          paragraphs: [
            "Reviewers need to assess financial documents without letting unreviewed applicant figures silently shape underwriting. I changed the calculation path so applicant-provided values count only after a reviewer accepts them. Pending and rejected values stay out, and invalid values such as NaN and Infinity are rejected.",
            "I added backend regression coverage and CI checks for this rule, keeping the approval boundary enforced in the backend calculation path.",
          ],
        },
        {
          heading: "Document processing",
          paragraphs: [
            "Gemini and Celery workers extract financial data and flag policy risks for multi-stage review. I improved document-processing recovery and missing-document status so reviewers can see when an input is absent or processing needs attention.",
          ],
        },
        {
          heading: "Operations",
          paragraphs: [
            "I deployed the system with Docker Compose and GitHub Actions, with Prometheus and Grafana tracking model token use, latency and cost. Reviewers can inspect extracted information and risk signals, then decide which applicant values become part of the financial analysis.",
          ],
        },
      ],
    },
    {
      slug: "real-time-speech",
      project_title: "Real-time speech",
      summary:
        "I changed billing so each second of speech counts once, even when the model processes the same audio twice.",
      role: "AI/ML Intern · speech collection, inference deployment and real-time reliability",
      tech_stack: ["Node.js", "Express", "WebSockets", "RunPod", "Whisper", "PostgreSQL", "Redis"],
      sections: [
        {
          heading: "Speech collection and inference",
          paragraphs: [
            "I built a recording platform for Lisan ud-Dawat. Fifty speakers contributed 18,325 clips totalling 135 hours. I helped deploy a fine-tuned Whisper Large V3 model as a GPU inference service on an NVIDIA A40, where it returned text for short audio windows in about one second.",
          ],
        },
        {
          heading: "Reliable usage accounting",
          paragraphs: [
            "The service sends partial audio repeatedly before an utterance is final. I base usage on finalized source speech and exclude repeated partials and silence padding.",
            "I added reconnect guards so recoverable streams keep their state, ended sessions cannot be revived, and stuck GPU work is released when a client disconnects.",
          ],
        },
      ],
    },
  ] satisfies ProjectItem[],
};

export function getProjectBySlug(slug: string) {
  return portfolioContent.projects.find((project) => project.slug === slug);
}
