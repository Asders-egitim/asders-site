// POST /api/iletisim: HTTP kenarı (iletişim formu ve lisans isteği). İçeriği (form ya da JSON) ayrıştırır,
// çekirdeği (core/iletisim.ts) çağırır ve sonucu JSON ya da JS'siz formlar için 303 yönlendirmesi olarak
// formun sayfasına döndürür. Ürün kapalıyken lisans isteği hiçbir yere gitmez.
import {
  ayristir,
  type Dil,
  type Durum,
  dilSec,
  donusYolu,
  type IletisimPortlari,
  iletisimIsle,
  type Sonuc,
  turSec,
  type Yer,
} from "../core/iletisim";
import { urunlerBolumu } from "../core/urun";
import { jsonYanit, yonlendir } from "../core/yanit";
import type { Env } from "../env";
import { type FetchIslevi, hizSiniri, postaci, turnstileDogrulayici } from "./adaptorler";

const EN_BUYUK_GOVDE = 20_000;
const DURUM_KODU: Record<Durum, number> = {
  gonderildi: 200,
  "dogrulama-hatasi": 403,
  gecersiz: 422,
  "cok-fazla": 429,
  hata: 502,
};

/** Env'den gerçek portlar; yapılandırma eksikse undefined (503). */
export function portlariKur(env: Env, fetchIslevi?: FetchIslevi): IletisimPortlari | undefined {
  if (!env.CONTACT_TO || !env.TURNSTILE_SECRET_KEY) return undefined;
  const alan = env.ENVIRONMENT === "production" ? env.ALAN_ADI : undefined;
  return {
    turnstile: turnstileDogrulayici(env.TURNSTILE_SECRET_KEY, fetchIslevi, alan),
    postaci: postaci({
      baglama: env.CONTACT_EMAIL,
      kime: env.CONTACT_TO,
      alanAdi: env.POSTA_ALANI ?? env.ALAN_ADI,
      ...(env.ONIZLEME === "evet" ? { konuOnEki: "[Önizleme] " } : {}),
    }),
    hizSiniri: hizSiniri(env.HIZ_SINIRI),
  };
}

async function hamAlanlar(istek: Request): Promise<Record<string, unknown> | undefined> {
  // Bildirilen boyut büyükse gövde hiç okunmaz.
  if (Number(istek.headers.get("content-length")) > EN_BUYUK_GOVDE) return undefined;
  const bayt = await istek.arrayBuffer();
  if (bayt.byteLength > EN_BUYUK_GOVDE) return undefined;
  const metin = new TextDecoder().decode(bayt);
  if ((istek.headers.get("content-type") ?? "").includes("application/json")) {
    try {
      const veri: unknown = JSON.parse(metin);
      return typeof veri === "object" && veri !== null ? (veri as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return Object.fromEntries(new URLSearchParams(metin));
}

const jsonMu = (istek: Request): boolean =>
  (istek.headers.get("content-type") ?? "").includes("application/json");

/** JS'siz formun döneceği sayfa parçası; geçersiz girdide ilk hatalı alan söylenir. */
const parca = ({ durum, alanlar }: Sonuc): string =>
  durum === "gecersiz" && alanlar?.[0] ? `${durum}-${alanlar[0]}` : durum;

/** Yapılandırma ya da boyut hatası: form gönderen ham JSON görmez, "gönderilemedi" iletisine döner. */
function ariza(istek: Request, yer: Yer, kod: { durum: number; hata: string }): Response {
  if (!jsonMu(istek)) return yonlendir(`${donusYolu(yer)}#hata`);
  return jsonYanit(kod.durum, { hata: kod.hata });
}

/** Ürün kapalıyken lisans isteği: lisans sayfası yok, form ana sayfadaki Ürünler bölümüne döner. */
function kapali(istek: Request, yer: Yer): Response {
  if (!jsonMu(istek)) return yonlendir(urunlerBolumu(yer.dil));
  return jsonYanit(404, { hata: "kapali" });
}

function yanitla(istek: Request, yer: Yer, sonuc: Sonuc): Response {
  if (!jsonMu(istek)) return yonlendir(`${donusYolu(yer)}#${parca(sonuc)}`);
  const ek = sonuc.durum === "cok-fazla" ? { "retry-after": "60" } : {};
  return jsonYanit(DURUM_KODU[sonuc.durum], sonuc, ek);
}

/** Aynı kaynaktan olmayan tarayıcı gönderimleri reddedilir (Origin başlığı varsa). */
function kaynakUygun(istek: Request): boolean {
  const kaynak = istek.headers.get("origin");
  return kaynak === null || kaynak === new URL(istek.url).origin;
}

export interface UcAyari {
  /** Ürün sayfalarının açık olduğu diller (lisans isteği yalnız onlarda kabul edilir); kapalıyken boş. */
  urunDilleri: readonly Dil[];
  portlar?: IletisimPortlari | undefined;
}

export async function iletisimUcu(istek: Request, env: Env, ayar: UcAyari): Promise<Response> {
  if (istek.method !== "POST") return jsonYanit(405, { hata: "yontem" }, { allow: "POST" });
  if (!kaynakUygun(istek)) return jsonYanit(403, { hata: "kaynak" });
  const anaDil = dilSec(env.ANA_DIL, "tr");
  const ham = await hamAlanlar(istek);
  if (ham === undefined) {
    return ariza(istek, { tur: "iletisim", dil: anaDil }, { durum: 413, hata: "govde-cok-buyuk" });
  }
  const urunAcik = ayar.urunDilleri.includes(dilSec(ham.dil, anaDil));
  const ayrisma = ayristir(ham, anaDil, urunAcik);
  if (ayrisma.tur === "red" && ayrisma.sonuc === "kapali") return kapali(istek, ayrisma.yer);
  const kurulu = ayar.portlar ?? portlariKur(env);
  if (!kurulu) {
    const yer: Yer = { tur: turSec(ham.tur), dil: dilSec(ham.dil, anaDil) };
    return ariza(istek, yer, { durum: 503, hata: "yapilandirilmamis" });
  }
  if (ayrisma.tur === "red") {
    const sonuc: Sonuc =
      ayrisma.sonuc === "honeypot"
        ? { durum: "gonderildi" }
        : { durum: "gecersiz", alanlar: ayrisma.alanlar };
    return yanitla(istek, ayrisma.yer, sonuc);
  }
  const ip = istek.headers.get("cf-connecting-ip") ?? undefined;
  const { girdi } = ayrisma;
  return yanitla(istek, girdi, await iletisimIsle(girdi, ip, kurulu));
}
