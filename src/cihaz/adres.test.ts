import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cerceveAdresi, GOSTERIM } from "./adres";

describe("gösterim adresi", () => {
  it("dil, görünüm ve açılış sayfası adreste", () => {
    expect(cerceveAdresi("de", true)).toBe(`${GOSTERIM}/?gosterim=program&tema=koyu&dil=de`);
    expect(cerceveAdresi("tr", false)).toBe(`${GOSTERIM}/?gosterim=program&tema=acik&dil=tr`);
    expect(cerceveAdresi("en", false, "kagit")).toBe(
      `${GOSTERIM}/?gosterim=program&tema=acik&dil=en&sayfa=kagit`,
    );
  });

  it("Worker'ın CSP'si aynı adrese çerçeve izni verir", () => {
    expect(readFileSync("worker/guvenlik.ts", "utf8")).toContain(`"${GOSTERIM}"`);
  });
});
