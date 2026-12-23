// /urunler.css (derleme zamanında): her ürünün vurgusu paketteki css/urun/<vurgu>.css dosyasından okunur ve
// ürünün sınıfıyla kapsanır. Ürün eklemek için yalnız site.config.json'a satır eklenir.
import type { APIRoute } from "astro";
import { site } from "../lib/site";
import { kapsanmisVurgu } from "../lib/urun-renk";

const dosyalar = import.meta.glob<string>("../../node_modules/@asders/tarz/css/urun/*.css", {
  query: "?raw",
  import: "default",
  eager: true,
});

function vurguCss(vurgu: string): string {
  const css = Object.entries(dosyalar).find(([yol]) => yol.endsWith(`/urun/${vurgu}.css`))?.[1];
  if (css === undefined) throw new Error(`@asders/tarz içinde css/urun/${vurgu}.css yok`);
  return css;
}

export const GET: APIRoute = () =>
  new Response(
    `${site.urunler.map((u) => kapsanmisVurgu(vurguCss(u.vurgu), u.kimlik)).join("\n")}\n`,
    { headers: { "content-type": "text/css; charset=utf-8" } },
  );
