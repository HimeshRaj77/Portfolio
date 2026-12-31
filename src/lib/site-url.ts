const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address: set by hand, else the project's own domain on Vercel, else local. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (production ? `https://${production}` : "http://localhost:3000");
