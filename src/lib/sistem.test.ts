import { describe, expect, it } from "vitest";
import { sistem } from "./sistem";

describe("ziyaretçinin bilgisayarı", () => {
  it.each([
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 0, "windows"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 10, "windows"],
    ["Mozilla/5.0 (X11; Linux x86_64)", 0, "linux"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 0, "mac"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 5, ""],
    ["Mozilla/5.0 (Linux; Android 15; Pixel 9) Mobile", 5, ""],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", 5, ""],
    ["Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)", 0, ""],
    ["bilinmeyen", 0, ""],
  ])("%s, %i dokunma: %s", (kimlik, dokunma, beklenen) => {
    expect(sistem(kimlik, dokunma)).toBe(beklenen);
  });
});
