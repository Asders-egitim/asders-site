// Sahnenin tarayıcıdaki sözleri: sayfanın dili (`<html lang>`) neyse o. Sunucu aynı tabloyu çizer (i18n/demo.ts).
import { demo } from "../i18n/demo";
import { demoTr } from "../i18n/tr/cizelge/demo";
import type { Dil } from "../lib/adres";

export const soz = demo(document.documentElement.lang as Dil) ?? demoTr;
