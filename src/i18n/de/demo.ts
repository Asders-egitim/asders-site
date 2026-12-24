// Almanca sahnenin bütün sözleri; anahtarlar tr/cizelge/demo.ts ile aynı. Pazartesi'den cumaya (ADR 0017).
import type { Yer } from "../../demo/cekirdek/tipler";
import { gunAraligi, okunanDers, type Ret } from "../demo-ortak";
import type { Demo } from "../tr/cizelge/demo";
import { dersYeri, ornek, takvim, uygulama } from "./demo-uygulama";

const site: Demo["site"] = {
  orneginAdi: "Live-Beispiel: derselbe Stundenplan auf Computer, Tablet und Telefon",
  ornek: "Wählen Sie eine Stunde.",
  ornekSonu: "Nichts wird gespeichert.",
  ornekDurgun: "Ein Beispielstundenplan.",
  isaretlerBaslik: "Legende",
  isaretler: [
    { im: "olur", simge: "●", metin: "Passt" },
    { im: "takas", simge: "⇄", metin: "Tausch möglich" },
    { im: "engel", simge: "✕", metin: "Passt nicht" },
  ],
  cihazlar: { ekran: "Computer", tablet: "Tablet", telefon: "Telefon" },
  oneAl: {
    ekran: "Computer nach vorn holen",
    tablet: "Tablet nach vorn holen",
    telefon: "Telefon nach vorn holen",
  },
};

function konamaz({ neden, gecemeyen }: Ret): string {
  const takilan = gecemeyen ? `${gecemeyen.ogretmen.ad} kann nicht an die alte Stelle, ` : "";
  switch (neden.tur) {
    case "ara":
      return "passt nicht: Die Doppelstunde würde die lange Pause teilen";
    case "sabit":
      return "passt nicht: Die Stunde dort ist angeheftet";
    case "kapali":
      return `passt nicht: ${takilan}${neden.ogretmen.ad} ist an dem Tag nicht da`;
    case "mesgul":
      return `passt nicht: ${takilan}${neden.ogretmen.ad} ist dann bei Klasse ${neden.sinif.ad}`;
    case "gunluk":
      return `passt nicht: ${takilan}an dem Tag gibt es schon ${neden.sinir} Stunden ${neden.ders.ogretmen.brans}`;
  }
}

/** Yalnız okuyucuya, en çok üç tanesi: "Montag, 5. Stunde; Dienstag, 5. Stunde; und 4 weitere". */
const uygunSaatler = (yerler: readonly Yer[]): string => {
  const kalan = yerler.length - 3;
  return `${yerler.slice(0, 3).map(takvim.yerAdi).join("; ")}${kalan > 0 ? `; und ${kalan} weitere` : ""}`;
};

const okuyucu: Demo["okuyucu"] = {
  gozAdi: (yer, ders, sonuc) => {
    const ad = ders
      ? `${ders.ogretmen.ad}, ${ders.ogretmen.brans}, ${dersYeri(yer)}`
      : `Leer, ${takvim.yerAdi(yer)}`;
    return sonuc ? `${ad}, ${sonuc}` : ad;
  },
  tablo: (ilk, son) =>
    `Stundenplan von drei Klassen; angezeigt: ${gunAraligi(takvim.gunler, ilk, son)}`,
  klavye:
    "Mit den Pfeiltasten bewegen; Bild auf und Bild ab wechseln den Tag. T nimmt eine Stunde auf, Eingabe legt sie ab, Esc bricht ab, Strg+Z macht rückgängig. Mit einer Stunde in der Hand wechseln Pfeil auf und ab den Tag; Strg mit Pfeil links oder rechts springt zu einer passenden Stunde.",
  dizildi: (saat) => `Plan fertig, ${saat} Unterrichtsstunden eingeplant.`,
  alindi: (ders, { yerler, yerYok, klavye }) =>
    `Stunde von ${ders.ogretmen.ad} aufgenommen. ${yerler.length > 0 ? `Passt: ${uygunSaatler(yerler)}` : yerYok}.${klavye ? " Strg mit Pfeil links oder rechts springt zu einer passenden Stunde." : ""}`,
  sonuc: { olur: "passt", takas: "Tausch möglich" },
  konamaz,
  diziliyor: "Wird erstellt.",
  bastanDizildi: (saat) =>
    `Der Stundenplan wurde neu erstellt, ${saat} Unterrichtsstunden. Die verschobene Stunde ist wieder an ihrem alten Platz.`,
  tasindi: (ders) =>
    `${okunanDers(ders)}: verschoben${ders.yer ? ` auf ${dersYeri(ders.yer)}` : ""}. Auch auf den anderen Geräten geändert.`,
  yerDegisti: (ders, obur) =>
    `${okunanDers(ders)} und ${okunanDers(obur)} getauscht. Auch auf den anderen Geräten geändert.`,
  geriAlindi: "Die letzte Änderung wurde rückgängig gemacht.",
  sayfa: (ilk, son) => `Angezeigt: ${gunAraligi(takvim.gunler, ilk, son)}.`,
  onde: {
    ekran: "Computer ist vorn.",
    tablet: "Tablet ist vorn.",
    telefon: "Telefon ist vorn.",
  },
};

export const demoDe: Demo = {
  ...ornek,
  ...takvim,
  uygulama,
  site,
  okuyucu,
  telefon: {
    brans: (brans) => `Lehrkraft für ${brans}`,
    ders: (saat, sinif) => `${uygulama.zilBasi(saat)} ${sinif}`,
    sinifKolu: "",
    kisaSinif: uygulama.kisaSinif,
    haftasi: "Woche der Lehrkraft",
    dersYok: "Frei",
    kapali: "Nicht da",
  },
};
