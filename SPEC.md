# SPEC: Website „Herbal Experience“

Stand: 18.12.2026

## 1. Zweck

Herbal Experience bietet rund um Ingolstadt Kräuterwanderungen, Kräuter-Seminare und Workshops sowie Retreats an.
Die Website stellt die Firma und ihre Angebote vor. Besucher können Termine ansehen und einen Platz anfragen. Nach Bestätigung der Anfrage durch die Firma ist die Buchung verbindlich.

Die Website soll in **einer Arbeitsrunde** fertig gebaut werden können.

## 2. Nutzer

| Nutzer | Was will die Person? |
|---|---|
| **Interessierte** (Hauptnutzer) | Angebote entdecken, Termine und Preise vergleichen, einen Platz anfragen. |
| **Die Firma** (Herbal Experience) | Buchungsanfragen per E-Mail bekommen. Angebote ändern, indem sie eine einzige Datei bearbeitet. |

Die meisten Besucher kommen vermutlich mit dem Handy. Die Website muss deshalb auf kleinen Bildschirmen gut funktionieren.

## 3. Funktionen

### Muss

1. **Mehrere Unterseiten** mit gleichem Menü oben und gleichem Fußbereich unten:
   - **Start**: Begrüßung, kurze Vorstellung der drei Angebotsarten, Links zu Angeboten und Kalender.
   - **Angebote**: alle Angebote als Karten.
   - **Kräuter-Kalender**: das Jahr in 12 Monaten.
   - **Über uns**: kurze Vorstellung der Firma (Beispieltext).
   - **Kontakt**: E-Mail-Adresse, Region, Platzhalter für Impressum und Datenschutz.
2. **Angebotskarten** zeigen: Art (Wanderung, Seminar/Workshop, Retreat), Titel, kurze Beschreibung, Datum, Uhrzeit oder Dauer, Ort, Preis pro Person und freie Plätze.
3. **Anfragen**: Jede Karte hat einen Knopf „Anfragen“. Er öffnet das Fenster „Platz anfragen“ mit diesen Feldern:
   - Name (Pflicht)
   - E-Mail (Pflicht, wird auf richtiges Format geprüft)
   - Telefon (freiwillig)
   - Anzahl Personen (Pflicht, mindestens 1, höchstens so viele wie freie Plätze)
   - Nachricht (freiwillig)
   - Häkchen „Ich bin einverstanden, dass meine Angaben für die Buchung verwendet werden“ (Pflicht)
4. **Nach dem Absenden** passiert beides zugleich:
   - Die Buchung wird im Browser gespeichert. Die freien Plätze des Angebots sinken sofort. Eine Bestätigung erscheint auf der Seite.
   - Das E-Mail-Programm des Besuchers öffnet sich mit einer fertigen Buchungsanfrage an **herbal-experience@gmail.com**. Darin stehen Angebot, Datum, Personen und Kontaktdaten.
5. **Ausgebucht**: Hat ein Angebot keine freien Plätze mehr, steht „Ausgebucht“ auf der Karte, und der Knopf „Anfragen“ ist gesperrt.
6. **Beispiel-Angebote**: ungefähr 8 erfundene, realistische Angebote im Raum Ingolstadt für 2027, aus allen drei Arten gemischt.
7. **Bilder**: gezeichnete Symbole (Blätter, Blüten, Wege), direkt im Code als SVG. SVG heißt Vektorgrafik: Die Bilder bleiben in jeder Größe scharf. Zusätzlich kann jedes Angebot ein eigenes Foto bekommen (siehe Abschnitt 4). Fehlt das Foto, erscheint automatisch das Symbol.

### Soll: die zwei Highlights

**Highlight 1: Angebote filtern** (Seite Angebote)

