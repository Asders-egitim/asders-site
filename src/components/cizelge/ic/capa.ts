// Adresteki çapa kapalı bir kutunun (<details>) içini gösteriyorsa kutu açılır. Betik yoksa tarayıcı
// kutunun içindeki çapayı kendisi açar ya da kutu basınca açılır.
async function capadakiniAc(): Promise<void> {
  let kimlik: string;
  try {
    kimlik = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const kutu = document.getElementById(kimlik)?.closest("details");
  if (!kutu) return;
  for (let d: Element | null = kutu; d; d = d.parentElement?.closest("details") ?? null) {
    d.setAttribute("open", "");
  }
  // Kutular 180 ms'de açılır: yeri belli olunca gidilir, yoksa ilk basışta sayfa yerinde kalıyordu.
  await Promise.allSettled(document.getAnimations().map((a) => a.finished));
  kutu.scrollIntoView();
}

export function capayiIzle(): void {
  addEventListener("hashchange", capadakiniAc);
  capadakiniAc();
}
