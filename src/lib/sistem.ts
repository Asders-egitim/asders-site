// Ziyaretçinin bilgisayarı (saf): Çizelge sayfasının indirme yerinde uyan kart işaretlenir. Telefon, tablet ve tanınmayan
// aygıtta boş döner: orada indirilecek bir şey yoktur.
export type Sistem = "windows" | "linux" | "mac" | "";

/** iPad kendini Mac diye tanıtır; dokunma noktasından ayrılır. */
export function sistem(kimlik: string, dokunma: number): Sistem {
  if (/Android|iPhone|iPad|Mobile|CrOS/.test(kimlik)) return "";
  if (kimlik.includes("Windows")) return "windows";
  if (kimlik.includes("Macintosh")) return dokunma > 1 ? "" : "mac";
  return kimlik.includes("Linux") ? "linux" : "";
}
