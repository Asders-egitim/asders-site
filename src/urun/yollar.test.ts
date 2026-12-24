import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { URUN_SAYFALARI, urunRotalari } from "./yollar";

const KOK = join(import.meta.dirname, "..", "..");
const KLASOR = "src/urun/sayfalar";
const ROTALAR = urunRotalari(["tr", "en", "de"]);

describe("ürün yol tablosu", () => {
  it("klasördeki her sayfa dosyası tabloda, tablodaki her dosya klasörde", () => {
    const dosyalar = readdirSync(join(KOK, KLASOR), { recursive: true, encoding: "utf8" })
      .map((ad) => `${KLASOR}/${ad.replaceAll("\\", "/")}`)
      .filter((ad) => /\.(astro|ts)$/.test(ad));
    expect([...new Set(ROTALAR.map((r) => r.dosya))].sort()).toEqual(dosyalar.sort());
    for (const s of URUN_SAYFALARI) expect(existsSync(join(KOK, s.dosya)), s.dosya).toBe(true);
  });

  it("her sayfa yayımlandığı dillerde bir kez; rehber ve RSS yalnız Türkçe", () => {
    const desenler = ROTALAR.map((r) => r.desen);
    expect(new Set(desenler).size).toBe(desenler.length);
    expect(desenler).toEqual(expect.arrayContaining(["/en/cizelge/help", "/de/cizelge/hilfe"]));
    expect(desenler.filter((d) => /rehber|rss/.test(d))).toEqual([
      "/tr/rehber",
      "/tr/rehber/[slug]",
      "/tr/rss.xml",
    ]);
    expect(urunRotalari(["tr"]).every((r) => r.desen.startsWith("/tr/"))).toBe(true);
  });

  it("ürün sayfaları /cizelge/, rehber kökte /rehber/ altında; yol eğik çizgiyle biter", () => {
    for (const s of URUN_SAYFALARI) expect(s.yol).toMatch(/^(cizelge|rehber)\/([a-z-]+\/)?$/);
    for (const r of ROTALAR)
      expect(r.desen).toMatch(/^\/(tr|en|de)\/cizelge(\/|$)|^\/tr\/(rehber|rss\.xml)/);
  });
});
