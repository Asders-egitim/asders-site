import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { URUN_ROTALARI, URUN_SAYFALARI } from "./yollar";

const KOK = join(import.meta.dirname, "..", "..");
const KLASOR = "src/urun/sayfalar";

describe("ürün yol tablosu", () => {
  it("klasördeki her sayfa dosyası tabloda, tablodaki her dosya klasörde", () => {
    const dosyalar = readdirSync(join(KOK, KLASOR), { recursive: true, encoding: "utf8" })
      .map((ad) => `${KLASOR}/${ad.replaceAll("\\", "/")}`)
      .filter((ad) => /\.(astro|ts)$/.test(ad));
    expect([...new Set(URUN_ROTALARI.map((r) => r.dosya))].sort()).toEqual(dosyalar.sort());
    for (const s of URUN_SAYFALARI) expect(existsSync(join(KOK, s.dosya)), s.dosya).toBe(true);
  });

  it("ürün sayfaları /cizelge/, rehber kökte /rehber/ altında; yol eğik çizgiyle biter", () => {
    for (const s of URUN_SAYFALARI) expect(s.yol).toMatch(/^(cizelge|rehber)\/([a-z-]+\/)?$/);
    for (const r of URUN_ROTALARI) expect(r.desen).toMatch(/^\/\[dil\]\/(cizelge|rehber|rss\.xml)/);
  });
});
