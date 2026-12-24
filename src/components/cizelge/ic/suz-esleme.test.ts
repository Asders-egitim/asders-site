// Gündelik sorgular doğru soruya gider (tur 7 kullanılabilirlik denetiminin listesi).
import { describe, expect, it } from "vitest";
import { yardim } from "../../../i18n/tr/cizelge/yardim";
import { aramaMetni, eslesenler } from "./suz-esleme";

const sorular = yardim.bolumler.flatMap((b) =>
  b.sorular.map((s) => ({
    kimlik: s.kimlik,
    kayit: {
      soru: aramaMetni(s.soru),
      ara: aramaMetni(s.ara ?? ""),
      bolum: aramaMetni(b.baslik),
      govde: aramaMetni(
        [...s.yanit, ...(s.maddeler ?? []).flat(), s.son, s.baglanti?.ad].join(" "),
      ),
    },
  })),
);
const ara = (sorgu: string): string[] =>
  eslesenler(
    sorgu,
    sorular.map((s) => s.kayit),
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

  // Tur 8 kullanılabilirlik denetiminin sorguları: doğru soru ilk üçte, en çok sekiz sonuç.
  it.each([
    ["blok", "blok-ders"],
    ["blok ders", "blok-ders"],
    ["boş gün", "gelemedigi-saat"],
    ["bir öğretmene boş gün vermek", "gelemedigi-saat"],
    ["lisans ne kadar", "fiyat"],
    ["ders programını silmek", "kayip-program"],
    ["kaç bilgisayar", "kac-bilgisayar"],
    ["ders saatlerini değiştirmek", "ders-saati"],
    ["öğle arası", "teneffus"],
    ["teneffüs", "teneffus"],
    ["yeni dönem açmak", "yeni-donem"],
    ["öğretmen eklemek", "ogretmen-ekleme"],
    ["programım silindi", "kayip-program"],
    ["hoca gelmedi", "ogretmen-gelmedi"],
    ["yazıcıdan çıkmıyor", "yazdirma"],
    ["kaç para", "fiyat"],
    ["internet yoksa", "internet"],
    ["yazılar çok küçük", "gozum-zayif"],
    ["excel'den aktarma", "gecis"],
    ["bilgisayarım bozuldu", "yedek"],
    ["yedek", "yedek"],
    ["whatsapp ile yollamak", "ogretmene-gonderme"],
    ["laboratuvar", "ortak-yerler"],
    ["derslik", "ortak-yerler"],
    ["salon", "ortak-yerler"],
    ["spor salonu", "ortak-yerler"],
  ])("%s → %s (ilk üçte)", (sorgu, kimlik) => {
    const bulunan = ara(sorgu);
    expect(bulunan.slice(0, 3), bulunan.join(" ")).toContain(kimlik);
    expect(bulunan.length).toBeLessThanOrEqual(8);
  });

  it("fiyat ve boş gün sorularının ilki doğrudur", () => {
    expect(ara("lisans ne kadar")[0]).toBe("fiyat");
    expect(ara("boş gün")[0]).toBe("gelemedigi-saat");
    expect(ara("blok ders")[0]).toBe("blok-ders");
  });

  it("boş sorgu hepsini, anlamsız söz hiçbirini getirir", () => {
    expect(ara("  ")).toHaveLength(sorular.length);
    expect(ara("qqqxyz")).toEqual([]);
  });
});
