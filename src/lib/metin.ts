// Saf metin yardımcıları: yer doldurma, boş parçaları atma, Türkçe tarih ve `kod` ayırma.

/** `{ad}` yerlerini doldurur. */
export function doldur(sablon: string, degerler: Record<string, string>): string {
  return sablon.replace(/\{(\w+)\}/g, (tum, ad: string) => degerler[ad] ?? tum);
}

/** İkinci cümle yalnız değeri doluysa eklenir: boş yapılandırma alanı sitede hiçbir iz bırakmaz. */
export function ekCumle(ana: string, sablon: string, degerler: Record<string, string>): string {
  if (Object.values(degerler).some((d) => d === "")) return ana;
  return `${ana} ${doldur(sablon, degerler)}`;
}

/** "Sürüm 6.1, 3 Ocak 2027, 17 MB"; bilinen parça yoksa boş metin. */
export function surumSatiri(etiket: string, surum: string, ...digerleri: string[]): string {
  return [surum && `${etiket} ${surum}`, ...digerleri].filter(Boolean).join(", ");
}

/** `2027-01-03` -> "3 Ocak 2027"; boşsa boş. */
export function gunAdi(tarih: string | Date): string {
  if (tarih === "") return "";
  return new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(tarih),
  );
}

/** "`dosya` adı" biçimindeki metni parçalar: tek sıradakiler düz, çift sıradakiler kod. */
export function kodParcalari(metin: string): string[] {
  return metin.split("`");
}
