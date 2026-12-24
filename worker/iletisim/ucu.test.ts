// Kenar testleri (workerd, ağ yok): POST /api/iletisim. Turnstile ve e-posta sahte; hız sınırı Workers
// Rate Limiting bağlamasının sahtesiyle denenir. JS'siz form gönderimi 303 ile döner.
import { describe, expect, it, vi } from "vitest";
import type { IletisimPortlari } from "../core/iletisim";
import type { Env } from "../env";
import { hizSiniri, postaci, turnstileDogrulayici } from "./adaptorler";
import { iletisimUcu, portlariKur } from "./ucu";

interface Gonderilen {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}

type EnvKismi = { [K in keyof Env]?: Env[K] | undefined };

function ortam(ek: EnvKismi = {}, ayar: { hiz?: boolean } = {}) {
  const posta: Gonderilen[] = [];
  const env = {
    ALAN_ADI: "ornek.example.com",
    ANA_DIL: "tr",
    CONTACT_TO: "alici-adresi-deneme",
    TURNSTILE_SECRET_KEY: "gizli-deneme",
    CONTACT_EMAIL: { send: async (m: Gonderilen) => void posta.push(m) },
    HIZ_SINIRI: { limit: async () => ({ success: ayar.hiz ?? true }) },
    ...ek,
  } as unknown as Env;
  return { env, posta };
}

const turnstileFetch = (basari: boolean) => async () => Response.json({ success: basari });
const formAlanlari = {
  ad: "Ayşe",
  adres: "ayse@example.com",
  mesaj: "Merhaba, bir sorum var.",
  "cf-turnstile-response": "jeton",
  dil: "tr",
};

function form(alanlar: Record<string, string>, baslik: Record<string, string> = {}): Request {
  return new Request("https://ornek.example.com/api/iletisim", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", ...baslik },
    body: new URLSearchParams(alanlar),
  });
}

function json(alanlar: unknown): Request {
  return new Request("https://ornek.example.com/api/iletisim", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": "203.0.113.7" },
    body: JSON.stringify(alanlar),
  });
}

const kur = (env: Env, basari = true) => portlariKur(env, turnstileFetch(basari));
/** Ürün kapalı (bugünkü canlı hâl) ve açık uçlar. */
const uc = (istek: Request, env: Env, portlar?: IletisimPortlari) =>
  iletisimUcu(istek, env, { urunDilleri: [], portlar });
const acikUc = (istek: Request, env: Env, portlar?: IletisimPortlari) =>
  iletisimUcu(istek, env, { urunDilleri: ["tr"], portlar });

describe("geçerli gönderim", () => {
  it("sahte send_email ile gider: alıcı CONTACT_TO, yanıt adresi form e-postası; JSON 200", async () => {
    const { env, posta } = ortam();
    const y = await uc(json(formAlanlari), env, kur(env));
    expect(y.status).toBe(200);
    expect(await y.json()).toEqual({ durum: "gonderildi" });
    expect(posta).toHaveLength(1);
    expect(posta[0]?.to).toBe("alici-adresi-deneme");
    expect(posta[0]?.from).toBe("iletisim-formu@ornek.example.com");
    expect(posta[0]?.replyTo).toBe("ayse@example.com");
    expect(posta[0]?.text).toContain("Merhaba, bir sorum var.");
  });

  it("JS'siz form: 303 ile /<dil>/iletisim/#gonderildi adresine döner", async () => {
    const { env } = ortam();
    const y = await uc(form(formAlanlari), env, kur(env));
    expect(y.status).toBe(303);
    expect(y.headers.get("location")).toBe("/tr/iletisim/#gonderildi");
  });

  it("açılış haberi: mesajsız gider; robot denetimi ve hız sınırı yine geçerlidir", async () => {
    const haber = { ...formAlanlari, konu: "haber", mesaj: "" };
    const { env, posta } = ortam();
    expect((await uc(json(haber), env, kur(env))).status).toBe(200);
    expect(posta[0]?.subject).toBe("Açılış haberi isteği (ASDers Çizelge)");
    expect((await uc(json(haber), env, kur(env, false))).status).toBe(403);
    const dolu = ortam({}, { hiz: false });
    expect((await uc(json(haber), dolu.env, kur(dolu.env))).status).toBe(429);
    expect([posta.length, dolu.posta.length]).toEqual([1, 0]);
    // Konusuz boş mesaj eskisi gibi geri çevrilir.
    const y = await uc(json({ ...formAlanlari, mesaj: "" }), env, kur(env));
    expect(y.status).toBe(422);
    expect(await y.json()).toEqual({ durum: "gecersiz", alanlar: ["mesaj"] });
  });

  it("bilinmeyen dil ana dile (ANA_DIL) düşer", async () => {
    const { env } = ortam();
    const y = await uc(form({ ...formAlanlari, dil: "fr" }), env, kur(env));
    expect(y.headers.get("location")).toBe("/tr/iletisim/#gonderildi");
  });
});

