import { ALL_CATEGORIES_LABEL, type Report } from "../../shared/report-rules";

export const REPORT_CATEGORIES = [
  "Dompet dan Kartu",
  "Elektronik",
  "Kunci",
  "Alat Tulis",
  "Botol Minum",
  "Pakaian",
] as const;

export const CATEGORY_FILTER_OPTIONS = [ALL_CATEGORIES_LABEL, ...REPORT_CATEGORIES];

export const POSKO_WHATSAPP_URL =
  "https://wa.me/628112898333?text=Halo%20Posko%20Lost%20%26%20Found%20UDINUS%2C%20saya%20butuh%20bantuan.";

export const TOAST_DURATION_MS = 3500;

/** Data contoh; hanya ditampilkan saat server tidak dapat dihubungi. */
export const SAMPLE_REPORTS: Report[] = [
  { id: "lf-8842", title: "Dompet Kulit Hitam Eiger", kind: "Ditemukan", category: "Dompet dan Kartu", location: "Perpustakaan Gedung H Lt. 2", description: "Dompet lipat kulit hitam berisi KTP, KTM UDINUS, kartu Flazz, dan uang tunai. Disimpan di Pos Pengamanan Gedung H.", reporter: "Pak Mulyono", status: "Barang Tersedia", createdAt: "2024-10-14T10:15:00+07:00" },
  { id: "lf-8811", title: "Flashdisk SanDisk Ultra Dual Drive 64GB", kind: "Ditemukan", category: "Elektronik", location: "Lab Komputer Gedung D", description: "Flashdisk hitam ditemukan setelah praktikum.", reporter: "Budi S. (TI)", status: "Barang Tersedia", createdAt: "2024-10-12T13:45:00+07:00" },
  { id: "lf-8655", title: "Jaket Hoodie Hitam UDINUS Official", kind: "Hilang", category: "Pakaian", location: "Perpustakaan Lt. 3", description: "Hoodie hitam dengan logo UDINUS di bagian dada.", reporter: "Rani Safitri", status: "Masih Dicari", createdAt: "2024-10-14T08:30:00+07:00" },
  { id: "lf-8656", title: "Tumbler Stainless Steel Matte Navy", kind: "Ditemukan", category: "Botol Minum", location: "Perpustakaan Gedung H Lt. 2", description: "Tumbler navy tertinggal di meja baca.", reporter: "Fajar Nugraha", status: "Menunggu Verifikasi", createdAt: "2024-10-13T15:30:00+07:00" },
  { id: "lf-8657", title: "Kunci Motor Honda Vario + Gantungan Boneka", kind: "Ditemukan", category: "Kunci", location: "Parkiran Motor Depan Gedung G", description: "Kunci smartkey dengan gantungan plush beruang cokelat kecil.", reporter: "Satpam Bpk. Joko", status: "Barang Tersedia", createdAt: "2024-10-14T07:45:00+07:00" },
  { id: "lf-8658", title: "Binder Kuliah A5 Cokelat & Pulpen Pilot", kind: "Hilang", category: "Alat Tulis", location: "Perpustakaan Lantai 1", description: "Binder catatan Algoritma dan Struktur Data serta pulpen hitam.", reporter: "Ibu Siti (Dosen)", status: "Masih Dicari", createdAt: "2024-10-11T09:00:00+07:00" },
];
