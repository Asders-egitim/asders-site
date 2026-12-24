// Form çekirdeği (saf): tür ayrımı (iletişim, lisans isteği), ürün kapalıyken lisans isteğinin reddi,
// honeypot, hız sınırı ve gönderim sırası. Alan kuralları ve e-posta metni mesaj.ts ile lisans.ts'dedir.
// G/Ç yok: Turnstile, e-posta ve hız sınırı PORT arkasındadır (adaptörler worker/iletisim/adaptorler.ts).
import { epostaMi, metin, tekSatir } from "./alanlar";
import { hizAnahtari } from "./hiz";
import { type LisansAlanlari, lisansAyristir, lisansMetni } from "./lisans";
import { type MesajAlanlari, mesajAyristir, mesajMetni } from "./mesaj";

export type Dil = "tr" | "en" | "de";
const DILLER: readonly Dil[] = ["tr", "en", "de"];

export type Tur = "iletisim" | "lisans";

/** Betiksiz gönderimin döneceği sayfa. Adresler sitenin yol tablosundadır (src/lib/adres.ts); test ikisini karşılaştırır. */
const DONUS: Record<Tur, Record<Dil, string>> = {
  iletisim: { tr: "iletisim/", en: "contact/", de: "kontakt/" },
  lisans: { tr: "cizelge/lisans/", en: "cizelge/licence/", de: "cizelge/lizenz/" },
};
export const donusYolu = ({ tur, dil }: Yer): string => `/${dil}/${DONUS[tur][dil]}`;

/** Kutuya düşen e-posta Türkçedir; ziyaretçinin sayfası başka dildeyse konu ve gövde bunu söyler. */
const DIL_ADI: Record<Dil, string> = { tr: "Türkçe", en: "İngilizce", de: "Almanca" };

/** Spam koruması: Cloudflare Turnstile belirtecini doğrular. Ağ hatasında fırlatır. */
export interface TurnstileDogrulayici {
  dogrula(jeton: string, ip: string | undefined): Promise<boolean>;
}

export interface EpostaMesaji {
  konu: string;
  metin: string;
  yanitAdresi: string | undefined;
}

/** E-posta yoluyla site sahibine iletir (adres Postaci adaptöründe, CONTACT_TO secret'ından). */
export interface Postaci {
  gonder(mesaj: EpostaMesaji): Promise<void>;
}

/** Anahtar başına hız sınırı; `izinVer` false ise istek reddedilir. */
export interface HizSiniri {
  izinVer(anahtar: string): Promise<boolean>;
}

export interface IletisimPortlari {
  turnstile: TurnstileDogrulayici;
  postaci: Postaci;
  hizSiniri: HizSiniri;
}

interface Ortak {
  jeton: string;
  dil: Dil;
}

export type FormGirdisi = Ortak &
  (({ tur: "iletisim" } & MesajAlanlari) | ({ tur: "lisans" } & LisansAlanlari));

export type Durum = "gonderildi" | "dogrulama-hatasi" | "gecersiz" | "cok-fazla" | "hata";

export interface Sonuc {
  durum: Durum;
  /** `gecersiz` için hata kodları. */
  alanlar?: string[];
}

export interface Yer {
  tur: Tur;
  dil: Dil;
}

export type Ayristirma =
  | { tur: "tamam"; girdi: FormGirdisi }
  | { tur: "red"; sonuc: "honeypot" | "gecersiz" | "kapali"; alanlar: string[]; yer: Yer };

/** Bilinmeyen dil ana dile düşer (yönlendirme her zaman var olan bir sayfaya gider). */
export function dilSec(ham: unknown, anaDil: Dil): Dil {
  return DILLER.find((d) => d === ham) ?? anaDil;
}

export const turSec = (ham: unknown): Tur => (ham === "lisans" ? "lisans" : "iletisim");

/**
 * Ham alanlardan (form ya da JSON) girdi çıkarır. `website` honeypot alanıdır: doluysa bottur. Ürün
 * kapalıyken lisans isteği, Turnstile ve e-postadan önce reddedilir.
 */
export function ayristir(ham: Record<string, unknown>, anaDil: Dil, urunAcik: boolean): Ayristirma {
  const yer: Yer = { tur: turSec(ham.tur), dil: dilSec(ham.dil, anaDil) };
  if (yer.tur === "lisans" && !urunAcik) return { tur: "red", sonuc: "kapali", alanlar: [], yer };
  if (metin(ham.website) !== "") return { tur: "red", sonuc: "honeypot", alanlar: [], yer };
  const ortak: Ortak = { jeton: metin(ham["cf-turnstile-response"]), dil: yer.dil };
  const cozum =
    yer.tur === "lisans"
      ? { ...lisansAyristir(ham), tur: "lisans" as const }
      : { ...mesajAyristir(ham, urunAcik), tur: "iletisim" as const };
  if (cozum.hatalar.length > 0) {
    return { tur: "red", sonuc: "gecersiz", alanlar: cozum.hatalar, yer };
  }
  const girdi = { ...ortak, ...cozum.alanlar, tur: cozum.tur } as FormGirdisi;
  return { tur: "tamam", girdi };
}

const UYARI = "Siteden gelen yabancı ileti. Bağlantılara tıklamadan önce göndereni doğrulayın.";

export function epostaMesaji(girdi: FormGirdisi): EpostaMesaji {
  const icerik = girdi.tur === "lisans" ? lisansMetni(girdi) : mesajMetni(girdi);
  const yabanci = girdi.dil !== "tr";
  const adres = tekSatir(girdi.tur === "lisans" ? girdi.eposta : girdi.adres);
  return {
    konu: `${icerik.konu}${yabanci ? ` [${girdi.dil.toUpperCase()}]` : ""}`,
    metin: `${UYARI}\n\n${yabanci ? `Sayfanın dili: ${DIL_ADI[girdi.dil]}\n` : ""}${icerik.metin}`,
    // Telefon numarası yanıt adresi olamaz.
    yanitAdresi: epostaMi(adres) ? adres : undefined,
  };
}

async function dogrula(
  turnstile: TurnstileDogrulayici,
  girdi: FormGirdisi,
  ip: string | undefined,
): Promise<boolean | undefined> {
  if (girdi.jeton === "") return false;
  try {
    return await turnstile.dogrula(girdi.jeton, ip);
  } catch {
    return undefined; // Turnstile'a ulaşılamadı: geçici hata (nedeni adaptör günlüğe yazar)
  }
}

/** Sıra: hız sınırı -> Turnstile -> gönderim. (Honeypot ve doğrulama `ayristir` aşamasında bitti.) */
export async function iletisimIsle(
  girdi: FormGirdisi,
  ip: string | undefined,
  portlar: IletisimPortlari,
): Promise<Sonuc> {
  if (!(await portlar.hizSiniri.izinVer(hizAnahtari(ip)))) return { durum: "cok-fazla" };
  const gecerli = await dogrula(portlar.turnstile, girdi, ip);
  if (gecerli === undefined) return { durum: "hata" };
  if (!gecerli) return { durum: "dogrulama-hatasi" };
  try {
    await portlar.postaci.gonder(epostaMesaji(girdi));
  } catch {
    return { durum: "hata" }; // nedeni adaptör günlüğe yazar (worker/iletisim/adaptorler.ts)
  }
  return { durum: "gonderildi" };
}
