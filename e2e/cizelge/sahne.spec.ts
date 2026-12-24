// İlk ekranın sahnesi: öğretmenin PDF'i, ilk ekran ölçüleri, 1320 sınırı, kap genişlikleri, erişilebilirlik.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, CARSAMBA, CUMA, dizilmis, goz, koyu, parca, SALI, sahne } from "./onizleme";

const telefon = (page: Page) => page.locator("[data-telefon]");

/** Telefondaki dersler: "Salı 11:50–13:30 Mezun Sayısal A · 101 dersliği". */
const program = (page: Page) =>
  telefon(page)
    .locator("[data-gunler] > li")
    .evaluateAll((g) =>
      g.flatMap((gun) =>
        [...gun.querySelectorAll("ul > li")].map((d) =>
          [gun.querySelector("p"), ...d.children]
            .map((o) => o?.textContent)
            .join(" ")
            .replaceAll("\u00a0", " "),
        ),
      ),
    );

test.describe("öğretmenin PDF’i", () => {
  test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

  test("boşken ne olacağı ve gün iskeleti; dizilince geldiği beş gün, üç sınıf", async ({
    page,
  }) => {
    await ac(page);
    const bos = telefon(page).getByText("Programı dizince Hasan Kaya’nın dersleri burada görünür.");
    await expect(bos).toBeVisible();
    await expect(telefon(page).locator("[data-bos] li")).toHaveCount(6);
    await parca(page, "dugme").click();
    await expect(bos).toBeHidden();
    await expect(telefon(page).locator(".telefon-ad")).toHaveText(
      "Hasan Kaya (HK) · Haftalık ders programı",
    );
    await expect(telefon(page).getByText("Branş: Türkçe", { exact: true })).toBeVisible();
    await expect(telefon(page).getByText("Ders yok: Cuma", { exact: true })).toBeVisible();
    expect(await program(page)).toEqual([
      "Salı 11:50–13:30 Mezun Sayısal A · 101 dersliği",
      "Çarşamba 11:50–13:30 Mezun Eşit Ağırlık · 103 dersliği",
      "Perşembe 10:00–11:40 Mezun Sayısal B · 102 dersliği",
      "Cumartesi 10:00–11:40 Mezun Eşit Ağırlık · 103 dersliği",
      "Cumartesi 11:50–13:30 Mezun Sayısal A · 101 dersliği",
      "Cumartesi 14:20–16:00 Mezun Sayısal B · 102 dersliği",
      "Pazar 11:50–13:30 Mezun Sayısal A · 101 dersliği",
      "Pazar 14:20–16:00 Mezun Sayısal B · 102 dersliği",
    ]);
    await parca(page, "bastan").click();
    await expect(bos).toBeVisible();
  });

  test("Hasan Kaya’nın dersi taşınınca güncellenir, geri alınca eski hâline döner", async ({
    page,
  }) => {
    await dizilmis(page);
    const once = await program(page);
    await goz(page, "A", SALI, 2).click();
    await parca(page, "sonraki").click();
    await goz(page, "A", CUMA, 4).click();
    const sonra = await program(page);
    expect(sonra).toContain("Cuma 14:20–16:00 Mezun Sayısal A · 101 dersliği");
    expect(sonra).toHaveLength(8);
    await expect(telefon(page).locator("[data-ders-yok]")).toHaveText("Ders yok: Salı");
    await parca(page, "geri").click();
    expect(await program(page)).toEqual(once);
  });

  test("içinde canlı bölge ve odaklanılacak öge yok; altında kimin gönderdiği yazar", async ({
    page,
  }) => {
    await dizilmis(page);
    const kutu = page.locator(".sahne-telefon");
    await expect(kutu.locator("a, button, [tabindex], [aria-live], [role=status]")).toHaveCount(0);
    await expect(page.locator(".sahne-telefon-soz")).toHaveText(
      "“Kaya” kartlarının öğretmeni Hasan Kaya’nın haftası. PDF’yi WhatsApp ya da e-\u2060postayla siz gönderirsiniz; öğretmen uygulama kurmaz.",
    );
    await expect(page.getByRole("heading", { name: "Öğretmene göndereceğiniz PDF" })).toBeVisible();
  });
});

