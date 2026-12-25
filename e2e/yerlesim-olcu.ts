// Yerleşim ölçüsü: sayfanın içinde koşar (hiçbir şey içe aktarmaz; işlevler metne çevrilip sayfaya konur).
// Ne arar: (a) başlık komşusuna biner, (b) başlığın üstü boş değildir ya da altından dardır, (c) başlık sütun
// arasında bölünür, (d) kardeş kutular üst üste biner, (e) satır 80 harfi geçer, (f) sayfa yana taşar.
interface Kutu {
  oge: Element;
  sol: number;
  sag: number;
  ust: number;
  alt: number;
}

const EN_UZUN_SATIR = 80;
const BASLIK = "h1, h2, h3, h4";
/** Bilerek üst üste çizilen ya da kendi testi olan parçalar: aygıtın içi ve açık olmayan pencere. Canlı önizlemenin
 * çerçevesi içi (`.cz`) uygulamanın gerçek ekranıdır: ölçüsü ve dizilişi uygulamanınkidir (ADR 0009), sitenin
 * başlık ve satır kuralları ona uygulanmaz. Cihazlar bilerek birbirine biner (`.sahne-cihazlar`, ADR 0014): ders,
 * başlık ve düğme örtülmediğini e2e/ortak/sahne.spec.ts ölçer. Sahnenin gerisi (altındaki söz) burada ölçülür.
 * Üç adımın çizimleri (`.adim__cizim`, ADR 0019) süstür: eğik kâğıdın satır kutuları birbirine girer, yazısı girmez. */
const DISARIDA =
  ".as-aygit__govde, .sahne-cihazlar, .adim__cizim, dialog, script, style, noscript, template, svg";

function gorunur(oge: Element): boolean {
  if (oge.closest(".as-gorunmez")) return false;
  if (!oge.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: true })) return false;
  const k = oge.getBoundingClientRect();
  return k.width > 1 && k.height > 1;
}

function kutulari(oge: Element): Kutu[] {
  return [...oge.getClientRects()]
    .filter((k) => k.width > 1 && k.height > 1)
    .map((k) => ({
      oge,
      sol: k.left,
      sag: k.right,
      ust: k.top + scrollY,
      alt: k.bottom + scrollY,
    }));
}

