// "Bu sayfada" listesinde hangi bölümün işaretleneceği (saf; ölçüler görünüme göredir).
// Paketin betiği sayfanın başında yan yana duran bölümlerde sonuncuyu işaretliyordu; kural burada:
// - sayfanın başında hiçbiri (kaydırılamayan sayfada yalnız basılan bağlantı);
// - yan yana duran bölümlerde hangisinin okunduğu bilinemez: hiçbiri (basılan bağlantı dışında);
// - yoksa başlığı görünümün %30 çizgisini geçen son bölüm. Sayfanın sonuna doğru çizgi aşağı iner: kısa son
//   bölümler de sırası gelince işaretlenir.

export interface Kutu {
  ust: number;
  alt: number;
  sol: number;
  sag: number;
}

export interface Gorunum {
  boy: number;
  /** Sayfanın kaydırıldığı pay. */
  kaydirma: number;
  /** Aşağıda kalan kaydırma payı. */
  kalan: number;
}

const ESIK = 0.3;
/** Bu kadar kaydırma "sayfanın başı" (ve sonu) sayılır. */
const UC = 8;

const yanYana = (a: Kutu, b: Kutu): boolean =>
  (b.sol >= a.sag - 1 || a.sol >= b.sag - 1) && Math.min(a.alt, b.alt) - Math.max(a.ust, b.ust) > 1;

function cizgi({ boy, kaydirma, kalan }: Gorunum): number {
  const pay = boy * (1 - ESIK);
  const yakinlik = Math.max(0, pay - kalan) / pay;
  return boy * ESIK + pay * yakinlik * Math.min(1, kaydirma / pay);
}

/** Basılan bağlantının bölümü hâlâ okunan yer mi? */
function adresGecerli(kutular: readonly Kutu[], g: Gorunum, adres: number, aday: number): boolean {
  const k = kutular[adres];
  if (!k || k.ust >= g.boy || k.alt <= 0) return false;
  const secilen = kutular[aday];
  return (
    g.kalan <= UC ||
    (k.ust >= -UC && k.ust <= cizgi(g)) ||
    (secilen !== undefined && yanYana(k, secilen))
  );
}

/**
 * İşaretlenecek bölümün sırası; yoksa -1. `kutular` sayfadaki sırayla, `adres` adresteki çapanın bölümü.
 */
export function bulunan(kutular: readonly Kutu[], g: Gorunum, adres = -1): number {
  if (g.kaydirma <= UC) {
    return g.kalan <= UC && adresGecerli(kutular, g, adres, -1) ? adres : -1;
  }
  const esik = cizgi(g);
  const aday = kutular.findLastIndex((k) => k.ust <= esik);
  if (adresGecerli(kutular, g, adres, aday)) return adres;
  const secilen = kutular[aday];
  // Bölüm yukarıda kalıp görünmüyorsa (sayfanın sonunda kapanış ve alt bilgi) ya da yanında başka bölüm varsa yok.
  if (!secilen || secilen.alt <= 0 || kutular.some((k) => yanYana(k, secilen))) return -1;
  return aday;
}