for (const [width, height, sinir] of [
  [1366, 657, ".cz-gun"],
  [1366, 768, ".cz-izgara tbody"],
  [1280, 720, ".cz-izgara tbody tr:nth-child(2)"],
  [1024, 768, ".cz-izgara tbody tr"],
  [390, 844, ".cz-ust"],
] as const) {
  test(`${width}×${height}: Programı diz ve ${sinir} kaydırmadan görünür`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    for (const secici of [".ana-ilk h1", ".cz-ust", "[data-dugme]", sinir]) {
      await expect(page.locator(secici).first()).toBeInViewport({ ratio: 1 });
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
}

for (const [width, height] of [
  [1366, 768],
  [1280, 720],
] as const) {
  test(`${width}×${height}: dizilince durum yeri ve üç sınıfın üçü de ekrandadır`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await dizilmis(page);
    for (const secici of [".cz-cubuk", ".cz-izgara tbody"]) {
      await expect(page.locator(secici)).toBeInViewport({ ratio: 1 });
    }
  });
}

test("ilk ekranın ritmi: başlığın üstü 24, altı 12 px; satır aralığı 1,5-1,6; çerçeve en çok 300 px'te başlar", async ({
  page,
}) => {
  for (const [width, height] of [
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1920, 1080],
  ] as const) {
    await page.setViewportSize({ width, height });
    await ac(page);
    const ust = await page.locator(".sahne-ekran").evaluate((e) => e.getBoundingClientRect().top);
    expect(ust, `${width}`).toBeLessThanOrEqual(300);
    // Başlık tek satır, ne üst bilgiye ne altındaki söze yapışır.
    const [bilgi, h1, soz] = await page.evaluate(() =>
      ["body > header", ".ana-ilk h1", ".ana-ilk .as-giris"].map((s) => {
        const r = document.querySelector(s)?.getBoundingClientRect();
        return { ust: r?.top ?? 0, alt: r?.bottom ?? 0 };
      }),
    );
    expect((h1?.alt ?? 0) - (h1?.ust ?? 0)).toBeLessThan(64);
    expect((h1?.ust ?? 0) - (bilgi?.alt ?? 0)).toBeGreaterThanOrEqual(23.5);
    expect((soz?.ust ?? 0) - (h1?.alt ?? 0)).toBeGreaterThanOrEqual(11.5);
    for (const secici of [".as-giris", "[data-guven]"]) {
      const oran = await page.locator(`.ana-ilk ${secici}`).evaluate((e) => {
        const s = getComputedStyle(e);
        return Number.parseFloat(s.lineHeight) / Number.parseFloat(s.fontSize);
      });
      expect(oran, `${width} ${secici}`).toBeGreaterThanOrEqual(1.5);
      expect(oran, `${width} ${secici}`).toBeLessThanOrEqual(1.6);
    }
  }
});

