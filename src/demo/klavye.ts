// Sürüklemeden taşıma: tıkla-seç, hedefe tıkla-bırak (WCAG 2.5.7) ve klavye. Izgara tek Tab durağıdır.
// ← → saat (son günü geçince sayfa döner), ↑ ↓ sınıf, Home/End haftanın ucu, PageUp/PageDown gün; Enter ve
// Boşluk tıklamanın aynısıdır, T dersi alır, Esc vazgeçer. Alt, Ctrl ya da Cmd ile basılan tuş tarayıcınındır.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { birakmaSonucu } from "./cekirdek/birak";
import { gozdeki } from "./cekirdek/kurallar";
import { cubuguTazele, cubukYaz } from "./cubuk";
import { geriAlVeOdaklan } from "./geri";
import { gunuGoster } from "./gunler";
import { dizildiMi, type Goz, ogeninGozu, type Sahne } from "./sahne";
import { birak, hedefle, tut, tutulanDers, vazgec } from "./tasima";

/** Bir günde kaç göz var: üç iki saatlik yer ve son saat. */
const GUNDEKI_GOZ = 4;
/** Haftanın bir sınıf satırında kaç göz var. */
const SATIRDAKI_GOZ = GUNDEKI_GOZ * 6;

/** Satırda (yana) ve satırlar arasında (alta) kaç göz gidileceği; sonsuz adım haftanın ucudur. */
const GEZME: Readonly<Record<string, readonly [yana: number, alta: number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  Home: [Number.NEGATIVE_INFINITY, 0],
  End: [Number.POSITIVE_INFINITY, 0],
  PageUp: [-GUNDEKI_GOZ, 0],
  PageDown: [GUNDEKI_GOZ, 0],
};

const sinirla = (n: number, adet: number): number => Math.min(Math.max(n, 0), adet - 1);

/** Boştaysa gözdeki dersi alır; ders elindeyse oraya bırakır (aynı ders: vazgeçer). */
function sec(sahne: Sahne, goz: Goz): void {
  if (sahne.tutulan) {
    birak(sahne, goz);
    return;
  }
  const ders = gozdeki(sahne.gecmis.simdi, goz.sinif, goz.yer);
  if (ders) {
    tut(sahne, ders.id);
  }
}

/**
 * Parmak gözün üstünde durup sonucu okuyamaz: yer değiştirmede ilk dokunuş hangi iki dersin değişeceğini
 * söyler, aynı göze ikinci dokunuş değiştirir (uygulamadaki gibi).
 */
function onceSor(sahne: Sahne, goz: Goz): boolean {
  const ders = tutulanDers(sahne);
  if (!ders || sahne.kip !== "dokunma" || sahne.hedef === goz || goz.sinif !== ders.sinif.id) {
    return false;
  }
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  if (sonuc.tur !== "takas") {
    return false;
  }
  hedefle(sahne, goz);
  const { takasOlacak, takasSor } = demoTr.uygulama;
  cubukYaz(sahne, `${takasOlacak(ders, sonuc.obur)}. ${takasSor}`, "uyari");
  return true;
}

function gez(sahne: Sahne, goz: Goz, [yana, alta]: readonly [number, number]): void {
  const sira = sahne.gozler.indexOf(goz);
  const satirSayisi = sahne.gozler.length / SATIRDAKI_GOZ;
  const satir = Math.floor(sira / SATIRDAKI_GOZ);
  // Ders eldeyken satır değişmez: ders yalnız kendi sınıfına konur.
  const yeniSatir = sahne.tutulan ? satir : sinirla(satir + alta, satirSayisi);
  const yeni =
    sahne.gozler[yeniSatir * SATIRDAKI_GOZ + sinirla((sira % SATIRDAKI_GOZ) + yana, SATIRDAKI_GOZ)];
  if (!yeni) {
    return;
  }
  if (yeni.oge.hidden) {
    gunuGoster(sahne, yeni.yer.gun);
  }
  yeni.oge.focus();
  hedefle(sahne, yeni);
}

