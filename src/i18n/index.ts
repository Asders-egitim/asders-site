// Çeviri girişi: dil -> sözler. `Record<Dil, Ceviri>` yeni bir dil eklenince çevirisiz derlemeyi kırar.
import type { Dil } from "../lib/site";
import { type Ceviri, tr } from "./tr";

export const ceviriler: Record<Dil, Ceviri> = { tr };

export function ceviri(dil: Dil): Ceviri {
  return ceviriler[dil];
}
