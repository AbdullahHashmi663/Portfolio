import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || "dev-only-change-in-production";
}

function signPayload(payload: string): string {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

export async function setAdminSession() {
  const issuedAt = Date.now().toString();
  const payload = `admin:${issuedAt}`;
  const signature = signPayload(payload);

  (await cookies()).set({
    name: SESSION_COOKIE_NAME,
    value: `${payload}.${signature}`,
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearAdminSession() {
  (await cookies()).delete(SESSION_COOKIE_NAME);
}

export async function checkAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!value) return false;

  const separator = value.lastIndexOf(".");
  if (separator === -1) return false;

  const payload = value.slice(0, separator);
  const signature = value.slice(separator + 1);
  if (!payload.startsWith("admin:")) return false;

  const issuedAt = Number(payload.split(":")[1]);
  if (!Number.isFinite(issuedAt)) return false;
  if (Date.now() - issuedAt > SESSION_MAX_AGE * 1000) return false;

  const expected = signPayload(payload);
  try {
    return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  } catch {
    return false;
  }
}
