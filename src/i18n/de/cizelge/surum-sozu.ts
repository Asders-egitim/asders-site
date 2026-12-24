// Almanca sürüm notu ve basım ölçüsü; koşul tr/cizelge/surum-sozu.ts'tendir.
import { siradakiSurum } from "../../../veri/surum";
import { surumeGore } from "../../tr/cizelge/surum-sozu";

/** Sayfanın girişine eklenen tek not. Yayımlanınca boş. */
export const surumNotu = (): string =>
  surumeGore("", ` Die Installation kommt mit ${siradakiSurum}; derzeit läuft es im Browser.`);

export const basimOlcusu = `Bei einer Sechs-Tage-Woche passt ein Gesamtplan für bis zu 20 Klassen oder 40 Lehrkräfte auf ein A3-Blatt; die kleinste Schrift bleibt bei 8 Punkt. Das haben wir mit kurzen Namen am Bildschirm gemessen, nicht am Drucker. Bei langen Namen wird die Schrift kleiner, oder es werden mehr Seiten.${surumeGore("", " Die Angabe gilt für die kommende Version.")}`;
