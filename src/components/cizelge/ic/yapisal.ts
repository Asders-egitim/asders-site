// Yapısal veri (schema.org): Yardım'da FAQPage, rehber yazısında Article. Uydurma alan yazılmaz.
import { maddeMetni } from "../../../i18n/tr/cizelge/madde";
import type { YardimSorusu } from "../../../i18n/tr/cizelge/yardim-tip";

export function sssSemasi(sorular: readonly YardimSorusu[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sorular.map((s) => ({
      "@type": "Question",
      name: s.soru,
      acceptedAnswer: {
        "@type": "Answer",
        text: [...s.yanit, ...(s.maddeler ?? []).map(maddeMetni), s.son ?? ""].join(" ").trim(),
      },
    })),
  };
}

interface YaziBilgisi {
  baslik: string;
  aciklama: string;
  tarih: Date;
  dil: string;
  url: string;
  yazarlar: readonly string[];
  yayinci: { ad: string; adres: string };
}

export function yaziSemasi(y: YaziBilgisi): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: y.baslik,
    description: y.aciklama,
    datePublished: y.tarih.toISOString(),
    inLanguage: y.dil,
    url: y.url,
    mainEntityOfPage: y.url,
    author: y.yazarlar.map((name) => ({ "@type": "Person", name })),
    publisher: { "@type": "Organization", name: y.yayinci.ad, url: y.yayinci.adres },
  };
}
