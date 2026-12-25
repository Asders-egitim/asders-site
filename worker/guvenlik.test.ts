// Kenar testleri (workerd, ağ yok): güvenlik başlıkları ve CSP, statik varlıklar dahil.
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import type { Dil } from "./core/iletisim";
import type { Env } from "./env";
import { CSP, guvenlikBasliklari } from "./guvenlik";
import worker from "./index";
import { yonlendirici } from "./yonlendirici";

const GEREKLI = [
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
];

function sahteVarlik(yanit: Response): Env {
  return { ASSETS: { fetch: async () => yanit } } as unknown as Env;
}

describe("guvenlikBasliklari", () => {
  it("frame-ancestors none, HSTS, nosniff, Referrer-Policy ve Permissions-Policy yazar", () => {
    const y = guvenlikBasliklari(new Response("x"));
    for (const ad of GEREKLI) expect(y.headers.get(ad), ad).toBeTruthy();
    expect(y.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
    expect(y.headers.get("strict-transport-security")).toMatch(/max-age=\d+/);
    expect(y.headers.get("x-content-type-options")).toBe("nosniff");
    expect(y.headers.get("cross-origin-resource-policy")).toBe("same-origin");
  });

  it("CSP: yalnız Turnstile alanı izinli; ölçüm, satır içi script/stil ve eval yok", () => {
    expect(CSP).toContain("script-src 'self' https://challenges.cloudflare.com;");
    expect(CSP).toContain("frame-src https://challenges.cloudflare.com");
    expect(CSP).toContain("connect-src 'self' https://challenges.cloudflare.com;");
    expect(CSP).not.toContain("cloudflareinsights");
    expect(CSP).not.toMatch(/unsafe-inline|unsafe-eval/);
    expect(CSP).toContain("default-src 'none'");
    expect(CSP).toContain("object-src 'none'");
    expect(CSP).toContain("form-action 'self'");
  });

  it("Set-Cookie başlığı atılır; gövde, durum ve diğer başlıklar korunur", async () => {
    const kaynak = new Response("govde", {
      status: 201,
      headers: { "set-cookie": "a=1", "x-ozel": "evet" },
    });
    const y = guvenlikBasliklari(kaynak);
    expect(y.headers.has("set-cookie")).toBe(false);
    expect(y.status).toBe(201);
    expect(y.headers.get("x-ozel")).toBe("evet");
    expect(await y.text()).toBe("govde");
  });

  it("yönlendirme yanıtlarında da başlıklar yazılır", () => {
    const y = guvenlikBasliklari(new Response(null, { status: 303, headers: { location: "/x/" } }));
    expect(y.status).toBe(303);
    expect(y.headers.get("location")).toBe("/x/");
    expect(y.headers.get("content-security-policy")).toBeTruthy();
  });
});

describe("Worker yanıtları", () => {
  it("statik varlık (HTML) yanıtı da başlıklarla çıkar ve çerez yazmaz", async () => {
    const varlik = new Response("<html></html>", {
      headers: { "content-type": "text/html", "set-cookie": "oturum=1" },
    });
    const y = await worker.fetch(new Request("https://ornek.example.com/tr/"), sahteVarlik(varlik));
    for (const ad of GEREKLI) expect(y.headers.get(ad), ad).toBeTruthy();
    expect(y.headers.has("set-cookie")).toBe(false);
  });

  it("kök adres dil başlığı yokken ana dile 302 ile yönlenir ve başlıklıdır", async () => {
    const ortam = { ANA_DIL: "tr" } as unknown as Env;
    const y = await worker.fetch(new Request("https://ornek.example.com/"), ortam);
    expect(y.status).toBe(302);
    expect(y.headers.get("location")).toBe("/tr/");
    expect(y.headers.get("content-security-policy")).toBeTruthy();
  });

  it("404 varlık yanıtı da başlıklıdır", async () => {
    const y = await worker.fetch(
      new Request("https://ornek.example.com/yok/"),
      sahteVarlik(new Response("yok", { status: 404 })),
    );
    expect(y.status).toBe(404);
    expect(y.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
  });

  it("gerçek ASSETS bağlamasından gelen varlık (robots.txt) başlıklıdır; çerez yok", async () => {
    const y = await worker.fetch(new Request("https://ornek.example.com/robots.txt"), env);
    expect(y.status).toBe(200);
    for (const ad of GEREKLI) expect(y.headers.get(ad), ad).toBeTruthy();
    expect(y.headers.has("set-cookie")).toBe(false);
  });

  it("/favicon.ico vardır (404 değil) ve başlıklıdır", async () => {
    const y = await worker.fetch(new Request("https://ornek.example.com/favicon.ico"), env);
    expect(y.status).toBe(200);
    for (const ad of GEREKLI) expect(y.headers.get(ad), ad).toBeTruthy();
  });

  it("/saglik JSON döner ve başlıklıdır (gerçek çalışma zamanı)", async () => {
    const y = await worker.fetch(new Request("https://ornek.example.com/saglik"), env);
    expect(y.status).toBe(200);
    expect(await y.json()).toEqual({ durum: "tamam" });
    expect(y.headers.get("x-content-type-options")).toBe("nosniff");
    expect(y.headers.has("set-cookie")).toBe(false);
  });
});

describe("asıl adres", () => {
  const ortam = { ANA_DIL: "tr", ALAN_ADI: "asders.net", HTTPS_ZORLA: "evet" } as unknown as Env;
  it("http isteği https'e, www isteği ön eksiz adrese 301 ile gider; başlıklar yazılır", async () => {
    const http = await worker.fetch(new Request("http://asders.net/tr/iletisim/"), ortam);
    expect(http.status).toBe(301);
    expect(http.headers.get("location")).toBe("https://asders.net/tr/iletisim/");
    expect(http.headers.get("strict-transport-security")).toBeTruthy();
    const www = await worker.fetch(new Request("https://www.asders.net/"), ortam);
    expect(www.status).toBe(301);
    expect(www.headers.get("location")).toBe("https://asders.net/");
  });
  it("asıl adresteki kök istek tarayıcının diline geçici gider; önbellek dile bakar, çerez yok", async () => {
    for (const [baslik, hedef] of [
      [undefined, "/tr/"],
      ["en-US,en;q=0.9,tr;q=0.4", "/tr/"],
      ["de-AT,de;q=0.9,en;q=0.8", "/de/"],
      ["fr-FR,fr;q=0.9", "/en/"],
    ] as const) {
      const y = await worker.fetch(
        new Request(
          "https://asders.net/",
          baslik ? { headers: { "accept-language": baslik } } : {},
        ),
        ortam,
      );
      expect(y.status).toBe(302);
      expect(y.headers.get("location"), baslik).toBe(hedef);
      expect(y.headers.get("vary")).toBe("Accept-Language");
      expect(y.headers.get("cache-control")).toBe("no-store");
      expect(y.headers.has("set-cookie")).toBe(false);
    }
  });
});

describe("ürün kapalıyken ürün adresleri", () => {
  const ortam = () => sahteVarlik(new Response("yok", { status: 404 }));
  const iste = (yol: string, urunDilleri: readonly Dil[]) =>
    yonlendirici(
      new Request(`https://ornek.example.com${yol}`),
      { ...ortam(), ANA_DIL: "tr" },
      urunDilleri,
    );

  it("404 yerine geçici olarak ana sayfadaki Ürünler bölümüne gider", async () => {
    for (const yol of ["/tr/cizelge/yardim/", "/tr/cizelge/lisans/", "/tr/rehber/bir-yazi/"]) {
      const y = await iste(yol, []);
      expect(y.status, yol).toBe(302);
      expect(y.headers.get("location")).toBe("/tr/#urunler");
    }
  });

  it("ürünün o dilde sayfası yokken o dilin Ürünler bölümüne gider; bilinmeyen dil ana dile", async () => {
    for (const [yol, hedef] of [
      ["/en/cizelge/features/", "/en/#urunler"],
      ["/de/rehber/", "/de/#urunler"],
      ["/fr/cizelge/x/", "/tr/#urunler"],
    ] as const) {
      const y = await iste(yol, yol.startsWith("/fr") ? [] : ["tr"]);
      expect(y.status, yol).toBe(302);
      expect(y.headers.get("location")).toBe(hedef);
    }
  });

  it("açıkken adres statik varlıklara gider; tanıtım sayfası ve başka adresler iki hâlde de öyle", async () => {
    expect((await iste("/tr/cizelge/lisans/", ["tr"])).status).toBe(404);
    expect((await iste("/tr/cizelge/", [])).status).toBe(404);
    expect((await iste("/tr/yok/", [])).status).toBe(404);
  });
});
