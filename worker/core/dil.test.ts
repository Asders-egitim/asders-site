import { describe, expect, it } from "vitest";
import { kokDili } from "./dil";

describe("kök adresin dili", () => {
  it.each([
    [null, "tr"],
    ["", "tr"],
    ["  ", "tr"],
    ["tr-TR,tr;q=0.9,en-US;q=0.8", "tr"],
    // Tarayıcısı İngilizce ya da Almanca olan Türkçe okuru.
    ["en-US,en;q=0.9,tr;q=0.1", "tr"],
    ["de-DE, de;q=0.9, TR;q=0.5", "tr"],
    ["de", "de"],
    ["de-CH,fr;q=0.8", "de"],
    ["en,de;q=0.2", "de"],
    ["en-GB,en;q=0.9", "en"],
    ["fr-FR,fr;q=0.9", "en"],
    ["*", "en"],
    // q=0: istenmiyor.
    ["tr;q=0,en", "en"],
    ["tr;q=0.0, de ; q = 0.000, en", "en"],
    ["tr;q=0,de", "de"],
    // Benzer başlayan başka diller.
    ["trv,den;q=0.5", "en"],
    [";;,,", "en"],
  ])("%j -> %s", (baslik, dil) => {
    expect(kokDili(baslik)).toBe(dil);
  });
});
