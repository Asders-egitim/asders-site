// Sürükleme (Pointer Events): fare ve kalem, imleç 12 px'ten çok kayıp dersin gözünden çıkınca (titreyen
// elin tıklaması sürükleme sayılmaz); parmak basılı tutuştan sonra (yoksa ızgarada sayfayı kaydırmak
// olanaksız olurdu). Kutunun konumu yalnız --x/--y ile verilir (CSP).
import { ustSinir } from "./gorunum";
import { dizildiMi, gozYeri, type Sahne } from "./sahne";
import { birak, hedefle, kaymayiSil, tut, vazgec } from "./tasima";

/** Bundan küçük kayma tıklamadır. */
const ESIK = 12;
const BASILI_TUTMA_MS = 350;
/** Dokunmada kutu parmağın bu kadar üstünde durur; yoksa parmak onu örter. */
const PARMAK_PAYI = 56;
const KENAR = 48;
const KAYDIRMA_ADIMI = 10;

interface Surukleme {
  readonly id: string;
  readonly kutu: HTMLElement;
  /** Basıldığı andaki gözü. */
  readonly goz: Element;
  readonly isaretci: number;
  readonly dokunma: boolean;
  /** Basıldığı andaki işaretçi, sayfa kaydırması ve kutu ortası. */
  readonly ilk: { x: number; y: number; sx: number; sy: number; ox: number; oy: number };
  x: number;
  y: number;
  basladi: boolean;
  oynadi: boolean;
  bekleme: number | undefined;
}

const uzaklik = (s: Surukleme): number => Math.hypot(s.x - s.ilk.x, s.y - s.ilk.y);

/** İmleç bu gözün içinde mi. */
function icinde(goz: Element, { x, y }: { x: number; y: number }): boolean {
  const r = goz.getBoundingClientRect();
  return x >= r.left && x < r.right && y >= r.top && y < r.bottom;
}

/** Kayma sürüklemeye dönüştü mü: parmakta uzaklık yeter, farede imleç gözden de çıkmalı. */
const surukledi = (s: Surukleme): boolean => uzaklik(s) > ESIK && (s.dokunma || !icinde(s.goz, s));

/** Tutuş hâlâ sürüyor mu (Esc ya da "Baştan" dersi bırakmış olabilir). */
const tutusta = (sahne: Sahne, s: Surukleme): boolean => s.basladi && sahne.tutulan === s.id;

function ciz(sahne: Sahne, s: Surukleme): void {
  if (!tutusta(sahne, s)) {
    return;
  }
  const { x, y, sx, sy, ox, oy } = s.ilk;
  const nokta = { x: s.x, y: s.dokunma ? s.y - PARMAK_PAYI : s.y };
  const dx = s.dokunma ? nokta.x - ox : s.x - x;
  const dy = s.dokunma ? nokta.y - oy : s.y - y;
  s.kutu.style.setProperty("--x", `${dx + window.scrollX - sx}px`);
  s.kutu.style.setProperty("--y", `${dy + window.scrollY - sy}px`);
  if (!s.oynadi) {
    return;
  }
  // Üstte yapışan satırın ve gün adlarının örttüğü göz hedef sayılmaz.
  const ortulu = nokta.y < ustSinir(sahne);
  const goz = sahne.gozler.find((g) => icinde(g, nokta));
  hedefle(sahne, goz && !ortulu ? gozYeri(goz) : null);
}

/** Sürüklerken işaretçi ekranın üst ya da alt kenarındaysa ve ızgara orada sürüyorsa sayfa kayar. */
function kenardaKaydir(sahne: Sahne, s: Surukleme): void {
  const izgara = sahne.izgara.getBoundingClientRect();
  const alt = window.innerHeight;
  let top = 0;
  if (s.y > alt - KENAR && izgara.bottom > alt) {
    top = KAYDIRMA_ADIMI;
  } else if (s.y < ustSinir(sahne) + KENAR && izgara.top < 0) {
    top = -KAYDIRMA_ADIMI;
  }
  if (top !== 0) {
    window.scrollBy({ top, behavior: "instant" });
  }
}

