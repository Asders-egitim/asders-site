// Okuma ölçüsü bütün sayfalarda: dar ekranda "e-posta" ve "sayı + birim" satır sonunda bölünmez; geniş ekranda
// hiçbir paragraf ya da madde 40rem'den (640 px) geniş olmaz.
import { expect, type Page, test } from "@playwright/test";
import { YABANCI_URUN } from "../diller";

const SAYFALAR = [
  "/tr/",
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/rehber/",
  "/tr/rehber/dershane-ders-programi-hazirlama/",
  "/tr/rehber/ogretmen-degisince-ders-programi/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
  "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/",
  "/tr/iletisim/",
  "/tr/kunye/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/tarz/",
  "/yok-boyle-bir-sayfa/",
  ...YABANCI_URUN,
];

/** Açılır kutular açık, yazı yüzleri gelmiş sayfa. */
async function hazirla(page: Page, yol: string): Promise<void> {
  await page.goto(yol);
  await page.evaluate(async () => {
    for (const d of document.querySelectorAll("details")) d.open = true;
    await document.fonts.ready;
  });
}

/** İki satıra yayılan "e-posta…" ve "sayı birim" sözleri (önizlemenin ve büyütme penceresinin dışında). */
function bolunenler(): string[] {
  const desen =
    /[Ee]-\u2060?(?:posta|Mail)[\p{L}’]*|\d[\d.]*[ \u00a0](?:\p{Ll}|MB|GB|KB)[\p{L}’]*/gu;
  const sonuc: string[] = [];
  const yurutec = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let d = yurutec.nextNode(); d; d = yurutec.nextNode()) {
    const ebeveyn = d.parentElement;
    if (!ebeveyn || ebeveyn.closest("script, style, dialog, .as-gorunmez, .cz")) continue;
    for (const m of (d.textContent ?? "").matchAll(desen)) {
      const alan = document.createRange();
      alan.setStart(d, m.index);
      alan.setEnd(d, m.index + m[0].length);
      const satirlar = new Set(
        [...alan.getClientRects()].filter((k) => k.width > 0.5).map((k) => Math.round(k.top / 4)),
      );
      if (satirlar.size > 1) sonuc.push(m[0]);
    }
  }
  return sonuc;
}

for (const genislik of [390, 320]) {
  test(`${genislik} px: "e-posta" ("E-Mail") ve sayı ile birimi hiçbir sayfada bölünmez`, async ({
    page,
  }) => {
    test.setTimeout(150_000);
    await page.setViewportSize({ width: genislik, height: 800 });
    const bolunen: string[] = [];
    for (const yol of SAYFALAR) {
      await hazirla(page, yol);
      bolunen.push(...(await page.evaluate(bolunenler)).map((s) => `${yol}: ${s}`));
    }
    expect(bolunen).toEqual([]);
  });
}

for (const genislik of [1920, 1366, 1024]) {
  test(`${genislik} px: hiçbir paragraf ya da madde 40rem'den geniş değil`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.setViewportSize({ width: genislik, height: 900 });
    const genis: string[] = [];
    for (const yol of SAYFALAR) {
      await hazirla(page, yol);
      const uzun = await page.locator("main :is(p, li)").evaluateAll((ogeler) =>
        ogeler
          // Çerçevenin pencere adı çubuğu paragraf değildir. Sütuna akan öge ilk parçasıyla ölçülür.
          .filter((o) => !o.closest(".cz, dialog, .telefon-pdf") && !o.matches(".as-aygit__baslik"))
          // Paragraf ve liste taşıyan madde kaptır; içindekiler ayrı ayrı ölçülür.
          .filter((o) => !o.querySelector("p, li"))
          .map((o) => ({ o, en: Math.round(o.getClientRects()[0]?.width ?? 0) }))
          .filter(({ en }) => en > 641)
          .map(({ o, en }) => `${o.tagName} ${en} ${o.textContent?.slice(0, 40)}`),
      );
      genis.push(...uzun.map((s) => `${yol}: ${s}`));
    }
    expect(genis).toEqual([]);
  });
}