- Oben stehen vier Knöpfe: **Alle**, **Wanderungen**, **Seminare & Workshops**, **Retreats**.
- Ein Klick zeigt sofort nur passende Angebote, ohne dass die Seite neu lädt.
- Der gewählte Knopf ist farbig hervorgehoben.
- Neben den Knöpfen steht, wie viele Angebote gerade sichtbar sind (z. B. „3 Angebote“).
- Von der Startseite aus führt jede Angebotsart direkt zur gefilterten Liste (z. B. `angebote.html?art=retreat`).

**Highlight 2: Kräuter-Jahreskalender** (Seite Kräuter-Kalender)

- Die Seite zeigt **alle 12 Monate untereinander**, beginnend mit dem aktuellen Monat (z. B. Dezember, Januar, …, November). Jeder Monat zeigt:
  - welche Kräuter in diesem Monat gesammelt werden können, jeweils mit Name, Symbol und einem Satz dazu,
  - welche Angebote in diesem Monat stattfinden, mit Knopf „Anfragen“.
- Der aktuelle Monat ist mit „jetzt“ und einem farbigen Rand markiert.
- **Filter** oben: „Alle Monate“ (Standard), „Aktueller Monat (…)“ und „Folgemonat (…)“, jeweils mit Monatsnamen.
- **Sprungleiste**: 12 Monatsfelder in derselben Reihenfolge. Ein Klick springt zum Monat. Ist der Monat durch den Filter versteckt, wird vorher auf „Alle Monate“ umgestellt.
- Monate mit Angeboten sind in der Sprungleiste mit einem kleinen Punkt markiert.
- Gibt es in einem Monat keine Angebote, steht dort ein freundlicher Hinweis mit Link zur Kontaktseite.

### Bewusst nicht

- Kein Online-Bezahlen.
- Keine Benutzerkonten und kein Login.
- Kein Verwaltungsbereich für die Firma. Angebote werden direkt in der Datendatei geändert.
- Kein Server und keine zentrale Datenbank.
- Keine Karte von Google Maps o. Ä., keine fremden Schriften, keine Analyse-Werkzeuge (Tracking).
- Keine Mehrsprachigkeit, nur Deutsch.
- Kein Newsletter.
- Keine fertigen Rechtstexte. Impressum und Datenschutz sind nur Platzhalter und müssen vor dem Veröffentlichen ergänzt werden.

## 4. Daten

Alle Inhalte stehen in **einer Datei** (`js/daten.js`), damit die Firma sie leicht ändern kann.

**Firma**

| Feld | Inhalt |
|---|---|
| name | Herbal Experience |
| region | Ingolstadt |
| email | herbal-experience@gmail.com |

**Angebot** (eine Liste)

| Feld | Bedeutung | Beispiel |
|---|---|---|
| id | eindeutiger Kurzname | `wanderung-baerlauch` |
| art | `wanderung`, `seminar` oder `retreat` | `wanderung` |
| titel | Name des Angebots | Bärlauch-Wanderung im Auwald |
| beschreibung | 1–2 Sätze | … |
| datum | Starttag | `2027-04-10` |
| bisDatum | letzter Tag, nur bei Retreats | `2027-06-13` |
| uhrzeit | Beginn, bei Tagesangeboten | `10:00` |
| dauer | Textangabe | 3 Stunden / 3 Tage |
| ort | Treffpunkt oder Haus | Auwald, Ingolstadt |
| preis | Euro pro Person | `35` |
| plaetzeGesamt | maximale Teilnehmer | `12` |
| plaetzeBelegt | schon vergebene Plätze (Startwert) | `5` |
| symbol | welches gezeichnete Symbol | `blatt` |

**Kraut** (eine Liste, für den Kalender)

| Feld | Bedeutung | Beispiel |
|---|---|---|
| name | Name des Krauts | Bärlauch |
| monate | Monate zum Sammeln (1–12) | `[3, 4, 5]` |
| info | ein Satz | Riecht nach Knoblauch, wächst in feuchten Wäldern. |
| symbol | gezeichnetes Symbol | `blatt` |
| foto | freiwillig: Foto statt Symbol | `bilder/gaensebluemchen.jpg` |
| fotoNachweis | freiwillig: Urheber und Lizenz, steht klein unter dem Kraut | Foto: Flocci Nivis, Wikimedia Commons, Lizenz CC BY 4.0 |

