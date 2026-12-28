// Almanca Özellikler sayfası (tr/cizelge/ozellikler.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { dizmeBolumleri } from "./ozellikler-dizme";
import { kagitBolumleri } from "./ozellikler-kagit";
import { surumNotu } from "./surum-sozu";

const tumu = dizmeBolumleri.concat(kagitBolumleri);

export const ozellikler: UrunSozleri["ozellikler"] = {
  gorselliler: tumu.filter((b) => b.gorsel),
  kisalar: tumu.filter((b) => !b.gorsel),
  seoBaslik: "Funktionen",
  seoAciklama:
    "Wie ASDers Çizelge Stunden verteilt, wen es bei Ausfall vorschlägt, wie es Listen aus Excel übernimmt und welche Pläne es druckt: alles auf dieser Seite.",
  baslik: "Funktionen",
  ...(surumNotu() && { giris: surumNotu().trim() }),
  yapmaz: "Was macht ASDers Çizelge nicht?",
  ayrinti: "Einzelheiten",
  daha: "Weitere Funktionen",
};
