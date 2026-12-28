# Konvensi Penamaan Tim (Modul 9, Bagian 3.6)

Kesepakatan ini berlaku untuk seluruh sisa proyek **Lost & Found Kampus UDINUS**.
Setiap anggota tim wajib mengikutinya; pelanggaran yang ditemukan saat review
diperbaiki dengan prinsip *Boy Scout Rule*.

## 1. Satu kata per konsep

| Konsep | Kata yang dipakai | Kata yang **tidak** dipakai | Contoh di proyek |
| --- | --- | --- | --- |
| Mengambil **banyak** data dari database (action/server) | `list` | get, fetch, retrieve, load | `list-reports`, `list-claims` |
| Mengambil **satu** data dari database | `find…ById` | get, fetch, retrieve, load | `findReportById` |
| Mengambil data lewat jaringan di sisi klien (di luar `useActionQuery`) | `fetch` | get, retrieve, load | (belum ada; dicadangkan) |
| Membaca nilai in-memory tanpa I/O | `get` | fetch, retrieve | `getInitialReportStatus`, `getCategoryIconKind` |
| Menambah data baru | `create` | add, insert, new, make | `create-report`, `create-claim` |
| Mengubah data | `update` | edit, modify, change | `update-claim`, `update-report` |
| Menghapus data | `delete` | remove, destroy, erase | `delete-report` |
| Mengirim form ke server dan memberi umpan balik | `submit` | send, post, push | `submitClaim`, `submitWithFeedback` |

> `getDb()` dan `getRequestUserEmail()` berasal dari framework dan dibiarkan apa adanya.

## 2. Awalan/akhiran berdasarkan peran

| Peran | Pola | Contoh |
| --- | --- | --- |
| Event handler di komponen | `handle` + Kejadian | `handleReportSubmit`, `handleClaimSubmit` |
| Prop callback | `on` + Kejadian | `onShowDetail`, `onStartClaim`, `onCancel` |
| Pengubah teks tampilan | `format` + Objek | `formatReportDate`, `formatReportCode` |
| Konversi tipe/bentuk | `to` / `normalize` / `build` | `normalizePhoneNumber`, `buildWhatsAppUrl` |
| Fungsi boolean | `is` / `has` / `can` | `isClaimable`, `isClaimPending` |
| Guard yang melempar error | `assert` / `require` | `assertReportClaimable`, `requireClaimantEmail` |
| Membaca form HTML | `read` + Form | `readReportForm`, `readClaimForm` |
| Hook React | `use` + Nama | `useToastMessage` |
| Membuka bagian UI | `open` / `show` + Nama | `openReportModal`, `showToast` |

## 3. Kelas, komponen, dan berkas

- **Komponen React & tipe**: `PascalCase` kata benda (`ReportCard`, `ClaimForm`). Berkas komponen `PascalCase.tsx`.
- **Fungsi**: `camelCase` diawali **kata kerja** (`validateTicket`, bukan `ticketValidation`).
- **Konstanta**: objek `as const` dengan kunci `UPPER_SNAKE_CASE` (`REPORT_STATUS.AVAILABLE`); konstanta tunggal `UPPER_SNAKE_CASE`.
- **Berkas non-komponen** (lib, hook, service): `kebab-case.ts` (`report-rules.ts`, `use-toast-message.ts`, `claim-service.ts`).
- **Action**: `kata-kerja-objek` huruf kecil dengan tanda hubung (`create-claim`).
- **Spec**: nama berkas sama + `.spec.ts`, diletakkan berdampingan.

## 4. Bahasa

- **Identifier kode** memakai bahasa Inggris.
- **Teks yang tampil ke pengguna, pesan error, dan nilai status di database** memakai bahasa Indonesia
  (mis. `"Barang Tersedia"`). Nilai ini **tidak ditulis ulang** di banyak tempat; selalu rujuk konstanta
  di `shared/report-rules.ts` (`REPORT_STATUS`, `CLAIM_STATUS`, `REPORT_KIND`).

## 5. Larangan

- Nama generik/tanpa makna: `data1`, `dataInfo`, `theData`, `temp`, `x`.
- Singkatan yang tidak umum (`genymdhms`). Singkatan baku seperti `id`, `url` boleh.
- *Magic string* untuk status/jenis laporan; gunakan konstanta.
- Flag boolean sebagai argumen (`renderTicket(ticket, true)`); pecah menjadi dua fungsi.

## 6. Cara memastikan kesepakatan dipatuhi

1. Berkas ini menjadi bagian pemeriksaan di setiap Pull Request (checklist review).
2. Jika menemukan nama lama yang melanggar saat mengerjakan fitur lain, perbaiki di commit terpisah
   bertajuk `refactor: rename …` (Boy Scout Rule).
3. Perubahan pada konvensi ini harus disepakati tim dan dicatat di bagian riwayat di bawah.

### Riwayat kesepakatan

| Tanggal | Keputusan |
| --- | --- |
| 20 Des 2026 | Kesepakatan awal: `list` / `find` / `fetch` / `get` dipisah berdasarkan sumber data; handler memakai `handle*`; status memakai konstanta. |
