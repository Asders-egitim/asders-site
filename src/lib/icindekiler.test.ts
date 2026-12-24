import { describe, expect, it } from "vitest";
import { bulunan, type Kutu } from "./icindekiler";

/** Alt alta bölümler: ilki `ilk` yüksekliğinde başlar, her biri `boy` px. */
const altAlta = (ilk: number, boy: number, n: number): Kutu[] =>
  Array.from({ length: n }, (_, i) => ({
    ust: ilk + i * boy,
    alt: ilk + i * boy + boy - 20,
    sol: 0,
    sag: 800,
  }));

/** İki sütun, iki sıra. */
const yanYana: Kutu[] = [
  { ust: 100, alt: 400, sol: 0, sag: 400 },
  { ust: 100, alt: 500, sol: 450, sag: 850 },
  { ust: 520, alt: 900, sol: 0, sag: 400 },
  { ust: 520, alt: 800, sol: 450, sag: 850 },
];

const g = (kaydirma: number, kalan = 5000, boy = 900) => ({ boy, kaydirma, kalan });

describe("Bu sayfada: işaretlenen bölüm", () => {
  it("sayfanın başında hiçbiri", () => {
    expect(bulunan(altAlta(200, 400, 5), g(0))).toBe(-1);
    expect(bulunan(yanYana, g(0, 0))).toBe(-1);
  });

  it("kaydırılamayan sayfada yalnız basılan bağlantı", () => {
    expect(bulunan(yanYana, g(0, 0), 2)).toBe(2);
  });

  it("alt alta bölümlerde çizgiyi geçen son bölüm", () => {
    expect(bulunan(altAlta(-700, 400, 6), g(900))).toBe(2);
    expect(bulunan(altAlta(600, 400, 6), g(100))).toBe(-1);
  });

  it("sayfanın sonunda kısa son bölüm de işaretlenir", () => {
    expect(bulunan(altAlta(-600, 250, 6), g(2000, 0))).toBe(5);
  });

  it("bölüm yukarıda kalıp görünmüyorsa hiçbiri", () => {
    expect(bulunan(altAlta(-2000, 300, 4), g(3000, 0))).toBe(-1);
  });

  it("az kaydırılan kısa sayfada son bölüm kendiliğinden seçilmez", () => {
    expect(bulunan(altAlta(200, 150, 5), g(40, 0))).toBeLessThan(4);
  });

  it("yan yana duran bölümlerde hiçbiri; basılan bağlantı o sıradaysa o", () => {
    expect(bulunan(yanYana, g(300))).toBe(-1);
    expect(bulunan(yanYana, g(300), 0)).toBe(0);
    expect(bulunan(yanYana, g(300, 0), 3)).toBe(3);
  });

  it("basılan bağlantının başlığı üstteyken o; okur ilerleyince çizgideki", () => {
    const kisa = altAlta(24, 120, 6);
    expect(bulunan(kisa, g(500), 0)).toBe(0);
    expect(bulunan(altAlta(-700, 400, 6), g(900), 0)).toBe(2);
  });
});
