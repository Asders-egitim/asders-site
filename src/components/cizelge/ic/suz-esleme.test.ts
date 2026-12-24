// Gündelik sorgular doğru soruya gider (tur 7 kullanılabilirlik denetiminin listesi).
import { describe, expect, it } from "vitest";
import { yardim } from "../../../i18n/tr/cizelge/yardim";
import { aramaMetni, eslesenler } from "./suz-esleme";

const sorular = yardim.bolumler.flatMap((b) =>
  b.sorular.map((s) => ({
    kimlik: s.kimlik,
    metin: aramaMetni(
      [
        b.baslik,
        s.soru,
        ...s.yanit,
        ...(s.maddeler ?? []).flat(),
        s.son,
        s.baglanti?.ad,
        s.ara,
      ].join(" "),
    ),
  })),
);
const ara = (sorgu: string): string[] =>
  eslesenler(
    sorgu,
    sorular.map((s) => s.metin),
  ).map((i) => sorular[i]?.kimlik ?? "");

describe("yardım araması", () => {
  it.each([
    ["kaç lira", "fiyat"],
    ["fiyat", "fiyat"],
    ["ücret ne kadar", "fiyat"],
    ["para", "fiyat"],
    ["nasıl satın alırım", "fiyat"],
    ["satın", "fiyat"],
    ["ücretsiz mi", "fiyat"],
    ["deneme süresi bitti", "lisans-bitti"],
    ["süre bitti", "lisans-bitti"],
    ["süre doldu", "lisans-bitti"],
    ["telefondan kullanabilir miyim", "telefon"],
    ["yazıcıdan çıkmıyor", "yazdirma"],
    ["çıktı alma", "yazdirma"],
    ["cuma günü gelemiyor", "gelemedigi-saat"],
    ["hoca gelemeyecek", "onceden-izin"],
    ["dershanem iki şube", "iki-sube"],
    ["dershane", "okul"],
    ["whatsapptan yollama", "ogretmene-gonderme"],
    ["bilgisayar bozulursa", "yedek"],
    ["şifremi unuttum", "hesap"],
    ["virüs", "windows-uyarisi"],
    ["akşam kursu", "aksam-hafta-sonu"],
    ["başka kursta çalışan öğretmen", "baska-kurum"],
    ["ödeme", "fiyat"],
  ])("%s → %s", (sorgu, kimlik) => {
    const bulunan = ara(sorgu);
    expect(bulunan).toContain(kimlik);
    // Eleme gerçekten eler: sonuç listenin üçte birini geçmez.
    expect(bulunan.length, bulunan.join(" ")).toBeLessThanOrEqual(sorular.length / 3);
  });

  it("boş sorgu hepsini, anlamsız söz hiçbirini getirir", () => {
    expect(ara("  ")).toHaveLength(sorular.length);
    expect(ara("qqqxyz")).toEqual([]);
  });
});
