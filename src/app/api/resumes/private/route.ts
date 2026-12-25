import { timingSafeEqual } from "node:crypto";
import { get } from "@vercel/blob";

export const runtime = "nodejs";

const resumes = {
  "1": {
    pathname: "PRIVATE_RESUME_1_BLOB_PATHNAME",
    filename: "Himesh_Raj_Applied_AI_Engineer.pdf",
  },
  "2": {
    pathname: "PRIVATE_RESUME_2_BLOB_PATHNAME",
    filename: "Himesh_Raj_Full_Stack_AI_Engineer.pdf",
  },
  "3": {
    pathname: "PRIVATE_RESUME_3_BLOB_PATHNAME",
    filename: "Himesh_Raj_Applied_AI_Engineer_CMU.pdf",
  },
} as const;

const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

function htmlError(message: string, status: number) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Resume download</title></head><body><main><h1>Resume download</h1><p>${message}</p><p><a href="/#private-resumes">Return to private resume access and try again</a></p></main></body></html>`,
    {
      status,
      headers: {
        ...privateHeaders,
        "Content-Type": "text/html; charset=utf-8",
      },
    },
  );
}

function isValidPin(pin: string, expectedPin: string) {
  if (!/^\d{8,32}$/.test(expectedPin) || !/^\d{8,32}$/.test(pin)) {
    return false;
  }

  const submitted = Buffer.from(pin, "utf8");
  const expected = Buffer.from(expectedPin, "utf8");
  return (
    submitted.length === expected.length && timingSafeEqual(submitted, expected)
  );
}

export async function POST(request: Request) {
  const expectedPin = process.env.PRIVATE_RESUME_PIN;
  if (!expectedPin || !/^\d{8,32}$/.test(expectedPin)) {
    return htmlError("Private resume downloads are not configured yet.", 503);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return htmlError("Please submit the resume form again.", 400);
  }

  const pin = form.get("pin");
  const resumeId = form.get("resume");
  if (typeof pin !== "string" || typeof resumeId !== "string") {
    return htmlError("Enter the PIN and choose a resume to continue.", 400);
  }

  if (!isValidPin(pin, expectedPin)) {
    return htmlError("That PIN did not match. Check it and try again.", 401);
  }

  if (!Object.hasOwn(resumes, resumeId)) {
    return htmlError("Choose one of the available resumes and try again.", 400);
  }

  const selected = resumes[resumeId as keyof typeof resumes];
  const pathname = process.env[selected.pathname];
  if (!pathname) {
    return htmlError("That resume is not available right now. Please try again later.", 503);
  }

  try {
    const blob = await get(pathname, { access: "private" });
    if (!blob || blob.statusCode !== 200) {
      return htmlError("That resume is not available right now. Please try again later.", 404);
    }

    return new Response(blob.stream, {
      headers: {
        ...privateHeaders,
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${selected.filename}"`,
      },
    });
  } catch {
    return htmlError("The resume could not be downloaded. Please try again.", 502);
  }
}
