import { describe, expect, it } from "vitest";

import { getCategoryIconKind } from "./report-format";

describe("getCategoryIconKind", () => {
  it("memetakan kategori ke jenis ikon", () => {
    expect(getCategoryIconKind("Elektronik")).toBe("electronics");
    expect(getCategoryIconKind("Kunci")).toBe("key");
    expect(getCategoryIconKind("Alat Tulis")).toBe("stationery");
    expect(getCategoryIconKind("Pakaian")).toBe("general");
  });
});
