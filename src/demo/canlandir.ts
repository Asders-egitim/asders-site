// Hareketler (WAAPI; CSP satır içi stile izin vermez). Süreler paketin belirteçlerinden okunur,
// "hareketi azalt" ayarında belirteçler 0 olduğu için hiçbir şey oynamaz.

/** CSS süresini milisaniyeye çevirir ("180ms" ya da küçültülmüş ".18s"). */
function sureOku(oge: Element, ad: string): number {
  const deger = getComputedStyle(oge).getPropertyValue(ad).trim();
  const sayi = Number.parseFloat(deger) || 0;
  return deger.endsWith("ms") ? sayi : sayi * 1000;
}

const orta = (r: DOMRect) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 });

interface Ucus {
  /** Süre belirtecinin adı. */
  readonly sure: string;
  /** Verilirse hareket kutunun şimdiki yerinden değil bu ögenin üstünden başlar. */
  readonly kaynak?: DOMRect;
}

/** `degistir` kutunun yerini değiştirir; kutu eski yerinden yenisine kayar. */
export function ucur(kutu: HTMLElement, degistir: () => void, { sure, kaynak }: Ucus): void {
  const a = orta(kaynak ?? kutu.getBoundingClientRect());
  degistir();
  const b = orta(kutu.getBoundingClientRect());
  const duration = sureOku(kutu, sure);
  if (duration === 0 || (a.x === b.x && a.y === b.y)) {
    return;
  }
  const easing = getComputedStyle(kutu).getPropertyValue("--as-yay").trim() || "ease";
  kutu.animate(
    [
      { translate: `${a.x - b.x}px ${a.y - b.y}px`, zIndex: 5 },
      { translate: "0px 0px", zIndex: 5 },
    ],
    { duration, easing },
  );
}

/** Ögeye bir süre nitelik verir (parlama, vurgu, taralı sütun). */
export function anlik(oge: Element, nitelik: string, ms: number): void {
  oge.removeAttribute(nitelik);
  // Aynı hareket yeniden başlasın diye tarayıcıya ara durum gösterilir.
  oge.getBoundingClientRect();
  oge.setAttribute(nitelik, "");
  window.setTimeout(() => oge.removeAttribute(nitelik), ms);
}
