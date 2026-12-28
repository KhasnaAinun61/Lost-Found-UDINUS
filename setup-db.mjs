import { mkdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

mkdirSync("data", { recursive: true });
const db = new PGlite("./data/pglite");
const { rows } = await db.query("select to_regclass('public.reports') as t");
if (!rows[0].t) {
  for (const f of ["0000_spooky_vivisector", "0001_lumpy_namora"]) {
    await db.exec(readFileSync(`drizzle/migrations/${f}.sql`, "utf8"));
  }
}
await db.exec("alter table reports add column if not exists photo text");
console.log("Database siap.");
await db.close();
