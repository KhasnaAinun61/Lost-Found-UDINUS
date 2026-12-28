// Menghapus SEMUA barang dan klaim di database lokal. Akun login tidak dihapus.
import { cpSync, existsSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

if (!existsSync("data/pglite")) {
  console.log("Database tidak ditemukan. Jalankan dari folder proyek.");
  process.exit(1);
}

const backup = `data/cadangan-${Date.now()}`;
cpSync("data/pglite", backup, { recursive: true });
console.log(`Cadangan dibuat di ${backup}`);

const db = new PGlite("./data/pglite");
await db.exec("begin; delete from claims; delete from reports; commit;");
const { rows } = await db.query("select count(*)::int as n from reports");
console.log(`Selesai. Jumlah barang sekarang: ${rows[0].n}`);
await db.close();
