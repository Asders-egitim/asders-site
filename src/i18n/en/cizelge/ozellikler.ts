// İngilizce Özellikler sayfası (tr/cizelge/ozellikler.ts).
import type { UrunSozleri } from "../../tr/cizelge";
import { dizmeBolumleri } from "./ozellikler-dizme";
import { kagitBolumleri } from "./ozellikler-kagit";
import { surumNotu } from "./surum-sozu";

const bolumler = [...dizmeBolumleri, ...kagitBolumleri];

export const ozellikler: UrunSozleri["ozellikler"] = {
  seoBaslik: "Features",
  seoAciklama:
    "How ASDers Çizelge places lessons, whom it suggests when a teacher is absent, how it takes lists from Excel and which sheets it prints: all on this page.",
  baslik: "Features",
  ...(surumNotu() && { giris: surumNotu().trim() }),
  yapmaz: "What does ASDers Çizelge not do?",
  ayrinti: "Details",
  daha: "More features",
  gorselliler: bolumler.filter((b) => b.gorsel),
  kisalar: bolumler.filter((b) => !b.gorsel),
};
