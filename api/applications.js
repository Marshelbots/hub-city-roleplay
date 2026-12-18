import { db, ensureTables, isAdmin, json } from "./_db.js";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);

export default async function handler(req, res) {
  try {
    const sql = db();
    await ensureTables(sql);
    if (req.method === "POST") {
      const b = req.body || {};
      const app = {
        roblox: clean(b.roblox, 100),
        discord: clean(b.discord, 100),
        age: clean(b.age, 20),
        department: clean(b.department, 200),
        experience: clean(b.experience, 5000),
        why: clean(b.why, 5000),
        scenario: clean(b.scenario, 5000),
        availability: clean(b.availability, 300),
      };
      if (!app.roblox || !app.age || !app.department || !app.experience || !app.why || !app.scenario) {
        return json(res, 400, { error: "Missing required fields" });
      }
      const rows = await sql`INSERT INTO applications
        (roblox, discord, age_range, department, experience, why, scenario, availability)
        VALUES (${app.roblox}, ${app.discord}, ${app.age}, ${app.department},
                ${app.experience}, ${app.why}, ${app.scenario}, ${app.availability})
        RETURNING id, created_at`;
      return json(res, 201, { ok: true, id: rows[0].id, created_at: rows[0].created_at });
    }
    if (req.method === "GET") {
      if (!isAdmin(req)) return json(res, 401, { error: "Unauthorized" });
      const rows = await sql`SELECT id, created_at, roblox, discord, age_range, department,
        experience, why, scenario, availability, status
        FROM applications ORDER BY created_at DESC LIMIT 200`;
      return json(res, 200, { applications: rows });
    }
    if (req.method === "PATCH") {
      if (!isAdmin(req)) return json(res, 401, { error: "Unauthorized" });
      const id = Number(req.body?.id);
      const status = clean(req.body?.status, 20);
      if (!Number.isInteger(id) || !["pending", "accepted", "denied"].includes(status)) {
        return json(res, 400, { error: "Invalid id or status" });
      }
      await sql`UPDATE applications SET status = ${status} WHERE id = ${id}`;
      return json(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      if (!isAdmin(req)) return json(res, 401, { error: "Unauthorized" });
      const id = Number(req.body?.id);
      if (!Number.isInteger(id)) return json(res, 400, { error: "Invalid id" });
      await sql`DELETE FROM applications WHERE id = ${id}`;
      return json(res, 200, { ok: true });
    }
    return json(res, 405, { error: "Method not allowed" });
  } catch (e) {
    return json(res, 500, { error: "Database error" });
  }
}
