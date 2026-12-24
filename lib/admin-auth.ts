import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const MIN_PASSWORD = 12;

/** The dashboard stays locked until a long enough ADMIN_PASSWORD is set. */
const password = () => {
  const value = process.env.ADMIN_PASSWORD ?? "";
  return value.length >= MIN_PASSWORD ? value : null;
};

export const isPasswordConfigured = () => password() !== null;

const sameText = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// Signed with the password, so changing it signs everyone out.
const sign = (expires: string, secret: string) =>
  createHmac("sha256", secret).update(`admin-session:${expires}`).digest("hex");

export function checkPassword(attempt: string) {
  const secret = password();
  return secret !== null && sameText(attempt, secret);
}

export async function startSession() {
  const secret = password();
  if (!secret) throw new Error("ADMIN_PASSWORD is not set.");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isSignedIn() {
  const secret = password();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!secret || !expires || !signature) return false;
  return sameText(signature, sign(expires, secret)) && Number(expires) > Date.now();
}
