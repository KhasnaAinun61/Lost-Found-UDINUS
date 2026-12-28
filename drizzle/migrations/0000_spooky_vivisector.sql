
CREATE TABLE "reports" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"kind" text NOT NULL,
	"category" text NOT NULL,
	"location" text NOT NULL,
	"description" text NOT NULL,
	"reporter" text NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"created_at" text DEFAULT now() NOT NULL
);
--> statement-breakpoint

INSERT INTO "reports" ("id", "title", "kind", "category", "location", "description", "reporter", "status", "created_at") VALUES
('lf-8842', 'Dompet Kulit Hitam Eiger', 'Ditemukan', 'Dompet dan Kartu', 'Perpustakaan Gedung H Lt. 2', 'Dompet lipat kulit hitam berisi KTP, KTM UDINUS, kartu Flazz, dan uang tunai. Disimpan di Pos Pengamanan Gedung H.', 'Pak Mulyono', 'Barang Tersedia', '2024-10-14T10:15:00+07:00'),
('lf-8811', 'Flashdisk SanDisk Ultra Dual Drive 64GB', 'Ditemukan', 'Elektronik', 'Lab Komputer Gedung D', 'Flashdisk hitam ditemukan setelah praktikum.', 'Budi S. (TI)', 'Barang Tersedia', '2024-10-12T13:45:00+07:00'),
('lf-8655', 'Jaket Hoodie Hitam UDINUS Official', 'Hilang', 'Pakaian', 'Perpustakaan Lt. 3', 'Hoodie hitam dengan logo UDINUS di bagian dada.', 'Rani Safitri', 'Masih Dicari', '2024-10-14T08:30:00+07:00'),
('lf-8656', 'Tumbler Stainless Steel Matte Navy', 'Ditemukan', 'Botol Minum', 'Perpustakaan Gedung H Lt. 2', 'Tumbler navy tertinggal di meja baca.', 'Fajar Nugraha', 'Menunggu Verifikasi', '2024-10-13T15:30:00+07:00'),
('lf-8657', 'Kunci Motor Honda Vario + Gantungan Boneka', 'Ditemukan', 'Kunci', 'Parkiran Motor Depan Gedung G', 'Kunci smartkey dengan gantungan plush beruang cokelat kecil.', 'Satpam Bpk. Joko', 'Barang Tersedia', '2024-10-14T07:45:00+07:00'),
('lf-8658', 'Binder Kuliah A5 Cokelat & Pulpen Pilot', 'Hilang', 'Alat Tulis', 'Perpustakaan Lantai 1', 'Binder catatan Algoritma dan Struktur Data serta pulpen hitam.', 'Ibu Siti (Dosen)', 'Masih Dicari', '2024-10-11T09:00:00+07:00');
