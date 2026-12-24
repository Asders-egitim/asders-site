// Liste maddesi: düz cümle ya da kalın girişli çift ("Girişi: açıklaması").
export type Madde = string | readonly [giris: string, metin: string];

/** Maddenin düz metni (yapısal veri ve testler için). */
export function maddeMetni(m: Madde): string {
  return typeof m === "string" ? m : `${m[0]}: ${m[1]}`;
}
