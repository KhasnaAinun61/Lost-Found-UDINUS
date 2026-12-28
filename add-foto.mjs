// Sekali jalan: tambahkan kolom foto ke database lokal.
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite("./data/pglite");
await db.exec("alter table reports add column if not exists photo text");
console.log("Kolom foto siap.");
await db.close();