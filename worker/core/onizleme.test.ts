import { describe, expect, it } from "vitest";
import { dizinDisi, onizlemeDosyasi } from "./onizleme";

describe("önizleme ortamı", () => {
  it("robots.txt taramaya izin verir, site haritası yok, öbür yollar derlemeden gelir", async () => {
    const robots = onizlemeDosyasi("/robots.txt");
    expect(await robots?.text()).toBe("User-agent: *\nAllow: /\n");
    expect(onizlemeDosyasi("/sitemap.xml")?.status).toBe(404);
    expect(onizlemeDosyasi("/tr/")).toBeNull();
  });

  it("yanıtın durumu ve başlıkları korunur, dizin dışı başlığı eklenir", () => {
    const y = dizinDisi(new Response(null, { status: 302, headers: { location: "/tr/" } }));
    expect(y.status).toBe(302);
    expect(y.headers.get("location")).toBe("/tr/");
    expect(y.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
});
