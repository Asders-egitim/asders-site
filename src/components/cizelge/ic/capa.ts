// Adresteki çapa kapalı bir kutunun (<details>) içini gösteriyorsa kutu açılır. Betik yoksa tarayıcı
// kutunun içindeki çapayı kendisi açar ya da kutu basınca açılır.
function capadakiniAc(): void {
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
  kutu.scrollIntoView();
}

export function capayiIzle(): void {
  addEventListener("hashchange", capadakiniAc);
  capadakiniAc();
}
