import { describe, expect, it } from "vitest";
import { yayinTarihi } from "./yayin-tarihi";

const yazi = new Date("2026-12-23");

describe("yayinTarihi", () => {
  it("sürüm tarihi yoksa yazının günü", () => {
    expect(yayinTarihi(yazi, "")).toEqual(yazi);
  });

  it("sürüm yazıdan sonra çıktıysa sürümün günü, önce çıktıysa yazının günü", () => {
    expect(yayinTarihi(yazi, "2027-01-04")).toEqual(new Date("2027-01-04"));
    expect(yayinTarihi(yazi, "2026-12-01")).toEqual(yazi);
  });
});
