// Sürüklemeden taşıma: tıkla-seç, hedefe tıkla-bırak (WCAG 2.5.7) ve klavye. Izgara tek Tab
// durağıdır; oklar gözler arasında gezer, Home/End satırın, PageUp/PageDown sütunun ucuna gider,
// Enter/Boşluk tıklamanın aynısıdır, T dersi alır, Esc vazgeçer. Alt, Ctrl ya da Cmd ile basılan tuş
// tarayıcınındır.
import type { Yer } from "./cekirdek/tipler";
import { dizildiMi, gozBul, gozYeri, iletiyiYaz, type Sahne } from "./sahne";
import { birak, geriAlAdim, hedefle, tut, vazgec } from "./tasima";

/** Adım ızgaranın içine kırpılır: sonsuz adım satırın ya da sütunun ucudur. */
const GEZME: Readonly<Record<string, Yer>> = {
  ArrowLeft: { gun: -1, saat: 0 },
  ArrowRight: { gun: 1, saat: 0 },
  ArrowUp: { gun: 0, saat: -1 },
  ArrowDown: { gun: 0, saat: 1 },
  Home: { gun: Number.NEGATIVE_INFINITY, saat: 0 },
  End: { gun: Number.POSITIVE_INFINITY, saat: 0 },
  PageUp: { gun: 0, saat: Number.NEGATIVE_INFINITY },
  PageDown: { gun: 0, saat: Number.POSITIVE_INFINITY },
};

const sinirla = (n: number, adet: number): number => Math.min(Math.max(n, 0), adet - 1);
const gozu = (hedef: EventTarget | null) =>
  (hedef as Element | null)?.closest<HTMLElement>(".demo-goz") ?? null;

/** Boştaysa gözdeki dersi tutar; ders elindeyse oraya bırakır (aynı ders: vazgeçer). */
function sec(sahne: Sahne, goz: HTMLElement): void {
  const id = goz.querySelector<HTMLElement>(".demo-ders")?.dataset.id;
  if (!sahne.tutulan) {
    if (id) {
      tut(sahne, id);
    }
  } else if (id === sahne.tutulan) {
    vazgec(sahne);
  } else {
    birak(sahne, gozYeri(goz));
  }
}

function gez(sahne: Sahne, goz: HTMLElement, adim: Yer): void {
  const { gun, saat } = gozYeri(goz);
  const { gunSayisi, saatSayisi } = sahne.gecmis.simdi;
  const yer = {
    gun: sinirla(gun + adim.gun, gunSayisi),
    saat: sinirla(saat + adim.saat, saatSayisi),
  };
  gozBul(sahne, yer)?.focus();
  hedefle(sahne, yer);
}

/** Çizelge’de ders T ile alınır; örnek de kabul eder. */
const tAlma = (olay: KeyboardEvent): boolean => olay.key.toLowerCase() === "t";

function izgaraTusu(sahne: Sahne, olay: KeyboardEvent): void {
  const goz = gozu(olay.target);
  const adim = GEZME[olay.key];
  if (!goz || !dizildiMi(sahne) || olay.altKey || olay.ctrlKey || olay.metaKey) {
    return;
  }
  if (olay.key === "Enter" || olay.key === " " || (!sahne.tutulan && tAlma(olay))) {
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
  if (olay.key === "Escape" && sahne.tutulan) {
    vazgec(sahne);
  } else if (geri && dizildiMi(sahne) && sahne.gecmis.onceki.length > 0) {
    geriAlAdim(sahne);
  } else {
    return;
  }
  olay.preventDefault();
}

/** Odak ızgaradan çıkarsa ya da dışarıda bir yere tıklanırsa ders bırakılır. */
function disariyiIzle(sahne: Sahne): void {
  sahne.izgara.addEventListener("focusout", (olay) => {
    const yeni = olay.relatedTarget;
    if (yeni && !sahne.izgara.contains(yeni as Node)) {
      vazgec(sahne);
    }
  });
  document.addEventListener("click", (olay) => {
    if (!sahne.izgara.contains(olay.target as Node)) {
      vazgec(sahne);
    }
  });
}

export function klavyeyiBagla(sahne: Sahne, yutulacak: () => boolean): void {
  sahne.izgara.addEventListener("keydown", (olay) => izgaraTusu(sahne, olay));
  document.addEventListener("keydown", (olay) => belgeTusu(sahne, olay));
  sahne.izgara.addEventListener("focusin", (olay) => {
    const goz = gozu(olay.target);
    if (goz) {
      for (const g of sahne.gozler) {
        g.tabIndex = g === goz ? 0 : -1;
      }
      iletiyiYaz(sahne);
    }
  });
  sahne.izgara.addEventListener("click", (olay) => {
    const goz = gozu(olay.target);
    // detail 0: ekran okuyucunun "tıkla" komutu; sürükleme ardından gelen tıklama değildir.
    if (goz && dizildiMi(sahne) && (olay.detail === 0 || !yutulacak())) {
      sec(sahne, goz);
    }
  });
  sahne.izgara.addEventListener("pointermove", (olay) => {
    const goz = gozu(olay.target);
    if (goz && olay.pointerType === "mouse" && !sahne.surukleniyor) {
      hedefle(sahne, gozYeri(goz));
    }
  });
  sahne.geriDugmesi.addEventListener("click", (olay) => {
    geriAlAdim(sahne);
    if (sahne.geriDugmesi.hidden) {
      // detail 0: klavyeden. Odak görünür kalsın diye sayfa göze kayar; fareyle basınca kaymaz.
      const goz = sahne.gozler.find((g) => g.tabIndex === 0);
      goz?.focus({ preventScroll: olay.detail !== 0 });
    }
  });
  disariyiIzle(sahne);
}
