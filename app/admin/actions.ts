"use server";

import { updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword, endSession, isSignedIn, startSession } from "@/lib/admin-auth";
import { applyPatch, type ContentPatch } from "@/lib/content/content";
import { CONTENT_TAG, readStored, writeStored } from "@/lib/content/store";

// Slows down password guessing. Kept in memory, so each server instance
// counts separately; the long password is the main protection.
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; until: number }>();

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  for (const [key, entry] of failures) if (entry.until < now) failures.delete(key);

  const count = failures.get(ip)?.count ?? 0;
  if (count >= MAX_ATTEMPTS) return "Too many attempts. Please wait 15 minutes and try again.";

  if (!checkPassword(String(form.get("password") ?? ""))) {
    failures.set(ip, { count: count + 1, until: now + LOCK_MS });
    await new Promise((resolve) => setTimeout(resolve, 800));
    return "That password is not correct.";
  }
  failures.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export async function saveContent(patch: ContentPatch): Promise<{ error?: string }> {
  if (!(await isSignedIn())) return { error: "You have been signed out. Sign in again in another tab, then save." };
  try {
    await writeStored(applyPatch(await readStored(), patch));
  } catch (error) {
    console.error("Saving site content failed", error);
    return { error: "Your changes could not be saved. Please try again." };
  }
  updateTag(CONTENT_TAG);
  return {};
}
