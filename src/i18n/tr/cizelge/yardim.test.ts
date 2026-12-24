import { describe, expect, it } from "vitest";
import { ana as cizelgeAna } from "./ana";
import { maddeMetni } from "./madde";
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

  it("hiçbir yanıt 60 sözcüğü geçmez (maddeleri ve son cümlesiyle)", () => {
    const ayir = new Intl.Segmenter("tr", { granularity: "word" });
    const say = (m: string) => [...ayir.segment(m)].filter((s) => s.isWordLike).length;
    for (const { kimlik, yanit, maddeler = [], son = "" } of yardimSorulari) {
      const adet = say([...yanit, ...maddeler.map(maddeMetni), son].join(" "));
      expect(adet, kimlik).toBeLessThanOrEqual(60);
    }
  });
});
