import { describe, expect, it } from "vitest";
import { yardim, yardimSorulari } from "./yardim";

describe("yardim sorulari", () => {
  const kimlikler = yardimSorulari.map((s) => s.kimlik);

  it("ana sayfanın okuduğu iki kimlik ile oradan çıkanlar Yardım’dadır", () => {
    for (const kimlik of ["hepsi-yerlesir-mi", "iki-kisi", "kurulum", "okul", "gecis", "tablet"]) {
      expect(kimlikler).toContain(kimlik);
    }
  });

  it("çapalar sayfada yinelenmez ve her sorunun cevabı doludur", () => {
    const capalar = [
      yardim.kilavuz.kimlik,
      yardim.olmuyorsa.kimlik,
      ...yardim.bolumler.map((b) => b.kimlik),
      ...kimlikler,
    ];
    expect(new Set(capalar).size).toBe(capalar.length);
    for (const s of yardimSorulari) expect(s.yanit.join("").length).toBeGreaterThan(0);
  });
});