describe("İngilizce ve Almanca sayfanın formu", () => {
  it("betiksiz gönderim o dildeki sayfaya döner; konu Türkçedir ve dili belirtir", async () => {
    for (const [dil, sayfa, im] of [
      ["en", "/en/contact/", "[EN]"],
      ["de", "/de/kontakt/", "[DE]"],
    ] as const) {
      const { env, posta } = ortam();
      const y = await acikUc(form({ ...formAlanlari, konu: "", dil }), env, kur(env));
      expect(y.headers.get("location")).toBe(`${sayfa}#gonderildi`);
      expect(posta[0]?.subject).toBe(`İletişim formu (ASDers) ${im}`);
      const eksik = await uc(form({ ...formAlanlari, mesaj: "", dil }), env, kur(env));
      expect(eksik.headers.get("location")).toBe(`${sayfa}#gecersiz-mesaj`);
    }
  });

  it("ürün o dilde açıkken lisans isteği: konu Türkçe ve dil işaretli, o dilin Lisans sayfasına döner", async () => {
    for (const [dil, sayfa, ad] of [
      ["en", "/en/cizelge/licence/", "İngilizce"],
      ["de", "/de/cizelge/lizenz/", "Almanca"],
    ] as const) {
      const { env, posta } = ortam();
      const alanlar = {
        ...formAlanlari,
        tur: "lisans",
        kurum: "Test",
        eposta: "ad@example.com",
        dil,
      };
      const ayar = { urunDilleri: ["tr", "en", "de"] as const, portlar: kur(env) };
      const y = await iletisimUcu(form(alanlar), env, ayar);
      expect(y.headers.get("location")).toBe(`${sayfa}#gonderildi`);
      expect(posta[0]?.subject).toBe(`Lisans isteği (ASDers Çizelge) [${dil.toUpperCase()}]`);
      expect(posta[0]?.text).toContain(`Sayfanın dili: ${ad}`);
      const eksik = await iletisimUcu(form({ ...alanlar, kurum: "" }), env, ayar);
      expect(eksik.headers.get("location")).toBe(`${sayfa}#gecersiz-kurum`);
      expect(posta).toHaveLength(1);
    }
  });

  it("ürün o dilde açık değilken lisans isteği kabul edilmez", async () => {
    const { env, posta } = ortam();
    const y = await acikUc(form({ ...formAlanlari, tur: "lisans", dil: "de" }), env, kur(env));
    expect(y.headers.get("location")).toBe("/de/#urunler");
    expect(posta).toEqual([]);
  });
});

