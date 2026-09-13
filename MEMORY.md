# Portfolio Update Checkpoint

## Completed

- Added a dedicated Experience section for the Aelyx AI/ML Intern role.
- Added four public-safe internship project highlights: AI-assisted loan verification, Voice AI infrastructure, a low-resource language pipeline, and AI-native ERP architecture.
- Updated the hero, technical domains, About section, and site metadata using the supplied resume and internship project documentation.
- Added a downloadable resume link targeting `public/resume-himesh-raj.pdf`.
- Strengthened the portfolio `.gitignore` for local tooling, caches, logs, databases, and environment files.

## Content-safety decision

- The site uses high-level project summaries only. It does not publish credentials, `.env` files, client documents, internal URLs, repository paths, or implementation secrets from the internship directory.

## Verification checkpoint

- `npm run lint` passes.
- `npm run build` passes with network access for the existing Google Fonts; Next.js reports only its existing edge-runtime static-generation warning.
- Browser spot check confirms the Experience section, nav anchors, updated content, and resume download link render correctly.
