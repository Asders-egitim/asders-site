// Telefondaki PDF önizlemesi: asıl örneğin haftasından salt okunur beslenir. Canlı bölgesi yoktur; neyin
// değiştiğini asıl örnek duyurur.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { type GunProgrami, ogretmenProgrami } from "./cekirdek/program";
import type { Durum } from "./cekirdek/tipler";
import { TELEFON_OGRETMENI } from "./cekirdek/veri";

/** `null`: hafta henüz dizilmedi. */
export type HaftaIzleyici = (durum: Durum | null) => void;

function yazili<K extends keyof HTMLElementTagNameMap>(
  ad: K,
  metin: string,
): HTMLElementTagNameMap[K] {
  return Object.assign(document.createElement(ad), { textContent: metin });
}

/** Bir günün satırı; sunucu (ana/Telefon.astro) aynı yapıyı çizer. */
function gunSatiri({ gun, dersler }: GunProgrami): HTMLLIElement {
  const satir = document.createElement("li");
  const liste = document.createElement("ul");
  for (const { saat, sinif } of dersler) {
    const ders = document.createElement("li");
    ders.dataset.renk = `${sinif.renk}`;
    const yer = Object.assign(document.createElement("span"), { className: "telefon-sinif" });
    yer.replaceChildren(
      yazili("b", sinif.ad),
      document.createTextNode(` ${demoTr.telefon.derslik(sinif.derslik)}`),
    );
    ders.replaceChildren(yazili("span", demoTr.telefon.saatler(saat)), yer);
    liste.appendChild(ders);
  }
  satir.replaceChildren(yazili("p", demoTr.gunler[gun] ?? ""), liste);
  return satir;
}

export function telefonaYaz(kok: HTMLElement): HaftaIzleyici {
  const bos = kok.querySelector<HTMLElement>("[data-bos]");
  const gunler = kok.querySelector<HTMLElement>("[data-gunler]");
  const dersYok = kok.querySelector<HTMLElement>("[data-ders-yok]");
  kok.setAttribute("data-hazir", "");
  return (durum) => {
    if (bos && gunler && dersYok) {
      bos.hidden = durum !== null;
      gunler.hidden = durum === null;
      const program = durum ? ogretmenProgrami(durum, TELEFON_OGRETMENI) : [];
      gunler.replaceChildren(...program.map(gunSatiri));
      dersYok.textContent = durum ? demoTr.telefon.dersYok(program.map(({ gun }) => gun)) : "";
      dersYok.hidden = dersYok.textContent === "";
    }
  };
}