for (const width of [1366, 1440, 1536, 1920]) {
  test(`${width}: giriş sahnenin sütunlarında; çerçevenin altı özet şeridine en çok 220 px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await ac(page);
    const kutu = (secici: string) =>
      page.locator(secici).evaluate((e) => {
        const { left, top, bottom } = e.getBoundingClientRect();
        return { left, top, bottom };
      });
    for (const hal of ["boş", "dizili"]) {
      if (hal === "dizili") await parca(page, "dugme").click();
      const [ekran, tel] = [await kutu(".sahne-ekran"), await kutu(".sahne-telefon")];
      expect((await kutu(".ana-ilk .as-giris")).left).toBeCloseTo(ekran.left, 1);
      expect((await kutu(".ana-ilk [data-guven]")).left).toBeCloseTo(ekran.left, 1);
      expect((await kutu(".ana-ilk .ana-fare .as-dugme")).left).toBeCloseTo(tel.left, 1);
      expect((await kutu(".ozet")).top - ekran.bottom, hal).toBeLessThanOrEqual(220);
    }
    // Notların gerisi her genişlikte tek kapalı bölümdedir.
    await expect(page.locator("#sahne-devam")).toHaveAttribute("hidden", "until-found");
    await page.getByRole("button", { name: "Bu önizleme hakkında" }).click();
    await expect(page.getByText("Kartta üstte öğretmenin soyadı")).toBeVisible();
  });
}

test("satır başında ad ayırt eden harfiyle kısalır, okuyucu tam adı duyar; saatler geniş sütunda yazar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page);
  const basliklar = sahne(page).locator(".cz-satir-basi");
  for (const [i, kisa, tam] of [
    [0, "Mezun Say A", "Mezun Sayısal A, 101 dersliği"],
    [1, "Mezun Say B", "Mezun Sayısal B, 102 dersliği"],
    [2, "Mezun Eşit Ağırlık", "Mezun Eşit Ağırlık, 103 dersliği"],
  ] as const) {
    await expect(basliklar.nth(i).getByText(kisa, { exact: true })).toBeVisible();
    await expect(sahne(page).getByRole("rowheader", { name: tam })).toHaveCount(1);
  }
  const saatler = sahne(page).locator(".cz-zil:visible");
  await expect(saatler).toHaveCount(0);
  await page.setViewportSize({ width: 640, height: 900 });
  await expect(saatler).toHaveText(["10:00", "10:55", "11:50", "12:45", "14:20", "15:15", "16:10"]);
});

test("başlık bloğu sahneyle aynı sol kenarda; ilk ekranda dolu düğme yalnız Programı diz", async ({
  page,
}) => {
  for (const [width, height] of [
    [1920, 1080],
    [1366, 768],
    [1024, 768],
    [390, 844],
    [360, 740],
  ] as const) {
    await page.setViewportSize({ width, height });
    await ac(page);
    // Telefonda davet satırı yoktur ("hesap gerekmez" ilk ekranda yazar); görünen ögeler ölçülür.
    const sol = await page.evaluate(() =>
      [
        "body > header .as-ustbilgi--ustte a",
        ".ana-ilk h1",
        ".sahne-davet",
        ".sahne-ekran",
        ".ozet-kutular",
        "main > section:not(.ana-masa) h2",
      ]
        .map((s) => document.querySelector(s))
        .filter((e) => e !== null && e.getClientRects().length > 0)
        .map((e) => Math.round((e as Element).getBoundingClientRect().left)),
    );
    expect(new Set(sol).size, `${width}: ${sol}`).toBe(1);
    await expect(page.locator(".ana-masa .as-dugme--birincil")).toHaveCount(0);
  }
});

for (const [width, yanda] of [
  [1920, true],
  [1440, true],
  [1320, true],
  [1319, false],
  [1024, false],
  [820, false],
] as const) {
  test(`${width}: telefon ekranın ${yanda ? "yanında, üstü aynı hizada" : "altında"}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await ac(page);
    const kutu = async (secici: string) => {
      const k = await page.locator(secici).first().boundingBox();
      if (!k) throw new Error(`çerçeve yok: ${secici}`);
      return { left: k.x, right: k.x + k.width, top: k.y, bottom: k.y + k.height, en: k.width };
    };
    const [ekran, tel] = [await kutu(".sahne-ekran"), await kutu(".sahne-telefon")];
    if (yanda) {
      expect(tel.left).toBeGreaterThan(ekran.right);
      expect(Math.abs(tel.top - ekran.top)).toBeLessThan(1);
      // Yönerge telefonun değil ekranın hemen altındadır.
      const alt = await kutu(".sahne-yonerge");
      expect(alt.top - ekran.bottom).toBeLessThan(40);
    } else {
      expect(tel.top).toBeGreaterThan(ekran.bottom);
      // Araya yalnız tek satırlık yönerge girer.
      expect(tel.top - ekran.bottom).toBeLessThan(120);
    }
    expect(tel.en).toBe(300);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}

test("ekran çerçevesi enden uzun değildir (≥ 720)", async ({ page }) => {
  for (const width of [1920, 1366, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await ac(page);
    const oran = await sahne(page)
      .locator(".cz")
      .evaluate((e) => e.clientWidth / e.clientHeight);
    expect(oran, `${width}`).toBeGreaterThan(1.45);
  }
});

/** Çerçevenin içini verilen genişliğe getirir (kap sorguları kutuya bakar, pencereye değil). */
async function kapGenisligi(page: Page, en: number): Promise<void> {
  await sahne(page).evaluate((k, genislik) => {
    const cerceve = k.querySelector<HTMLElement>(".sahne-ekran");
    const govde = cerceve?.querySelector<HTMLElement>(".as-aygit__govde");
    if (cerceve && govde) {
      k.style.setProperty("display", "block");
      cerceve.style.setProperty("width", `${genislik + govde.offsetWidth - govde.clientWidth}px`);
    }
  }, en);
  await expect
    .poll(() =>
      sahne(page)
        .locator(".cz")
        .evaluate((e) => e.clientWidth),
    )
    .toBe(en);
}

for (const [en, gun, boy] of [
  [1415, 6, 640],
  [1280, 6, 640],
  [1279, 3, 620],
  [968, 3, 620],
  [892, 3, 620],
  [720, 3, 630],
  [560, 1, 630],
  [340, 1, 690],
  [304, 1, 690],
] as const) {
  test(`kap ${en}: ${gun} gün, yükseklik ≤ ${boy}, yazı ≥ 16 px, ders ≥ 46 px, taşma yok`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: en > 1000 ? 1920 : 1366, height: 900 });
    await dizilmis(page);
    await kapGenisligi(page, en);
    await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(gun);
    const olcu = await sahne(page)
      .locator(".cz")
      .evaluate((cz) => {
        const gorunen = [...cz.querySelectorAll<HTMLElement>("*")].filter(
          (e) => e.getClientRects().length > 0 && !e.closest(".as-gorunmez"),
        );
        const yazili = gorunen.filter((e) =>
          [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()),
        );
        const tasan = yazili.filter((e) => {
          const alan = document.createRange();
          alan.selectNodeContents(e);
          const kutu = (e.closest("td, th, button, li") ?? cz).getBoundingClientRect();
          const yazi = alan.getBoundingClientRect();
          return yazi.right > kutu.right + 0.5 || yazi.left < kutu.left - 0.5;
        });
        const bloklar = gorunen
          .filter((e) => e.matches('td[data-saat][colspan="2"]'))
          .map((e) => e.getBoundingClientRect());
        return {
          boy: cz.clientHeight,
          yazi: Math.min(...yazili.map((e) => Number.parseFloat(getComputedStyle(e).fontSize))),
          blokEn: Math.min(...bloklar.map((r) => r.width)),
          blokBoy: Math.min(...bloklar.map((r) => r.height)),
          tasma: cz.scrollWidth - cz.clientWidth,
          tasan: tasan.map((e) => e.textContent),
        };
      });
    expect(olcu.boy).toBeLessThanOrEqual(boy);
    expect(olcu.yazi).toBeGreaterThanOrEqual(16);
    expect(olcu.blokEn).toBeGreaterThanOrEqual(en === 1280 || en === 720 ? 46 : 56);
    expect(olcu.blokBoy).toBeGreaterThanOrEqual(56);
    expect(olcu.tasma).toBe(0);
    expect(olcu.tasan).toEqual([]);
  });
}

