// Worker'ın ürün bayrağı site.config.json ile aynıdır (yayında `--define` verilmez): kapalıyken ürünün alt sayfası
// Ürünler bölümüne yönlenir, açıkken varlıklardan gelir. Elle yayın, kabukta kalmış bir değişkenle derlenmiş
// siteyi bu ayardan ayıramaz; derleme betiği de aynı ayarı kullanır (scripts/derle.ts).
import { describe, expect, it } from "vitest";
import yapilandirma from "../site.config.json";
import type { Env } from "./env";
import worker from "./index";

const env = {
  ANA_DIL: "tr",
  ALAN_ADI: "asders.net",
  HTTPS_ZORLA: "evet",
  ASSETS: { fetch: async () => new Response("varlik") },
} as unknown as Env;

describe("ürün bayrağı", () => {
  it("Worker site.config.json'daki cizelgeAcik değerine göre davranır", async () => {
    const yanit = await worker.fetch(new Request("https://asders.net/tr/cizelge/lisans/"), env);
    expect(yanit.status).toBe(yapilandirma.cizelgeAcik ? 200 : 302);
    expect(yanit.headers.get("location")).toBe(yapilandirma.cizelgeAcik ? null : "/tr/#urunler");
  });
});
