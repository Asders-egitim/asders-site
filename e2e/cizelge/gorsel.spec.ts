// Ekran görüntüleri: kendi ölçüsünde (1:1) durur, dar ekranda dar kırpım gelir, "Büyüt" pencereyi açar.
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { expect, type Page, test } from "@playwright/test";
import { kutulariAc } from "../olcu";

// İndir sayfasında görüntü yoktur (tek görüntüsünde uygulamanın eski adı yazıyordu).
const SAYFALAR = ["/tr/cizelge/", "/tr/cizelge/ozellikler/", "/tr/cizelge/yardim/"];
// Sahnenin çerçevesi; yazılmayan uygulama ekranıdır (küçük pencere görüntüsü de aynı ince çerçevede).
const TUR: Record<string, string> = {
  carsaf: "kagit",
  "kagit-sinif": "kagit",
  "kagit-ogretmen": "kagit",
  "kagit-telefon": "kagit",
};
const surum = JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string };

/** Görünen her görüntünün çizildiği ölçek: seçilen kaynağın doğal boyuna (2x çekimin yarısı) oranı. Kırpılan görüntüde
 * (`object-fit`) kutunun değil resmin ölçeğidir. */
function oranlar(page: Page, secici = ".ekran .as-aygit") {
  return page.locator(`main ${secici} img`).evaluateAll((g) =>
    g
      .map((x) => x as HTMLImageElement)
      .filter((img) => img.checkVisibility())
      .map((img) => {
        const kaynak =
          [...(img.parentElement?.querySelectorAll("source") ?? [])].find(
            (s) => !s.media || matchMedia(s.media).matches,
          ) ?? img;
        const [en, boy] = ["width", "height"].map((n) => Number(kaynak.getAttribute(n)));
        const [yatay, dikey] = [img.clientWidth / (en ?? 1), img.clientHeight / (boy ?? 1)];
        const sigdirma = getComputedStyle(img).objectFit;
        const oran =
          sigdirma === "none" ? 1 : sigdirma === "cover" ? Math.max(yatay, dikey) : yatay;
        return {
          ad: img.closest<HTMLElement>(".ekran")?.dataset.sahne ?? img.alt.slice(0, 30),
          oran,
        };
      }),
  );
}

const ANA = "/tr/cizelge/";

