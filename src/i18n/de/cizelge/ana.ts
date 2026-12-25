// Almanca ürün ana sayfası; bölümler Türkçesiyle aynı (tr/cizelge/ana.ts).
import type { UrunSozleri } from "../../tr/cizelge";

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
      "Sie geben Lehrkräfte, Klassen und Regeln ein. Çizelge erstellt die Woche, das letzte Wort haben Sie.",
    nasil: "So funktioniert es",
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
      "Der fertige Plan ist die halbe Arbeit. Çizelge hilft auch, wenn sich danach etwas ändert.",
    liste: [
      {
        gorsel: "tasi-neden",
        baslik: "Es sagt, warum etwas nicht geht",
        metin:
          "Ziehen Sie eine Stunde; passende Plätze sind markiert. Geht es nicht, steht der Grund da: Die Lehrkraft ist zum Beispiel in einer anderen Klasse.",
      },
      {
        gorsel: "sigmayinca",
        baslik: "Es zeigt einen Ausweg",
        metin:
          "Çizelge schreibt, wie viele Stunden übrig sind. Wenn möglich, schlägt es eine Änderung vor; Sie sehen das Ergebnis und können es rückgängig machen.",
      },
      {
        gorsel: "bugun",
        baslik: "Wer vertritt?",
        metin:
          "Klicken Sie unter „Heute“ auf den Namen. Für jede offene Stunde schlägt Çizelge Lehrkräfte vor, die dann frei sind; der Wochenplan bleibt gleich.",
      },
      {
        gorsel: "musaitlik",
        baslik: "Neue Zeiten, kein neuer Plan",
        metin:
          "Markieren Sie, wann eine Lehrkraft nicht mehr kann. Nur die Stunden dort werden verschoben; angeheftete bleiben liegen.",
      },
      {
        gorsel: "kurallar",
        baslik: "Die Regeln setzen Sie",
        metin:
          "„Pflicht“ wird nie verletzt. Bei „Wenn möglich“ versucht Çizelge, die Regel einzuhalten, und gibt notfalls nach.",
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
        baslik: "Excel",
        metin: "Listen von Lehrkräften, Klassen und Unterricht übernimmt es aus Excel.",
      },
      {
        baslik: "5 Sprachen",
        metin: "Es läuft auf Türkisch, Englisch, Deutsch, Spanisch und Französisch.",
      },
      {
        baslik: "864 Stunden",
        metin:
          "Unser größter Test hatte 40 Lehrkräfte, 24 Klassen und 864 Unterrichtsstunden; alle wurden verteilt.",
      },
      {
        baslik: "30 Schritte",
        metin: "Solange Çizelge offen ist, machen Sie die letzten 30 Schritte rückgängig.",
      },
      { baslik: "Offline", metin: "Nach dem ersten Start läuft es auch ohne Internet." },
      {
        baslik: "Tastatur",
        metin: "Zum Verschieben brauchen Sie keine Maus; die Schrift wächst auf bis zu 150 %.",
      },
    ],
  },
  yapmadik: {
    baslik: "Was kann es nicht?",
    metin: "Besser, Sie wissen es gleich.",
    liste: [
      "Es plant keine Wahlfächer und teilt Klassen nicht in Gruppen.",
      "Es erstellt keinen Aufsichtsplan.",
      "Zwei Personen können nicht gleichzeitig daran arbeiten.",
      "Es verwaltet keine Anmeldung, Anwesenheit oder Gebühren.",
      "Eine Handy-App gibt es nicht.",
    ],
  },
  /** Ürün kapalıyken sorular: Yardım yayımlanmadığı için yanıtları burada yazar. */
  kapaliSorular: [
    {
      soru: "Werden alle Stunden automatisch verplant?",
      yanit:
        "Meistens ja, versprechen können wir es nicht. Bleiben in einer sehr engen Woche Stunden übrig, zeigt Çizelge, wie viele es sind.",
    },
    {
      soru: "Kann ich den fertigen Plan von Hand ändern?",
      yanit: "Ja. Sie ziehen eine Stunde an einen anderen Platz; passende Plätze sind markiert.",
    },
    {
      soru: "Wo liegen meine Daten?",
      yanit:
        "Auf Ihrem eigenen Computer. Stundenplan, Namen und Telefonnummern der Lehrkräfte kommen nicht zu uns.",
    },
    {
      soru: "Passt es zu uns?",
      yanit:
        "Es passt zu Kursen und Nachhilfeinstituten mit festen Wochenstunden. Auch Schulen können es nutzen, wenn sie keine Wahlfächer, geteilten Klassen und Aufsichtspläne brauchen.",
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
