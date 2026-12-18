import { neon } from "@neondatabase/serverless";
import { createHash, timingSafeEqual } from "node:crypto";

// SHA-256 of the admin password. The password itself is never stored in code.
const ADMIN_HASH = "09b893ce0ff97bbffc5204d2817e8e66d2ef25b21bad408c0ddb0f9b5a96798c";

export function db() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL is not configured");
  return neon(url);
}

export async function ensureTables(sql) {
  await sql`CREATE TABLE IF NOT EXISTS site_config (
    id INTEGER PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    roblox TEXT NOT NULL,
    discord TEXT NOT NULL DEFAULT '',
    age_range TEXT NOT NULL DEFAULT '',
    department TEXT NOT NULL DEFAULT '',
    experience TEXT NOT NULL DEFAULT '',
    why TEXT NOT NULL DEFAULT '',
    scenario TEXT NOT NULL DEFAULT '',
    availability TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending'
  )`;
}

export function isAdmin(req) {
  const pw = req.headers["x-admin-password"] || "";
  const hash = createHash("sha256").update(String(pw)).digest("hex");
  const a = Buffer.from(hash);
  const b = Buffer.from(ADMIN_HASH);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function json(res, status, body) {
  res.status(status).setHeader("content-type", "application/json");
  res.setHeader("cache-control", "no-store");
  res.end(JSON.stringify(body));
}
