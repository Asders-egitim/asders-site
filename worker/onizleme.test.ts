// Kenar testleri (workerd, ağ yok): önizleme ortamında her yanıt dizin dışıdır; asıl yayında başlık yoktur.
import { describe, expect, it } from "vitest";
import type { Env } from "./env";
import { portlariKur } from "./iletisim/ucu";
import worker from "./index";

const ALAN = "onizleme.asders.net";

const ortam = (onizleme: boolean): Env =>
  ({
    ANA_DIL: "tr",
    ALAN_ADI: onizleme ? ALAN : "asders.net",
    HTTPS_ZORLA: "evet",
    ASSETS: { fetch: async () => new Response("<html></html>") },
    ...(onizleme ? { ONIZLEME: "evet" } : {}),
  }) as unknown as Env;

const iste = (adres: string, onizleme: boolean) =>
  worker.fetch(new Request(adres), ortam(onizleme));

describe("önizleme ortamı", () => {
  it("sayfa, yönlendirme ve sağlık yanıtı noindex, nofollow taşır", async () => {
    for (const yol of ["/tr/", "/", "/saglik", "/robots.txt", "/sitemap.xml"]) {
      const y = await iste(`https://${ALAN}${yol}`, true);
      expect(y.headers.get("x-robots-tag"), yol).toBe("noindex, nofollow");
      expect(y.headers.get("content-security-policy"), yol).toBeTruthy();
    }
  });

  it("robots.txt taramaya izin verir (noindex okunabilsin), site haritası 404", async () => {
    const robots = await iste(`https://${ALAN}/robots.txt`, true);
    expect(await robots.text()).toBe("User-agent: *\nAllow: /\n");
    expect((await iste(`https://${ALAN}/sitemap.xml`, true)).status).toBe(404);
  });

  it("sayfanın robots etiketi tektir ve noindex, nofollow yazar; asıl yayında sayfaya dokunulmaz", async () => {
    const sayfa =
      '<html><head><meta name="robots" content="noindex,follow"><title>x</title></head><body></body></html>';
    const ASSETS = {
      fetch: async () => new Response(sayfa, { headers: { "content-type": "text/html" } }),
    };
    const al = async (onizleme: boolean) => {
      const env = { ...ortam(onizleme), ASSETS } as unknown as Env;
      const adres = `https://${onizleme ? ALAN : "asders.net"}/tr/kunye/`;
      return (await worker.fetch(new Request(adres), env)).text();
    };
    expect((await al(true)).match(/<meta name="robots"[^>]*>/g)).toEqual([
      '<meta name="robots" content="noindex, nofollow">',
    ]);
    expect(await al(false)).toBe(sayfa);
  });

  it("http isteği önizlemenin https adresine gider", async () => {
    const y = await iste(`http://${ALAN}/tr/`, true);
    expect(y.headers.get("location")).toBe(`https://${ALAN}/tr/`);
  });

  it("asıl yayında başlık yok, robots.txt derlemeden gelir", async () => {
    const y = await iste("https://asders.net/robots.txt", false);
    expect(y.headers.has("x-robots-tag")).toBe(false);
    expect(await y.text()).toBe("<html></html>");
  });

  it("robot denetimi önizlemede kendi alan adını ister; gönderen adresi posta alanındandır", async () => {
    const gonderilen: { from: string }[] = [];
    const env = {
      ...ortam(true),
      ENVIRONMENT: "production",
      POSTA_ALANI: "asders.net",
      CONTACT_TO: "ad@example.com",
      TURNSTILE_SECRET_KEY: "gizli",
      CONTACT_EMAIL: { send: async (m: { from: string }) => gonderilen.push(m) },
    } as unknown as Env;
    const dogrulanan = (hostname: string) =>
      portlariKur(env, async () => Response.json({ success: true, hostname }));
    expect(await dogrulanan(ALAN)?.turnstile.dogrula("jeton", undefined)).toBe(true);
    expect(await dogrulanan("asders.net")?.turnstile.dogrula("jeton", undefined)).toBe(false);
    await dogrulanan(ALAN)?.postaci.gonder({ konu: "k", metin: "m", yanitAdresi: undefined });
    expect(gonderilen.map((m) => m.from.split("@"))).toEqual([["iletisim-formu", "asders.net"]]);
  });

  it("form e-postasının konusu önizlemede [Önizleme] ile başlar, asıl yayında başlamaz", async () => {
    for (const onizleme of [true, false]) {
      const giden: { subject: string }[] = [];
      const env = {
        ...ortam(onizleme),
        CONTACT_TO: "ad@example.com",
        TURNSTILE_SECRET_KEY: "gizli",
        CONTACT_EMAIL: { send: async (m: { subject: string }) => giden.push(m) },
      } as unknown as Env;
      await portlariKur(env)?.postaci.gonder({ konu: "K", metin: "M", yanitAdresi: undefined });
      expect(giden[0]?.subject).toBe(onizleme ? "[Önizleme] K" : "K");
    }
  });
});
