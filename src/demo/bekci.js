// Canlı önizlemenin betiği inmediyse ya da hata verdiyse sahne betiksiz hâline döner: dizilmiş hafta ve durağan
// cümle (stil `.sahne[data-duragan]`). Modül betikleri "load"dan önce koşar: o anda "data-hazir" yoksa gelmeyecektir.
// Ayrı dış dosyadır (CSP satır içi betiğe izin vermez).
addEventListener("load", () => {
  for (const sahne of document.querySelectorAll("[data-demo]:not([data-hazir])")) {
    sahne.setAttribute("data-duragan", "");
  }
});
