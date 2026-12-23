// /tarz-renkler.css (derleme zamanında): tarz sayfasının renk örnekleri. Belirteçler paketin CSS'inden,
// 36 kimlik rengi kimlik.json'dan okunur (CSP satır içi stile izin vermez).
import belirtecCss from "@asders/tarz/css/belirtec.css?raw";
import kimlik from "@asders/tarz/kimlik.json";
import type { APIRoute } from "astro";
import { renkBelirtecleri } from "../lib/tarz-kaynak";

export const GET: APIRoute = () => {
  const belirtecler = renkBelirtecleri(belirtecCss).map(
    ({ ad }) => `.renk--${ad.slice("--as-".length)}{background:var(${ad})}`,
  );
  const kutular = kimlik.renkler.map((renk, i) => `.as-kutu.kimlik--${i + 1}{--kutu-renk:${renk}}`);
  return new Response(`${[...belirtecler, ...kutular].join("\n")}\n`, {
    headers: { "content-type": "text/css; charset=utf-8" },
  });
};
