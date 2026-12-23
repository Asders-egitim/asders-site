import { describe, expect, it } from "vitest";
import { yardim, yardimSorulari } from "./yardim";

describe("yardim sorulari", () => {
  const kimlikler = yardimSorulari.map((s) => s.kimlik);

  it("ana sayfanın okuduğu altı kimlik vardır", () => {
    for (const kimlik of [
      "kurulum",
      "hepsi-yerlesir-mi",
      "gecis",
      "okul",
      "iki-kisi",
      "lisans-bitti",
    ]) {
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
