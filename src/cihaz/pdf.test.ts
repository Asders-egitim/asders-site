import { describe, expect, it } from "vitest";
import { PDF } from "./adres";
import { dosyaAdi, pdfDosyasi } from "./pdf";

const bayt = (metin: string): ArrayBuffer => new TextEncoder().encode(metin).buffer as ArrayBuffer;
const kagit = bayt("%PDF-1.4\n1 0 obj\n%%EOF");
/** Boyu sonradan değişebilen tampon; derleyicinin tanıdığı sürüm bu seçeneği henüz bilmiyor. */
type DegiskenTampon = new (boy: number, secenek: { maxByteLength: number }) => ArrayBuffer;
const degisken = new (ArrayBuffer as unknown as DegiskenTampon)(kagit.byteLength, {
  maxByteLength: 64,
});
new Uint8Array(degisken).set(new Uint8Array(kagit));

describe("pdfDosyasi", () => {
  it("uygulamanın gönderdiği kâğıdı adıyla kabul eder", () => {
    const dosya = pdfDosyasi({
      tur: PDF,
      ad: "Örnek okul – Mehmet Çelik – 2026-12-25.pdf",
      veri: kagit,
    });
    expect(dosya?.ad).toBe("Örnek okul – Mehmet Çelik – 2026-12-25.pdf");
    expect(dosya?.veri).toBe(kagit);
  });

  it.each([
    ["ileti nesne değil", "gosterim-pdf"],
    ["ileti boş", null],
    ["tür başka", { tur: "gosterim-hazir", ad: "a.pdf", veri: kagit }],
    ["tür yok", { ad: "a.pdf", veri: kagit }],
    ["veri metin", { tur: PDF, ad: "a.pdf", veri: "%PDF-1.4" }],
    ["veri görünüm", { tur: PDF, ad: "a.pdf", veri: new Uint8Array(kagit) }],
    ["veri yok", { tur: PDF, ad: "a.pdf" }],
    ["baş PDF değil", { tur: PDF, ad: "a.pdf", veri: bayt("<html><script>") }],
    ["baş eksik", { tur: PDF, ad: "a.pdf", veri: bayt("%PDF") }],
    ["baş küçük harf", { tur: PDF, ad: "a.pdf", veri: bayt("%pdf-1.4") }],
    ["boş veri", { tur: PDF, ad: "a.pdf", veri: new ArrayBuffer(0) }],
    ["boyu değişebilen veri", { tur: PDF, ad: "a.pdf", veri: degisken }],
  ])("%s: kabul etmez", (_ad, ileti) => {
    expect(pdfDosyasi(ileti)).toBeNull();
  });

  it("dosya adı temizlenerek döner", () => {
    expect(pdfDosyasi({ tur: PDF, ad: "..\\..\\kacak.exe", veri: kagit })?.ad).toBe(
      "kacak.exe.pdf",
    );
    expect(pdfDosyasi({ tur: PDF, veri: kagit })?.ad).toBe("ders-programi.pdf");
  });

  it("2 MB'ı aşan veriyi kabul etmez, tam 2 MB'ı eder", () => {
    const dolu = (boy: number) => {
      const veri = new Uint8Array(boy);
      veri.set(new Uint8Array(kagit));
      return veri.buffer;
    };
    expect(pdfDosyasi({ tur: PDF, ad: "a.pdf", veri: dolu(2 * 1024 * 1024) })).not.toBeNull();
    expect(pdfDosyasi({ tur: PDF, ad: "a.pdf", veri: dolu(2 * 1024 * 1024 + 1) })).toBeNull();
  });
});

describe("dosyaAdi", () => {
  it.each([
    ["Örnek okul – 12-A – 2026-12-25 20.16.pdf", "Örnek okul – 12-A – 2026-12-25 20.16.pdf"],
    ["rapor", "rapor.pdf"],
    ["rapor.PDF", "rapor.pdf"],
    ["../../etc/passwd", "etc passwd.pdf"],
    ["C:\\Windows\\a.exe", "C Windows a.exe.pdf"],
    ['a<b>:"c"|d?*.pdf', "a b c d.pdf"],
    ["satır\nsonu\u0000\u202e.pdf", "satır sonu.pdf"],
    ["  . gizli .pdf", "gizli.pdf"],
    ["", "ders-programi.pdf"],
    [".pdf", "ders-programi.pdf"],
    ["///", "ders-programi.pdf"],
  ])("%j → %j", (ad, beklenen) => {
    expect(dosyaAdi(ad)).toBe(beklenen);
  });

  it("metin olmayan ad yerine varsayılan ad", () => {
    expect(dosyaAdi(undefined)).toBe("ders-programi.pdf");
    expect(dosyaAdi({ toString: () => "x.exe" })).toBe("ders-programi.pdf");
  });

  it("art arda boşluk teke iner; kesim boşlukta biterse boşluk kalmaz", () => {
    expect(dosyaAdi("Örnek   okul\t 12-A.pdf")).toBe("Örnek okul 12-A.pdf");
    expect(dosyaAdi(`${"a".repeat(119)} bcd.pdf`)).toBe(`${"a".repeat(119)}.pdf`);
  });

  it("uzun ad 120 harfte kesilir, uzantı kalır", () => {
    const ad = dosyaAdi(`${"a".repeat(300)}.pdf`);
    expect(ad).toBe(`${"a".repeat(120)}.pdf`);
  });

  it("kesim çift kodlu işareti ortasından bölmez", () => {
    expect(dosyaAdi(`${"a".repeat(119)}😀😀.pdf`)).toBe(`${"a".repeat(119)}😀.pdf`);
  });
});
