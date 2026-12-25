// "Açık + sürüm dolu" prova (build/dist-prova; deneme verisi tests/prova/surum.json): açılış gününün indirme
// dalı derlenir ve sınanır; deneme verisi gerçek derlemelere sızmaz.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PROVA_SURUM } from "../../scripts/derle";
import { gunAdi } from "../../src/lib/metin";
import { surum as gercek, surumSemasi, yayinda } from "../../src/veri/surum";
import { ACIK_KLASOR, duzYazi, kapaliKlasor, metinDosyalari, PROVA_KLASOR } from "../obur-hal";

const prova = surumSemasi.parse(JSON.parse(readFileSync(PROVA_SURUM, "utf8")));
/** Beklentiler deneme verisinden türer: gün elle yazılmaz. */
const provaGunu = gunAdi(prova.tarih, "tr");
const sayfa = (yol: string): string =>
  duzYazi(readFileSync(join(PROVA_KLASOR, "tr", yol, "index.html"), "utf8"));
const metinler = (klasor: string): string =>
  metinDosyalari(klasor)
    .filter(([ad]) => /\.(html|xml|js)$/.test(ad))
    .map(([, icerik]) => icerik)
    .join("\n");

describe("prova derlemesi", () => {
  it("Sırada ne var: yayımlanınca nöbet listeden düşer, üç madde kalır; yayımlanmadan dört maddedir (ADR 0024)", () => {
    const maddeler = (klasor: string): string[] => {
      const html = readFileSync(join(klasor, "tr", "cizelge", "index.html"), "utf8");
      const bolum = /<section class="as-bolum sirada"[\s\S]*?<\/section>/.exec(html)?.[0] ?? "";
      return [...bolum.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((e) => duzYazi(e[1] ?? ""));
    };
    const kalan = [
      "Sınıfı gruplara bölme ve seçmeli ders",
      "Öğretmenin telefonunda",
      "Programı eşitleme",
    ];
    expect(maddeler(PROVA_KLASOR)).toEqual(kalan);
    expect(sayfa("cizelge")).not.toContain("Çizelge’yle birlikte");
    // Öbür iki derleme gerçek sürüm verisini okur: yayın günü onlarda da üç madde kalır.
    const gercekte = yayinda(gercek.surum) ? kalan : ["Nöbet listesi", ...kalan];
    for (const klasor of [ACIK_KLASOR, kapaliKlasor()]) {
      expect(maddeler(klasor), klasor).toEqual(gercekte);
    }
  });

  it("deneme verisi şemaya uyar ve dolu (yayındaki sürüm gibi)", () => {
    expect(prova.surum).not.toBe("");
    expect(prova.dosyalar.every((d) => d.sha256 !== "" && d.boyut !== "")).toBe(true);
    expect(existsSync(PROVA_KLASOR), "önce npm run build").toBe(true);
  });

  it("İndir: dört dosya sabit sürüme bağlanır, sürüm satırı ve özet görünür", () => {
    const indir = sayfa("cizelge/indir");
    for (const d of prova.dosyalar) {
      expect(indir, d.ad).toContain(`/releases/download/v${prova.surum}/${d.ad}`);
      expect(indir, d.ad).toContain(d.sha256);
    }
    expect(indir).toContain(`Sürüm ${prova.surum}, ${provaGunu}, 17 MB`);
  });

  it("İngilizce ve Almanca indirme sayfası da dört dosyaya bağlanır; tarih o dilde, 'gelecek' sözü yok", () => {
    for (const [dil, yol, surumSozu] of [
      ["en", "download", "Version"],
      ["de", "herunterladen", "Version"],
    ] as const) {
      const html = duzYazi(
        readFileSync(join(PROVA_KLASOR, dil, "cizelge", yol, "index.html"), "utf8"),
      );
      for (const d of prova.dosyalar) {
        expect(html, d.ad).toContain(`/releases/download/v${prova.surum}/${d.ad}`);
        expect(html, d.ad).toContain(d.sha256);
      }
      expect(html).toContain(`${surumSozu} ${prova.surum}, ${gunAdi(prova.tarih, dil)}, 17 MB`);
    }
    const yabanci = metinDosyalari(PROVA_KLASOR)
      .filter(([ad]) => /^(en|de)\/cizelge\/.*\.html$/.test(ad))
      .map(([, icerik]) => icerik)
      .join("\n");
    expect(yabanci).not.toMatch(
      /from version 7\.0|not (available|released) yet|for now it runs|ab Version 7\.0|erscheint mit Version 7\.0|noch nicht (verfügbar|veröffentlicht)|derzeit läuft/,
    );
  });

  it('sürüm çıkınca "ile gelecek" ve "henüz yayımlanmadı" sözü kalmaz', () => {
    expect(metinler(PROVA_KLASOR)).not.toMatch(/ile gelecek|henüz yayımlanmadı/);
    expect(sayfa("rehber")).toContain(provaGunu);
  });

  it("deneme verisi yayın, açık ve kapalı derlemelerde geçmez", () => {
    const ozet = prova.dosyalar[0]?.sha256 ?? "";
    for (const klasor of [kapaliKlasor(), ACIK_KLASOR]) {
      expect(metinler(klasor), klasor).not.toContain(ozet);
      // Gerçek çıkış günü deneme verisininkiyle aynı olabilir: o gün tarih sızıntı belirtisi değildir.
      if (gercek.tarih !== prova.tarih) expect(metinler(klasor), klasor).not.toContain(provaGunu);
    }
  });
});
