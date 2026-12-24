import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { list, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";
import { resolveContent, type SiteContent, type StoredContent } from "./content";

export const CONTENT_TAG = "site-content";

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const isLocal = () => !process.env.VERCEL;

export const isStorageReady = () => hasBlob() || isLocal();

// Preview deployments keep their own content so testing never edits the live site.
const environment = () => process.env.VERCEL_ENV ?? "local";
const contentPrefix = () => `content/${environment()}/`;

// Without Blob, local development saves to these git-ignored places.
const localContent = path.join(process.cwd(), ".data", "content.json");
const localUploads = path.join(process.cwd(), "public", "uploads");

/** Reads the latest saved edits. Throws if storage is unreachable. */
export async function readStored(): Promise<StoredContent> {
  if (hasBlob()) {
    // Each save is a new file, because overwritten public blobs stay cached.
    // Names count down, so the newest save sorts first.
    const { blobs } = await list({ prefix: contentPrefix(), limit: 1 });
    if (blobs.length === 0) return { values: {} };
    const response = await fetch(blobs[0].url);
    if (!response.ok) throw new Error(`Could not read saved content (${response.status}).`);
    return response.json();
  }
  if (isLocal()) {
    try {
      return JSON.parse(await readFile(localContent, "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  return { values: {} };
}

export async function writeStored(content: StoredContent) {
  const body = JSON.stringify(content);
  if (hasBlob()) {
    const countdown = String(9_999_999_999_999 - Date.now()).padStart(13, "0");
    await put(`${contentPrefix()}${countdown}-${randomBytes(8).toString("hex")}.json`, body, {
      access: "public",
      contentType: "application/json",
    });
    return;
  }
  if (!isLocal()) throw new Error("Storage is not connected.");
  await mkdir(path.dirname(localContent), { recursive: true });
  await writeFile(localContent, body);
}

/** Saves an image and returns the address to show it from. */
export async function saveImage(data: Buffer, extension: string, contentType: string): Promise<string> {
  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${extension}`;
  if (hasBlob()) {
    const blob = await put(`images/${environment()}/${name}`, data, { access: "public", contentType });
    return blob.url;
  }
  if (!isLocal()) throw new Error("Storage is not connected.");
  await mkdir(localUploads, { recursive: true });
  await writeFile(path.join(localUploads, name), data);
  return `/uploads/${name}`;
}

const readCached = unstable_cache(readStored, [CONTENT_TAG], { tags: [CONTENT_TAG] });

/** Content for the public pages, cached until the next save. */
export async function getSiteContent(): Promise<SiteContent> {
  return resolveContent(isStorageReady() ? await readCached() : { values: {} });
}
