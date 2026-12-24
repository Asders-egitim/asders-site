// Sürükleme (Pointer Events): fare ve kalem, imleç 12 px'ten çok kayıp dersin gözünden çıkınca (titreyen
// elin tıklaması sürükleme sayılmaz); parmak basılı tutuştan sonra (yoksa ızgarada sayfayı kaydırmak
// olanaksız olurdu). Kart yerinde kalır, imleci bir hayalet izler; konumu yalnız --x/--y ile verilir (CSP).
import { demoTr } from "../i18n/tr/cizelge/demo";
import { gozdeki } from "./cekirdek/kurallar";
import { cubuguTazele } from "./cubuk";
import { sayfaCevir } from "./gunler";
import { dizildiMi, type Goz, ogeninGozu, parca, type Sahne } from "./sahne";
import { birak, gunDegisti, hedefle, tut, tutulanDers, vazgec } from "./tasima";

/** Bundan küçük kayma tıklamadır. */
const ESIK = 12;
const BASILI_TUTMA_MS = 350;
/** Dokunmada hayalet parmağın bu kadar üstünde durur; yoksa parmak onu örter. Hedef yine parmağın altındaki gözdür. */
const PARMAK_PAYI = 56;
/** Ders gün oklarının üstünde bu kadar beklerse sayfa döner. */
const CEVIRME_MS = 600;
const KENAR = 48;
const KAYDIRMA_ADIMI = 10;

interface Surukleme {
  readonly id: string;
  /** Basıldığı andaki gözü. */
  readonly goz: Goz;
  readonly isaretci: number;
  readonly dokunma: boolean;
  readonly ilk: { readonly x: number; readonly y: number };
  x: number;
  y: number;
  basladi: boolean;
  oynadi: boolean;
  bekleme: number | undefined;
  /** Üstünde beklenen ok ve sayacı. */
  ok: { readonly oge: Element; readonly sayac: number } | null;
}

function icinde(oge: Element, { x, y }: { x: number; y: number }): boolean {
  const r = oge.getBoundingClientRect();
  return x >= r.left && x < r.right && y >= r.top && y < r.bottom;
}

/** Kayma sürüklemeye dönüştü mü: parmakta uzaklık yeter, farede imleç gözden de çıkmalı. */
const surukledi = (s: Surukleme): boolean =>
  Math.hypot(s.x - s.ilk.x, s.y - s.ilk.y) > ESIK && (s.dokunma || !icinde(s.goz.oge, s));

/** Tutuş hâlâ sürüyor mu (Esc dersi bırakmış olabilir). */
const tutusta = (sahne: Sahne, s: Surukleme): boolean => s.basladi && sahne.tutulan === s.id;

/** Okun üstünde bekleyince sayfa döner; bekledikçe dönmeyi sürdürür. */
function oktaBekle(sahne: Sahne, s: Surukleme): void {
  const oge = [parca(sahne, "onceki"), parca(sahne, "sonraki")].find((o) => icinde(o, s));
  if (oge === s.ok?.oge) {
    return;
  }
  window.clearInterval(s.ok?.sayac);
  const yon = oge === parca(sahne, "onceki") ? -1 : 1;
  const cevir = (): void => {
    if (sayfaCevir(sahne, yon)) {
      gunDegisti(sahne);
    }
  };
  s.ok = oge ? { oge, sayac: window.setInterval(cevir, CEVIRME_MS) } : null;
}

function izle(sahne: Sahne, s: Surukleme): void {
  if (!tutusta(sahne, s) || !s.oynadi) {
    return;
  }
  const hayalet = parca(sahne, "hayalet");
  const kok = sahne.ekran.getBoundingClientRect();
  hayalet.hidden = false;
  hayalet.style.setProperty("--x", `${s.x - kok.left}px`);
  hayalet.style.setProperty("--y", `${s.y - (s.dokunma ? PARMAK_PAYI : 0) - kok.top}px`);
  oktaBekle(sahne, s);
  if (!s.ok) {
    hedefle(sahne, altindaki(sahne, s));
  }
}

/** Sürüklerken işaretçi ekranın üst ya da alt kenarındaysa ve ızgara orada sürüyorsa sayfa kayar. */
function dongu(sahne: Sahne, s: Surukleme): void {
  if (!sahne.surukleniyor || !tutusta(sahne, s)) {
    return;
  }
  const izgara = parca(sahne, "izgaralar").getBoundingClientRect();
  const alt = window.innerHeight;
  let top = 0;
  if (s.y > alt - KENAR && izgara.bottom > alt) {
    top = KAYDIRMA_ADIMI;
  } else if (s.y < KENAR && izgara.top < KENAR) {
    top = -KAYDIRMA_ADIMI;
  }
  if (s.oynadi && top !== 0) {
    window.scrollBy({ top, behavior: "instant" });
  }
  window.requestAnimationFrame(() => dongu(sahne, s));
}

function basla(sahne: Sahne, s: Surukleme): void {
  s.basladi = true;
  sahne.surukleniyor = true;
  sahne.ekran.setPointerCapture(s.isaretci);
  if (sahne.tutulan !== s.id) {
    tut(sahne, s.id);
  }
  const ders = tutulanDers(sahne);
  const hayalet = parca(sahne, "hayalet");
  hayalet.dataset.renk = `${ders?.ogretmen.renk ?? ""}`;
  // Yalnız göze görünen bir gölgedir; aynı ders ızgarada okunur.
  hayalet.setAttribute("aria-hidden", "true");
  // Elde taşınan kart ızgaradakiyle aynı adı taşır (uygulama kısa kod yazar).
  hayalet.replaceChildren(
    Object.assign(document.createElement("b"), { textContent: ders?.ogretmen.soyad ?? "" }),
    Object.assign(document.createElement("span"), {
      textContent: demoTr.kisaltma(ders?.ogretmen.brans ?? ""),
    }),
  );
  dongu(sahne, s);
}

