// Ürün vurgusu (saf): paketin css/urun/<ad>.css dosyası sayfanın kökünü (:root) boyar. ASDers sitesinde
// vurgu yalnız o ürünün kartında geçmeli; bu yüzden seçiciler ürünün sınıfıyla kapsanır. Değerler
// paketten okunur, elle kopyalanmaz.

export const urunSinifi = (kimlik: string): string => `urun--${kimlik}`;

export function kapsanmisVurgu(css: string, kimlik: string): string {
  const sinif = `.${urunSinifi(kimlik)}`;
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/:root(\[[^\]]*\])?/g, (_tum, oznitelik: string | undefined) =>
      oznitelik === undefined ? sinif : `:root${oznitelik} ${sinif}`,
    )
    .trim();
}
