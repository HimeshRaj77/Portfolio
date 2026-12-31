import type { Figure } from "@/components/resonance/membrane";

export type ProjectSection = {
  heading: string;
  paragraphs: string[];
};

export type ProjectItem = {
  slug: string;
  project_title: string;
  /** Which shape the threads take behind this project. */
  figure: Figure;
  /** Small line above the title on the case study; falls back to `context`. */
  eyebrow?: string;
  context?: string;
  link?: { href: string; label: string };
  /** Alt text for /work/shot-<slug>.jpg and, when there are two, /work/shot-<slug>-2.jpg. */
  screens: string[];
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
    profile_image: "/images/portrait.jpg",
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
      figure: "erp",
      eyebrow: "Aelyx Pvt Ltd · Internship case study",
      screens: [
        "Sales orders screen with sample dealers and order status",
        "Production quality check with test results for one batch",
      ],
      summary: "I led two developers on a paint manufacturer’s ERP that follows every batch from raw material to dispatch.",
      role: "AI/ML Intern · led two developers on a shared product team",
      tech_stack: [
        "Python",
        "FastAPI",
        "React",
        "PostgreSQL",
        "Redis",
      ],
      sections: [
        {
          heading: "One system for the whole factory",
          paragraphs: [
            "The ERP connects the gate, warehouse, production, quality, packing, sales, dispatch and accounts. A batch moves from raw material through mixing and quality checks into packing. An order moves from a dealer or salesperson through pricing, approval and stock reservation to dispatch and invoice.",
            "Each raw-material lot used in a batch is recorded, so finished paint can be traced back to what went into it.",
          ],
        },
        {
          heading: "Stock that counts once",
          paragraphs: [
            "I made the final quality check and the stock update a single transaction. A retry can’t add the same batch twice, and a batch can’t be passed and cancelled at the same moment.",
            "Paint that passes goes into semi-finished stock, and only then can packing begin. Intermediates stay in labelled drums for use in later batches. I also corrected multipack conversion, so one box is booked as one box.",
          ],
        },
        {
          heading: "Orders without retyping",
          paragraphs: [
            "I built order intake from photographed slips and WhatsApp messages. The system matches each line to a catalogue product and leaves uncertain matches for staff to choose. Every WhatsApp order starts as a draft that staff review.",
            "Connection reuse and lookup caching cut median order-pricing response time from 64 ms to 14 ms in a local test.",
          ],
        },
        {
          heading: "AI with a human in control",
          paragraphs: [
            "I built 13 ERP agents, 12 department specialists and a supervisor, with permission-checked, read-only tools and cited evidence. The WhatsApp assistant proposes an action and waits for the employee to confirm under their own permissions.",
          ],
        },
      ],
    },
    {
      slug: "loan-verification",
      project_title: "Loan verification",
      figure: "loan",
      eyebrow: "Aelyx Pvt Ltd · Internship case study",
      screens: ["Bank statement review with accept and reject controls beside each applicant figure", "Loan application overview with the approval decision and requested amount"],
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
      figure: "speech",
      eyebrow: "Aelyx Pvt Ltd · Internship case study",
      context: "Lisan ud-Dawat / 18,325 clips / 135 hours",
      screens: ["Live transcription screen with billable speech seconds"],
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
    {
      slug: "sentinel",
      project_title: "Sentinel",
      figure: "sentinel",
      screens: [
        "Paper review showing a reported p-value beside the recalculated one",
        "Review queue with sample cases, their priority and status",
      ],
      context: "Jul 2026–Dec 2026",
      summary: "I built a research-paper checker that throws out any extracted claim it can’t match to a quote from the page.",
      role: "College team project · I wrote most of the code, my teammates wrote the documentation",
      tech_stack: [
        "Python",
        "FastAPI",
        "Vertex AI",
        "PostgreSQL",
        "Next.js",
      ],
      sections: [
        {
          heading: "No quote, no claim",
          paragraphs: [
            "Gemini reads each page and returns a transcript with the figures it found. Code then checks every one: the supporting quote must appear in the transcript, and each number must appear in that quote. Anything that fails is rejected before a check runs on it.",
          ],
        },
        {
          heading: "Checking the arithmetic",
          paragraphs: [
            "Sentinel recomputes p-values from the reported statistics and uses the GRIM test to find averages that are impossible for the stated sample size. More than 380 automated tests cover the system.",
          ],
        },
        {
          heading: "Advice, then a person",
          paragraphs: [
            "The results are advisory. They point a reviewer to the places in a paper worth a closer look, and the reviewer decides what they mean.",
          ],
        },
      ],
    },
    {
      slug: "atithi",
      project_title: "Atithi",
      figure: "atithi",
      screens: [
        "Hotel room board across three floors",
        "GST invoice for a sample stay with tax split and total",
      ],
      context: "Freelance / Sep 2026–present",
      link: {
        href: "https://welcomeatithi.com",
        label: "welcomeatithi.com",
      },
      summary: "I built hotel software where bookings, check-in and GST invoices run in one place, and each hotel sees only its own data.",
      role: "Freelance · product design, backend and frontend",
      tech_stack: [
        "Go",
        "PostgreSQL",
        "Next.js",
        "TypeScript",
      ],
      sections: [
        {
          heading: "One hotel, one boundary",
          paragraphs: [
            "Many hotels share the same system. Every request states which hotel it belongs to, and PostgreSQL row-level security filters the records by that hotel. The setting lasts for one transaction, so it can’t carry over into the next request.",
          ],
        },
        {
          heading: "Checkout that doesn’t wait for paperwork",
          paragraphs: [
            "A guest who has paid can leave even when the GST details are incomplete. The invoice waits without a number and is issued once the details arrive. A stay with money still owed can’t be checked out.",
          ],
        },
        {
          heading: "Support the hotel can see",
          paragraphs: [
            "A separate administration console has two-factor login and audit logs. A support session is read-only, needs a stated reason, emails the hotel before it starts and ends within 30 minutes.",
            "The backend has more than 200 Go tests.",
          ],
        },
      ],
    },
  ] as ProjectItem[],
};

export function getProjectBySlug(slug: string) {
  return portfolioContent.projects.find((project) => project.slug === slug);
}