for (const width of [820, 390, 360, 320]) {
  test(`${width}: sayfa yana taşmaz; dizilmeyen derslerin ilk sırası bütün görünür`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await ac(page);
    const alt = (secici: string) =>
      sahne(page)
        .locator(secici)
        .first()
        .evaluate((e) => e.getBoundingClientRect().bottom);
    expect(await alt(".cz-havuz-kart")).toBeLessThanOrEqual(await alt(".cz-havuz"));
    await expect(sahne(page).locator(".cz-havuz-kart")).toHaveCount(18);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}

for (const [width, height] of [
  [1366, 768],
  [390, 844],
] as const) {
  for (const tema of ["açık", "koyu"]) {
    test(`axe ${width}, ${tema}: boş, dizili, ders tutulu, ret, soru, taşınmış`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await ac(page);
      if (tema === "koyu") await koyu(page);
      await axe(page, "boş");
      await parca(page, "dugme").click();
      await axe(page, "dizili");
      await goz(page, "A", SALI, 0).click();
      await axe(page, "ders tutulu");
      // Telefonda çarşamba görünmez: ret başka sınıfın satırındadır.
      await (width > 1000 ? goz(page, "A", CARSAMBA, 0) : goz(page, "B", SALI, 0)).click();
      await axe(page, "ret");
      await goz(page, "A", SALI, 2).click();
      await axe(page, "soru");
      await parca(page, "soru-evet").click();
      await axe(page, "taşınmış");
    });
  }
}

test("zorlanmış renklerde kart, işaret ve tutulan ders kenarla ayrılır", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.emulateMedia({ forcedColors: "active" });
  await dizilmis(page);
  const kenar = (gun: number, saat: number) =>
    goz(page, "A", gun, saat)
      .locator(".cz-kart")
      .evaluate(
        (e) => `${getComputedStyle(e).borderTopWidth} ${getComputedStyle(e).borderTopStyle}`,
      );
  expect(await kenar(SALI, 0)).toBe("1px solid");
  await goz(page, "A", SALI, 0).click();
  expect(await kenar(SALI, 0)).toBe("4px dashed");
  expect(await kenar(SALI, 2)).toBe("3px solid");
  expect(await kenar(CARSAMBA, 0)).toBe("1px dashed");
});

test("yazdırmada sahne basılmaz", async ({ page }) => {
  await ac(page);
  await page.emulateMedia({ media: "print" });
  await expect(sahne(page)).toBeHidden();
});

test.describe("betik kapalı sahne", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("dolu PDF görünür", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    expect(await program(page)).toHaveLength(8);
    await expect(telefon(page).locator("[data-gunler]").getByText("Cumartesi")).toBeVisible();
    await expect(
      telefon(page).getByText("Programı dizince Hasan Kaya’nın dersleri burada görünür."),
    ).toBeHidden();
  });
});
