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
  // Tıklamanın kendi kaydırması kutu kapalıyken ölçülmüş yere gider: kutu yerleşince yeniden, beklemeden kaydırılır.
  requestAnimationFrame(async () => {
    await Promise.allSettled(document.getAnimations().map((a) => a.finished));
    kutu.scrollIntoView({ behavior: "instant" });
  });
}

export function capayiIzle(): void {
  addEventListener("hashchange", capadakiniAc);
  capadakiniAc();
}
