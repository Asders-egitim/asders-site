import { describe, expect, it } from "vitest";
import { sssSemasi, yaziSemasi } from "./yapisal";

describe("yapısal veri", () => {
  it("FAQPage: her soru, cevabın paragrafları ve maddeleriyle tek metin olur", () => {
    const veri = sssSemasi([
      { kimlik: "a", soru: "Soru?", yanit: ["Bir."], maddeler: ["İki."], son: "Üç." },
      { kimlik: "b", soru: "Öbür?", yanit: ["Evet."] },
    ]);
    expect(veri["@type"]).toBe("FAQPage");
    expect(veri.mainEntity).toEqual([
      {
        "@type": "Question",
        name: "Soru?",
        acceptedAnswer: { "@type": "Answer", text: "Bir. İki. Üç." },
      },
      { "@type": "Question", name: "Öbür?", acceptedAnswer: { "@type": "Answer", text: "Evet." } },
    ]);
  });

  it("Article: yazarlar kişi, yayıncı kurum; uydurma alan yok", () => {
    const veri = yaziSemasi({
      baslik: "Başlık",
      aciklama: "Açıklama",
      tarih: new Date("2026-12-23T00:00:00Z"),
      dil: "tr",
      url: "https://ornek.example.com/tr/rehber/x/",
      yazarlar: ["Bir Kişi", "İki Kişi"],
      yayinci: { ad: "Kurum", adres: "https://ornek.example.com" },
    });
    expect(veri).toMatchObject({
      "@type": "Article",
      datePublished: "2026-12-23T00:00:00.000Z",
      author: [
        { "@type": "Person", name: "Bir Kişi" },
        { "@type": "Person", name: "İki Kişi" },
      ],
      publisher: { "@type": "Organization", name: "Kurum" },
    });
    expect(Object.keys(veri)).not.toContain("image");
  });
});
