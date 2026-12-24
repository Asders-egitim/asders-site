// Sahnenin sözleri dile göre: sunucu sayfanın dilini verir, tarayıcı `<html lang>`ı okur (src/demo/soz.ts).
import type { Dil } from "../lib/adres";
import { demoDe } from "./de/demo";
import { demoEn } from "./en/demo";
import { type Demo, demoTr } from "./tr/cizelge/demo";

const DEMOLAR: Record<Dil, Demo> = { tr: demoTr, en: demoEn, de: demoDe };

export const demo = (dil: Dil): Demo => DEMOLAR[dil];
