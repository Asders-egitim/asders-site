import { describe, expect, it } from "vitest";
import {
  bekleyenSurum,
  dosya,
  indirmeBaglantisi,
  siradakiSurum,
  surum,
  surumSemasi,
  surumTarihi,
  yayinda,
} from "./surum";
import ham from "./surum.json";

describe("surum.json", () => {
  it("şemaya uyar ve dört indirme dosyasını taşır", () => {
    expect(surumSemasi.safeParse(ham).success).toBe(true);
    expect(surum.dosyalar.map((d) => d.kimlik)).toEqual([
      "windows",
      "windows-tasinabilir",
      "linux",
      "tek-dosya",
    ]);
    expect(dosya("windows").ad).toBe("ASDers-Cizelge-Kurulum.exe");
  });

  it("yanlış sürüm, tarih, ad ya da özet reddedilir", () => {
    const bozuk = (d: object) => ({ ...ham, ...d });
    expect(surumSemasi.safeParse(bozuk({ surum: "v7.0" })).success).toBe(false);
    expect(surumSemasi.safeParse(bozuk({ tarih: "yarın" })).success).toBe(false);
    const [ilk, ...kalan] = ham.dosyalar;
    for (const d of [{ ad: "../baska.exe" }, { sha256: "abc" }, { baglanti: "https://x" }]) {
      expect(surumSemasi.safeParse(bozuk({ dosyalar: [{ ...ilk, ...d }, ...kalan] })).success).toBe(
        false,
      );
    }
  });

  it("bağlantı sabit sürüme gider; sürüm boşsa bağlantı yoktur", () => {
    expect(indirmeBaglantisi(dosya("windows"), "7.0.0")).toBe(
      "https://github.com/AlparslanSemiz/Mozaik/releases/download/v7.0.0/ASDers-Cizelge-Kurulum.exe",
    );
    expect(indirmeBaglantisi(dosya("windows"), "")).toBeUndefined();
  });

  it("sürüm boşken yayında değildir; sıradaki sürüm yayımlanana kadar bekler", () => {
    expect(yayinda("")).toBe(false);
    expect(yayinda("7.0.0")).toBe(true);
    expect(bekleyenSurum(siradakiSurum, "")).toBe(true);
    expect(bekleyenSurum(siradakiSurum, "6.0.0")).toBe(true);
    expect(bekleyenSurum(siradakiSurum, `${siradakiSurum}.0`)).toBe(false);
    expect(bekleyenSurum("6.0", "")).toBe(false);
  });

  it("Yenilikler sürümlerinin tarihi okunur, bilinmeyen sürüm boştur", () => {
    expect(surumTarihi(siradakiSurum)).toBe(surum.gecmis[0]?.tarih);
    expect(surumTarihi("1.0")).toBe("");
  });
});
