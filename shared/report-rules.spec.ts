import { describe, expect, it } from "vitest";

import {
  ALL_CATEGORIES_LABEL,
  ALL_KINDS_LABEL,
  buildWhatsAppUrl,
  filterReports,
  formatClaimCode,
  formatReportCode,
  getInitialReportStatus,
  isClaimable,
  normalizePhoneNumber,
  summarizeClaims,
  type Report,
} from "./report-rules";

const baseReport: Report = {
  id: "lf-1",
  title: "Dompet Kulit Hitam",
  kind: "Ditemukan",
  category: "Dompet dan Kartu",
  location: "Perpustakaan Gedung H",
  description: "Dompet berisi KTM",
  reporter: "Pak Mulyono",
  status: "Barang Tersedia",
  createdAt: "2026-12-01T10:00:00+07:00",
};

const noFilters = {
  kind: ALL_KINDS_LABEL,
  category: ALL_CATEGORIES_LABEL,
  searchTerm: "",
};

describe("getInitialReportStatus", () => {
  it("menandai barang temuan menunggu verifikasi", () => {
    expect(getInitialReportStatus("Ditemukan")).toBe("Menunggu Verifikasi");
  });

  it("menandai barang hilang sebagai masih dicari", () => {
    expect(getInitialReportStatus("Hilang")).toBe("Masih Dicari");
  });
});

describe("isClaimable", () => {
  it("true hanya untuk barang temuan yang tersedia", () => {
    expect(isClaimable(baseReport)).toBe(true);
    expect(isClaimable({ ...baseReport, kind: "Hilang" })).toBe(false);
    expect(isClaimable({ ...baseReport, status: "Menunggu Verifikasi" })).toBe(
      false,
    );
  });
});

describe("kode tampilan", () => {
  it("memformat kode laporan dan klaim", () => {
    expect(formatReportCode("lf-8842")).toBe("#LF-8842");
    expect(formatClaimCode("abcdef12-3456")).toBe("#ABCDEF12");
  });
});

describe("nomor WhatsApp", () => {
  it("mengubah awalan 0 menjadi kode negara 62", () => {
    expect(normalizePhoneNumber("0812-3456-789")).toBe("628123456789");
  });

  it("membangun URL dengan dan tanpa pesan", () => {
    expect(buildWhatsAppUrl("081234567890")).toBe("https://wa.me/6281234567890");
    expect(buildWhatsAppUrl("081234567890", "Halo & salam")).toBe(
      "https://wa.me/6281234567890?text=Halo%20%26%20salam",
    );
  });
});

describe("filterReports", () => {
  const lostHoodie: Report = {
    ...baseReport,
    id: "lf-2",
    title: "Hoodie Hitam",
    kind: "Hilang",
    category: "Pakaian",
    location: "Perpustakaan Lt. 3",
  };
  const reports = [baseReport, lostHoodie];

  it("mengembalikan semua laporan tanpa filter", () => {
    expect(filterReports(reports, noFilters)).toHaveLength(2);
  });

  it("menyaring berdasarkan jenis dan kategori", () => {
    expect(filterReports(reports, { ...noFilters, kind: "Hilang" })).toEqual([
      lostHoodie,
    ]);
    expect(
      filterReports(reports, { ...noFilters, category: "Dompet dan Kartu" }),
    ).toEqual([baseReport]);
  });

  it("mencari pada judul, lokasi, kategori, dan ID tanpa peduli huruf besar", () => {
    expect(filterReports(reports, { ...noFilters, searchTerm: "HOODIE" })).toEqual([
      lostHoodie,
    ]);
    expect(filterReports(reports, { ...noFilters, searchTerm: " lf-1 " })).toEqual([
      baseReport,
    ]);
  });
});

describe("summarizeClaims", () => {
  it("menghitung klaim menunggu dan yang sudah ditinjau", () => {
    expect(
      summarizeClaims([
        { status: "Menunggu Verifikasi" },
        { status: "Disetujui" },
        { status: "Ditolak" },
      ]),
    ).toEqual({ total: 3, pending: 1, reviewed: 2 });
  });
});
