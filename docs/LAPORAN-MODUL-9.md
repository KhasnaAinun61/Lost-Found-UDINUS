# LATIHAN 9 – IMPLEMENTASI DAN PRAKTIK CLEAN CODE

Proyek: Sistem Informasi Lost & Found Kampus Berbasis Web (UDINUS)
Mata kuliah: Proyek Perangkat Lunak (A12.76706) – Modul 9
Tanggal pengerjaan: 20 Desember 2026

Latihan ini dikerjakan langsung pada basis kode proyek. Perubahan dilakukan dengan prinsip
*Boy Scout Rule*: kode ditinggalkan lebih bersih daripada saat ditemukan, tanpa mengubah
tampilan maupun skema database.

## Latihan 4 – Fungsi dengan Satu Tanggung Jawab

**Fungsi yang diperiksa:** `submitClaim` pada `app/routes/_index.tsx` (ditulis anggota tim) dan
action `create-claim` pada `actions/create-claim.ts`.

**Temuan.** Menjelaskan `submitClaim` versi lama memerlukan kata "dan": *memeriksa login **dan** membaca
isi formulir **dan** memanggil server **dan** menutup modal **dan** menampilkan toast **dan** mengatur timer toast*.
Fungsi `run` pada `create-claim` juga melakukan empat hal: *memeriksa login, mencari laporan, memeriksa
kelayakan klaim, dan menyimpan klaim*. Kedua fungsi itu melanggar prinsip "Do One Thing".

**Refactor.**

| Sebelum | Sesudah (tanggung jawab tunggal) |
| --- | --- |
| `submitClaim` / `submitReport` (±20 baris, 6 tugas) | `handleClaimSubmit` / `handleReportSubmit` yang hanya mengorkestrasi; `readClaimForm` / `readReportForm` (baca form); `submitWithFeedback` (kirim + beri umpan balik); `useToastMessage` (toast + timer) |
| `create-claim.run` (4 tugas dalam satu blok) | `requireClaimantEmail` (cek login), `assertReportClaimable` (cek kelayakan), `findReportById` (query), `insertClaim` (simpan), dan `submitClaim` sebagai orkestrator, semuanya di `server/lib/` |
| `create-report.run` (menentukan status + menyimpan) | `getInitialReportStatus` (aturan, murni) + `createReport` (simpan) |
| `HomeRoute` ±250 baris dalam satu komponen | Dipecah menjadi `SiteHeader`, `HeroSection`, `CatalogSection`, `GuideSection`, `ServiceSection`, `ReportCard`, `ReportDetail`, `ReportForm`, `ClaimForm`, `LoginPrompt`, `Modal`, `Toast` |
| Penyaringan laporan di dalam `useMemo` | `filterReports` / `matchesReportFilters` (murni, ada unit test) |

Kini setiap fungsi dapat dijelaskan tanpa kata "dan", dan sebagian besar kurang dari 20 baris.

## Latihan 5 – Law of Demeter dan "Tell, Don't Ask"

**Temuan "train wreck" / pelanggaran enkapsulasi:**

1. `claim.whatsapp.replace(/\D/g, "").replace(/^0/, "62")` (rantai pemanggilan untuk membuat tautan WhatsApp di `admin.tsx`).
2. `report.kind === "Ditemukan" && report.status === "Barang Tersedia"` — pemanggil "bertanya" lalu memutuskan sendiri,
   dan logika yang sama diulang di `ReportCard`, `ReportDetail`, dan `create-claim`.
3. `report.category.toLowerCase().includes("elektronik") ? … : report.category.toLowerCase().includes("kunci") ? …`
   (menggali isi string kategori di dalam komponen tampilan).
4. `claim.id.slice(0, 8).toUpperCase()` dan `report.id.toUpperCase()` tersebar di banyak JSX.

