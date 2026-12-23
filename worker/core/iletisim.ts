// İletişim formu çekirdeği (saf): ayrıştırma, honeypot, doğrulama, hız sınırı ve gönderim sırası.
// G/Ç yok: Turnstile, e-posta ve hız sınırı PORT arkasındadır (adaptörler worker/iletisim/adaptorler.ts).
import {
  adHatasi,
  adresHatasi,
  cokSatir,
  epostaMi,
  mesajHatasi,
  metin,
  SINIRLAR,
  tekSatir,
} from "./alanlar";
import { hizAnahtari } from "./hiz";

export type Dil = "tr";
const DILLER: readonly Dil[] = ["tr"];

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

export interface IletisimGirdisi {
  ad: string;
  kurum: string | undefined;
  /** Dönüş adresi: e-posta ya da telefon. */
  adres: string;
  mesaj: string;
  jeton: string;
  dil: Dil;
}

export type Durum = "gonderildi" | "dogrulama-hatasi" | "gecersiz" | "cok-fazla" | "hata";

export interface Sonuc {
  durum: Durum;
  /** `gecersiz` için hata kodları. */
  alanlar?: string[];
}

export type Ayristirma =
  | { tur: "tamam"; girdi: IletisimGirdisi }
  | { tur: "honeypot"; dil: Dil }
  | { tur: "gecersiz"; dil: Dil; alanlar: string[] };

/** Bilinmeyen dil ana dile düşer (yönlendirme her zaman var olan bir sayfaya gider). */
export function dilSec(ham: unknown, anaDil: Dil): Dil {
  return DILLER.find((d) => d === ham) ?? anaDil;
}

/** Ham alanlardan (form ya da JSON) girdi çıkarır. `website` honeypot alanıdır: doluysa bottur. */
export function ayristir(ham: Record<string, unknown>, anaDil: Dil): Ayristirma {
  const dil = dilSec(ham.dil, anaDil);
  if (metin(ham.website) !== "") return { tur: "honeypot", dil };
  const ad = metin(ham.ad);
  const adres = metin(ham.adres);
  const mesaj = metin(ham.mesaj);
  const kurum = metin(ham.kurum).slice(0, SINIRLAR.kurum);
  const alanlar = [...adHatasi(ad), ...adresHatasi(adres), ...mesajHatasi(mesaj)];
  if (alanlar.length > 0) return { tur: "gecersiz", dil, alanlar };
  const jeton = metin(ham["cf-turnstile-response"]);
  return {
    tur: "tamam",
    girdi: { ad, kurum: kurum === "" ? undefined : kurum, adres, mesaj, jeton, dil },
  };
}

// Konu satırı kendi adresimizden gider: kullanıcının yazdığı hiçbir şey (ad, kurum, bağlantı) girmez.
const KONU = "İletişim formu (ASDers)";
const UYARI = "Siteden gelen yabancı ileti. Bağlantılara tıklamadan önce göndereni doğrulayın.";

export function epostaMesaji(girdi: IletisimGirdisi): EpostaMesaji {
  const adres = tekSatir(girdi.adres);
  const kurum = girdi.kurum === undefined ? "" : `Kurum: ${tekSatir(girdi.kurum)}\n`;
  const alanlar = `Ad: ${tekSatir(girdi.ad)}\n${kurum}Dönüş adresi: ${adres}`;
  return {
    konu: KONU,
    metin: `${UYARI}\n\n${alanlar}\n\n${cokSatir(girdi.mesaj)}\n`,
    // Telefon numarası yanıt adresi olamaz.
    yanitAdresi: epostaMi(adres) ? adres : undefined,
  };
}

async function dogrula(
  turnstile: TurnstileDogrulayici,
  girdi: IletisimGirdisi,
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
  girdi: IletisimGirdisi,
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
