// Rehber yazısının iki aracı: "Kopyala" (hazır iletiyi panoya koyar) ve "Yalnız iletiyi ve tabloyu yazdır". Düğmeleri
// betik ekler: betik kapalıyken çalışmayan düğme görünmez. Yerlerini yazıdaki `data-kopyala` ve `data-yazdir` söyler.
import { rehber } from "../../../i18n/tr/cizelge/rehber";

const { arac } = rehber;
const SONUC_MS = 4000;
/** Yazdırılan tablonun satır sayısı (örnek ve 20 boş): ileti ve tablo iki A4'e sığar. */
const SATIR = 21;

function dugme(ad: string, is: (oge: HTMLButtonElement) => void): HTMLButtonElement {
  const oge = Object.assign(document.createElement("button"), {
    type: "button",
    className: "as-dugme yazi-arac",
    textContent: ad,
  });
  oge.addEventListener("click", () => is(oge));
  return oge;
}

/** İletinin düz yazısı: paragraflar boş satırla ayrılır, sorular numarasını korur. */
function iletiMetni(kutu: Element): string {
  return [...kutu.children]
    .map((oge) =>
      oge.matches("ol")
        ? [...oge.children].map((madde, i) => `${i + 1}. ${madde.textContent?.trim()}`).join("\n")
        : (oge.textContent?.trim() ?? ""),
    )
    .join("\n\n")
    .replace(/\u2060/g, "")
    .replace(/\u00a0/g, " ");
}

/** Panoya yazılamazsa (izin yok) ileti seçilir: okur kendisi kopyalar. */
async function kopyala(kutu: Element): Promise<string> {
  try {
    await navigator.clipboard.writeText(iletiMetni(kutu));
    return arac.kopyalandi;
  } catch {
    getSelection()?.selectAllChildren(kutu);
    return arac.secildi;
  }
}

function kopyalamayiKur(kutu: Element): void {
  const sonuc = document.createElement("span");
  sonuc.setAttribute("role", "status");
  const oge = dugme(arac.kopyala, async () => {
    sonuc.textContent = await kopyala(kutu);
    window.setTimeout(() => {
      sonuc.textContent = "";
    }, SONUC_MS);
  });
  const satir = Object.assign(document.createElement("div"), { className: "yazi-arac-satiri" });
  satir.appendChild(oge);
  satir.appendChild(sonuc);
  kutu.insertAdjacentElement("afterend", satir);
}

/** Yazdırırken tabloya boş satır ekler; dönen iş onları kaldırır. */
function satirlariCogalt(tablo: Element): () => void {
  const satirlar = tablo.querySelectorAll<HTMLElement>("tbody tr");
  const bos = satirlar[satirlar.length - 1];
  const yeni: HTMLElement[] = [];
  for (let n = satirlar.length; bos && n < SATIR; n++) {
    const satir = bos.cloneNode(true) as HTMLElement;
    bos.insertAdjacentElement("afterend", satir);
    yeni.push(satir);
  }
  return () => {
    for (const satir of yeni) satir.remove();
  };
}

function yazdirmayiKur(tablo: Element): void {
  const kok = document.documentElement;
  const yazdir = (): void => {
    const geri = satirlariCogalt(tablo);
    kok.dataset.baski = "araclar";
    window.addEventListener(
      "afterprint",
      () => {
        delete kok.dataset.baski;
        geri();
      },
      { once: true },
    );
    window.print();
  };
  tablo.insertAdjacentElement("afterend", dugme(arac.yazdir, yazdir));
}

export function yaziAraclariniKur(): void {
  for (const kutu of document.querySelectorAll("[data-kopyala]")) kopyalamayiKur(kutu);
  const tablo = document.querySelector("[data-yazdir]");
  if (tablo) yazdirmayiKur(tablo);
  // Yazdırılacak bölümler: aracı olanlar.
  for (const oge of document.querySelectorAll("[data-kopyala], [data-yazdir]")) {
    oge.closest(".ic-yazi__bolum")?.setAttribute("data-basilir", "");
  }
}