Fremde Fotos brauchen zusätzlich einen vollständigen Nachweis auf der Kontaktseite (Abschnitt „Bildnachweis“) und in `bilder/BILDNACHWEIS.txt`.

Mindestens 15 Kräuter, sodass jeder Monat mindestens ein Kraut hat.

**Buchung** (im Browser gespeichert, Schlüssel `herbal-buchungen`)

| Feld | Bedeutung |
|---|---|
| angebotId | welches Angebot |
| personen | Anzahl Personen |
| name, email | Kontakt des Besuchers |
| zeitpunkt | wann gebucht wurde |

**Freie Plätze** = `plaetzeGesamt` − `plaetzeBelegt` − Summe der gespeicherten Buchungen für dieses Angebot.

**Fotos (freiwillig)**: Eine Datei `bilder/<id>.jpg` (z. B. `bilder/wanderung-baerlauch.jpg`) wird automatisch auf der Karte gezeigt. Fehlt sie, erscheint das gezeichnete Symbol.

## 5. Oberfläche

**Stil: natürlich und warm**

- Farben: Salbeigrün (Hauptfarbe), Cremeweiß (Hintergrund), erdiges Braun (Text und Akzente), ein warmer Ton wie Honiggelb für Hervorhebungen.
- Schrift: Systemschriften des Geräts, keine fremden Schriften. Überschriften mit Serifen, Fließtext ohne Serifen.
- Runde Ecken, viel Weißraum, ruhige Wirkung.

**Aufbau jeder Seite**

- Oben: Firmenname mit Blatt-Symbol, Menü mit den 5 Seiten. Die aktuelle Seite ist markiert. Auf dem Handy wird das Menü zu einem Knopf „Menü“, der die Liste aufklappt.
- Mitte: Inhalt der Seite.
- Unten: E-Mail-Adresse, Region, Links zu Impressum und Datenschutz (Platzhalter).

**Angebotskarten**: Bild oder Symbol oben, darunter eine farbige Marke für die Art (jede Art eine eigene Farbe), Titel, Termin, Ort, Preis, ein Balken für freie Plätze und der Knopf „Anfragen“.

**Buchungsfenster**: erscheint über der Seite. Schließen mit „×“, mit der Taste Esc oder per Klick daneben. Fehler erscheinen direkt unter dem jeweiligen Feld.

**Größen**: funktioniert ab 360 Pixel Breite (kleines Handy) bis zum großen Bildschirm. Karten: 1 Spalte auf dem Handy, 2 auf dem Tablet, 3 auf dem Computer.

**Barrierearm**: alle Knöpfe auch mit der Tastatur bedienbar, gut lesbare Kontraste, Bilder mit Beschreibungstext.

## 6. Technik und Grenzen

**Technik**

- Nur HTML, CSS und JavaScript. Keine externen Bibliotheken, kein npm, keine Links auf fremde Server.
- Keine Passwörter oder Schlüssel in Dateien.
- Startet ohne Installation: Doppelklick auf `index.html`.

**Geplante Dateien**

```
index.html          Start
angebote.html       Angebote mit Filter
kalender.html       Kräuter-Jahreskalender
ueber-uns.html      Über uns
kontakt.html        Kontakt
css/style.css       gesamtes Aussehen
js/daten.js         Firma, Angebote, Kräuter
js/app.js           Menü, Karten, Filter, Kalender, Buchung
bilder/             Platz für eigene Fotos (anfangs leer)
```

**Grenzen** (wichtig zu wissen)

