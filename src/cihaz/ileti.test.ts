import { describe, expect, it } from "vitest";
import { GOSTERIM } from "./adres";
import { INDIRME_ARASI, indirmeIzni, ornektenMi } from "./ileti";

describe("ornektenMi", () => {
  const pencere = {} as MessageEventSource;

  it("örneğin adresinden ve cihazın kendi çerçevesinden gelen ileti kabul edilir", () => {
    expect(ornektenMi({ origin: GOSTERIM, source: pencere }, pencere)).toBe(true);
  });

  it("çerçeve başka adrese gittiyse (pencere aynı, köken başka) kabul edilmez", () => {
    expect(ornektenMi({ origin: "https://baska.example", source: pencere }, pencere)).toBe(false);
    expect(ornektenMi({ origin: "null", source: pencere }, pencere)).toBe(false);
    expect(ornektenMi({ origin: `${GOSTERIM}.baska.example`, source: pencere }, pencere)).toBe(
      false,
    );
  });

  it("örneğin adresinden ama başka pencereden gelen ileti kabul edilmez", () => {
    expect(ornektenMi({ origin: GOSTERIM, source: {} as MessageEventSource }, pencere)).toBe(false);
  });

  it("çerçeve yokken ileti kabul edilmez (kaynağı olmayan ileti dahil)", () => {
    expect(ornektenMi({ origin: GOSTERIM, source: null }, undefined)).toBe(false);
    expect(ornektenMi({ origin: GOSTERIM, source: null }, null)).toBe(false);
  });
});

describe("indirmeIzni", () => {
  const uygun = { canli: true, basildi: true, simdi: 5000, sonIndirme: Number.NEGATIVE_INFINITY };

  it("öndeki canlı cihazda, basıştan sonra, ilk dosya iner", () => {
    expect(indirmeIzni(uygun)).toBe(true);
  });

  it("ziyaretçi bir şeye basmadıysa inmez; tarayıcı basışı bildirmiyorsa engellenmez", () => {
    expect(indirmeIzni({ ...uygun, basildi: false })).toBe(false);
    expect(indirmeIzni({ ...uygun, basildi: undefined })).toBe(true);
  });

  it("cihaz canlı değilken (yana geçmiş ya da perdeli) inmez", () => {
    expect(indirmeIzni({ ...uygun, canli: false })).toBe(false);
  });

  it("art arda gelen dosyalardan yalnız süre dolduktan sonraki iner", () => {
    expect(indirmeIzni({ ...uygun, sonIndirme: 5000 - INDIRME_ARASI + 1 })).toBe(false);
    expect(indirmeIzni({ ...uygun, sonIndirme: 5000 - INDIRME_ARASI })).toBe(true);
  });
});
