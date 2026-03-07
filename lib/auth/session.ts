import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "lr_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 14;

type SessionPayload = {
  userId: string;
  email: string;
  workspaceId: string;
  exp: number;
};

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is missing. Add it to your environment.");
  }

  return secret;
}

function toBase64Url(value: string) {
  return Buffer.from(value, "utf8").toString("base64url");
}

function fromBase64Url(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signValue(payloadBase64: string) {
  return createHmac("sha256", getSessionSecret()).update(payloadBase64).digest("hex");
}

function encodeSession(payload: SessionPayload) {
  const payloadBase64 = toBase64Url(JSON.stringify(payload));
  const signature = signValue(payloadBase64);
  return `${payloadBase64}.${signature}`;
}

function decodeSession(token: string): SessionPayload | null {
  const [payloadBase64, signature] = token.split(".");

  if (!payloadBase64 || !signature) {
    return null;
  }

  const expectedSignature = signValue(payloadBase64);
  const signatureBuffer = Buffer.from(signature, "utf8");
  const expectedBuffer = Buffer.from(expectedSignature, "utf8");

  if (signatureBuffer.length !== expectedBuffer.length) {
    return null;
  }

  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) {
    return null;
  }

  try {
    const payload = JSON.parse(fromBase64Url(payloadBase64)) as SessionPayload;

    if (!payload.userId || !payload.workspaceId || !payload.email) {
      return null;
    }

    if (payload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function createSessionToken(input: {
  userId: string;
  email: string;
  workspaceId: string;
}) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;

  return encodeSession({
    userId: input.userId,
    email: input.email,
    workspaceId: input.workspaceId,
    exp,
  });
}

export function setSessionCookie(input: {
  userId: string;
  email: string;
  workspaceId: string;
}) {
  const cookieStore = cookies();
  const token = createSessionToken(input);

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_TTL_SECONDS,
    path: "/",
  });
}

export function clearSessionCookie() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export function getSession() {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return decodeSession(token);
}

export type { SessionPayload };