function adi(oge: Element): string {
  const soz = (oge.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
  const sinif = typeof oge.className === "string" ? oge.className.split(" ")[0] : "";
  return `${oge.tagName.toLowerCase()}${sinif ? `.${sinif}` : ""} "${soz}"`;
}

function binme(a: Kutu, b: Kutu): number {
  const en = Math.min(a.sag, b.sag) - Math.max(a.sol, b.sol);
  const boy = Math.min(a.alt, b.alt) - Math.max(a.ust, b.ust);
  return Math.min(en, boy);
}

/** Kendi yazısı, görüntüsü ya da kenarı olan ögeler: gözün gördüğü kutular. */
function yapraklar(ana: Element): Element[] {
  const kendi = (o: Element): boolean =>
    /^(IMG|INPUT|SELECT|TEXTAREA|BUTTON|FIGURE|TABLE)$/.test(o.tagName) ||
    o.matches(".as-dugme, .as-kagit, .as-not, .as-sss, .as-adimlar > li") ||
    [...o.childNodes].some((c) => c.nodeType === 3 && (c.textContent ?? "").trim() !== "");
  // Sahnenin ve çizimin içi ölçülmez ama kendisi bir kutudur: başlığından sonra okunan odur.
  const olculur = (o: Element): boolean =>
    o.matches(".sahne-cihazlar, .adim__cizim") || (!o.matches(DISARIDA) && kendi(o));
  return [...ana.querySelectorAll("*")].filter(
    (o) => !o.parentElement?.closest(DISARIDA) && olculur(o) && gorunur(o),
  );
}

/** Başlıktan sonra okunan öge altındaysa ona kalan boşluk; yanındaysa (başlık solda, metin sağda) NaN. */
function altBosluk(baslik: Element, b: Kutu, obur: Kutu[]): number {
  const sonraki = obur.find((k) => baslik.compareDocumentPosition(k.oge) & 4);
  const altinda = sonraki && Math.min(b.sag, sonraki.sag) > Math.max(b.sol, sonraki.sol);
  return altinda && sonraki.ust >= b.alt - 1 ? sonraki.ust - b.alt : Number.NaN;
}

/** (a), (b) ve (c): başlık komşularıyla karşılaştırılır; üst boşluk aynı sütundaki en yakın ögeye ölçülür. */
function baslikKusurlari(baslik: Element, hepsi: Kutu[]): string[] {
  const kusur: string[] = [];
  const [b, ...parca] = kutulari(baslik);
  if (!b) return kusur;
  if (parca.length > 0) kusur.push(`(c) bölünen başlık: ${adi(baslik)}`);
  const obur = hepsi.filter((k) => !baslik.contains(k.oge) && !k.oge.contains(baslik));
  for (const k of obur) {
    if (binme(b, k) > 1) kusur.push(`(a) başlığa biniyor: ${adi(baslik)} × ${adi(k.oge)}`);
  }
  const sutun = obur.filter((k) => Math.min(b.sag, k.sag) - Math.max(b.sol, k.sol) > 1);
  const ust = b.ust - Math.max(...sutun.filter((k) => k.alt <= b.ust + 1).map((k) => k.alt));
  const alt = altBosluk(baslik, b, obur);
  const olcu = `${adi(baslik)} üstü ${Math.round(ust)}, altı ${Math.round(alt)}`;
  if (ust < 4) kusur.push(`(b) başlığın üstü yapışık: ${olcu}`);
  else if (ust < alt - 1 && !baslik.closest("summary")) {
    kusur.push(`(b) başlığın üstü altından dar: ${olcu}`);
  }
  return kusur;
}

/** Aygıt çerçeveleri yan yana dururken birbirine en çok beşte bir girebilir (ana sayfanın üçlüsü). */
function aygitPayi(a: Kutu, b: Kutu): boolean {
  if (![a, b].every((k) => k.oge.matches(".as-aygit"))) return false;
  const alan = (k: Kutu) => (k.sag - k.sol) * (k.alt - k.ust);
  const en = Math.min(a.sag, b.sag) - Math.max(a.sol, b.sol);
  const boy = Math.min(a.alt, b.alt) - Math.max(a.ust, b.ust);
  return en * boy <= Math.max(alan(a), alan(b)) / 5;
}

/** (d): akıştaki blok kardeşler; satır içi, konumlu ve süs ögeleri dışında. */
function kardesKusurlari(ana: Element): string[] {
  const kusur: string[] = [];
  const blok = (o: Element): boolean => {
    const s = getComputedStyle(o);
    return !s.display.startsWith("inline") && !/absolute|fixed/.test(s.position) && gorunur(o);
  };
  for (const kap of [ana, ...ana.querySelectorAll("*")]) {
    if (kap.children.length < 2 || kap.closest(DISARIDA)) continue;
    const cocuklar = [...kap.children].filter(blok).map(kutulari);
    cocuklar.forEach((a, i) => {
      for (const b of cocuklar.slice(i + 1)) {
        const [x, y] = [a[0], b[0]];
        if (x && y && a.some((k) => b.some((m) => binme(k, m) > 1 && !aygitPayi(k, m)))) {
          kusur.push(`(d) kardeşler biniyor: ${adi(x.oge)} × ${adi(y.oge)}`);
        }
      }
    });
  }
  return kusur;
}

/** (e): sözcükler satırlara dizilir, en uzun satırın harfi sayılır. */
function enUzunSatir(oge: Element): number {
  const satirlar = new Map<string, number>();
  const gezgin = document.createTreeWalker(oge, NodeFilter.SHOW_TEXT);
  const alan = document.createRange();
  for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
    for (const s of (d.textContent ?? "").matchAll(/\S+/g)) {
      alan.setStart(d, s.index);
      alan.setEnd(d, s.index + s[0].length);
      const k = alan.getClientRects()[0];
      if (!k) continue;
      const satir = `${Math.round(k.bottom / 6)}`;
      satirlar.set(satir, (satirlar.get(satir) ?? -1) + s[0].length + 1);
    }
  }
  return Math.max(0, ...satirlar.values());
}

function satirKusurlari(ana: Element): string[] {
  return [...ana.querySelectorAll("p, li, dd")]
    .filter(
      (o) => !o.closest(`${DISARIDA}, table, nav`) && gorunur(o) && !o.querySelector("p, li, div"),
    )
    .map((o) => [adi(o), enUzunSatir(o)] as const)
    .filter(([, n]) => n > EN_UZUN_SATIR)
    .map(([ad, n]) => `(e) satır ${n} harf: ${ad}`);
}

/** Sayfanın o andaki bütün yerleşim kusurları. */
function yerlesimKusurlari(): string[] {
  const ana = document.querySelector("main") ?? document.body;
  const hepsi = yapraklar(ana).flatMap(kutulari);
  const basliklar = [...ana.querySelectorAll(BASLIK)].filter(
    (b) => gorunur(b) && !b.closest(DISARIDA),
  );
  const tasma = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  return [
    ...basliklar.flatMap((b) => baslikKusurlari(b, hepsi)),
    ...kardesKusurlari(ana),
    ...satirKusurlari(ana),
    ...(tasma > 0 ? [`(f) yana taşma: ${tasma} px`] : []),
  ];
}

/** Sayfaya konacak betik: `window.yerlesimKusurlari()`. */
export const SAYFA_BETIGI = [
  `const EN_UZUN_SATIR = ${EN_UZUN_SATIR}, BASLIK = ${JSON.stringify(BASLIK)}, DISARIDA = ${JSON.stringify(DISARIDA)};`,
  ...[
    gorunur,
    kutulari,
    adi,
    binme,
    yapraklar,
    altBosluk,
    aygitPayi,
    baslikKusurlari,
    kardesKusurlari,
    enUzunSatir,
    satirKusurlari,
    yerlesimKusurlari,
  ].map(String),
  "window.yerlesimKusurlari = yerlesimKusurlari;",
].join("\n");
