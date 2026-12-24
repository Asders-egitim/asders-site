// Gündelik sorgular doğru soruya gider (tur 7 kullanılabilirlik denetiminin listesi).
import { describe, expect, it } from "vitest";
import { urunSozleri } from "../../../i18n";
import type { Dil } from "../../../lib/adres";
import { aramaMetni, eslesenler } from "./suz-esleme";

const kur = (dil: Dil) => {
  const sorular = urunSozleri(dil).yardim.bolumler.flatMap((b) =>
    b.sorular.map((s) => ({
      kimlik: s.kimlik,
      kayit: {
        soru: aramaMetni(s.soru, dil),
        ara: aramaMetni(s.ara ?? "", dil),
        bolum: aramaMetni(b.baslik, dil),
        govde: aramaMetni(
          [...s.yanit, ...(s.maddeler ?? []).flat(), s.son, s.baglanti?.ad].join(" "),
          dil,
        ),
      },
    })),
  );
  const kayitlar = sorular.map((s) => s.kayit);
  return {
    sorular,
    ara: (sorgu: string) => eslesenler(sorgu, kayitlar, dil).map((i) => sorular[i]?.kimlik ?? ""),
  };
};
const { sorular, ara } = kur("tr");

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

/** Her dilin kendi gündelik sözleri: [sorgu, ilk üçte beklenen soru]. */
const SORGULAR = {
  en: [
    ["how much is it", "fiyat"],
    ["price", "fiyat"],
    ["is it free", "fiyat"],
    ["buy a licence", "fiyat"],
    ["trial expired", "lisans-bitti"],
    ["trial ended", "lisans-bitti"],
    ["mobile phone", "telefon"],
    ["printer not working", "yazdirma"],
    ["teacher off sick", "ogretmen-gelmedi"],
    ["cover for absent teacher", "ogretmen-gelmedi"],
    ["day off", "gelemedigi-saat"],
    ["two branches", "iki-sube"],
    ["double period", "blok-ders"],
    ["lunch break", "teneffus"],
    ["deleted my timetable", "kayip-program"],
    ["backup", "yedek"],
    ["my computer broke", "yedek"],
    ["virus", "windows-uyarisi"],
    ["sign up", "hesap"],
    ["password", "hesap"],
    ["offline", "internet"],
    ["text too small", "gozum-zayif"],
    ["import from excel", "gecis"],
    ["add a teacher", "ogretmen-ekleme"],
    ["gym", "ortak-yerler"],
    ["evening classes", "aksam-hafta-sonu"],
    ["parents", "veliye"],
    ["new term", "yeni-donem"],
  ],
  de: [
    ["was kostet das", "fiyat"],
    ["preis", "fiyat"],
    ["kostenlos", "fiyat"],
    ["lizenz kaufen", "fiyat"],
    ["testzeit abgelaufen", "lisans-bitti"],
    ["handy", "telefon"],
    ["drucker druckt nicht", "yazdirma"],
    ["lehrer krank", "ogretmen-gelmedi"],
    ["vertretung", "ogretmen-gelmedi"],
    ["freier tag", "gelemedigi-saat"],
    ["zwei standorte", "iki-sube"],
    ["doppelstunde", "blok-ders"],
    ["mittagspause", "teneffus"],
    ["stundenplan gelöscht", "kayip-program"],
    ["sicherung", "yedek"],
    ["computer kaputt", "yedek"],
    ["virus", "windows-uyarisi"],
    ["passwort", "hesap"],
    ["registrieren", "hesap"],
    ["offline", "internet"],
    ["schrift zu klein", "gozum-zayif"],
    ["aus excel importieren", "gecis"],
    ["lehrer hinzufügen", "ogretmen-ekleme"],
    ["turnhalle", "ortak-yerler"],
    ["raum", "ortak-yerler"],
    ["abendkurs", "aksam-hafta-sonu"],
    ["eltern", "veliye"],
    ["neues halbjahr", "yeni-donem"],
  ],
} satisfies Record<string, [string, string][]>;

describe.each(["en", "de"] as const)("%s araması", (dil) => {
  const { sorular: hepsi, ara: bul } = kur(dil);

  it.each(SORGULAR[dil])("%s → %s (ilk üçte)", (sorgu, kimlik) => {
    const bulunan = bul(sorgu);
    expect(bulunan.slice(0, 3), bulunan.join(" ")).toContain(kimlik);
    expect(bulunan.length).toBeLessThanOrEqual(8);
  });

  it("boş sorgu hepsini, anlamsız söz hiçbirini getirir; büyük harf ve aksan fark etmez", () => {
    expect(bul("  ")).toHaveLength(hepsi.length);
    expect(bul("qqqxyz")).toEqual([]);
    expect(bul("BACKUP")).toEqual(bul("backup"));
    if (dil === "de") expect(bul("Raume")).toEqual(bul("RÄUME"));
  });
});
