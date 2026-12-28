// Sekali jalan: samakan status barang untuk klaim yang sudah disetujui sebelumnya.
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite("./data/pglite");
const result = await db.query(
  "update reports set status = 'Sudah Diklaim' where id in (select report_id from claims where status = 'Disetujui')",
);
console.log(`${result.affectedRows ?? 0} laporan diperbarui.`);
await db.close();