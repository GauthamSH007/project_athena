import crypto from "node:crypto";

const ADMIN_SECRET = process.env.ADMIN_SECRET;

if (typeof ADMIN_SECRET !== "string" || ADMIN_SECRET.length === 0) {
  throw new Error("ADMIN_SECRET is not configured.");
}

const adminSecret = ADMIN_SECRET;
const COOKIE_NAME = "athena_admin";

export function createAdminToken() {
  return crypto
    .createHmac("sha256", adminSecret)
    .update("admin")
    .digest("hex");
}

export function isValidAdminToken(token: string | undefined) {
  if (!token) {
    return false;
  }

  const expected = createAdminToken();

  return crypto.timingSafeEqual(
    Buffer.from(token),
    Buffer.from(expected)
  );
}

export { COOKIE_NAME };