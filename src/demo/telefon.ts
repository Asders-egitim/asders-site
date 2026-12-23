// Telefondaki PDF önizlemesi: asıl örneğin haftasından salt okunur beslenir. Canlı bölgesi yoktur; neyin
// değiştiğini asıl örnek duyurur.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { ogretmenProgrami } from "./cekirdek/program";
import type { Durum } from "./cekirdek/tipler";
import { telefonOgretmeni } from "./cekirdek/veri";

/** `null`: hafta henüz dizilmedi. */
export type HaftaIzleyici = (durum: Durum | null) => void;

function yazili<K extends keyof HTMLElementTagNameMap>(
  ad: K,
  metin: string,
): HTMLElementTagNameMap[K] {
  const oge = document.createElement(ad);
  oge.textContent = metin;
  return oge;
}

/** Bir günün satırı; sunucu (ana/Telefon.astro) aynı yapıyı çizer. */
function gunSatiri({ gun, bloklar }: ReturnType<typeof ogretmenProgrami>[number]): HTMLLIElement {
  const satir = document.createElement("li");
  const liste = document.createElement("ul");
  for (const { bas, son } of bloklar) {
    const blok = document.createElement("li");
    blok.dataset.saat = `${bas}-${son}`;
    blok.appendChild(yazili("span", demoTr.telefon.saatler(bas, son)));
    blok.appendChild(yazili("b", demoTr.telefon.sinif));
    liste.appendChild(blok);
  }
  satir.appendChild(yazili("p", demoTr.gunler[gun] ?? ""));
  satir.appendChild(liste);
  return satir;
}

export function telefonaYaz(kok: HTMLElement): HaftaIzleyici {
  const bos = kok.querySelector<HTMLElement>("[data-bos]");
  const dolu = kok.querySelector<HTMLElement>("[data-dolu]");
  const gunler = kok.querySelector<HTMLElement>("[data-gunler]");
  kok.setAttribute("data-hazir", "");
  return (durum) => {
    if (!bos || !dolu || !gunler) {
      return;
    }
    bos.hidden = durum !== null;
    dolu.hidden = durum === null;
    gunler.textContent = "";
    for (const gun of durum ? ogretmenProgrami(durum, telefonOgretmeni) : []) {
      gunler.appendChild(gunSatiri(gun));
    }
  };
}
