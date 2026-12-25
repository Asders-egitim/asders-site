// Odak halkasının kararı (ADR 0024). Uygulama ayrı pencerede çizilir: odak oradayken sitedeki `:focus-within` her
// tarayıcıda eşleşmez. Uygulama odağın geldiğini ve gittiğini iletiyle bildirir; halka yalnız klavyeyle gezene yanar.
import { ODAK, ODAKSIZ } from "./adres";

/** Ziyaretçinin son girdisi klavye miydi; sitedeki ve uygulamadaki tuş ile basış birlikte sayılır. */
let klavyeyle = false;

const tus = () => {
  klavyeyle = true;
};
const basis = () => {
  klavyeyle = false;
};

/** Sitedeki girdiyi izlemeye başlar; aynı dinleyici iki kez eklenmez. */
export function girdiyiIzle(): void {
  window.addEventListener("keydown", tus, true);
  window.addEventListener("pointerdown", basis, true);
}

/** Uygulamanın iletisinde bildirdiği kendi girdisi: Tab "klavye", basış "fare". */
function uygulamadakiGirdi(girdi: unknown, onceki: boolean): boolean {
  if (girdi === "klavye") return true;
  if (girdi === "fare") return false;
  return onceki;
}

/**
 * İletiden sonra halka yanar mı ve son girdi klavye mi (saf); `undefined`: ileti odakla ilgili değil.
 * Uygulama kendi girdisini bildirmediyse odak siteden gelmiştir: sitedeki son girdi geçerlidir.
 */
export function odakKarari(
  ileti: unknown,
  onceki: boolean,
): { halka: boolean; klavyeyle: boolean } | undefined {
  if (typeof ileti !== "object" || ileti === null) return undefined;
  const { tur, girdi } = ileti as Record<string, unknown>;
  if (tur !== ODAK && tur !== ODAKSIZ) return undefined;
  const simdi = uygulamadakiGirdi(girdi, onceki);
  return { halka: tur === ODAK && simdi, klavyeyle: simdi };
}

/** Uygulamanın iletisine göre halka yanar mı; `undefined`: ileti odakla ilgili değil. */
export function odakHalkasi(ileti: unknown): boolean | undefined {
  const karar = odakKarari(ileti, klavyeyle);
  if (!karar) return undefined;
  klavyeyle = karar.klavyeyle;
  return karar.halka;
}
