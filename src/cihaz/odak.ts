// Odak halkasının kararı (ADR 0024). Uygulama ayrı pencerede çizilir: odak oradayken sitedeki `:focus-within` her
// tarayıcıda eşleşmez. Uygulama odağın geldiğini ve gittiğini iletiyle bildirir; halka yalnız klavyeyle gezene yanar.
import { ODAK, ODAKSIZ } from "./adres";

let klavye = false;
let izleniyor = false;

/** Sitedeki son girdiyi izlemeye başlar: tuş klavyedir, basış ve dokunuş değildir. */
export function girdiyiIzle(): void {
  if (izleniyor) return;
  izleniyor = true;
  const yaz = (deger: boolean) => () => {
    klavye = deger;
  };
  window.addEventListener("keydown", yaz(true), true);
  window.addEventListener("pointerdown", yaz(false), true);
}

/** Ziyaretçinin sitedeki son girdisi klavye miydi. */
export const sitedeKlavye = (): boolean => klavye;

/**
 * İletiye göre halka yanar mı; `undefined`: ileti odakla ilgili değil. Tuşu uygulama görmüşse (`klavye: true`) yanar.
 * Görmemişse odak siteden gelmiştir: ziyaretçinin sitedeki son girdisine bakılır.
 */
export function odakHalkasi(ileti: unknown, sitedeKlavyeyle: boolean): boolean | undefined {
  if (typeof ileti !== "object" || ileti === null) return undefined;
  const { tur, klavye: uygulamadaKlavye } = ileti as Record<string, unknown>;
  if (tur === ODAKSIZ) return false;
  if (tur !== ODAK) return undefined;
  return uygulamadaKlavye === true || sitedeKlavyeyle;
}
