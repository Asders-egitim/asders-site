// DOM kenarının ortak durumu ve çizimi: ögeleri bulur, kutuları yerine koyar, yazıları yazar.
import { demoTr, type Ileti, type Kip } from "../i18n/tr/cizelge/demo";
import { type Gecmis, gecmisKur } from "./cekirdek/gecmis";
import { gozdeki } from "./cekirdek/kurallar";
import type { Durum, Yer } from "./cekirdek/tipler";
import type { HaftaIzleyici } from "./telefon";

export interface Sahne {
  readonly kok: HTMLElement;
  readonly dugme: HTMLButtonElement;
  readonly geriDugmesi: HTMLButtonElement;
  /** Tek durum kutusu (ızgaranın hemen üstünde): iki satır ve "Geri al". */
  readonly serit: HTMLElement;
  /** Kutunun aria-live satırları: ne oldu, sıradaki iş. */
  readonly ilkSatir: HTMLElement;
  readonly siradaSatiri: HTMLElement;
  /** Izgaranın üstü ekrandan çıkınca görünen tek satırlık kopya (süstür, okunmaz). */
  readonly yapiskan: HTMLElement;
  readonly izgara: HTMLElement;
  /** Henüz dizilmemiş kutuların gizli deposu. */
  readonly depo: HTMLElement;
  readonly gozler: readonly HTMLElement[];
  readonly kutular: ReadonlyMap<string, HTMLElement>;
  /** Görünen hafta değiştikçe haber alır (telefon önizlemesi). */
  readonly izle: HaftaIzleyici;
  gecmis: Gecmis;
  /** Elde tutulan ders ve üstünde durulan göz. */
  tutulan: string | null;
  hedef: Yer | null;
  /** İşaretçiyle sürükleme sürüyor. */
  surukleniyor: boolean;
  /** Kutuda yazan ileti; dokunma yolu değişince yeniden yazılır. */
  ileti: Ileti;
}

function oge<T extends HTMLElement>(kok: HTMLElement, secici: string): T {
  const bulunan = kok.querySelector<T>(secici);
  if (!bulunan) {
    throw new Error(`demo ögesi yok: ${secici}`);
  }
  return bulunan;
}

export function sahneKur(kok: HTMLElement, durum: Durum, izle: HaftaIzleyici): Sahne {
  const kutular = [...kok.querySelectorAll<HTMLElement>(".demo-ders")];
  return {
    kok,
    dugme: oge<HTMLButtonElement>(kok, "[data-dugme]"),
    geriDugmesi: oge<HTMLButtonElement>(kok, "[data-geri]"),
    serit: oge(kok, "[data-serit]"),
    ilkSatir: oge(kok, "[data-ilk]"),
    siradaSatiri: oge(kok, "[data-sirada]"),
    yapiskan: oge(kok, "[data-yapiskan]"),
    izgara: oge(kok, "[data-izgara]"),
    depo: oge(kok, "[data-depo]"),
    izle,
    gozler: [...kok.querySelectorAll<HTMLElement>(".demo-goz")],
    kutular: new Map(kutular.map((k) => [k.dataset.id ?? "", k])),
    gecmis: gecmisKur(durum),
    tutulan: null,
    hedef: null,
    surukleniyor: false,
    ileti: demoTr.durum.once,
  };
}

export const dizildiMi = (sahne: Sahne): boolean => sahne.kok.hasAttribute("data-dizildi");

export function gozYeri(goz: HTMLElement): Yer {
  return { gun: Number(goz.dataset.gun), saat: Number(goz.dataset.saat) };
}

export function gozBul(sahne: Sahne, { gun, saat }: Yer): HTMLElement | undefined {
  return sahne.gozler.find((g) => g.dataset.gun === `${gun}` && g.dataset.saat === `${saat}`);
}

/** Klavyeyle ızgaradaysa klavye, dokunmatik cihazda dokunma, yoksa fare. */
function kip({ izgara }: Sahne): Kip {
  if (izgara.querySelector(".demo-goz:focus-visible")) {
    return "klavye";
  }
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches ? "dokunma" : "fare";
}

const degistir = (oge: HTMLElement, metin: string): void => {
  // Aynı söz yeniden yazılırsa ekran okuyucu bir daha okur.
  if (oge.textContent !== metin) {
    oge.textContent = metin;
  }
};

