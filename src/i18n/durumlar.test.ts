import { describe, expect, it } from "vitest";
import { type DurumAyari, formDurumlari } from "./durumlar";
import { iletisim } from "./tr/iletisim";

const form = iletisim.form;
const ayar: DurumAyari = {
  form,
  tesekkur: "Teşekkürler.",
  eposta: "",
  adresBos: "b",
  adresYanlis: "y",
};
const cumle = (kimlik: string, ek: Partial<DurumAyari> = {}) =>
  formDurumlari({ ...ayar, ...ek }).find(([k]) => k === kimlik)?.[1];

describe("formDurumlari", () => {
  it("e-posta yoksa 'adresine yazın' cümlesi yazılmaz, varsa yazılır", () => {
    expect(cumle("hata")).toBe(form.hata.gitmedi);
    expect(cumle("hata", { eposta: "bilgi@ornek.example.com" })).toContain(
      "bilgi@ornek.example.com adresine yazın",
    );
  });

  it("forma özel iletiler listeye eklenir", () => {
    const ek: Partial<DurumAyari> = { ek: [["gecersiz-konu", "Seçin.", false]] };
    expect(formDurumlari({ ...ayar, ...ek }).at(-1)).toEqual(["gecersiz-konu", "Seçin.", false]);
  });

  it("sınır sayısı doldurulur ve hiçbir cümlede yer tutucu kalmaz", () => {
    expect(cumle("gecersiz-uzun")).toContain("5000 harf");
    for (const [, metin] of formDurumlari(ayar)) expect(metin).not.toMatch(/[{}‹]/);
  });
});