for (const width of [1366, 1920, 390]) {
  test(`${width}: hiçbir görüntü doğal boyundan büyük çizilmez${width === 390 ? "; yüzde 11'den çok küçülmez" : ""}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const yol of SAYFALAR) {
      await page.goto(yol);
      await kutulariAc(page);
      const hepsi = await oranlar(page);
      expect(hepsi.length, yol).toBeGreaterThan(1);
      const oranlari = hepsi.map((g) => g.oran);
      test.info().annotations.push({
        type: "oran",
        description: `${yol} ${Math.min(...oranlari).toFixed(3)}-${Math.max(...oranlari).toFixed(3)}`,
      });
      for (const g of hepsi) {
        // Binde üç: tam sayıya yuvarlanan boylar.
        expect(g.oran, `${yol} ${g.ad}`).toBeLessThanOrEqual(1.003);
        if (width === 390) expect(g.oran, `${yol} ${g.ad}`).toBeGreaterThanOrEqual(0.89);
      }
    }
  });
}

for (const en of [1366, 1920]) {
  test(`${en}: büyük görüntüler sayfada tek genişlikte`, async ({ page }) => {
    await page.setViewportSize({ width: en, height: 900 });
    // Özellikler'in görüntüleri karttadır (ic.spec.ts).
    for (const yol of [ANA, "/tr/cizelge/yardim/"]) {
      await page.goto(yol);
      await kutulariAc(page);
      const enler = await page
        .locator("main .ekran--dolu .as-aygit")
        .evaluateAll((a) => a.map((x) => Math.round(x.getBoundingClientRect().width)));
      expect(new Set(enler).size, yol).toBe(1);
      expect(enler[0], yol).toBeGreaterThanOrEqual(530);
    }
  });
}

test("her görüntü türünün çerçevesindedir, Büyüt çerçevenin altında", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const yol of SAYFALAR) {
    await page.goto(yol);
    await page.evaluate(() => {
      for (const d of document.querySelectorAll("details")) d.open = true;
    });
    const cerceveler = await page.locator(".ekran:visible").evaluateAll((e) =>
      e.map((x) => {
        const aygit = x.querySelector(".as-aygit") as HTMLElement;
        const soz = x.querySelector(".as-buyut__soz") as HTMLElement;
        return {
          ad: (x as HTMLElement).dataset.sahne ?? "",
          tur: /as-aygit--(ekran|kagit)/.exec(aygit.className)?.[1],
          // İki temanın görüntüsünden yalnız biri görünür.
          gorselSayisi: [...aygit.querySelectorAll("img")].filter((i) => i.checkVisibility())
            .length,
          // Geniş kartta (Özellikler'in sonuncusu) söz görüntünün sağındadır; hiçbir yerde üstüne binmez.
          sozAltta: x.closest(".ozellik:nth-child(7)")
            ? soz.getBoundingClientRect().left >= aygit.getBoundingClientRect().right
            : soz.getBoundingClientRect().top >= aygit.getBoundingClientRect().bottom,
        };
      }),
    );
    for (const c of cerceveler) {
      const tur = TUR[c.ad] ?? "ekran";
      expect(c, `${yol} ${c.ad}`).toEqual({ ad: c.ad, tur, gorselSayisi: 1, sozAltta: true });
    }
  }
});

test("ana sayfada ilk ekran ve bir iri görüntü, üç adım görüntüsü ve üç eş kâğıt; hepsi aynı hizada", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(ANA);
  await expect(page.locator("main .ekran:not(.ekran--kucuk, .ekran--adim):visible")).toHaveCount(2);
  // Büyüt, kutunun en sonundadır.
  const sira = await page.locator("main .ekran").evaluateAll((e) =>
    e.map((x) => {
      // Astro bileşenin betiğini ilk örneğin içine koyar; o görünmez.
      const gorunen = [...x.children].filter((c) => c.tagName !== "SCRIPT");
      return gorunen.at(-1)?.classList.contains("as-buyut");
    }),
  );
  expect(sira.every(Boolean)).toBe(true);
  const kutular = (secici: string) =>
    page.locator(secici).evaluateAll((a) =>
      a.map((x) => {
        const k = x.getBoundingClientRect();
        return { en: Math.round(k.width), sol: Math.round(k.left), ust: Math.round(k.top) };
      }),
    );
  const adimlar = await kutular(".ana-adimlar .as-aygit");
  const kagitlar = await kutular(".ana-kagitlar .as-aygit");
  for (const uclu of [adimlar, kagitlar]) {
    expect(uclu).toHaveLength(3);
    expect(new Set(uclu.map((k) => k.en)).size).toBe(1);
    expect(new Set(uclu.map((k) => k.ust)).size).toBe(1);
  }
  expect(kagitlar.map((k) => k.sol)).toEqual(adimlar.map((k) => k.sol));
  // Adım görüntüleri kesiksizdir: resmin bütünü kutusundadır, yazısı doğal boyuna yakındır; üçü de büyür.
  const resimler = await page.locator(".ana-adimlar .as-aygit img:visible").evaluateAll((g) =>
    g.map((x) => {
      const img = x as HTMLImageElement;
      const [en, boy] = [Number(img.getAttribute("width")), Number(img.getAttribute("height"))];
      return {
        sapma: Math.abs(img.clientWidth / img.clientHeight - en / boy),
        olcek: img.clientWidth / en,
        sigdirma: getComputedStyle(img).objectFit,
      };
    }),
  );
  expect(resimler).toHaveLength(3);
  for (const r of resimler) {
    expect(r.sapma).toBeLessThan(0.01);
    expect(r.olcek).toBeGreaterThanOrEqual(0.9);
    expect(r.sigdirma).toBe("fill");
  }
  await expect(page.locator(".ana-adimlar .as-buyut > a")).toHaveCount(3);
});

for (const en of [1366, 390]) {
  test(`${en}: üç kâğıt kesiksizdir${en === 390 ? ", alt alta ve tam genişlikte" : ", kâğıdın bütünü"}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: en, height: 800 });
    await page.goto(ANA);
    const kagitlar = await page.locator(".ana-kagitlar .as-aygit").evaluateAll((a) =>
      a.map((x) => {
        const img = x.querySelector("img") as HTMLImageElement;
        const kaynak = [...x.querySelectorAll("source")].find(
          (s) => !s.media || matchMedia(s.media).matches,
        ) as HTMLSourceElement;
        const oran = Number(kaynak.getAttribute("width")) / Number(kaynak.getAttribute("height"));
        const { left, width, top } = x.getBoundingClientRect();
        return {
          sigdirma: getComputedStyle(img).objectFit,
          sapma: Math.abs(img.clientWidth / img.clientHeight - oran),
          kaynak: kaynak.srcset.match(/-(dar|tam)\./)?.[1],
          sol: Math.round(left),
          en: Math.round(width),
          ust: Math.round(top),
        };
      }),
    );
    expect(kagitlar).toHaveLength(3);
    for (const k of kagitlar) {
      expect(k).toMatchObject({ sigdirma: "fill", kaynak: en === 390 ? "dar" : "tam" });
      expect(k.sapma).toBeLessThan(0.03);
      if (en === 390) expect(k).toMatchObject({ sol: 16, en: 358 });
    }
    if (en === 390) expect(new Set(kagitlar.map((k) => k.ust)).size).toBe(3);
  });
}

test("Büyüt'ün adı kısa; görüntü bağlantının dışında, ona basmak da açar", async ({ page }) => {
  for (const yol of SAYFALAR) {
    await page.goto(yol);
    await expect(page.locator(".as-buyut > a img")).toHaveCount(0);
    const adlar = await page
      .locator(".as-buyut > a")
      .evaluateAll((a) => a.map((x) => x.getAttribute("aria-label") ?? ""));
    for (const ad of adlar) expect(ad, yol).toMatch(/^.{3,40} görseli: büyüt$/);
  }
  await page.goto("/tr/cizelge/");
  const kutu = page.locator('.ekran[data-sahne="carsaf"]');
  await kutu.locator(".ekran__resim").click();
  await expect(kutu.locator("dialog")).toBeVisible();
});