/** Kutudaki iletiyi okurun şimdiki dokunma yoluna göre yazar. */
export function iletiyiYaz(sahne: Sahne): void {
  const { ilk, sonra = "" } = sahne.ileti;
  degistir(sahne.ilkSatir, ilk);
  degistir(sahne.siradaSatiri, typeof sonra === "string" ? sonra : sonra[kip(sahne)]);
  // Yapışan satırda neden de durur ("yer değiştiremez" hedefinde ikinci satır); dokunma yolu tarifi durmaz.
  degistir(sahne.yapiskan, typeof sonra === "string" && sonra ? `${ilk} ${sonra}` : ilk);
}

/** Yeni ileti. "Geri al" geri alınacak hamle varken hep görünür; yalnız bir ders elde tutulurken gizlenir. */
export function soyle(sahne: Sahne, ileti: Ileti, tur: "bilgi" | "olur" | "ret" = "bilgi"): void {
  sahne.ileti = ileti;
  sahne.serit.dataset.tur = tur;
  sahne.serit.removeAttribute("data-goster");
  sahne.yapiskan.parentElement?.setAttribute("data-tur", tur);
  sahne.geriDugmesi.hidden = sahne.tutulan !== null || sahne.gecmis.onceki.length === 0;
  iletiyiYaz(sahne);
}

/** Reddin ya da engelli gözün kuralını listede vurgular; `null` söndürür. */
export function kuralVurgula(sahne: Sahne, tur: string | null): void {
  for (const satir of sahne.kok.querySelectorAll<HTMLElement>("[data-kural]")) {
    satir.toggleAttribute("data-etkin", satir.dataset.kural === tur);
  }
}

/** Kutuyu durumdaki yerine (yeri yoksa depoya) koyar. */
export function yerineKoy(sahne: Sahne, id: string): void {
  const kutu = sahne.kutular.get(id);
  const yer = sahne.gecmis.simdi.dersler.find((d) => d.id === id)?.yer;
  const yuva = yer ? gozBul(sahne, yer) : sahne.depo;
  if (kutu && yuva && kutu.parentElement !== yuva) {
    // append yerine appendChild: workers-types aynı adlı Element bildirimiyle append tipini bozar.
    yuva.appendChild(kutu);
  }
}

/** Kümelerde depoda bekleyen kutu sayısını yazar. */
export function sayilariYaz(sahne: Sahne): void {
  for (const kume of sahne.kok.querySelectorAll<HTMLElement>(".demo-kume")) {
    const sayi = sahne.depo.querySelectorAll(`[data-ad="${kume.dataset.ad}"]`).length;
    const yazi = kume.querySelector("[data-sayi]");
    if (yazi) {
      yazi.textContent = `${sayi}`;
    }
    kume.toggleAttribute("data-bos", sayi === 0);
  }
}

/**
 * Gözlerin erişilebilir adlarını haftaya göre yazar. Ad gözün içindeki gizli yazıdan gelir (görünen
 * kısaltmayla çelişen bir aria-label yerine); kutu ekran okuyucuya ayrıca okunmaz.
 */
export function adlandir(sahne: Sahne): void {
  for (const goz of sahne.gozler) {
    const yer = gozYeri(goz);
    let ad = goz.querySelector(".as-gorunmez");
    if (!ad) {
      ad = document.createElement("span");
      ad.className = "as-gorunmez";
      goz.appendChild(ad);
    }
    const konabilir = goz.dataset.isaret === "olur";
    ad.textContent = demoTr.gozAdi(yer, gozdeki(sahne.gecmis.simdi, yer), konabilir);
  }
  for (const kutu of sahne.kutular.values()) {
    kutu.setAttribute("aria-hidden", "true");
  }
}

/** Dizildikten sonra ızgara tek Tab durağı olan bir "grid"dir. */
export function tutulurYap(sahne: Sahne, acik: boolean): void {
  sahne.kok.toggleAttribute("data-dizildi", acik);
  if (acik) {
    sahne.izgara.setAttribute("role", "grid");
    adlandir(sahne);
  } else {
    sahne.izgara.removeAttribute("role");
  }
  sahne.gozler.forEach((goz, i) => {
    if (acik) {
      goz.tabIndex = i === 0 ? 0 : -1;
    } else {
      goz.removeAttribute("tabindex");
      goz.querySelector(".as-gorunmez")?.remove();
    }
  });
  if (!acik) {
    for (const kutu of sahne.kutular.values()) {
      kutu.removeAttribute("aria-hidden");
    }
  }
  sahne.izle(acik ? sahne.gecmis.simdi : null);
}