function izgaraTusu(sahne: Sahne, olay: KeyboardEvent): void {
  const goz = ogeninGozu(sahne, olay.target);
  const adim = GEZME[olay.key];
  if (!goz || !dizildiMi(sahne) || olay.altKey || olay.ctrlKey || olay.metaKey) {
    return;
  }
  // Uygulamada ders T ile alınır; örnek Enter ve Boşluk'u da kabul eder.
  const alma = !sahne.tutulan && olay.key.toLowerCase() === "t";
  if (olay.key === "Enter" || olay.key === " " || alma) {
    sec(sahne, goz);
  } else if (adim) {
    gez(sahne, goz, adim);
  } else {
    return;
  }
  olay.preventDefault();
}

function belgeTusu(sahne: Sahne, olay: KeyboardEvent): void {
  const geri = (olay.ctrlKey || olay.metaKey) && !olay.shiftKey && olay.key.toLowerCase() === "z";
  // Başka bir alana yazan okurun Ctrl+Z'si onundur.
  const yazida = (olay.target as Element | null)?.closest?.("input, textarea") != null;
  if (olay.key === "Escape" && sahne.tutulan) {
    vazgec(sahne);
  } else if (geri && !yazida && dizildiMi(sahne)) {
    geriAlVeOdaklan(sahne);
  } else {
    return;
  }
  olay.preventDefault();
}

/** Ders eldeyken ızgaranın dışına basılır ya da odak çıkarsa vazgeçilir; gün okları bunun dışındadır. */
function disariyiIzle(sahne: Sahne): void {
  const icerde = (hedef: EventTarget | null): boolean =>
    (hedef as Element | null)?.closest?.("[data-izgaralar], [data-onceki], [data-sonraki]") != null;
  sahne.ekran.addEventListener("focusout", (olay) => {
    if (olay.relatedTarget && !icerde(olay.relatedTarget)) {
      vazgec(sahne);
    }
  });
  document.addEventListener("click", (olay) => {
    if (!icerde(olay.target)) {
      vazgec(sahne);
    }
  });
}

/** Okurun yolu değişince çubuktaki yönerge de ona göre yazılır. */
function kipiIzle(sahne: Sahne): void {
  const degis = (kip: Sahne["kip"]) => {
    if (sahne.kip !== kip) {
      sahne.kip = kip;
      if (!sahne.tutulan) {
        cubuguTazele(sahne);
      }
    }
  };
  sahne.ekran.addEventListener("keydown", () => degis("klavye"), { capture: true });
  sahne.ekran.addEventListener(
    "pointerdown",
    (olay) => degis(olay.pointerType === "touch" ? "dokunma" : "fare"),
    { capture: true },
  );
}

export function klavyeyiBagla(sahne: Sahne, yutulacak: () => boolean): void {
  kipiIzle(sahne);
  sahne.ekran.addEventListener("keydown", (olay) => izgaraTusu(sahne, olay));
  document.addEventListener("keydown", (olay) => belgeTusu(sahne, olay));
  sahne.ekran.addEventListener("focusin", (olay) => {
    const goz = ogeninGozu(sahne, olay.target);
    if (goz) {
      for (const g of sahne.gozler) {
        g.oge.tabIndex = g === goz ? 0 : -1;
      }
    }
  });
  sahne.ekran.addEventListener("click", (olay) => {
    const goz = ogeninGozu(sahne, olay.target);
    // detail 0: ekran okuyucunun "tıkla" komutu; sürükleme ardından gelen tıklama değildir.
    const gecerli = goz && dizildiMi(sahne) && (olay.detail === 0 || !yutulacak());
    if (gecerli && !onceSor(sahne, goz)) {
      sec(sahne, goz);
    }
  });
  sahne.ekran.addEventListener("pointermove", (olay) => {
    if (olay.pointerType === "mouse" && !sahne.surukleniyor) {
      const goz = ogeninGozu(sahne, olay.target);
      if (goz) {
        hedefle(sahne, goz);
      }
    }
  });
  disariyiIzle(sahne);
}
