// Rehber liste ve yazı sayfasının sözleri; yazıların kendisi src/content/blog/tr/ altındadır. Rehber yalnız Türkçedir
// (ADR 0018): bu yüzden ürün sözlerinin (index.ts) parçası değildir.
export const rehber = {
  /** ASDers sayfalarının alt bilgisinde, ürün açıkken. */
  bagi: "Rehber",
  /** Listenin yalnız ekran okuyucuya görünen bölüm başlığı. */
  listeBasligi: "Yazılar",
  /** Yazıların sonundaki ortak çağrı (components/RehberSonu.astro). */
  son: {
    cumle: "ASDers Çizelge ders programını sizin kurallarınızla dizer.",
    dene: "Örnek haftayı deneyin",
  },
  seoBaslik: "Rehber",
  seoAciklama:
    "Dershane ve kurs yöneticileri için yazılar: ders programı nasıl hazırlanır, öğretmenin gelemediği saat nasıl sorulur, hangi kâğıt kime verilir.",
  baslik: "Rehber",
  giris:
    "Bu yazılar, ders programını nasıl yaparsanız yapın, işinize yarar: kâğıtta, Excel’de ya da ASDers Çizelge’de.",
  yazar: "Yazanlar: Adem Semiz (öğretmen ve idareci), Alparslan Semiz (yazılımcı)",
  /** Yapısal veride yazar adları; `yazar` satırındaki iki kişi. */
  yazarlar: ["Adem Semiz", "Alparslan Semiz"],
  listeyeDon: "Bütün yazılar",
  obur: "Öbür yazılar",
  /** Yazıdaki hazır ileti ve tablonun düğmeleri (betik ekler). */
  arac: {
    kopyala: "İletiyi kopyala",
    kopyalandi: "Kopyalandı",
    secildi: "İleti seçildi; Ctrl+C ile kopyalayın.",
    yazdir: "Yalnız iletiyi ve tabloyu yazdır",
  },
  akis: "Yeni yazıları haber okuyucuyla (RSS) izleyin",
};
