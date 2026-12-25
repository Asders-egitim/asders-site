import { describe, expect, it } from "vitest";
import { ODAK, ODAKSIZ } from "./adres";
import { odakHalkasi } from "./odak";

describe("odakHalkasi", () => {
  it("odak siteden klavyeyle geldiyse yanar, fareyle ya da dokunuşla geldiyse yanmaz", () => {
    expect(odakHalkasi({ tur: ODAK }, true)).toBe(true);
    expect(odakHalkasi({ tur: ODAK }, false)).toBe(false);
  });

  it("tuşu uygulama gördüyse sitedeki son girdi ne olursa olsun yanar", () => {
    expect(odakHalkasi({ tur: ODAK, klavye: true }, false)).toBe(true);
    expect(odakHalkasi({ tur: ODAK, klavye: "evet" }, false)).toBe(false);
  });

  it("odak çıkınca söner", () => {
    expect(odakHalkasi({ tur: ODAKSIZ }, true)).toBe(false);
    expect(odakHalkasi({ tur: ODAKSIZ, klavye: true }, true)).toBe(false);
  });

  it.each([
    [null],
    ["gosterim-odak"],
    [{}],
    [{ tur: "gosterim-hazir" }],
    [{ tur: "gosterim-pdf", klavye: true }],
  ])("odakla ilgisi olmayan ileti (%j) halkaya dokunmaz", (ileti) => {
    expect(odakHalkasi(ileti, true)).toBeUndefined();
  });
});
