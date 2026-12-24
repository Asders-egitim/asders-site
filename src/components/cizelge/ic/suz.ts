// Yardım'daki süzme kutusu: yazdıkça en ilgili sorular kutunun hemen altındaki sonuç listesine sırayla taşınır,
// konu bölümleri ve içindekilerdeki bağlantıları gizlenir; kutu boşalınca her soru yerine döner. Sıralama, ekler ve
// gündelik eş sözler suz-esleme.ts'tedir. Betik yoksa kutu hiç görünmez (HTML'de `hidden` gelir).
import { aramaMetni, eslesenler, type Kayit } from "./suz-esleme";

/** Gizlenen bölüme götüren bağlantı ölü kalmasın diye listeden de çıkar. */
function baglantiyiGizle(kimlik: string, gizli: boolean): void {
  const bag = document.querySelector(`.as-icindekiler a[href="#${kimlik}"]`)?.parentElement;
  if (bag) bag.hidden = gizli;
}

interface Soru {
  oge: HTMLDetailsElement;
  /** Sorunun konusundaki yerini tutan işaret. */
  yer: Comment;
  kayit: Kayit;
}

/** Konu bölümlerindeki soruları aranacak alanlarıyla toplar ve yerlerini işaretler. */
function sorulariTopla(bolumler: readonly HTMLElement[]): Soru[] {
  return bolumler.flatMap((b) => {
    const bolum = aramaMetni(b.querySelector("h2")?.textContent ?? "");
    return [...b.querySelectorAll<HTMLDetailsElement>(".as-sss > details")].map((oge) => {
      const yer = document.createComment("soru");
      // Worker tipleri DOM'un `before`/`after`/`append` imzalarını gölgeler: eski adlar kullanılır.
      oge.parentNode?.insertBefore(yer, oge);
      const [soru, ...govde] = [...oge.children].map((c) => c.textContent ?? "");
      const kayit = {
        soru: aramaMetni(soru ?? ""),
        ara: aramaMetni(oge.dataset.ara ?? ""),
        bolum,
        govde: aramaMetni(govde.join(" ")),
      };
      return { oge, yer, kayit };
    });
  });
}

/** Kaç soru bulunduğunu (ya da bulunamadığını) söyleyen söz. */
const sonucSozu = (durum: HTMLElement, sayi: number): string =>
  (sayi === 0 ? durum.dataset.yok : durum.dataset.bulundu?.replace("{n}", String(sayi))) ?? "";

export function suzmeyiKur(): void {
  const kutu = document.querySelector<HTMLInputElement>("[data-suz]");
  const durum = document.querySelector<HTMLElement>("[data-suz-durum]");
  const yaz = document.querySelector<HTMLElement>("[data-suz-yaz]");
  const sonuclar = document.querySelector<HTMLElement>("[data-sonuclar]");
  const liste = sonuclar?.querySelector<HTMLElement>(".as-sss");
  if (!kutu || !durum || !yaz || !sonuclar || !liste) return;
  const bolumler = [...document.querySelectorAll<HTMLElement>("[data-bolum]")];
  const sorular = sorulariTopla(bolumler);
  const suz = (): void => {
    const bos = aramaMetni(kutu.value) === "";
    for (const s of sorular) s.yer.parentNode?.insertBefore(s.oge, s.yer.nextSibling);
    const bulunan = bos
      ? []
      : eslesenler(
          kutu.value,
          sorular.map((s) => s.kayit),
        );
    for (const i of bulunan) {
      const soru = sorular[i];
      if (soru) liste.appendChild(soru.oge);
    }
    for (const b of bolumler) {
      b.hidden = !bos;
      baglantiyiGizle(b.id, b.hidden);
    }
    sonuclar.hidden = bulunan.length === 0;
    yaz.hidden = bos || bulunan.length > 0;
    durum.textContent = bos ? "" : sonucSozu(durum, bulunan.length);
  };
  kutu.addEventListener("input", suz);
  for (const oge of document.querySelectorAll<HTMLElement>("[data-suz-kabi]")) oge.hidden = false;
  suz();
}
