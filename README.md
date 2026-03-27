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

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` with your production domain URL.
4. Deploy.

## Project Structure

- `src/app/page.tsx`: Main one-page portfolio composition
- `src/app/projects/[slug]/page.tsx`: Dynamic project case-study pages
- `src/data/portfolio.ts`: Single source of truth for all site content
- `src/components/*`: Reusable UI sections
- `src/app/sitemap.ts`: Sitemap generation
- `src/app/robots.ts`: Robots policy generation
