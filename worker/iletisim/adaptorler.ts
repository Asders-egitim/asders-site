// İletişim portlarının gerçek adaptörleri (G/Ç burada): Turnstile siteverify, send_email bağlaması,
// Workers Rate Limiting bağlaması. Testte hepsi sahte ile değiştirilir; ağ ve gerçek e-posta yoktur.
import type { EpostaBaglamasi, HizBaglamasi } from "../cloudflare-email";
import type { EpostaMesaji, HizSiniri, Postaci, TurnstileDogrulayici } from "../core/iletisim";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export type FetchIslevi = (girdi: string, secenek: RequestInit) => Promise<Response>;

/**
 * Günlüğe giden neden kişisel veri taşımaz: hatanın adı, varsa kodu (`E_...`) ve siteverify'ın HTTP
 * durumu. İleti metni yazılmaz (alıcı ya da gönderen adresi içerebilir).
 */
function neden(hata: unknown): string {
  if (!(hata instanceof Error)) return "bilinmiyor";
  const { code } = hata as Error & { code?: unknown };
  const kod = typeof code === "string" && /^[A-Z][A-Z0-9_]*$/.test(code) ? code : "";
  const durum = /^siteverify \d{3}$/.test(hata.message) ? hata.message : "";
  return [hata.name, kod, durum].filter(Boolean).join(", ");
}

async function kaydederek<T>(adim: string, is: () => Promise<T>): Promise<T> {
  try {
    return await is();
  } catch (hata) {
    console.error(`iletisim: ${adim} başarısız (${neden(hata)})`);
    throw hata;
  }
}

export function turnstileDogrulayici(
  gizliAnahtar: string,
  fetchIslevi: FetchIslevi = (g, s) => fetch(g, s),
  beklenenAlan?: string,
): TurnstileDogrulayici {
  return {
    async dogrula(jeton, ip) {
      const govde = new URLSearchParams({ secret: gizliAnahtar, response: jeton });
      if (ip !== undefined) govde.set("remoteip", ip);
      const sonuc = await kaydederek("turnstile", async () => {
        const yanit = await fetchIslevi(SITEVERIFY, {
          method: "POST",
          body: govde,
          signal: AbortSignal.timeout(5000),
        });
        if (!yanit.ok) throw new Error(`siteverify ${yanit.status}`);
        return (await yanit.json()) as { success?: boolean; hostname?: string };
      });
      // Canlıda belirteç yalnız kendi alan adımızda çözülmüşse geçer (başka sitede üretilmiş olmasın).
      if (beklenenAlan !== undefined && sonuc.hostname !== beklenenAlan) return false;
      return sonuc.success === true;
    },
  };
}

export interface PostaAyari {
  baglama: EpostaBaglamasi;
  /** SECRET CONTACT_TO. */
  kime: string;
  /** Doğrulanmış gönderen alan adı (Email Routing'de etkin). */
  alanAdi: string;
  /** Konunun başına yazılır (önizleme: asıl başvurudan ayrılsın). */
  konuOnEki?: string;
}

export function postaci({ baglama, kime, alanAdi, konuOnEki = "" }: PostaAyari): Postaci {
  return {
    async gonder(mesaj: EpostaMesaji) {
      await kaydederek("e-posta", () =>
        baglama.send({
          from: `iletisim-formu@${alanAdi}`,
          to: kime,
          subject: `${konuOnEki}${mesaj.konu}`,
          text: mesaj.metin,
          ...(mesaj.yanitAdresi === undefined ? {} : { replyTo: mesaj.yanitAdresi }),
        }),
      );
    },
  };
}

export function hizSiniri(baglama: HizBaglamasi): HizSiniri {
  return {
    async izinVer(anahtar) {
      const sonuc = await baglama.limit({ key: anahtar });
      return sonuc.success;
    },
  };
}
