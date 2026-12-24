// Sürüklemeden taşıma: tıkla-seç, hedefe tıkla-bırak (WCAG 2.5.7) ve klavye. Izgara tek Tab durağıdır.
// ← → saat (son günü geçince sayfa döner), ↑ ↓ sınıf (ders eldeyken gün), Home/End haftanın ucu,
// PageUp/PageDown gün, ders eldeyken Ctrl+← → uygun saat; Enter ve Boşluk tıklamanın aynısıdır, T dersi alır,
// Esc vazgeçer. Alt, Ctrl ya da Cmd ile basılan tuş tarayıcınındır.
import { gozdeki } from "./cekirdek/kurallar";
import { GUNDEKI_SAAT } from "./cekirdek/veri";
import { yayinla } from "./ciz";
import { geriDon, izgarayaOdaklan } from "./geri";
import { gunuGoster } from "./gunler";
import { durakYap, type Goz, ogeninGozu, ortulu, parca, type Sahne } from "./sahne";
import { soruAcik } from "./soru";
import { birak, hedefle, tut, vazgec } from "./tasima";

/** Haftanın bir sınıf satırında kaç göz var. */
const SATIRDAKI_GOZ = GUNDEKI_SAAT * 6;

/** Satırda (yana) ve satırlar arasında (alta) kaç göz gidileceği; sonsuz adım haftanın ucudur. */
const GEZME: Readonly<Record<string, readonly [yana: number, alta: number]>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  Home: [Number.NEGATIVE_INFINITY, 0],
  End: [Number.POSITIVE_INFINITY, 0],
  PageUp: [-GUNDEKI_SAAT, 0],
  PageDown: [GUNDEKI_SAAT, 0],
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

/** `bas`tan başlayıp `yon`e doğru satırın ilk uyan gözü; örtülü göz atlanır. */
function ara(
  satir: readonly Goz[],
  bas: number,
  yon: number,
  uyar: (g: Goz) => boolean,
): Goz | null {
  for (let i = bas; i >= 0 && i < satir.length; i += yon) {
    const goz = satir[i];
    if (goz && !ortulu(goz) && uyar(goz)) {
      return goz;
    }
  }
  return null;
}

/** Tuşun götürdüğü göz; gidecek yer yoksa null. */
function sonraki(sahne: Sahne, goz: Goz, olay: KeyboardEvent): Goz | null {
  const adim = GEZME[olay.key];
  if (!adim) {
    return null;
  }
  const sira = sahne.gozler.indexOf(goz);
  const satirNo = Math.floor(sira / SATIRDAKI_GOZ);
  const satirSayisi = sahne.gozler.length / SATIRDAKI_GOZ;
  // Ders eldeyken satır değişmez: ders yalnız kendi sınıfına konur, yukarı ve aşağı ok gün değiştirir.
  const [yana, alta] = sahne.tutulan ? [adim[0] || adim[1] * GUNDEKI_SAAT, 0] : adim;
  const ilk = sinirla(satirNo + alta, satirSayisi) * SATIRDAKI_GOZ;
  const satir = sahne.gozler.slice(ilk, ilk + SATIRDAKI_GOZ);
  const yon = Math.sign(yana);
  const hedef = sinirla((sira % SATIRDAKI_GOZ) + yana, SATIRDAKI_GOZ);
  if (olay.ctrlKey) {
    return ara(satir, hedef, yon, (g) => ["olur", "takas"].includes(g.oge.dataset.isaret ?? ""));
  }
  // Yan ok bir dersin ikinci saatini atlar; satır ve gün atlayınca o dersin başına oturur.
  const birer = Math.abs(yana) === 1;
  return ara(satir, hedef, birer ? yon : -1, () => true) ?? ara(satir, hedef, 1, () => true);
}

function gez(sahne: Sahne, yeni: Goz): void {
  if (yeni.oge.hidden) {
    gunuGoster(sahne, yeni.yer.gun);
    yayinla(sahne);
  }
  yeni.oge.focus();
  hedefle(sahne, yeni);
}

