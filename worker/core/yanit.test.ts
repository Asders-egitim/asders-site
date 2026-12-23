import { describe, expect, it } from "vitest";
import { asilAdres, asilaYonlendir, jsonYanit, yonlendir } from "./yanit";

describe("jsonYanit", () => {
  it("durum, içerik türü ve gövdeyi yazar; önbelleğe almaz", async () => {
    const yanit = jsonYanit(201, { tamam: true });
    expect(yanit.status).toBe(201);
    expect(yanit.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(yanit.headers.get("cache-control")).toBe("no-store");
    expect(await yanit.json()).toEqual({ tamam: true });
  });

  it("ek başlıklar eklenir ve öntanımlıyı ezebilir", () => {
    const yanit = jsonYanit(
      429,
      { hata: "cok-fazla" },
      { "retry-after": "60", "cache-control": "private" },
    );
    expect(yanit.headers.get("retry-after")).toBe("60");
    expect(yanit.headers.get("cache-control")).toBe("private");
  });
});

describe("yonlendir", () => {
  it("öntanımlı 303 ve location başlığı verir", () => {
    const yanit = yonlendir("/tesekkurler/");
    expect(yanit.status).toBe(303);
    expect(yanit.headers.get("location")).toBe("/tesekkurler/");
    expect(yanit.headers.get("cache-control")).toBe("no-store");
    expect(yanit.body).toBeNull();
  });

  it("verilen durum kodunu kullanır", () => {
    expect(yonlendir("/yeni/", 301).status).toBe(301);
  });

  it("mutlak adres ve protokol-göreli adresi reddeder (açık yönlendirme yok)", () => {
    expect(() => yonlendir("https://baska.example/")).toThrow(/göreli/);
    expect(() => yonlendir("//baska.example/")).toThrow(/göreli/);
  });
});

describe("asilAdres", () => {
  const alan = "asders.net";
  it("asıl adreste (https, ön eksiz) yönlendirme yok", () => {
    expect(asilAdres("https://asders.net/tr/", alan, true)).toBeNull();
  });
  it("http isteği https'e gider; yol ve sorgu korunur", () => {
    expect(asilAdres("http://asders.net/tr/iletisim/?konu=x", alan, true)).toBe(
      "https://asders.net/tr/iletisim/?konu=x",
    );
  });
  it("www ön eki kalkar (http ve https)", () => {
    expect(asilAdres("https://www.asders.net/tr/", alan, true)).toBe("https://asders.net/tr/");
    expect(asilAdres("http://WWW.asders.net/", alan, true)).toBe("https://asders.net/");
  });
  it("başka ana makine (önizleme, yerel, benzer ad) yönlendirilmez", () => {
    expect(asilAdres("http://127.0.0.1:8790/tr/", alan, true)).toBeNull();
    expect(asilAdres("https://asders-site.example.workers.dev/tr/", alan, true)).toBeNull();
    expect(asilAdres("http://asders.net.kotu.example/tr/", alan, true)).toBeNull();
    expect(asilAdres("http://xasders.net/", alan, true)).toBeNull();
  });
});

describe("asilAdres, https zorlaması kapalı (yerel)", () => {
  it("http isteği olduğu gibi kalır, www ön eki yine kalkar", () => {
    expect(asilAdres("http://asders.net/saglik", "asders.net", false)).toBeNull();
    expect(asilAdres("http://www.asders.net/tr/", "asders.net", false)).toBe(
      "https://asders.net/tr/",
    );
  });
});

describe("asilaYonlendir", () => {
  it("301 ve asıl adres; başka hedefe izin vermez", () => {
    const y = asilaYonlendir("https://asders.net/tr/", "asders.net");
    expect(y.status).toBe(301);
    expect(y.headers.get("location")).toBe("https://asders.net/tr/");
    expect(() => asilaYonlendir("https://kotu.example/", "asders.net")).toThrow();
    expect(() => asilaYonlendir("https://asders.net.kotu.example/", "asders.net")).toThrow();
  });
});
