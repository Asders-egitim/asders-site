// Derlemede (statik sayfalar da buradan geçer) okunan yazıya bölünmezlik kurallarını uygular (lib/yazim.ts).
import { defineMiddleware } from "astro:middleware";
import { htmlYazimi } from "./lib/yazim";

export const onRequest = defineMiddleware(async (_baglam, sonraki) => {
  const yanit = await sonraki();
  if (!yanit.headers.get("content-type")?.startsWith("text/html")) return yanit;
  return new Response(htmlYazimi(await yanit.text()), yanit);
});