describe("reddedilenler", () => {
  it("Turnstile geçersiz: 403, e-posta yok; formda #dogrulama-hatasi", async () => {
    const { env, posta } = ortam();
    const y = await uc(json(formAlanlari), env, kur(env, false));
    expect(y.status).toBe(403);
    expect(posta).toHaveLength(0);
    const f = await uc(form(formAlanlari), env, kur(env, false));
    expect(f.headers.get("location")).toBe("/tr/iletisim/#dogrulama-hatasi");
  });

  it("honeypot dolu: bota başarılı görünür ama e-posta gönderilmez", async () => {
    const { env, posta } = ortam();
    const y = await uc(json({ ...formAlanlari, website: "https://spam.example" }), env, kur(env));
    expect(y.status).toBe(200);
    expect(await y.json()).toEqual({ durum: "gonderildi" });
    expect(posta).toHaveLength(0);
  });

  it("hız sınırı aşımı (Workers Rate Limiting bağlaması): 429 ve Retry-After; e-posta yok", async () => {
    const { env, posta } = ortam({}, { hiz: false });
    const y = await uc(json(formAlanlari), env, kur(env));
    expect(y.status).toBe(429);
    expect(y.headers.get("retry-after")).toBe("60");
    expect(await y.json()).toEqual({ durum: "cok-fazla" });
    expect(posta).toHaveLength(0);
  });

  it("CONTACT_TO yoksa 503 (yapılandırılmamış); hiçbir şey gönderilmez", async () => {
    const { env, posta } = ortam({ CONTACT_TO: undefined });
    const y = await uc(json(formAlanlari), env);
    expect(y.status).toBe(503);
    expect(await y.json()).toEqual({ hata: "yapilandirilmamis" });
    expect(posta).toHaveLength(0);
  });

  it("sırlar yokken form gönderimi ham JSON değil, sayfadaki hata iletisine döner", async () => {
    const { env } = ortam({ CONTACT_TO: undefined });
    const y = await uc(form(formAlanlari), env);
    expect(y.status).toBe(303);
    expect(y.headers.get("location")).toBe("/tr/iletisim/#hata");
  });

  it("form: geçersiz girdi ilk hatalı alanın iletisine döner", async () => {
    const { env } = ortam();
    const y = await uc(form({ ...formAlanlari, adres: "" }), env, kur(env));
    expect(y.headers.get("location")).toBe("/tr/iletisim/#gecersiz-iletisim-bos");
  });

  it("Turnstile gizli anahtarı yoksa da 503", async () => {
    const { env } = ortam({ TURNSTILE_SECRET_KEY: undefined });
    expect((await uc(json(formAlanlari), env)).status).toBe(503);
  });

  it("geçersiz alanlar: 422 ve alan adları", async () => {
    const { env } = ortam();
    const y = await uc(json({ ...formAlanlari, mesaj: "" }), env, kur(env));
    expect(y.status).toBe(422);
    expect(await y.json()).toEqual({ durum: "gecersiz", alanlar: ["mesaj"] });
  });

  it("çok büyük form gönderimi ham JSON değil, sayfadaki hata iletisine döner", async () => {
    const { env } = ortam();
    const y = await uc(form({ ...formAlanlari, mesaj: "x".repeat(30_000) }), env, kur(env));
    expect(y.headers.get("location")).toBe("/tr/iletisim/#hata");
  });

  it("bildirilen boyut sınırı aşıyorsa gövde okunmadan 413", async () => {
    const { env } = ortam();
    const istek = json(formAlanlari);
    istek.headers.set("content-length", "900000");
    expect((await uc(istek, env, kur(env))).status).toBe(413);
  });

  it("e-posta gönderimi patlarsa 502; günlükte adım ve neden var, kişisel veri yok", async () => {
    const hata = Object.assign(new Error("ayse@example.com reddedildi"), {
      code: "E_SENDER_NOT_VERIFIED",
    });
    const { env } = ortam({
      CONTACT_EMAIL: { send: async () => Promise.reject(hata) } as unknown as SendEmail,
    });
    const kayit = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await uc(json(formAlanlari), env, kur(env))).status).toBe(502);
    expect(kayit.mock.calls).toEqual([
      ["iletisim: e-posta başarısız (Error, E_SENDER_NOT_VERIFIED)"],
    ]);
    kayit.mockRestore();
  });

  it("GET 405 (Allow: POST); başka kaynaktan POST 403; çok büyük gövde 413; bozuk JSON 422", async () => {
    const { env } = ortam();
    const portlar = kur(env);
    const get = await uc(new Request("https://ornek.example.com/api/iletisim"), env, portlar);
    expect(get.status).toBe(405);
    expect(get.headers.get("allow")).toBe("POST");
    const yabanci = await uc(form(formAlanlari, { origin: "https://kotu.example" }), env, portlar);
    expect(yabanci.status).toBe(403);
    const buyuk = await uc(json({ ...formAlanlari, mesaj: "x".repeat(30_000) }), env, portlar);
    expect(buyuk.status).toBe(413);
    const bozuk = new Request("https://ornek.example.com/api/iletisim", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{bozuk",
    });
    expect((await uc(bozuk, env, portlar)).status).toBe(422);
  });

  it("aynı kaynaktan (Origin eşit) gönderim kabul edilir; IP hız anahtarına girer", async () => {
    const sorulan: string[] = [];
    const { env } = ortam({
      HIZ_SINIRI: {
        limit: async (s: { key: string }) => {
          sorulan.push(s.key);
          return { success: true };
        },
      } as unknown as RateLimit,
    });
    const y = await uc(json(formAlanlari), env, kur(env));
    expect(y.status).toBe(200);
    expect(sorulan).toEqual(["iletisim:203.0.113.7"]);
    const ayni = await uc(
      form(formAlanlari, { origin: "https://ornek.example.com" }),
      env,
      kur(env),
    );
    expect(ayni.status).toBe(303);
  });
});

