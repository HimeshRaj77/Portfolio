# engineering-portfolio-himesh

Production-grade portfolio website for Himesh Raj focused on AI/ML systems, Spring Boot backend architecture, RAG pipelines, distributed systems, and DevOps-oriented engineering.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Static generation for project case-study routes

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev`: Start local dev server
- `npm run lint`: Run ESLint
- `npm run build`: Create production build
- `npm run start`: Run production server locally

## Environment

Set this environment variable in local and Vercel environments:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

It is used for canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` generation.

The public resume is the **1st Set Applied AI Engineer** edition at
`public/resume-himesh-raj.pdf`. A private resume selector appears below the
hero after deployment and asks for the configured PIN before downloading any
of its three editions. The first selector choice is the same Applied AI
Engineer edition as the public PDF; the other two editions remain private and
must not be committed to this repository.

Private resume downloads use these server-only environment variables:

```bash
PRIVATE_RESUME_PIN=
PRIVATE_RESUME_1_BLOB_PATHNAME=private-resumes/applied-ai-engineer.pdf
PRIVATE_RESUME_2_BLOB_PATHNAME=private-resumes/full-stack-ai-engineer.pdf
PRIVATE_RESUME_3_BLOB_PATHNAME=private-resumes/applied-ai-engineer-cmu.pdf
```

Set `PRIVATE_RESUME_PIN` to a newly chosen PIN containing 8–32 digits. Do not add `NEXT_PUBLIC_` to these names. The PIN and Blob paths must stay server-only.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` with your production domain URL.
4. In the project’s **Storage** tab, create a **private** Blob store and connect it to Production. Private stores require authentication when the route reads each file.
5. From a linked project directory, use Vercel CLI 50.20 or later to upload the three selector editions to the private Blob store. The first upload is the same Applied AI Engineer edition published at `public/resume-himesh-raj.pdf`; keep its private Blob copy so it remains available through the PIN-protected selector. The other two source PDFs stay outside the repository and are uploaded only to private Blob. The path after `--pathname` must match the corresponding environment variable above:

   ```bash
   vercel blob put "/Users/himeshraj/Documents/Important/Resumes/1st Set/Himesh_Raj_Resume_Applied_AI_Engineer.pdf" --pathname private-resumes/applied-ai-engineer.pdf --access private
   vercel blob put "/Users/himeshraj/Documents/Important/Resumes/1st Set/Himesh_Raj_Resume_Full_Stack_AI_Engineer.pdf" --pathname private-resumes/full-stack-ai-engineer.pdf --access private
   vercel blob put "/Users/himeshraj/Documents/Important/Resumes/2nd Set/Himesh_Raj_Applied_AI_Engineer_CMU.pdf" --pathname private-resumes/applied-ai-engineer-cmu.pdf --access private
   ```

6. Add `PRIVATE_RESUME_PIN` and the three `PRIVATE_RESUME_*_BLOB_PATHNAME` values above in Vercel’s project environment variables. Use a newly chosen numeric PIN of 8–32 digits; do not put it in source control or a `NEXT_PUBLIC_` variable.
7. In **Firewall**, add a custom rule matching the request path `/api/resumes/private`, then configure a fixed-window rate limit keyed by source IP (for example, 10 requests per 60 seconds) with a 429 response. Publish the rule. Vercel documents rate limiting as available on all plans; counters are per region, so a client reaching multiple regions can exceed the per-region limit. This protects PIN guessing at the edge; the API route does not rely on in-memory counters.
8. Deploy and verify that each resume downloads with the PIN and that an incorrect PIN returns a retryable message.

The public Applied AI Engineer resume at `public/resume-himesh-raj.pdf` is the 1st Set edition. Do not commit the other two PDF files; keep them in the private source folder and private Blob store only.

## Project Structure

- `src/app/page.tsx`: Main one-page portfolio composition
- `src/app/projects/[slug]/page.tsx`: Dynamic project case-study pages
- `src/data/portfolio.ts`: Single source of truth for all site content
- `src/components/*`: Reusable UI sections
- `src/app/sitemap.ts`: Sitemap generation
- `src/app/robots.ts`: Robots policy generation
