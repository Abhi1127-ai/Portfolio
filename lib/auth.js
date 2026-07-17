// Simple signed-cookie session, no external auth library needed.
// Token format: "<expiryTimestamp>.<base64url HMAC signature>"

const SESSION_COOKIE = "admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "SESSION_SECRET is not set. Add it to your .env.local file."
    );
  }
  return secret;
}

function toBase64Url(buffer) {
  return Buffer.from(buffer)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function hmac(message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message)
  );
  return toBase64Url(signature);
}

export async function createSessionToken() {
  const expiry = Date.now() + SESSION_TTL_MS;
  const signature = await hmac(String(expiry));
  return `${expiry}.${signature}`;
}

export async function verifySessionToken(token) {
  if (!token || !token.includes(".")) return false;
  const [expiryStr, signature] = token.split(".");
  const expiry = Number(expiryStr);
  if (!expiry || Number.isNaN(expiry) || Date.now() > expiry) return false;
  const expectedSignature = await hmac(expiryStr);
  return expectedSignature === signature;
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE;
export const SESSION_MAX_AGE_SECONDS = Math.floor(SESSION_TTL_MS / 1000);

// Verify the current request is an authenticated admin, using Next's cookies() helper.
export async function requireAuth(cookieStore) {
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const valid = await verifySessionToken(token);
  return valid;
}
