// Almanca ürün ana sayfası; bölümler Türkçesiyle aynı (tr/cizelge/ana.ts).

import type { UrunSozleri } from "../../tr/cizelge";
import { denemeSozu } from "../iletisim";

export const ana: UrunSozleri["ana"] = {
  seoBaslik: "Stundenplan-Software für Schule und Kurs",
  seoAciklama:
    "ASDers Çizelge erstellt den Stundenplan für Nachhilfeinstitute. Keine Lehrkraft wird doppelt verplant. 7 Tage testen, ohne Konto.",
  /** Ürün kapalıyken: indirme ve deneme süresi sözü vermez. */
  seoKapali:
    "ASDers Çizelge erstellt den Stundenplan für Nachhilfeinstitute. Keine Lehrkraft wird doppelt verplant. Das Live-Beispiel steht auf der Seite.",
  ilkEkran: {
    baslik: "Çizelge erstellt Ihren Stundenplan.",
    metin:
      "Sie geben Lehrkräfte, Klassen und Regeln ein. Çizelge erstellt den Wochenplan, das letzte Wort haben Sie.",
    indir: "Herunterladen",
    deneme: "7 Tage testen, danach kostenpflichtige Lizenz.",
    gorselAdi: "Bild des Stundenplans",
  },
  adimlar: {
    baslik: "In drei Schritten zum Plan",
    liste: [
      {
        baslik: "Eingeben",
        metin: "Lehrkräfte, Klassen und Stunden eintragen oder aus Excel übernehmen.",
      },
      { baslik: "Erstellen", metin: "Ein Klick, und die Woche wird nach Ihren Regeln geplant." },
      { baslik: "Weitergeben", metin: "Drucken oder jeder Lehrkraft ihr PDF schicken." },
    ],
    /** İkinci çizimdeki düğme: uygulamada yazdığı gibi. */
    diz: "Stundenplan erstellen",
  },
  /** Çizelge'yi ayıran beş iş; her biri uygulamanın kendi görüntüsüyle. Ayrıntısı Özellikler'dedir. */
  ayrilan: {
    baslik: "Was ist hier anders?",
    metin:
      "Der fertige Plan ist nur die halbe Arbeit. Çizelge hilft auch, wenn sich danach etwas ändert.",
    liste: [
      {
        gorsel: "sigmayinca",
        baslik: "Es schlägt eine Lösung vor",
        metin:
          "Çizelge zeigt, wie viele Stunden noch nicht verplant sind. Wenn möglich, schlägt es eine Änderung vor; Sie sehen das Ergebnis und können es rückgängig machen.",
      },
      {
        gorsel: "tasi-neden",
        baslik: "Es sagt, warum etwas nicht geht",
        metin:
          "Ziehen Sie eine Stunde; passende Plätze sind markiert. Geht es nicht, steht der Grund da: Die Lehrkraft ist zum Beispiel in einer anderen Klasse.",
      },
      {
        gorsel: "bugun",
        baslik: "Wer übernimmt die Vertretung?",
        metin:
          "Klicken Sie unter „Heute“ auf den Namen. Für jede offene Stunde schlägt Çizelge Lehrkräfte vor, die dann frei sind; der Wochenplan bleibt gleich.",
      },
      {
        gorsel: "kurallar",
        baslik: "Die Regeln setzen Sie",
        metin:
          "Regeln mit „Pflicht“ werden immer eingehalten. Bei „Wenn möglich“ versucht Çizelge, die Regel einzuhalten, und weicht nur ab, wenn es nicht anders geht.",
      },
    ],
    hepsi: "Alle Funktionen",
  },
  kagit: {
    baslik: "Eigene Pläne für alle",
    metin: "Alle drei stammen aus demselben Stundenplan.",
    ciktilar: [
      { ad: "carsaf", baslik: "Aushang" },
      { ad: "kagit-sinif", baslik: "Klasse" },
      { ad: "kagit-ogretmen", baslik: "Lehrkraft" },
    ],
  },
  dahasi: {
    baslik: "Und noch mehr",
    liste: [
      {
        baslik: "433 Stunden",
        metin: "Beispielschule mit 25 Lehrkräften und 20 Klassen: fertig in wenigen Sekunden.",
      },
      {
        baslik: "Zeiten",
        metin: "Jeder Tag kann eigene Klingelzeiten haben, auch Feiertage und halbe Tage.",
      },
      {
        baslik: "Regeln",
        metin: "Stunden am Tag und Tage pro Woche begrenzen, für alle oder einzelne Lehrkräfte.",
      },
      {
        baslik: "Verfügbarkeit",
        metin:
          "Ändern sich die Tage einer Lehrkraft, verschieben Sie nur die Stunden in den gesperrten Zeiten.",
      },
      {
        baslik: "Räume",
        metin: "Raumtyp wählen, etwa ein Labor, und die Auslastung sehen.",
      },
      {
        baslik: "Monatsende",
        metin: "Wer hat vertreten, wer hat gefehlt? Die Übersicht ist fertig.",
      },
    ],
    kisa: [
      "5 Sprachen",
      "Export nach Excel",
      "Offline nutzbar",
      "Tastaturbedienung",
      "Dunkles Design",
      "Logo und Unterschrift",
    ],
  },
  /** Yol haritası (ADR 0026): tarih ve sürüm numarası yazılmaz, her madde sözdür. "Şimdi" tek iştir, "Sonra" sıralıdır. */
  sirada: {
    baslik: "Was kommt als Nächstes?",
    metin: "Noch nicht da. Wir bauen es nacheinander, ohne Termine.",
    simdi: {
      ad: "Jetzt",
      baslik: "Cloud-Sicherung",
      rozet: "In Arbeit",
      metin:
        "Ihre Sicherung wird auch online liegen. Geht der Computer kaputt, holen Sie sie zurück.",
    },
    sonra: {
      ad: "Später",
      liste: [
        {
          baslik: "Konto und Lizenz",
          metin:
            "Sie werden sich per E-Mail anmelden können; die Lizenz kommt von selbst. Das Konto zeigt Geräte und Sicherung.",
        },
        {
          baslik: "Abgleich",
          metin:
            "Änderungen von daheim werden im Büro ankommen. Zugleich bearbeiten wird nicht gehen.",
        },
        {
          baslik: "Handy der Lehrkraft",
          metin:
            "Lehrkräfte werden ihre Woche per Link sehen. E-Mails werden an alle auf einmal gehen.",
        },
        {
          baslik: "Standorte und Rechte",
          metin:
            "Die Zentrale wird alle Standorte auf einem Bildschirm sehen. Wer was sieht, wählen Sie.",
        },
        {
          baslik: "Große Schulen",
          metin:
            "Klassen werden sich teilen und zusammenlegen lassen. Auch Wahlfächer werden verteilt.",
        },
      ],
    },
    dahaSonra: {
      ad: "Noch später",
      metin: "Einzelunterricht und Lernbetreuung, Probeklausuren, Mehrarbeitsübersicht.",
    },
    degismez: {
      baslik: "Das bleibt so",
      liste: [
        "Çizelge wird weiter ohne Internet laufen.",
        "Die Cloud wird freiwillig sein.",
        "Die Sicherung wird auf Ihrem Gerät verschlüsselt; die Namen der Lehrkräfte darin werden wir nicht sehen.",
      ],
    },
  },
  indirme: {
    baslik: "Herunterladen oder im Browser öffnen",
    metin: "Çizelge ist für Computer gemacht. Wählen Sie, was zu Ihnen passt.",
    bekliyor:
      "Çizelge ist für Computer gemacht. Der Download ist noch nicht verfügbar; wir bereiten die Dateien vor.",
    sizin: "Ihr Computer",
    windows: {
      baslik: "Windows",
      metin: "Wird auf dem Computer installiert und funktioniert ohne Internet.",
    },
    linux: { baslik: "Linux", metin: "Eine einzige Datei, keine Installation." },
    tarayici: {
      baslik: "Browser und Mac",
      metin: "Öffnet sich ohne Installation in Chrome oder Edge.",
    },
    ayrinti: "Installation und weitere Dateien",
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Passt es zu uns?",
      yanit:
        "Es passt zu Kursanbietern und Nachhilfeinstituten mit festen Wochenstunden. Auch für Schulen passt es, wenn sie keine Wahlfächer und keine geteilten Klassen brauchen. Tragen Sie Aufsichtsorte ein, verteilt es auch die Aufsichten.",
    },
    {
      soru: "Ist es kostenpflichtig?",
      yanit: denemeSozu,
    },
    {
      soru: "Werden alle Stunden automatisch verplant?",
      yanit:
        "Meistens ja, versprechen können wir es nicht. Bleiben in einer sehr engen Woche Stunden übrig, zeigt Çizelge, wie viele es sind.",
    },
    {
      soru: "Kann ich den fertigen Plan von Hand ändern?",
      yanit: "Ja. Sie ziehen eine Stunde an einen anderen Platz; passende Plätze sind markiert.",
    },
  ],
  sorular: {
    baslik: "Fragen",
    sirayla: ["ogretmen-degisti", "hepsi-yerlesir-mi", "deneme", "fiyat"],
    hepsi: "Alle Fragen",
    uyar: "Passt es zu Ihnen?",
    obur: "Weitere Seiten zu Çizelge",
  },
};