for (const [en, boy] of [
  [1366, 768],
  [1920, 1080],
] as const) {
  test(`${en}: pencere geniş ve sığdırılmış açılır, görsel kesilmez; Büyüt ikinci adım`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: en, height: boy });
    await page.goto("/tr/cizelge/ozellikler/");
    const kutu = page.locator('.ekran[data-sahne="hafta"]');
    const buyuk = kutu.locator("dialog img");
    expect(await buyuk.evaluate((i: HTMLImageElement) => i.currentSrc)).toBe("");
    await kutu.locator(".as-buyut__soz").click();
    await expect(kutu.locator("dialog")).toBeVisible();
    await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(2400);
    const pencere = await kutu.locator("dialog").boundingBox();
    expect((pencere?.width ?? 0) / en).toBeGreaterThan(0.94);
    const sigmis = await buyuk.boundingBox();
    const kap = await kutu.locator(".as-pencere__ic").boundingBox();
    expect(sigmis?.width ?? 0).toBeLessThanOrEqual((kap?.width ?? 0) + 1);
    expect(sigmis?.height ?? 0).toBeLessThanOrEqual((kap?.height ?? 0) + 1);
    await kutu.getByRole("button", { name: "Büyüt" }).click();
    expect((await buyuk.boundingBox())?.width ?? 0).toBeGreaterThan((sigmis?.width ?? 0) * 1.2);
    await kutu.getByRole("button", { name: "Sığdır" }).click();
    expect((await buyuk.boundingBox())?.width).toBe(sigmis?.width);
    await kutu.getByRole("button", { name: "Kapat" }).click();
    await expect(kutu.locator("dialog")).toBeHidden();
    await expect(page).toHaveURL("/tr/cizelge/ozellikler/");
  });
}

test("açık derlemede sahipsiz görsel yok; eski adın okunduğu görüntüler derlemeye girmez", () => {
  const kok = "build/dist-acik";
  const dosyalar = readdirSync(kok, { recursive: true, encoding: "utf8" }).map((a) =>
    a.replaceAll("\\", "/"),
  );
  const metinler = dosyalar
    .filter((a) => /\.(html|css|js|xml|json|webmanifest)$/.test(a))
    .map((a) => readFileSync(join(kok, a), "utf8"));
  const gorseller = dosyalar.filter((a) => /^_astro\/.+\.(png|jpe?g|webp|avif)$/.test(a));
  expect(gorseller.length).toBeGreaterThan(40);
  expect(gorseller.filter((g) => !metinler.some((m) => m.includes(basename(g))))).toEqual([]);
  // Üstünde uygulamanın eski adı ("Derzaman") okunan sahnelerin dosya adları.
  expect(gorseller.filter((g) => /\/(kaydet-yer|excel-al)[-.]/.test(g))).toEqual([]);
});

test("Özellikler: her bölümde en çok bir görüntü, toplam en çok on", async ({ page }) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const sayilar = await page
    .locator("section.ozellik")
    .evaluateAll((b) => b.map((x) => x.querySelectorAll(".ekran").length));
  for (const n of sayilar) expect(n).toBeLessThanOrEqual(1);
  expect(sayilar.reduce((a, n) => a + n, 0)).toBeLessThanOrEqual(10);
});

test.describe("dar ekran", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("düğmenin adı 'Tamamını gör'dür; pencerede görsel genişliğe sığar", async ({ page }) => {
    await page.goto("/tr/cizelge/ozellikler/");
    const kutu = page.locator('.ekran[data-sahne="hafta"]');
    const bag = kutu.getByRole("link", { name: /: tamamını gör$/ });
    await expect(bag.locator(".as-buyut__soz")).toHaveText("Tamamını gör", { useInnerText: true });
    await bag.click();
    await expect(kutu.locator("dialog")).toBeVisible();
    const buyuk = kutu.locator("dialog img");
    await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(2400);
    expect((await buyuk.boundingBox())?.width).toBeLessThanOrEqual(390);
    await expect(kutu.getByRole("button", { name: "Büyüt" })).toBeVisible();
    await expect(kutu.getByText("Telefonu yan çevirin")).toBeVisible();
  });
});

test("İndir: sürüm yazılı değilken başta tek not; hiçbir yerde 'indirin' adımı ya da düğmesi yok", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/indir/");
  const bos = surum.surum === "";
  await expect(page.locator(".as-sayfa-basi .ic-bekliyor")).toHaveCount(bos ? 1 : 0);
  const yazi = (await page.locator("main").textContent()) ?? "";
  for (const adim of ["Dosyayı indirin", "bağlantıdan indirin", "sayfadan indirirsiniz"]) {
    expect(yazi.includes(adim), adim).toBe(!bos);
  }
  await expect(page.locator("main").getByRole("link", { name: "Windows için indir" })).toHaveCount(
    bos ? 0 : 2,
  );
});
