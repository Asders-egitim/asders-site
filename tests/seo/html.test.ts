// Derlenmiş HTML geçerli mi: üç derlemenin (yayın, açık, prova) her sayfası html-validate'ten 0 hatayla geçer ve
// `</html>`'den sonra hiçbir şey yoktur (yerleşimin dışında kalan bir <script> oraya basılır; html-validate bunu
// kendisi yakalamaz).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HtmlValidate } from "html-validate";
import { describe, expect, it } from "vitest";
import { ACIK_KLASOR, kapaliKlasor, PROVA_KLASOR, tumDosyalar } from "../obur-hal";

const denetci = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    // HTML5'te rakamla ya da Türkçe harfle başlayan kimlik geçerlidir (sürüm "7-0", yazı başlıkları).
    "valid-id": ["error", { relaxed: true }],
    // Paketin büyütme penceresi ve tablo sarmalı `role="region"` taşır: klavyeyle kaydırılan kap budur.
    "prefer-native-element": ["error", { exclude: ["region"] }],
    // Önizlemenin kopyasındaki düğme kümesi adını `aria-label`dan alır; <legend> görünür bir satır eklerdi.
    "wcag/h71": "off",
  },
});

const KLASORLER = { yayin: kapaliKlasor(), acik: ACIK_KLASOR, prova: PROVA_KLASOR };

const sayfalar = (klasor: string): [string, string][] =>
  tumDosyalar(klasor)
    .filter((ad) => ad.endsWith(".html"))
    .map((ad) => [ad, readFileSync(join(klasor, ad), "utf8")]);

describe.each(Object.entries(KLASORLER))("derlenmiş HTML (%s)", (_hal, klasor) => {
  it("</html>'den sonra içerik yok", () => {
    const tasan = sayfalar(klasor)
      .filter(([, html]) => html.includes("</html>"))
      .filter(
        ([, html]) => html.slice(html.lastIndexOf("</html>") + "</html>".length).trim() !== "",
      )
      .map(([ad]) => ad);
    expect(tasan).toEqual([]);
  });

  it("html-validate: 0 hata", async () => {
    const hatalar: string[] = [];
    for (const [ad, html] of sayfalar(klasor)) {
      const rapor = await denetci.validateString(html);
      for (const m of rapor.results.flatMap((r) => r.messages)) {
        hatalar.push(`${ad}: ${m.ruleId} ${m.message}`);
      }
    }
    expect([...new Set(hatalar)]).toEqual([]);
  });
});
