// Tarz sayfasının kaynağı (saf): belirteç değerleri paketin CSS'inden, tablolar ve maddeler
// docs/TASARIM-DILI.md'den okunur. Sayfaya elle değer kopyalanmaz.

export interface Belirtec {
  ad: string;
  deger: string;
}

/** İlk `:root { ... }` bloğundaki renk belirteçleri (açık tema), dosyadaki sırayla. */
export function renkBelirtecleri(css: string): Belirtec[] {
  const blok = /:root\s*\{([^}]*)\}/.exec(css.replace(/\/\*[\s\S]*?\*\//g, ""))?.[1] ?? "";
  return [...blok.matchAll(/(--as-[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/g)].map((m) => ({
    ad: m[1] ?? "",
    deger: m[2] ?? "",
  }));
}

/** `## ...` başlığı verilen bölümün satırları. */
function bolumSatirlari(md: string, baslik: string): string[] {
  const satirlar = md.split(/\r?\n/);
  const bas = satirlar.indexOf(baslik);
  if (bas === -1) throw new Error(`TASARIM-DILI.md içinde bölüm yok: ${baslik}`);
  const govde = satirlar.slice(bas + 1);
  const son = govde.findIndex((s) => s.startsWith("## "));
  return son === -1 ? govde : govde.slice(0, son);
}

const duz = (metin: string): string => metin.replaceAll("`", "").trim();

export interface Tablo {
  basliklar: string[];
  satirlar: string[][];
}

export function bolumTablosu(md: string, baslik: string): Tablo {
  const [basliklar = [], , ...satirlar] = bolumSatirlari(md, baslik)
    .filter((s) => s.startsWith("|"))
    .map((s) => s.split("|").slice(1, -1).map(duz));
  return { basliklar, satirlar };
}

export function bolumMaddeleri(md: string, baslik: string): string[] {
  return bolumSatirlari(md, baslik)
    .filter((s) => s.startsWith("- "))
    .map((s) => duz(s.slice(2)));
}
