// Yardım'daki süzme kutusu: yazdıkça soruları süzer, soru kalmayan bölümü ve içindekilerdeki bağlantısını
// gizler. Yazılan söz bölümün başlığında, sorunun metninde ve görünmeyen arama sözlerinde (`data-ara`) aranır; ekler
// ve gündelik eş sözler suz-esleme.ts'tedir.
// Betik yoksa kutu hiç görünmez (HTML'de `hidden` gelir).
import { aramaMetni, eslesenler } from "./suz-esleme";

/** Gizlenen bölüme götüren bağlantı ölü kalmasın diye listeden de çıkar. */
function baglantiyiGizle(kimlik: string, gizli: boolean): void {
  const bag = document.querySelector(`.as-icindekiler a[href="#${kimlik}"]`)?.parentElement;
  if (bag) bag.hidden = gizli;
}

export function suzmeyiKur(): void {
  const kutu = document.querySelector<HTMLInputElement>("[data-suz]");
  const durum = document.querySelector<HTMLElement>("[data-suz-durum]");
  const yaz = document.querySelector<HTMLElement>("[data-suz-yaz]");
  if (!kutu || !durum || !yaz) return;
  const bolumler = [...document.querySelectorAll<HTMLElement>("[data-bolum]")];
  const sorular = bolumler.flatMap((b) => {
    const baslik = b.querySelector("h2")?.textContent ?? "";
    return [...b.querySelectorAll<HTMLDetailsElement>(".as-sss > details")].map((oge) => ({
      oge,
      metin: aramaMetni(`${baslik} ${oge.textContent ?? ""} ${oge.dataset.ara ?? ""}`),
    }));
  });
  const suz = (): void => {
    const bos = aramaMetni(kutu.value) === "";
    const bulunan = new Set(
      eslesenler(
        kutu.value,
        sorular.map((s) => s.metin),
      ),
    );
    sorular.forEach(({ oge }, i) => {
      oge.hidden = !bulunan.has(i);
    });
    for (const b of bolumler) {
      b.hidden = !bos && !b.querySelector(".as-sss > details:not([hidden])");
      baglantiyiGizle(b.id, b.hidden);
    }
    const sayi = bulunan.size;
    yaz.hidden = sayi > 0;
    const soz =
      sayi === 0 ? durum.dataset.yok : durum.dataset.bulundu?.replace("{n}", String(sayi));
    durum.textContent = bos ? "" : (soz ?? "");
  };
  kutu.addEventListener("input", suz);
  for (const oge of document.querySelectorAll<HTMLElement>("[data-suz-kabi]")) oge.hidden = false;
  suz();
}