function yeni(sahne: Sahne, olay: PointerEvent): Surukleme | null {
  const goz = ogeninGozu(sahne, olay.target);
  const ders = goz && gozdeki(sahne.gecmis.simdi, goz.sinif, goz.yer);
  if (!ders || olay.button !== 0 || !olay.isPrimary) {
    return null;
  }
  const { clientX: x, clientY: y } = olay;
  const s: Surukleme = {
    id: ders.id,
    goz,
    isaretci: olay.pointerId,
    dokunma: olay.pointerType === "touch",
    ilk: { x, y },
    x,
    y,
    basladi: false,
    oynadi: false,
    bekleme: undefined,
    ok: null,
  };
  if (s.dokunma) {
    s.bekleme = window.setTimeout(() => basla(sahne, s), BASILI_TUTMA_MS);
  }
  return s;
}

/** İşaretçinin altındaki göz; görünmeyen gözün kutusu boştur. */
const altindaki = (sahne: Sahne, s: Surukleme): Goz | null =>
  sahne.gozler.find((g) => icinde(g.oge, s)) ?? null;

/** İşaretçi kıpırdadı; false: bu bir sayfa kaydırmasıdır, sürükleme değil. */
function kipirdadi(sahne: Sahne, s: Surukleme, olay: PointerEvent): boolean {
  s.x = olay.clientX;
  s.y = olay.clientY;
  if (surukledi(s)) {
    if (!s.basladi && s.dokunma) {
      window.clearTimeout(s.bekleme);
      return false;
    }
    s.oynadi = true;
    if (!s.basladi) {
      basla(sahne, s);
    }
  }
  izle(sahne, s);
  return true;
}

/**
 * Titreyen el: düğme basılıyken birkaç piksel kayıp komşu göze taşarsa tarayıcı tıklama üretmez.
 * Sürükleme başlamadıysa tıklama, basılan göze verilir. Dönen işlev işaretçi kalkınca çağrılır.
 */
function kaymayiBagla(sahne: Sahne): (olay: PointerEvent, suruklendi: boolean) => void {
  let basilan: { goz: Goz; isaretci: number; x: number; y: number } | null = null;
  sahne.ekran.addEventListener("pointerdown", (olay) => {
    const goz = ogeninGozu(sahne, olay.target);
    const fare = olay.button === 0 && olay.pointerType !== "touch" && dizildiMi(sahne);
    basilan =
      goz && fare ? { goz, isaretci: olay.pointerId, x: olay.clientX, y: olay.clientY } : null;
  });
  return (olay, suruklendi) => {
    const b = basilan;
    basilan = null;
    if (!b || suruklendi || olay.type !== "pointerup" || b.isaretci !== olay.pointerId) {
      return;
    }
    const kayma = Math.hypot(olay.clientX - b.x, olay.clientY - b.y);
    if (kayma <= ESIK && !b.goz.oge.contains(olay.target as Node)) {
      b.goz.oge.click();
    }
  };
}

/** Parmak kalktı ya da fare bırakıldı. Basılı tutup kaldırdıysa ders elde kalır, hedefe dokunulur. */
function sonlandir(sahne: Sahne, s: Surukleme): void {
  if (tutusta(sahne, s) && s.oynadi) {
    birak(sahne, altindaki(sahne, s));
  }
}

/** Dönen işlev, az önce biten sürüklemenin ardından gelen tıklamanın yutulacağını söyler. */
export function surukleyiBagla(sahne: Sahne): () => boolean {
  let s: Surukleme | null = null;
  let yut = false;
  const tiklamayiKoru = kaymayiBagla(sahne);
  const bitir = (sonuc: (sahne: Sahne, s: Surukleme) => void) => (olay: PointerEvent) => {
    tiklamayiKoru(olay, s?.basladi === true);
    if (s?.isaretci !== olay.pointerId) {
      return;
    }
    window.clearTimeout(s.bekleme);
    window.clearInterval(s.ok?.sayac);
    if (s.basladi) {
      yut = true;
      parca(sahne, "hayalet").hidden = true;
      sonuc(sahne, s);
      sahne.surukleniyor = false;
      // Basılı tutulup kaldırılan ders elde kalır: düğmeleri şimdi çıkar.
      if (sahne.tutulan && !sahne.suruklendi) {
        cubuguTazele(sahne);
      }
    }
    s = null;
  };

  window.addEventListener("pointerdown", () => (yut = false), { capture: true });
  sahne.ekran.addEventListener("pointerdown", (olay) => {
    s = dizildiMi(sahne) ? yeni(sahne, olay) : null;
  });
  window.addEventListener("pointermove", (olay) => {
    if (s?.isaretci === olay.pointerId && !kipirdadi(sahne, s, olay)) {
      s = null;
    }
  });
  window.addEventListener("pointerup", bitir(sonlandir));
  window.addEventListener(
    "pointercancel",
    bitir((sahne) => vazgec(sahne)),
  );
  window.addEventListener("scroll", () => s && izle(sahne, s), { passive: true });
  sahne.ekran.addEventListener(
    "touchmove",
    (olay) => {
      if (s?.basladi) {
        olay.preventDefault();
      }
    },
    { passive: false },
  );
  sahne.ekran.addEventListener("contextmenu", (olay) => {
    if (s) {
      olay.preventDefault();
    }
  });
  return () => yut;
}