describe("ürün kapalıyken lisans isteği", () => {
  const istek = {
    tur: "lisans",
    ad: "Ayşe",
    kurum: "Örnek Kurs",
    eposta: "ayse@example.com",
    "cf-turnstile-response": "jeton",
  };

  it("hiçbir şey gönderilmez, Turnstile'a gidilmez; JSON 404, form Ürünler bölümüne döner", async () => {
    const { env, posta } = ortam();
    let soruldu = 0;
    const portlar = portlariKur(env, async () => {
      soruldu += 1;
      return Response.json({ success: true });
    });
    const y = await uc(json(istek), env, portlar);
    expect(y.status).toBe(404);
    expect(await y.json()).toEqual({ hata: "kapali" });
    const f = await uc(form(istek), env, portlar);
    expect(f.status).toBe(303);
    expect(f.headers.get("location")).toBe("/tr/#urunler");
    expect(posta).toHaveLength(0);
    expect(soruldu).toBe(0);
  });

  it("sırlar yokken de 503 değil, aynı ret", async () => {
    const { env } = ortam({ CONTACT_TO: undefined });
    expect((await uc(json(istek), env)).status).toBe(404);
  });
});

describe("ürün açıkken lisans isteği ve form dönüşleri", () => {
  const istek = {
    tur: "lisans",
    ad: "Ayşe",
    kurum: "Örnek Kurs",
    eposta: "ayse@example.com",
    "cf-turnstile-response": "jeton",
  };
  const iletisim = { ...formAlanlari, konu: "baska" };

  it("gider ve /tr/cizelge/lisans/ sayfasına döner", async () => {
    const { env, posta } = ortam();
    const y = await acikUc(form(istek), env, kur(env));
    expect(y.headers.get("location")).toBe("/tr/cizelge/lisans/#gonderildi");
    expect(posta[0]?.subject).toBe("Lisans isteği (ASDers Çizelge)");
  });

  it("lisans formunun alanları e-postaya uçtan uca taşınır", async () => {
    const { env, posta } = ortam();
    const alanlar = {
      ...istek,
      telefon: "0532 000 00 00",
      ogretmen: "12",
      mesaj: "İki bilgisayar.",
    };
    const y = await acikUc(form(alanlar), env, kur(env));
    expect(y.headers.get("location")).toBe("/tr/cizelge/lisans/#gonderildi");
    expect(posta[0]?.subject).toBe("Lisans isteği (ASDers Çizelge, 12 öğretmen)");
    expect(posta[0]?.text).toContain("Kurum: Örnek Kurs");
    expect(posta[0]?.text).toContain("Telefon: 0532 000 00 00");
    expect(posta[0]?.text).toContain("İki bilgisayar.");
  });

  it("iletişim formunun konusu ve iki ek sorusu e-postaya uçtan uca taşınır", async () => {
    const { env, posta } = ortam();
    const alanlar = { ...formAlanlari, konu: "takildim", nerede: "linux", ekran: "Lisans gerekli" };
    const y = await acikUc(json(alanlar), env, kur(env));
    expect(y.status).toBe(200);
    expect(posta[0]?.subject).toBe("İletişim formu (ASDers: Kullanırken takıldım, Linux'ta)");
    expect(posta[0]?.text).toContain("Ekranda yazan: Lisans gerekli");
  });

  it("hata kodları formun kendi sayfasındaki iletinin kimliğine dönüşür", async () => {
    const { env } = ortam();
    const lisans = await acikUc(form({ ...istek, telefon: "12" }), env, kur(env));
    expect(lisans.headers.get("location")).toBe("/tr/cizelge/lisans/#gecersiz-telefon");
    const konusuz = await acikUc(form({ ...iletisim, konu: "" }), env, kur(env));
    expect(konusuz.headers.get("location")).toBe("/tr/iletisim/#gecersiz-konu");
  });

  it("sırlar yokken ve gövde büyükken form gönderimi sayfadaki hata iletisine döner", async () => {
    const { env } = ortam({ CONTACT_TO: undefined });
    const y = await acikUc(form(istek), env);
    expect(y.headers.get("location")).toBe("/tr/cizelge/lisans/#hata");
    const buyuk = await acikUc(form({ ...istek, not: "x".repeat(30_000) }), env);
    expect(buyuk.headers.get("location")).toBe("/tr/iletisim/#hata");
  });
});

