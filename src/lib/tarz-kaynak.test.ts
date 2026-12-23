import { describe, expect, it } from "vitest";
import { bolumMaddeleri, bolumTablosu, renkBelirtecleri } from "./tarz-kaynak";

const md = [
  "## 1. Bir",
  "| Ad | Değer |",
  "|---|---|",
  "| `a` | b |",
  "",
  "## 2. İki",
  "- `x` kalır",
  "- y",
].join("\r\n");

describe("tarz kaynağı", () => {
  it("yalnız ilk kök bloğundaki renkleri okur", () => {
    const css =
      ':root {\n  color-scheme: light;\n  --as-masa: #cfd8e4; /* zemin */\n  --as-kot: 0 1px;\n}\n:root[data-tema="koyu"] {\n  --as-masa: #000000;\n}';
    expect(renkBelirtecleri(css)).toEqual([{ ad: "--as-masa", deger: "#cfd8e4" }]);
    expect(renkBelirtecleri("")).toEqual([]);
  });

  it("bölümün tablosunu ve maddelerini okur", () => {
    expect(bolumTablosu(md, "## 1. Bir")).toEqual({
      basliklar: ["Ad", "Değer"],
      satirlar: [["a", "b"]],
    });
    expect(bolumMaddeleri(md, "## 2. İki")).toEqual(["x kalır", "y"]);
  });

  it("olmayan bölüm derlemeyi kırar", () => {
    expect(() => bolumMaddeleri(md, "## 9. Yok")).toThrow(/bölüm yok/);
  });
});