function izgaraTusu(sahne: Sahne, olay: KeyboardEvent): void {
  const goz = ogeninGozu(sahne, olay.target);
  // Ders eldeyken Ctrl ile yan ok uygun saate atlar; öbür Ctrl'li tuşlar tarayıcınındır.
  const atla = olay.ctrlKey && sahne.tutulan !== null && /^Arrow(Left|Right)$/.test(olay.key);
  if (!goz || olay.altKey || olay.metaKey || (olay.ctrlKey && !atla)) {
    return;
  }
  // Uygulamada ders T ile alınır; örnek Enter ve Boşluk'u da kabul eder.
  const alma = !sahne.tutulan && olay.key.toLowerCase() === "t";
  if (olay.key === "Enter" || olay.key === " " || alma) {
    sec(sahne, goz);
  } else if (olay.key in GEZME) {
    const yeni = sonraki(sahne, goz, olay);
    if (yeni && yeni !== goz) {
      gez(sahne, yeni);
    }
  } else {
    return;
  }
  olay.preventDefault();
}

const geriTusu = (olay: KeyboardEvent): boolean =>
  (olay.ctrlKey || olay.metaKey) && !olay.shiftKey && olay.key.toLowerCase() === "z";

function belgeTusu(sahne: Sahne, olay: KeyboardEvent): void {
  // Başka bir alana yazan okurun Ctrl+Z'si onundur.
  const yazida = (olay.target as Element | null)?.closest?.("input, textarea") != null;
  const sahnede = sahne.kok.contains(document.activeElement);
  if (soruAcik(sahne)) {
    if (olay.key !== "Escape" || !sahnede) {
      return;
    }
    parca(sahne, "soru-hayir").click();
  } else if (olay.key === "Escape" && sahne.tutulan) {
    vazgec(sahne, { don: true });
    if (sahnede && sahne.kip === "klavye") {
      izgarayaOdaklan(sahne);
    }
  } else if (geriTusu(olay) && !yazida && sahnede) {
    geriDon(sahne);
  } else {
    return;
  }
  olay.preventDefault();
}

/**
 * Ders eldeyken ızgaranın dışına basılır ya da odak çıkarsa vazgeçilir. Şerit (gün okları, durum yeri, "Vazgeç") ve
 * öbür cihazlar taşımanın parçasıdır: odak oraya geçince ya da oraya basınca ders elde kalır. Oradan sahnenin dışına
 * çıkınca da bırakılır: her genişlikte aynı.
 */
function disariyiIzle(sahne: Sahne, yutulacak: () => boolean): void {
  const icerde = (hedef: EventTarget | null): boolean =>
    (hedef as Element | null)?.closest?.("[data-izgaralar], .cz-serit, [data-one-al]") != null;
  sahne.kok.addEventListener("focusout", (olay) => {
    // Fareyle basınca odak sayfanın kendisine geçebilir; o yolu aşağıdaki tıklama dinler.
    if (sahne.kip === "klavye" && olay.relatedTarget && !icerde(olay.relatedTarget)) {
      vazgec(sahne);
    }
  });
  document.addEventListener("click", (olay) => {
    // Sürüklemenin ardından gelen tıklama okurun değildir.
    if (!icerde(olay.target) && !yutulacak()) {
      vazgec(sahne);
    }
  });
}

/** Okurun yolu: şeritteki söz ona göre yazılır ("basın", "dokunun", tuşlar). */
function kipiIzle(sahne: Sahne): void {
  const degis = (kip: Sahne["kip"]): void => {
    sahne.kip = kip;
  };
  sahne.kok.addEventListener("keydown", () => degis("klavye"), { capture: true });
  sahne.kok.addEventListener(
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
    durakYap(sahne, goz);
  });
  sahne.ekran.addEventListener("click", (olay) => {
    const goz = ogeninGozu(sahne, olay.target);
    // detail 0: ekran okuyucunun "tıkla" komutu; sürükleme ardından gelen tıklama değildir.
    const gecerli = goz && (olay.detail === 0 || !yutulacak());
    if (gecerli) {
      sec(sahne, goz);
    }
  });
  sahne.ekran.addEventListener("pointermove", (olay) => {
    if (olay.pointerType === "mouse" && !sahne.surukleniyor) {
      const goz = ogeninGozu(sahne, olay.target);
      // Tıklayarak taşırken yalnız dersin kendi satırı cevap verir; fare başka satırdan geçerken söz değişmez.
      if (goz?.oge.dataset.isaret) {
        hedefle(sahne, goz);
      }
    }
  });
  disariyiIzle(sahne, yutulacak);
}