describe("adaptörler", () => {
  it("Turnstile adaptörü siteverify'a secret, response ve remoteip gönderir", async () => {
    let govde = "";
    let adres = "";
    const dogrulayici = turnstileDogrulayici("S", async (g, s) => {
      adres = g;
      govde = String(s.body);
      return Response.json({ success: true });
    });
    expect(await dogrulayici.dogrula("J", "198.51.100.1")).toBe(true);
    expect(adres).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    expect(govde).toContain("secret=S");
    expect(govde).toContain("response=J");
    expect(govde).toContain("remoteip=198.51.100.1");
  });

  it("Turnstile: success false false döner; remoteip yoksa gönderilmez", async () => {
    expect(await turnstileDogrulayici("S", turnstileFetch(false)).dogrula("J", undefined)).toBe(
      false,
    );
    let govde = "";
    const kaydedici = turnstileDogrulayici("S", async (_g, s) => {
      govde = String(s.body);
      return Response.json({ success: true });
    });
    await kaydedici.dogrula("J", undefined);
    expect(govde).not.toContain("remoteip");
  });

  it("Turnstile hatası günlüğe nedeniyle yazılır (HTTP durumu ya da hata adı)", async () => {
    const kayit = vi.spyOn(console, "error").mockImplementation(() => {});
    const bozuk = turnstileDogrulayici("S", async () => new Response("x", { status: 500 }));
    await expect(bozuk.dogrula("J", "198.51.100.1")).rejects.toThrow(/siteverify 500/);
    const kopuk = turnstileDogrulayici("S", async () => Promise.reject(new TypeError("ağ yok")));
    await expect(kopuk.dogrula("J", undefined)).rejects.toThrow(TypeError);
    expect(kayit.mock.calls).toEqual([
      ["iletisim: turnstile başarısız (Error, siteverify 500)"],
      ["iletisim: turnstile başarısız (TypeError)"],
    ]);
    kayit.mockRestore();
  });

  it("canlıda Turnstile başka alan adında çözülmüş belirteci kabul etmez", async () => {
    const yanitla = (hostname: string) => async () => Response.json({ success: true, hostname });
    const { env } = ortam({ ENVIRONMENT: "production" });
    const baska = portlariKur(env, yanitla("baska.example"));
    expect((await uc(json(formAlanlari), env, baska)).status).toBe(403);
    const bizim = portlariKur(env, yanitla("ornek.example.com"));
    expect((await uc(json(formAlanlari), env, bizim)).status).toBe(200);
  });

  it("postaci yanıt adresi yoksa replyTo yazmaz; hizSiniri bağlamanın sonucunu döndürür", async () => {
    const giden: Gonderilen[] = [];
    const baglama = { send: async (m: Gonderilen) => void giden.push(m) };
    await postaci({ baglama, kime: "k", alanAdi: "a.example.com" }).gonder({
      konu: "K",
      metin: "M",
      yanitAdresi: undefined,
    });
    expect(giden[0]).toEqual({
      from: "iletisim-formu@a.example.com",
      to: "k",
      subject: "K",
      text: "M",
    });
    const sinir = hizSiniri({ limit: async () => ({ success: false }) });
    expect(await sinir.izinVer("x")).toBe(false);
  });

  it("portlariKur yapılandırma eksikse undefined döner", () => {
    const { env } = ortam({ CONTACT_TO: "" });
    const portlar: IletisimPortlari | undefined = portlariKur(env);
    expect(portlar).toBeUndefined();
  });
});
