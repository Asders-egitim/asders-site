// Worker bağlama noktası (tek yer): istekleri yönlendirir, geri kalanını statik varlıklara verir ve
// HER yanıta güvenlik başlıklarını (CSP dahil) uygular. Saf mantık worker/core/ altındadır.
import { asilAdres, asilaYonlendir, jsonYanit, yonlendir } from "./core/yanit";
import type { Env } from "./env";
import { guvenlikBasliklari } from "./guvenlik";
import { iletisimUcu } from "./iletisim/ucu";

export type { Env } from "./env";

async function yonlendirici(istek: Request, env: Env): Promise<Response> {
  // http ile ya da www ön ekiyle gelen istek asıl adrese (https, ön eksiz) gider.
  const asil = asilAdres(istek.url, env.ALAN_ADI, env.HTTPS_ZORLA === "evet");
  if (asil !== null) return asilaYonlendir(asil, env.ALAN_ADI);
  const yol = new URL(istek.url).pathname;
  // Kök adres ana dile gider; sayfalar /<dil>/ altındadır.
  if (yol === "/") return yonlendir(`/${env.ANA_DIL}/`, 301);
  if (yol === "/saglik") return jsonYanit(200, { durum: "tamam" });
  if (yol === "/api/iletisim") return iletisimUcu(istek, env);
  return env.ASSETS.fetch(istek);
}

export default {
  async fetch(istek: Request, env: Env): Promise<Response> {
    return guvenlikBasliklari(await yonlendirici(istek, env));
  },
} satisfies ExportedHandler<Env>;