- **Freie Plätze gelten nur für den eigenen Browser.** Bucht jemand auf seinem Handy, sieht ein anderer Besucher das nicht. Die echte Platzvergabe macht die Firma anhand der E-Mails.
- **Die E-Mail muss der Besucher selbst absenden.** Die Website öffnet nur das E-Mail-Programm mit fertigem Text. Hat jemand kein E-Mail-Programm eingerichtet, kommt keine Mail an. Deshalb zeigt die Bestätigung zusätzlich die E-Mail-Adresse der Firma an.
- Werden die Browserdaten gelöscht, sind auch die gespeicherten Buchungen weg.
- Je nach Browser teilen sich Seiten, die direkt per Doppelklick geöffnet werden, die gespeicherten Daten nicht. Geprüft wird mit Microsoft Edge und Google Chrome.
- Die Angebote sind Beispiele und erfunden.

## 7. Abnahmekriterien

Die Website ist fertig, wenn alle Punkte erfüllt sind:

**Allgemein**

- [ ] Alle 5 Seiten öffnen sich per Doppelklick, ohne Fehlermeldung in der Browser-Konsole. Ausnahme: Für jedes noch fehlende Foto `bilder/<id>.jpg` meldet der Browser „Datei nicht gefunden“. Das ist so gewollt, damit später abgelegte Fotos automatisch erscheinen.
- [ ] Das Menü führt auf jeder Seite zu allen 5 Seiten. Die aktuelle Seite ist markiert.
- [ ] Bei 360 Pixel Breite ist nichts abgeschnitten und nichts muss seitlich gescrollt werden. Das Menü klappt per Knopf auf.
- [ ] Im Code gibt es keine Links auf fremde Server und keine Passwörter oder Schlüssel.

**Angebote und Buchung**

- [ ] Die Seite Angebote zeigt alle Angebote aus `js/daten.js`, aus allen drei Arten.
- [ ] Wird ein Angebot in `js/daten.js` geändert, erscheint die Änderung nach dem Neuladen auf der Website.
- [ ] Absenden ohne Name, mit falscher E-Mail oder ohne Häkchen zeigt eine verständliche Fehlermeldung, und es wird nichts gebucht.
- [ ] Mehr Personen als freie Plätze lassen sich nicht buchen.
- [ ] Nach einer gültigen Buchung sinken die freien Plätze sofort, und eine Bestätigung erscheint.
- [ ] Nach einer gültigen Buchung öffnet sich das E-Mail-Programm mit Empfänger herbal-experience@gmail.com und allen Buchungsangaben.
- [ ] Nach dem Neuladen der Seite stimmen die freien Plätze noch.
- [ ] Ein Angebot ohne freie Plätze zeigt „Ausgebucht“, und „Anfragen“ ist gesperrt.
- [ ] Liegt `bilder/<id>.jpg` vor, erscheint das Foto. Sonst erscheint das Symbol, ohne kaputtes Bild-Zeichen.

**Highlight 1: Filter**

- [ ] Die vier Filterknöpfe zeigen jeweils nur passende Angebote. „Alle“ zeigt wieder alles.
- [ ] Die Anzahl sichtbarer Angebote wird richtig angezeigt.
- [ ] Ein Link wie `angebote.html?art=retreat` öffnet die Seite schon gefiltert.

**Highlight 2: Kräuter-Kalender**

- [ ] Beim Öffnen sind alle 12 Monate zu sehen, beginnend mit dem aktuellen Monat.
- [ ] „Aktueller Monat“ zeigt nur den aktuellen, „Folgemonat“ nur den nächsten Monat, „Alle Monate“ wieder alle.
- [ ] Jeder der 12 Monate zeigt mindestens ein Kraut.
- [ ] Monate mit Angeboten haben in der Sprungleiste einen Punkt. Ein Klick springt zum Monat, auch wenn gerade ein Filter aktiv ist.
- [ ] Die Angebote jedes Monats erscheinen bei diesem Monat und lassen sich von dort buchen. Nach einer Buchung bleibt der Filter erhalten.
- [ ] Ein Monat ohne Angebote zeigt einen Hinweis mit Link zur Kontaktseite.
