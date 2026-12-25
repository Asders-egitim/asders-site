import { describe, expect, it } from "vitest";
import { ORNEK_HAFTA, ornekKagit, ornekOgretmenler } from "./ornek";

describe("örnek hafta", () => {
  it("aynı saatte bir öğretmen iki sınıfta değildir", () => {
    for (let saat = 0; saat < 9; saat++) {
      const giren = [0, 1, 2, 3].map((sinif) => ORNEK_HAFTA[sinif * 9 + saat]);
      expect(new Set(giren).size, `saat ${saat}`).toBe(4);
    }
  });

  it("kâğıt haftadan çıkar: her ders bir kez, günün sırasıyla", () => {
    expect(ornekKagit(1)).toEqual([["12-A", "12-B"], ["12-C", "12-A", "12-D"], ["12-B"]]);
    for (const { renk } of ornekOgretmenler("tr")) {
      const saat = ORNEK_HAFTA.filter((r) => r === renk).length;
      expect(ornekKagit(renk).flat(), String(renk)).toHaveLength(saat);
    }
  });
});
