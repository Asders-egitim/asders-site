import { describe, expect, it } from "vitest";
import { ODAK, ODAKSIZ } from "./adres";
import { odakKarari } from "./odak";

describe("odakKarari", () => {
  it("odak siteden klavyeyle geldiyse halka yanar, fareyle ya da dokunuşla geldiyse yanmaz", () => {
    expect(odakKarari({ tur: ODAK }, true)).toEqual({ halka: true, klavyeyle: true });
    expect(odakKarari({ tur: ODAK }, false)).toEqual({ halka: false, klavyeyle: false });
  });

  it("Tab uygulamada basıldıysa sitedeki son girdi ne olursa olsun yanar ve son girdi klavye olur", () => {
    expect(odakKarari({ tur: ODAK, girdi: "klavye" }, false)).toEqual({
      halka: true,
      klavyeyle: true,
    });
  });

  it("uygulamaya fareyle basılınca söner ve son girdi klavye olmaktan çıkar", () => {
    expect(odakKarari({ tur: ODAKSIZ, girdi: "fare" }, true)).toEqual({
      halka: false,
      klavyeyle: false,
    });
    // Ardından gelen odak (başka pencereden dönüş) halkayı yakmaz.
    expect(odakKarari({ tur: ODAK }, false)?.halka).toBe(false);
  });

  it("odak çıkınca söner; son girdi değişmez", () => {
    expect(odakKarari({ tur: ODAKSIZ }, true)).toEqual({ halka: false, klavyeyle: true });
    expect(odakKarari({ tur: ODAKSIZ }, false)).toEqual({ halka: false, klavyeyle: false });
  });

  it("tanınmayan girdi sözü son girdiyi değiştirmez", () => {
    expect(odakKarari({ tur: ODAK, girdi: true }, false)?.halka).toBe(false);
    expect(odakKarari({ tur: ODAK, girdi: "dokunma" }, true)?.halka).toBe(true);
  });

  it.each([
    [null],
    ["gosterim-odak"],
    [{}],
    [{ tur: "gosterim-hazir" }],
    [{ tur: "gosterim-pdf", girdi: "klavye" }],
  ])("odakla ilgisi olmayan ileti (%j) halkaya dokunmaz", (ileti) => {
    expect(odakKarari(ileti, true)).toBeUndefined();
  });
});
