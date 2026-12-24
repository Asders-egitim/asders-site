import { describe, expect, it } from "vitest";
import type { Bolum } from "../../../i18n/tr/cizelge/ozellik-tip";
import { ikiSutun, obekler, solMadde } from "./ozellik-duzeni";

const kisa = (kimlik: string): Bolum => ({ kimlik, baslik: kimlik });
const gorselli = (kimlik: string): Bolum => ({ ...kisa(kimlik), gorseller: ["hafta"] });

describe("özellik düzeni", () => {
  it("ardışık kısa bölümler tek öbek, görüntülü ve tablolu bölüm tek başına", () => {
    const tablolu: Bolum = { ...kisa("t"), tablo: { baslik: "T", sutunlar: [], satirlar: [] } };
    const o = obekler([gorselli("a"), kisa("b"), kisa("c"), tablolu, kisa("d")]);
    expect(o.map((x) => x.map((b) => b.kimlik))).toEqual([["a"], ["b", "c"], ["t"], ["d"]]);
    expect(obekler([])).toEqual([]);
  });

  it("kısa bölümler sırayla iki sütuna, uzunu en kısa olacak yerden bölünür", () => {
    const uzunlukta = (kimlik: string, n: number): Bolum => ({
      ...kisa(kimlik),
      giris: "x".repeat(n),
    });
    const [sol, sag] = ikiSutun([uzunlukta("a", 200), uzunlukta("b", 200), uzunlukta("c", 900)]);
    expect([sol.map((b) => b.kimlik), sag.map((b) => b.kimlik)]).toEqual([["a", "b"], ["c"]]);
    expect(ikiSutun([kisa("a"), kisa("b")]).map((s) => s.length)).toEqual([1, 1]);
  });

  it("görüntüden kısa liste solda kalır; uzun listenin sonu görüntünün altına geçer", () => {
    expect(solMadde(["kısa", ["Girişi", "kısa söz"]], 0.7)).toBe(2);
    const uzun = Array.from({ length: 10 }, () => "x".repeat(200));
    // 10 madde × 124 px = 1240; solda 7 madde (868), sağda görüntü ve 3 madde (869).
    expect(solMadde(uzun, 0.7)).toBe(7);
    expect(solMadde([], 1)).toBe(0);
  });
});
