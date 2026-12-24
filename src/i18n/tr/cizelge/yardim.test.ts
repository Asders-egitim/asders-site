import { describe, expect, it } from "vitest";
import { ana as cizelgeAna } from "./ana";
import { yardim, yardimSorulari } from "./yardim";

describe("yardim sorulari", () => {
  const kimlikler = yardimSorulari.map((s) => s.kimlik);

  it("ana sayfanın okuduğu ve bağlandığı kimlikler ile oradan çıkanlar Yardım’dadır", () => {
    const ana = ["hepsi-yerlesir-mi", "iki-sube", "fiyat", "iki-kisi"];
    const kurum = cizelgeAna.ornekOzet.kurum.liste.map((k) => k.kimlik);
    for (const kimlik of [...ana, ...kurum, "kurulum", "okul", "gecis", "tablet"]) {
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
