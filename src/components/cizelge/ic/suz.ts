// Yardım'daki süzme kutusu: yazdıkça soruları süzer, soru kalmayan bölümü ve içindekilerdeki bağlantısını
// gizler. Yazılan her söz bölümün başlığında, sorunun metninde ya da görünmeyen arama sözlerinde
// (`data-ara`) geçmelidir: "ödeme" yazınca "Lisans ve ödeme" bölümünün soruları çıkar.
// Betik yoksa kutu hiç görünmez (HTML'de `hidden` gelir).
/** Küçük harf; derlemenin koyduğu bölünmez boşluk ve görünmez bağlayıcı aramayı bozmaz. */
const kucult = (s: string): string =>
  s
    .replace(/\u2060/g, "")
    .replace(/\u00a0/g, " ")
    .toLocaleLowerCase("tr-TR");

/** Gizlenen bölüme götüren bağlantı ölü kalmasın diye listeden de çıkar. */
function baglantiyiGizle(kimlik: string, gizli: boolean): void {
  const bag = document.querySelector(`.as-icindekiler a[href="#${kimlik}"]`)?.parentElement;
  if (bag) bag.hidden = gizli;
}

export function suzmeyiKur(): void {
  const kutu = document.querySelector<HTMLInputElement>("[data-suz]");
  const durum = document.querySelector<HTMLElement>("[data-suz-durum]");
  if (!kutu || !durum) return;
  const bolumler = [...document.querySelectorAll<HTMLElement>("[data-bolum]")];
  const sorular = bolumler.flatMap((b) => {
    const baslik = b.querySelector("h2")?.textContent ?? "";
    return [...b.querySelectorAll<HTMLDetailsElement>(".as-sss > details")].map((oge) => ({
      oge,
      metin: kucult(`${baslik} ${oge.textContent ?? ""} ${oge.dataset.ara ?? ""}`),
    }));
  });
  const suz = (): void => {
    const sozler = kucult(kutu.value).split(/\s+/).filter(Boolean);
    const bos = sozler.length === 0;
    for (const { oge, metin } of sorular) oge.hidden = !sozler.every((s) => metin.includes(s));
    for (const b of bolumler) {
      b.hidden = !bos && !b.querySelector(".as-sss > details:not([hidden])");
      baglantiyiGizle(b.id, b.hidden);
    }
    const sayi = sorular.filter((s) => !s.oge.hidden).length;
    const soz =
      sayi === 0 ? durum.dataset.yok : durum.dataset.bulundu?.replace("{n}", String(sayi));
    durum.textContent = bos ? "" : (soz ?? "");
  };
  kutu.addEventListener("input", suz);
  for (const oge of document.querySelectorAll<HTMLElement>("[data-suz-kabi]")) oge.hidden = false;
  suz();
}
