// Küçük görünüşler ve telefondaki öğretmen haftası: çekirdeğin yayınını yazar, kendileri bir şey değiştirmez.
// Gözler kalıcıdır; yalnız yazıları ve renkleri değişir. Canlı bölgeleri yoktur: ne olduğunu çekirdek duyurur.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { aynaGozleri, YARIM_HAFTA, type Yayin, yarimBasi } from "./ayna-cizim";
import { ogretmenBul, ogretmenProgrami } from "./cekirdek/program";
import { yaz } from "./sahne";

/** Bir küçük ızgara: ekran ve tablet yarım haftayı, telefon tek günü gösterir. */
function izgarayaYaz(kok: HTMLElement, { hafta, gun, elde }: Yayin): void {
  const tek = kok.dataset.aynaGun === "1";
  const ilkGun = tek ? gun : yarimBasi(gun);
  const gozler = aynaGozleri(hafta, ilkGun, tek ? 1 : YARIM_HAFTA);
  for (const [i, oge] of kok.querySelectorAll<HTMLElement>("[data-ayna-goz]").entries()) {
    const goz = gozler[i];
    oge.toggleAttribute("data-ortulu", goz?.ortulu === true);
    oge.toggleAttribute("data-elde", goz?.ders !== undefined && goz.ders.id === elde);
    oge.dataset.renk = `${goz?.ders?.ogretmen.renk ?? ""}`;
    oge.dataset.ders = goz?.ders?.id ?? "";
    yaz(oge, goz?.ders?.ogretmen.soyad ?? "");
  }
  for (const [i, oge] of kok.querySelectorAll("[data-ayna-gunu]").entries()) {
    yaz(oge, demoTr.gunler[ilkGun + i] ?? "");
  }
}

/** Öğretmenin haftası; sunucu (components/sahne/Hafta.astro) aynı yapıyı çizer. */
function haftayaYaz(kok: HTMLElement, { hafta, ogretmen, elde }: Yayin): void {
  const kisi = ogretmenBul(hafta, ogretmen);
  kok.dataset.renk = `${kisi.renk}`;
  for (const [secici, metin] of [
    ["[data-kod]", kisi.kod],
    ["[data-ad]", kisi.ad],
    ["[data-brans]", demoTr.telefon.brans(kisi.brans)],
  ] as const) {
    const oge = kok.querySelector(secici);
    if (oge) {
      yaz(oge, metin);
    }
  }
  const gunler = ogretmenProgrami(hafta, ogretmen);
  for (const [i, satir] of kok.querySelectorAll<HTMLElement>("[data-hafta-gunu]").entries()) {
    const gun = gunler[i];
    satir.toggleAttribute("data-kapali", gun?.kapali === true);
    satir.replaceChildren(
      ...(gun?.dersler ?? []).map(({ id, saat, sinif }) => {
        const ders = document.createElement("span");
        ders.dataset.ders = id;
        ders.toggleAttribute("data-elde", id === elde);
        ders.textContent = demoTr.telefon.ders(saat, sinif.ad);
        return ders;
      }),
    );
    if (gun?.dersler.length === 0) {
      satir.textContent = gun.kapali ? demoTr.telefon.kapali : demoTr.telefon.dersYok;
    }
  }
}

/** Sahnedeki bütün yan görünümler; dönen işlev her yayında çağrılır. */
export function aynalariBagla(kok: HTMLElement): (yayin: Yayin) => void {
  const durumlar = [...kok.querySelectorAll("[data-ayna-durum]")];
  const izgaralar = [...kok.querySelectorAll<HTMLElement>("[data-ayna-gun]")];
  const haftalar = [...kok.querySelectorAll<HTMLElement>("[data-hafta]")];
  return (yayin) => {
    for (const oge of durumlar) {
      yaz(oge, yayin.diziliyor ? demoTr.uygulama.diziliyor : demoTr.uygulama.hazir);
      oge.toggleAttribute("data-diziliyor", yayin.diziliyor);
    }
    for (const oge of izgaralar) {
      izgarayaYaz(oge, yayin);
    }
    for (const oge of haftalar) {
      haftayaYaz(oge, yayin);
    }
  };
}