function dongu(sahne: Sahne, s: Surukleme): void {
  if (!sahne.surukleniyor || !tutusta(sahne, s)) {
    return;
  }
  if (s.oynadi) {
    kenardaKaydir(sahne, s);
  }
  window.requestAnimationFrame(() => dongu(sahne, s));
}

function basla(sahne: Sahne, s: Surukleme): void {
  s.basladi = true;
  sahne.surukleniyor = true;
  s.kutu.setPointerCapture(s.isaretci);
  if (sahne.tutulan !== s.id) {
    tut(sahne, s.id);
  }
  ciz(sahne, s);
  dongu(sahne, s);
}

function yeni(sahne: Sahne, kutu: HTMLElement, olay: PointerEvent): Surukleme {
  const r = kutu.getBoundingClientRect();
  const { clientX: x, clientY: y } = olay;
  const s: Surukleme = {
    id: kutu.dataset.id ?? "",
    kutu,
    goz: kutu.parentElement ?? kutu,
    isaretci: olay.pointerId,
    dokunma: olay.pointerType === "touch",
    ilk: {
      x,
      y,
      sx: window.scrollX,
      sy: window.scrollY,
      ox: r.x + r.width / 2,
      oy: r.y + r.height / 2,
    },
    x,
    y,
    basladi: false,
    oynadi: false,
    bekleme: undefined,
  };
  if (s.dokunma) {
    s.bekleme = window.setTimeout(() => basla(sahne, s), BASILI_TUTMA_MS);
  }
  return s;
}

/** İşaretçi kıpırdadı; false: bu bir sayfa kaydırmasıdır, sürükleme değil. */
function izle(sahne: Sahne, s: Surukleme, olay: PointerEvent): boolean {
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
  ciz(sahne, s);
  return true;
}

/** Parmak kalktı ya da fare bırakıldı. */
function sonlandir(sahne: Sahne, s: Surukleme): void {
  if (!tutusta(sahne, s)) {
    return;
  }
  if (s.oynadi) {
    birak(sahne, sahne.hedef);
    return;
  }
  // Basılı tutup kaldırdı: ders seçili kalır, hedefe dokunarak bırakılır.
  kaymayiSil(s.kutu);
}

/**
 * Titreyen el: düğme basılıyken birkaç piksel kayıp komşu göze taşarsa tarayıcı tıklama üretmez.
 * Sürükleme başlamadıysa tıklama, basılan göze verilir. Dönen işlev işaretçi kalkınca çağrılır.
 */
function kaymayiBagla(sahne: Sahne): (olay: PointerEvent, suruklendi: boolean) => void {
  let basilan: { goz: HTMLElement; isaretci: number; x: number; y: number } | null = null;
  sahne.izgara.addEventListener("pointerdown", (olay) => {
    const goz = (olay.target as Element).closest<HTMLElement>(".demo-goz");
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
    if (kayma <= ESIK && !b.goz.contains(olay.target as Node)) {
      b.goz.click();
    }
  };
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
    if (s.basladi) {
      yut = true;
      sahne.surukleniyor = false;
      sonuc(sahne, s);
    }
    s = null;
  };

  sahne.kok.addEventListener("pointerdown", (olay) => {
    yut = false;
    const kutu = (olay.target as Element).closest<HTMLElement>(".demo-ders");
    if (kutu && olay.button === 0 && olay.isPrimary && dizildiMi(sahne)) {
      s = yeni(sahne, kutu, olay);
    }
  });
  window.addEventListener("pointermove", (olay) => {
    if (s?.isaretci === olay.pointerId && !izle(sahne, s, olay)) {
      s = null;
    }
  });
  window.addEventListener("pointerup", bitir(sonlandir));
  window.addEventListener("pointercancel", bitir(vazgec));
  window.addEventListener("scroll", () => s && ciz(sahne, s), { passive: true });
  sahne.kok.addEventListener(
    "touchmove",
    (olay) => {
      if (s?.basladi) {
        olay.preventDefault();
      }
    },
    { passive: false },
  );
  sahne.kok.addEventListener("contextmenu", (olay) => {
    if (s) {
      olay.preventDefault();
    }
  });
  return () => yut;
}