**Refactor (Tell, Don't Ask):**

```ts
// Sebelum (admin.tsx)
href={`https://wa.me/${claim.whatsapp.replace(/\D/g, "").replace(/^0/, "62")}`}

// Sesudah: beri tahu apa yang diinginkan, detailnya disembunyikan
href={buildWhatsAppUrl(claim.whatsapp)}
```

```ts
// Sebelum: pemanggil menggali status dan jenis laporan
if (!report || report.kind !== "Ditemukan" || report.status !== "Barang Tersedia") { … }

// Sesudah: cukup bertanya ke aturan domain
if (!isClaimable(report)) { … }
```

Fungsi `buildWhatsAppUrl`, `isClaimable`, `formatReportCode`, `formatClaimCode`, dan `getCategoryIconKind`
berada di `shared/report-rules.ts` / `app/lib/report-format.ts`, sehingga server dan UI memakai satu aturan yang sama.
Catatan: rantai query Drizzle (`select().from().where()`) adalah *fluent builder*, bukan pelanggaran Law of Demeter,
sehingga dibiarkan; namun query diisolasi dalam `findReportById` agar action tidak mengetahui detail tabel.

## Latihan 6 – Penanganan Kesalahan

**Temuan error yang diam-diam / tidak jelas:**

| Lokasi | Masalah | Perbaikan |
| --- | --- | --- |
| `_index.tsx`: `reportsQuery.data ?? starterReports` | Jika server/database gagal, **data contoh tampil seolah data asli** tanpa pesan apa pun. Inilah yang membuat laporan tampak ada padahal tidak tersimpan. | Ditampilkan banner peringatan berisi penyebab error + tombol **Coba lagi**; data contoh diberi label jelas dan tombol klaim dinonaktifkan. |
| `admin.tsx`: `updateClaim.mutate(...)` | Tidak ada `onError`; jika gagal, petugas tidak diberi tahu apa pun. | Ditambahkan `onSuccess` (refetch + toast) dan `onError` (log + toast pesan error). |
| `_index.tsx`: blok `catch` pengiriman | Error tidak dicatat sama sekali, hanya pesan generik. | `console.error` berlabel + pesan dari server (`actionErrorMessage`) dengan fallback yang spesifik. |
| `update-report`, `delete-report`, `create-report` | `return report` bisa `undefined` tanpa error jika baris tidak ada. | Melempar `Error` yang menyebut operasi dan id yang gagal. |
| `create-claim` | Pesan generik "Klaim tidak dapat disimpan." | `insertClaim` membungkus kegagalan database dengan pesan yang menyarankan menjalankan migrasi dan menyimpan `cause`. |

```ts
// Sebelum
const reports = (reportsQuery.data as Report[] | undefined) ?? starterReports; // error ditelan diam-diam

// Sesudah
const isShowingSampleData = reportsQuery.isError;
const catalogErrorMessage = isShowingSampleData
  ? (actionErrorMessage(reportsQuery.error) ?? "Server tidak merespons. Pastikan database lokal sudah dimigrasi.")
  : null;
```

Blok `catch` pada `app/lib/chat-home-thread.ts` dan `server/lib/composer-references.ts` adalah kode bawaan
framework untuk `sessionStorage` opsional dan sudah berkomentar alasan; tidak diubah.

## Latihan 7 – Konvensi Penamaan Tim

Tim menyepakati konvensi penamaan yang terdokumentasi pada **`docs/KONVENSI-PENAMAAN.md`**. Poin utama:

- `list` untuk banyak data, `find…ById` untuk satu data, `fetch` khusus panggilan jaringan klien, `get` untuk pembacaan in-memory.
- `create` / `update` / `delete` untuk operasi data (bukan add / edit / remove).
- `handle*` untuk event handler, `on*` untuk prop callback, `format*`, `is*`/`can*`, `assert*`/`require*`.
- Identifier berbahasa Inggris; teks UI dan nilai status database berbahasa Indonesia, dirujuk lewat konstanta
  (tidak ada lagi *magic string* "Barang Tersedia").

Nama lama yang disesuaikan: `prettyDate` → `formatReportDate`, `openDetail` → `openReportModal`,
`submitReport` → `handleReportSubmit`, `submitClaim` (UI) → `handleClaimSubmit`, `starterReports` → `SAMPLE_REPORTS`,
`mobileMenu` → `isMenuOpen`.

## Pengujian

Fungsi murni baru dilengkapi unit test: `shared/report-rules.spec.ts` dan `app/lib/report-format.spec.ts`
(jalankan dengan `pnpm test`).

## Perbaikan tombol dan tautan

- "Lihat laporan" pada kartu hero kini menjadi tautan ke daftar barang.
- "Syarat & Ketentuan" di footer kini membuka dialog (sebelumnya hanya menggulir ke bagian lain).
- Dialog dapat ditutup dengan tombol Esc; semua `<button>` diberi `type` yang tepat.
- Header menampilkan email akun saat pengguna sudah masuk.
- Nomor hotline kini dapat diketuk (`tel:`).
