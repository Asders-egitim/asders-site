// İletişim formu (saf): alanlar, doğrulama ve e-posta metni. Ürün sayfaları açıkken konu seçilmek
// zorundadır; "Kullanırken takıldım" seçilince iki isteğe bağlı soru daha taşınır (nerede açıldığı,
// ekranda yazan söz). Kapalıyken form bu alanları göndermez ve gelse de yok sayılır; tek istisna "açılınca
// haber" konusudur.
import { adHatasi, adresHatasi, cokSatir, mesajHatasi, metin, SINIRLAR, tekSatir } from "./alanlar";

const KONULAR = {
  lisans: "Lisans ve fiyat",
  uyar: "Kurumuma uyar mı?",
  takildim: "Kullanırken takıldım",
  cizelge: "ASDers Çizelge hakkında",
  tahta: "Akıllı tahta ya da soru üretim atölyesi",
  // Ürün kapalıyken ana sayfadaki "Açılınca haber verin" düğmesinden: mesajı isteğe bağlıdır.
  haber: "ASDers Çizelge’nin açılışı",
  baska: "Başka bir konu",
} as const;

const YERLER = {
  tarayici: "Tarayıcıda",
  windows: "Bilgisayara kurulu Çizelge'de",
  kurmadan: "Kurmadan çalışan dosyada",
  "tek-dosya": "ASDers-Cizelge.html dosyasında",
  linux: "Linux'ta",
  bilmiyorum: "Bilmiyorum",
} as const;

/** Yalnız "haber" konusunda mesaj boş gelebilir. */
const MESAJSIZ = "Mesaj yazmadı; açılınca haber istiyor.";

export interface MesajAlanlari {
  konu: keyof typeof KONULAR | "";
  ad: string;
  kurum: string;
  adres: string;
  nerede: keyof typeof YERLER | "";
  ekran: string;
  mesaj: string;
}

function secim<T extends string>(secenekler: Record<T, string>, ham: unknown): T | "" {
  return (Object.keys(secenekler) as T[]).find((k) => k === ham) ?? "";
}

export function mesajAyristir(
  ham: Record<string, unknown>,
  urunAcik: boolean,
): { alanlar: MesajAlanlari; hatalar: string[] } {
  // Kapalıyken yalnız ana sayfanın "açılınca haber" bağlantısının konusu tanınır.
  const kapaliKonu = ham.konu === "haber" ? "haber" : "";
  const konu = urunAcik ? secim(KONULAR, ham.konu) : kapaliKonu;
  const takildim = konu === "takildim";
  const alanlar: MesajAlanlari = {
    konu,
    ad: metin(ham.ad),
    kurum: metin(ham.kurum).slice(0, SINIRLAR.kurum),
    adres: metin(ham.adres),
    nerede: takildim ? secim(YERLER, ham.nerede) : "",
    ekran: takildim ? metin(ham.ekran).slice(0, SINIRLAR.ekran) : "",
    mesaj: metin(ham.mesaj),
  };
  const hatalar = [
    ...(urunAcik && konu === "" ? ["konu"] : []),
    ...adHatasi(alanlar.ad),
    ...adresHatasi(alanlar.adres, true),
    // Haber isteyenin sorusu olmayabilir; yazdıysa uzunluk sınırı aynıdır.
    ...(konu === "haber" && alanlar.mesaj === "" ? [] : mesajHatasi(alanlar.mesaj)),
  ];
  return { alanlar, hatalar };
}

/**
 * Konu satırında kullanıcının yazdığı hiçbir şey yoktur (ADR 0004): yalnız seçilen konu ve programın
 * açıldığı yer, ikisi de sabit listeden.
 */
export function mesajMetni(a: MesajAlanlari): { konu: string; metin: string } {
  const konu = a.konu === "" ? "" : KONULAR[a.konu];
  const yer = a.nerede === "" ? "" : YERLER[a.nerede];
  const secilen = [konu, yer].filter(Boolean).join(", ");
  const haber = a.konu === "haber";
  const satirlar = [
    ...(konu ? [`Konu: ${konu}`] : []),
    `Ad: ${tekSatir(a.ad)}`,
    ...(a.kurum ? [`Kurum: ${tekSatir(a.kurum)}`] : []),
    `Dönüş adresi: ${tekSatir(a.adres)}`,
    ...(a.konu === "takildim"
      ? [
          `Nerede açıyor: ${yer || "seçilmedi"}`,
          `Ekranda yazan: ${tekSatir(a.ekran) || "yazılmadı"}`,
        ]
      : []),
  ];
  return {
    konu: haber
      ? "Açılış haberi isteği (ASDers Çizelge)"
      : `İletişim formu (${secilen ? `ASDers: ${secilen}` : "ASDers"})`,
    metin: `${satirlar.join("\n")}\n\n${cokSatir(a.mesaj) || MESAJSIZ}\n`,
  };
}
