// Kök adresin dili (saf, ADR 0017). Türkçe okuyan ziyaretçi tarayıcısı başka dilde olsa da Türkçeyi görsün: tarayıcının
// dil listesinde herhangi bir sırada `tr` varsa Türkçe, yoksa `de` varsa Almanca, kalan herkes İngilizce. Başlık yoksa
// (bağlantı önizleme botları) Türkçe. Seçim saklanmaz, çerez yoktur.
import type { Dil } from "./iletisim";

/** `Accept-Language` içindeki ana diller; q=0 "istemiyorum" demektir, sayılmaz. */
function istenenler(baslik: string): string[] {
  return baslik.split(",").flatMap((parca) => {
    const [etiket = "", ...ekler] = parca.split(";").map((p) => p.trim().toLowerCase());
    const istemez = ekler.some((e) => /^q\s*=\s*0(\.0*)?$/.test(e));
    return istemez ? [] : [etiket.split("-")[0] ?? ""];
  });
}

export function kokDili(baslik: string | null): Dil {
  if (baslik === null || baslik.trim() === "") return "tr";
  const diller = istenenler(baslik);
  return (["tr", "de"] as const).find((d) => diller.includes(d)) ?? "en";
}
