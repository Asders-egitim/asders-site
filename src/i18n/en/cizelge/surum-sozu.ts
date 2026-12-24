// İngilizce sürüm notu ve basım ölçüsü; koşul tr/cizelge/surum-sozu.ts'tendir.
import { siradakiSurum } from "../../../veri/surum";
import { surumeGore } from "../../tr/cizelge/surum-sozu";

/** Sayfanın girişine eklenen tek not. Yayımlanınca boş. */
export const surumNotu = (): string =>
  surumeGore("", ` Installable from version ${siradakiSurum}; for now it runs in a browser.`);

export const basimOlcusu = `For a six-day week, up to 20 classes or 40 teachers fit on a single A3 page, with no text smaller than 8 points. We measured this on screen with short names, not on a printer; longer names make the text smaller or add pages.${surumeGore("", " The measurement is for the coming version.")}`;
