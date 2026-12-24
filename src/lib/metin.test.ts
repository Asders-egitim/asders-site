import { describe, expect, it } from "vitest";
import { doldur, ekCumle, gunAdi, kodParcalari, surumSatiri } from "./metin";

describe("metin yardımcıları", () => {
  it("yerleri doldurur, bilinmeyeni bırakır", () => {
    expect(doldur("{a} ve {b}", { a: "1" })).toBe("1 ve {b}");
  });

  it("boş değerli ek cümle hiç yazılmaz", () => {
    expect(ekCumle("Yazın.", "{sure} içinde döneriz.", { sure: "" })).toBe("Yazın.");
    expect(ekCumle("Yazın.", "{sure} içinde döneriz.", { sure: "Bir gün" })).toBe(
      "Yazın. Bir gün içinde döneriz.",
    );
  });

  it("sürüm satırı yalnız bilinen parçaları yazar", () => {
    expect(surumSatiri("Sürüm", "", "", "")).toBe("");
    expect(surumSatiri("Sürüm", "7.0", "", "17 MB")).toBe("Sürüm 7.0, 17 MB");
    expect(surumSatiri("Sürüm", "", "3 Ocak 2027")).toBe("3 Ocak 2027");
  });

  it("tarihi sayfanın dilinde yazar", () => {
    expect(gunAdi("", "tr")).toBe("");
    expect(gunAdi("2026-12-23", "tr")).toBe("23 Aralık 2026");
    expect(gunAdi("2026-12-23", "en")).toBe("23 December 2026");
    expect(gunAdi("2026-12-23", "de")).toBe("23. Dezember 2026");
  });

  it("kod parçalarını ayırır", () => {
    expect(kodParcalari("İnen `a.exe` dosyası")).toEqual(["İnen ", "a.exe", " dosyası"]);
  });
});
