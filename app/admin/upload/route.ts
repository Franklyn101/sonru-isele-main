import { isSignedIn } from "@/lib/admin-auth";
import { saveImage } from "@/lib/content/store";

// Vercel rejects request bodies over 4.5 MB. The dashboard shrinks photos first.
const MAX_BYTES = 4 * 1024 * 1024;

/** Detects the type from the file itself; the browser's claim is not trusted. */
function imageType(data: Buffer) {
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return { extension: "jpg", mime: "image/jpeg" };
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return { extension: "png", mime: "image/png" };
  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP")
    return { extension: "webp", mime: "image/webp" };
  return null;
}

export async function POST(request: Request) {
  if (!(await isSignedIn())) return Response.json({ error: "Please sign in again." }, { status: 401 });

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES)
    return Response.json({ error: "That photo is too large." }, { status: 413 });
  const data = Buffer.from(await request.arrayBuffer());
  if (data.length > MAX_BYTES) return Response.json({ error: "That photo is too large." }, { status: 413 });

  const type = imageType(data);
  if (!type) return Response.json({ error: "Please use a JPG, PNG or WebP photo." }, { status: 415 });

  try {
    return Response.json({ url: await saveImage(data, type.extension, type.mime) });
  } catch (error) {
    console.error("Image upload failed", error);
    return Response.json({ error: "The photo could not be uploaded. Please try again." }, { status: 500 });
  }
}
