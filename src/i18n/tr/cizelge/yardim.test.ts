import { describe, expect, it } from "vitest";
import { ana as cizelgeAna } from "./ana";
import { yardim, yardimSorulari } from "./yardim";

describe("yardim sorulari", () => {
  const kimlikler = yardimSorulari.map((s) => s.kimlik);

  it("ürün ana sayfasının dört sorusu ve oradan taşınan konular Yardım’dadır", () => {
    expect(cizelgeAna.sorular.sirayla).toHaveLength(4);
    const tasinan = ["iki-sube", "kac-ogretmen", "aksam-hafta-sonu", "baska-kurum", "dil-kursu"];
    const obur = ["ogretmenim", "iki-kisi", "verim-nerede", "kurulum", "gecis", "tablet"];
    for (const kimlik of [...cizelgeAna.sorular.sirayla, ...tasinan, ...obur]) {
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
