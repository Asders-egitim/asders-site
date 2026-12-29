// Almanca Özellikler: haftayı dizme, elle taşıma, kurallar ve günlük işler (tr/cizelge/ozellikler-dizme.ts).
import type { Bolum } from "../../tr/cizelge/ozellik-tip";

/** Kuralın sayısı nereden gelir (tablonun son sütunu). */
const OGRETMENE = "Ganze Schule; je Lehrkraft anders möglich";

export const dizmeBolumleri: readonly Bolum[] = [
  {
    kimlik: "program",
    baslik: "Den Stundenplan erstellen",
    ozet: "„Stundenplan erstellen“ verteilt die Stunden nach Ihren Regeln.",
    gorsel: "hafta",
    maddeler: [
      [
        "Erstellen",
        "„Rest einplanen“ verteilt die übrigen Stunden nach Ihren Regeln. Ist die Woche leer, heißt die Schaltfläche „Stundenplan erstellen“.",
      ],
      [
        "Anhalten und anheften",
        "Sie können das Erstellen anhalten. Angeheftete Stunden bleiben an ihrem Platz. Passt eine Stunde sonst nicht, können nicht angeheftete Stunden den Platz wechseln; Çizelge sagt Ihnen das.",
      ],
      [
        "Freistunden",
        "Sind die Stunden verteilt, versucht Çizelge, Freistunden von Lehrkräften und Klassen zu verringern. Einige können trotzdem bleiben.",
      ],
      [
        "Neu erstellen",
        "Die Schaltfläche „Neu erstellen“ fragt zuerst: „Den Stundenplan neu erstellen?“ Stimmen Sie zu, werden alle nicht angehefteten Stunden neu verteilt. Werden es weniger Stunden, bleibt Ihr jetziger Stundenplan erhalten.",
      ],
      ["Ansicht", "Sie können den Wochenstundenplan nach Lehrkräften oder nach Klassen ansehen."],
      [
        "Farben",
        "Die Farbe der Kästchen richtet sich nach Lehrkraft, Klasse, Raum oder Fach. Für Lehrkräfte und Klassen wählen Sie aus 36 fertigen Farben.",
      ],
    ],
  },
  {
    kimlik: "elle",
    baslik: "Stunden selbst verschieben",
    ozet: "Ziehen Sie die Stunde; geht es nicht, steht dort der Grund.",
    gorsel: "tasi-neden",
    maddeler: [
      [
        "Verschieben",
        "Ziehen Sie die Stunde, oder klicken Sie erst auf die Stunde und dann auf die neue Zeit.",
      ],
      [
        "Passende Zeiten",
        "Passende Zeiten sind grün markiert. Wo die Stunde nicht liegen kann, steht der Grund.",
      ],
      [
        "Tauschen",
        "Legen Sie eine Stunde auf eine belegte Zeit und erlauben es die Regeln, fragt Çizelge: „Die Stunden tauschen?“ Mit „Tauschen“ werden beide angeheftet.",
      ],
      [
        "Anheften",
        "Eine von Hand gelegte Stunde wird von selbst angeheftet. Das ändern Sie mit „Hier anheften“ und „Anheftung lösen“.",
      ],
      [
        "Rückgängig machen",
        "„Rückgängig“ und „Wiederholen“ stehen immer oben auf dem Bildschirm. Solange Çizelge offen ist, merkt es sich die letzten 30 Schritte desselben Tages.",
      ],
    ],
  },
  {
    kimlik: "sigmayan",
    baslik: "Wenn eine Stunde nicht passt",
    ozet: "Sie sehen, was übrig bleibt, wenn möglich mit Grund und Vorschlag.",
    gorsel: "sigmayinca",
    maddeler: [
      [
        "Der Grund",
        "Sind gesperrte Stunden und Regeln sehr eng, können Stunden übrig bleiben. Çizelge schreibt, wie viele Unterrichtsstunden nicht verteilt sind, und nennt den Grund, wenn es ihn findet.",
      ],
      [
        "Der Vorschlag",
        "Wenn möglich, schlägt es auch vor, was sich ändern könnte; zum Beispiel, dass eine Lehrkraft eine Stunde mehr kommt. „Ausprobieren“ zeigt, wie die Woche aussähe; gefällt sie Ihnen nicht, machen Sie es rückgängig. Das installierte Çizelge sucht schneller als das im Browser.",
      ],
      [
        "Nicht verteilte Stunde",
        "Klicken Sie mit der rechten Maustaste darauf (am Touchscreen: gedrückt halten) und wählen Sie „Warum wartet sie?“.",
      ],
    ],
  },
  {
    kimlik: "musaitlik",
    baslik: "„Verfügbarkeit ändern“: wer wann nicht kann",
    ozet: "Sie sperren Tage oder Stunden; dort liegt kein Unterricht.",
    gorsel: "musaitlik",
    maddeler: [
      [
        "Lehrkräfte",
        "Klicken Sie unter „Lehrkräfte“ auf die Lehrkraft, dann auf „Verfügbarkeit ändern“. Jede Zeile ist ein Tag, jede Spalte eine Stunde. Sperren Sie, was nicht geht, und klicken Sie auf „Fertig“.",
      ],
      [
        "Klassen",
        "Klicken Sie unter „Klassen“ auf eine Klasse, dann gilt dieselbe Tabelle für sie. Sind die Schülerinnen und Schüler tagsüber in der Schule, sperren Sie hier diese Stunden.",
      ],
      ["Alle sehen", "Mit „Liste verbreitern“ sehen Sie die gesperrten Tage aller nebeneinander."],
      ["Räume und Stunden", "Auch ein Raum oder eine einzelne Stunde kann gesperrte Zeiten haben."],
      [
        "Unerwünschte Stunden",
        "Eine gesperrte Stunde bleibt immer leer. Für „Diese Stunde lieber nicht“ gibt es kein eigenes Zeichen. Lassen Sie die Stunde offen, erstellen Sie den Stundenplan und verschieben Sie den Unterricht dann von Hand.",
      ],
      [
        "Später sperren",
        "Sperren Sie eine Stunde erst in der fertigen Woche, wird der Unterricht nicht gelöscht, sondern mit „!“ markiert. „Auf andere Stunden legen“ verschiebt ihn.",
      ],
    ],
  },
  {
    kimlik: "gun-degisti",
    baslik: "Wenn sich die Verfügbarkeit einer Lehrkraft ändert",
    ozet: "Sie müssen den Stundenplan nicht neu erstellen. „Auf andere Stunden legen“ verschiebt nur die betroffenen Stunden.",
    maddeler: [
      [
        "Markieren",
        "Klicken Sie auf der Seite der Lehrkraft auf „Verfügbarkeit ändern“ und markieren Sie den neu gesperrten Tag oder die Stunde. Der Unterricht dort wird nicht gelöscht; im Wochenstundenplan steht „!“.",
      ],
      [
        "Verschieben lassen",
        "Klicken Sie auf „Auf andere Stunden legen“. Çizelge verschiebt nur diese Stunden in offene, unbelegte Zeiten. Angeheftete Stunden, auch von Hand gelegte, bleiben an ihrem Platz.",
      ],
      [
        "Was übrig bleibt",
        "Findet sich kein Platz, bleibt die Stunde liegen; Çizelge sagt Ihnen das, und Sie verschieben sie von Hand.",
      ],
    ],
  },
  {
    kimlik: "kurallar",
    baslik: "Regeln: „Pflicht“ oder „Wenn möglich“?",
    ozet: "„Pflicht“ wird nie verletzt, „Wenn möglich“ notfalls schon.",
    gorsel: "kurallar",
    tablo: {
      baslik: "Regeln, die Sie ein- und ausschalten",
      sutunlar: ["„Pflicht“ möglich?", "Zahl"],
      hepTablo: true,
      satirlar: [
        ["Lehrkraft: Höchstzahl Stunden hintereinander", "Ja", OGRETMENE],
        ["Lehrkraft: Höchstzahl Stunden am Tag", "Ja", OGRETMENE],
        ["Lehrkraft: Mindestzahl Stunden am Tag", "Nein", OGRETMENE],
        ["Lehrkraft: Höchstzahl Tage pro Woche", "Ja", OGRETMENE],
        ["Lehrkraft: Höchstzahl Stunden vor Ort am Tag", "Ja", OGRETMENE],
        [
          "Klasse: Höchstzahl Stunden im selben Fach am Tag",
          "Ja",
          "Ganze Schule; je Klasse und Unterricht anders möglich",
        ],
        [
          "Klasse: Höchstzahl Unterrichtsstunden pro Tag",
          "Ja",
          "Ganze Schule; je Klasse anders möglich",
        ],
        [
          "Mindestzahl freier Tage zwischen zwei Unterrichtstagen eines Fachs",
          "Ja",
          "Ganze Schule; je Unterricht anders möglich",
        ],
        [
          "Lehrkraft: Höchstzahl Freistunden dazwischen",
          "Nein",
          "Ganze Schule; je Lehrkraft ja oder nein",
        ],
        [
          "Klasse: Höchstzahl Freistunden dazwischen",
          "Nein",
          "Ganze Schule; je Klasse ja oder nein",
        ],
      ],
    },
    ayrintilar: [
      {
        baslik: "Acht Regeln, an die sich ASDers Çizelge immer hält",
        maddeler: [
          "Eine Lehrkraft ist nie zur selben Stunde in zwei Klassen.",
          "Eine Klasse hat nie zur selben Stunde zweimal Unterricht.",
          "In einem Raum liegen nie zwei Stunden zur selben Zeit. Das wird nicht geprüft, wenn Klassenraum und Ort leer sind und keine Höchstzahl an Räumen gilt.",
          "In gesperrten Zeiten von Lehrkraft, Klasse, Raum oder Unterricht liegt keine Stunde.",
          "In einer Zusatzstunde der Lehrkraft (Fragen, Lernzeit, AG) liegt kein Unterricht.",
          "Zwei Stunden mit „Nicht am selben Tag“ liegen nie am selben Tag.",
          "Zwei- oder dreistündiger Unterricht liegt am selben Tag am Stück; 5 Wochenstunden lassen sich als 2+2+1 aufteilen.",
          "Eine angeheftete Stunde bleibt an ihrem Platz.",
        ],
      },
      {
        baslik: "Im Einzelnen: „Aus“, Freistunden und Mittagspause",
        paragraflar: [
          "Jede Regel stellen Sie auf „Aus“ oder „Wenn möglich“, die mit „Ja“ in der Tabelle auch auf „Pflicht“; die Zahl geben Sie selbst ein. „Aus“ heißt, dass Sie die Regel nicht verwenden. Wird eine Regel mit „Wenn möglich“ nicht eingehalten, zählt und zeigt Çizelge das.",
          "Die Zeit vor Ort reicht von der ersten bis zur letzten Stunde, Freistunden eingeschlossen.",
          "Die Regel zu Freistunden kann nicht „Pflicht“ sein. Bei „Lehrkräfte warten wenig zwischen den Stunden“ können Sie höchstens 1 Freistunde am Tag wählen. Çizelge versucht, Freistunden zu verringern, und zeigt, wo die Regel nicht eingehalten ist.",
          "Für die Mittagspause gibt es eine eigene Einstellung: „Blöcke von 2–3 Stunden dürfen nicht über die Mittagspause gehen“. Sie ist anfangs an und lässt sich ausschalten.",
        ],
      },
    ],
  },
  {
    kimlik: "bugun",
    baslik: "„Heute“: wer vertritt",
    ozet: "Name anklicken: Mögliche Vertretungen erscheinen mit Grund.",
    gorsel: "bugun-gonder",
    maddeler: [
      [
        "Wer fehlt",
        "Unter „Wer fehlt?“ klicken Sie auf den Namen. Dann wählen Sie, wann die Lehrkraft fehlt: ganzer Tag, Vormittag, Nachmittag oder ab einer bestimmten Stunde.",
      ],
      [
        "Vorschläge",
        "Für jede offene Stunde listet Çizelge Lehrkräfte auf, die dann keinen Unterricht haben. Ob sie kommen können, fragen Sie selbst. Neben dem Namen steht der Grund: das Fach, zwischen welchen Stunden sie an dem Tag da sind und wie oft sie in diesem Monat vertreten haben.",
      ],
      [
        "Vertretung eintragen",
        "Vorgeschlagen werden Lehrkräfte, die in der Stunde vor Ort sind; eingetragen wird erst nach Ihrer Bestätigung. „Vorschläge bestätigen“ trägt alle mit einem Klick ein. Sagt jemand ab, klicken Sie auf „Abgelehnt“, und Çizelge schlägt jemand anderen vor. Übernimmt niemand, wählen Sie „Klasse frei“.",
      ],
      [
        "Aufsicht",
        "Auch die Aufsicht einer fehlenden Lehrkraft an dem Tag wird angezeigt; dafür wird eine andere vorgeschlagen.",
      ],
      [
        "Nachholstunden",
        "Dafür gibt es keinen eigenen Bereich. Mit „Eine Stunde ändern…“ legen Sie eine Stunde am selben Tag auf eine andere Zeit; an einem anderen Tag geht das nicht. „Klasse auf Ausflug…“ entfernt den Unterricht der Klasse an diesem Tag.",
      ],
      [
        "Wenn Sie es vorher wissen",
        "Gehen Sie zum Datum (mit den Pfeilen oder der Datumsschaltfläche oben) und klicken Sie auf den Namen. So wählen Sie die Vertretungen für diesen Tag im Voraus.",
      ],
      [
        "Nur diese Woche",
        "Sie können eine Stunde nicht nur für eine Woche auf einen anderen Tag legen. Am selben Tag ändern Sie die Zeit, tragen eine Vertretung ein oder lassen die Stunde ausfallen.",
      ],
      [
        "Tagesliste",
        "Sie drucken sie, kopieren sie für WhatsApp oder öffnen sie in einer E-Mail. Senden müssen Sie selbst.",
      ],
      [
        "Monatsbericht",
        "Der „Monatsbericht“ zählt, wer wie oft vertreten und wer an wie vielen Tagen gefehlt hat. Gezählt werden nur Vertretungsstunden. Vergütung berechnet er nicht. Sie können ihn als Excel-Datei speichern.",
      ],
      [
        "Wochenstundenplan",
        "Was Sie hier eintragen, gilt für das gewählte Datum. Ihr Wochenstundenplan ändert sich nicht.",
      ],
    ],
  },
  {
    kimlik: "deneme-etut",
    baslik: "Probeklausuren, Übungsstunden und Lernbetreuung",
    ozet: "In freie Stunden tragen Sie Fragestunde, Lernzeit oder AG ein. Probeklausuren plant Çizelge nicht.",
    maddeler: [
      [
        "Übungsstunden",
        "In einer Übungsstunde beantwortet die Lehrkraft Fragen zu Aufgaben. Klicken Sie auf ihrer Seite auf „Mehr“, dann auf „Zusatzstunden…“. Klicken Sie auf „Hinzufügen“ und wählen Sie Tag, Stunde und Namen. Dort liegt kein Unterricht. Die Stunde steht auf dem Plan der Lehrkraft, auf dem Klassenplan nicht.",
      ],
      [
        "Probeklausuren",
        "Çizelge plant keine Probeklausuren. Liegt eine jede Woche in derselben Stunde, sperren Sie diese auf der Seite der Klasse mit „Verfügbarkeit ändern“. Für einen einzelnen Tag entfernen Sie unter „Heute“ den Unterricht mit „Klasse auf Ausflug…“.",
      ],
      [
        "Lernbetreuung",
        "Die Lernzeit wird bei der Lehrkraft eingetragen; Termine an Schülerinnen und Schüler vergibt Çizelge nicht.",
      ],
    ],
  },
];
