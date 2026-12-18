import { db, ensureTables, isAdmin, json } from "./_db.js";

export default async function handler(req, res) {
  try {
    const sql = db();
    await ensureTables(sql);
    if (req.method === "GET") {
      const rows = await sql`SELECT data FROM site_config WHERE id = 1`;
      return json(res, 200, { config: rows[0]?.data ?? null });
    }
    if (req.method === "PUT") {
      if (!isAdmin(req)) return json(res, 401, { error: "Unauthorized" });
      const config = req.body?.config;
      if (!config || !Array.isArray(config.departments) || typeof config.announcement !== "string") {
        return json(res, 400, { error: "Invalid config" });
      }
      if (JSON.stringify(config).length > 100000) return json(res, 413, { error: "Config too large" });
      await sql`INSERT INTO site_config (id, data, updated_at) VALUES (1, ${JSON.stringify(config)}::jsonb, now())
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
      return json(res, 200, { ok: true });
    }
    return json(res, 405, { error: "Method not allowed" });
  } catch (e) {
    return json(res, 500, { error: "Database error" });
  }
}
