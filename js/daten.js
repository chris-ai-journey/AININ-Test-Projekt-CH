/*
  Alle Inhalte der Website stehen in dieser Datei.
  Hier können Sie Angebote und Kräuter ändern, hinzufügen oder löschen.
  Nach dem Speichern die Website im Browser neu laden (Taste F5).

  Hinweise zu den Angeboten:
  - id:            eindeutiger Kurzname, nur Kleinbuchstaben, Zahlen und Bindestriche.
                   Ein Foto mit dem Namen bilder/<id>.jpg erscheint automatisch auf der Karte.
  - art:           "wanderung", "seminar" oder "retreat"
  - datum:         Starttag im Format JJJJ-MM-TT
  - bisDatum:      letzter Tag (nur bei mehrtägigen Angeboten, sonst weglassen)
  - uhrzeit:       Beginn (bei mehrtägigen Angeboten weglassen)
  - preis:         Euro pro Person
  - plaetzeGesamt: so viele Personen können höchstens teilnehmen
  - plaetzeBelegt: so viele Plätze sind schon vergeben
  - symbol:        "blatt", "bluete", "weg", "kraeuterbund", "haus", "sonne" oder "beere"
*/

const FIRMA = {
  name: 'Herbal Experience',
  region: 'Ingolstadt',
  email: 'herbal-experience@gmail.com'
};

const ANGEBOTE = [
  {
    id: 'wanderung-baerlauch',
    art: 'wanderung',
    titel: 'Bärlauch-Wanderung im Auwald',
    beschreibung: 'Wir streifen durch den Auwald an der Donau, lernen Bärlauch sicher zu erkennen und probieren zum Abschluss frisches Bärlauch-Pesto.',
    datum: '2027-04-10',
    uhrzeit: '10:00',
    dauer: 'ca. 3 Stunden',
    ort: 'Auwald an der Donau, Ingolstadt',
    preis: 35,
    plaetzeGesamt: 12,
    plaetzeBelegt: 5,
    symbol: 'blatt'
  },
  {
    id: 'seminar-wildkraeuterkueche',
    art: 'seminar',
    titel: 'Wildkräuterküche für Einsteiger',
    beschreibung: 'Wir sammeln Brennnessel, Giersch und Löwenzahn und kochen daraus gemeinsam ein kleines Frühlingsmenü.',
    datum: '2027-05-15',
    uhrzeit: '14:00',
    dauer: 'ca. 4 Stunden',
    ort: 'Kräuterwerkstatt, Ingolstadt',
    preis: 69,
    plaetzeGesamt: 10,
    plaetzeBelegt: 4,
    symbol: 'kraeuterbund'
  },
  {
    id: 'wanderung-fruehsommer',
    art: 'wanderung',
    titel: 'Blüten-Wanderung im Frühsommer',
    beschreibung: 'Holunder, Kamille und Schafgarbe blühen: Wir entdecken essbare Blüten am Wegesrand und setzen einen Blütensirup an.',
    datum: '2027-06-05',
    uhrzeit: '09:30',
    dauer: 'ca. 3 Stunden',
    ort: 'Treffpunkt Baggersee, Ingolstadt',
    preis: 35,
    plaetzeGesamt: 15,
    plaetzeBelegt: 14,
    symbol: 'bluete'
  },
  {
    id: 'retreat-sommer',
    art: 'retreat',
    titel: 'Sommer-Retreat: Kräuter & Achtsamkeit',
    beschreibung: 'Drei Tage im Altmühltal mit Kräuterspaziergängen, Teezeremonie, Stille und vegetarischer Kräuterküche. Mit Übernachtung.',
    datum: '2027-06-11',
    bisDatum: '2027-06-13',
    dauer: '3 Tage',
    ort: 'Seminarhaus im Altmühltal',
    preis: 390,
    plaetzeGesamt: 12,
    plaetzeBelegt: 6,
    symbol: 'haus'
  },
  {
    id: 'seminar-salben',
    art: 'seminar',
    titel: 'Workshop: Salben & Öle selbst herstellen',
    beschreibung: 'Aus Ringelblume und Johanniskraut rühren wir Salben und setzen Kräuteröle an. Jede Person nimmt drei Tiegel mit nach Hause.',
    datum: '2027-07-17',
    uhrzeit: '10:00',
    dauer: 'ca. 5 Stunden',
    ort: 'Kräuterwerkstatt, Ingolstadt',
    preis: 79,
    plaetzeGesamt: 8,
    plaetzeBelegt: 3,
    symbol: 'kraeuterbund'
  },
  {
    id: 'wanderung-kraeuterbuschen',
    art: 'wanderung',
    titel: 'Abendwanderung: Kräuterbuschen binden',
    beschreibung: 'Zu Mariä Himmelfahrt binden wir nach altem bayerischen Brauch einen Kräuterbuschen aus Wiesen- und Feldkräutern.',
    datum: '2027-08-14',
    uhrzeit: '17:00',
    dauer: 'ca. 2,5 Stunden',
    ort: 'Feldwege bei Gerolfing, Ingolstadt',
    preis: 29,
    plaetzeGesamt: 15,
    plaetzeBelegt: 2,
    symbol: 'weg'
  },
  {
    id: 'seminar-wurzeln',
    art: 'seminar',
    titel: 'Herbst-Seminar: Wurzeln & Beeren',
    beschreibung: 'Im Herbst stecken die Kräfte in Wurzeln und Früchten. Wir graben Löwenzahnwurzeln, sammeln Hagebutten und machen Tee und Mus daraus.',
    datum: '2027-10-09',
    uhrzeit: '10:00',
    dauer: 'ca. 4 Stunden',
    ort: 'Kräuterwerkstatt, Ingolstadt',
    preis: 59,
    plaetzeGesamt: 10,
    plaetzeBelegt: 1,
    symbol: 'beere'
  },
  {
    id: 'retreat-herbst',
    art: 'retreat',
    titel: 'Herbst-Retreat: Rückzug & Räucherwerk',
    beschreibung: 'Ein Wochenende zum Durchatmen: Waldspaziergänge, Räuchern mit heimischen Harzen und Kräutern, Wärme am Ofen. Mit Übernachtung.',
    datum: '2027-11-19',
    bisDatum: '2027-11-21',
    dauer: '3 Tage',
    ort: 'Seminarhaus im Altmühltal',
    preis: 420,
    plaetzeGesamt: 10,
    plaetzeBelegt: 3,
    symbol: 'sonne'
  }
];

/*
  Kräuter für den Kräuter-Kalender.
  monate: Monate, in denen man das Kraut sammeln kann (1 = Januar, 12 = Dezember).

  Foto (freiwillig): Mit "foto" zeigt der Kalender ein Foto statt des Symbols.
  - foto:        Pfad zum Foto im Ordner bilder, z. B. 'bilder/gaensebluemchen.jpg'
  - fotoNachweis: Wer hat das Foto gemacht, unter welcher Lizenz? Steht klein unter dem Kraut.
                  Nur Fotos verwenden, die Sie nutzen dürfen. Details in bilder/BILDNACHWEIS.txt.
*/
const KRAEUTER = [
  {
    name: 'Gänseblümchen', monate: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    info: 'Blüht fast das ganze Jahr. Blüten und Blätter schmecken mild und nussig.', symbol: 'bluete',
    // Fremdes Foto (CC BY 4.0): Nachweis steht auf der Kontaktseite unter „Bildnachweis“.
    foto: 'bilder/gaensebluemchen.jpg'
  },
  { name: 'Vogelmiere', monate: [1, 2, 3, 4, 10, 11, 12], info: 'Wächst sogar im Winter. Schmeckt frisch wie junger Mais, gut im Salat.', symbol: 'blatt' },
  { name: 'Fichte', monate: [1, 2, 11, 12], info: 'Nadeln und Harz duften nach Wald. Gut für Tee und zum Räuchern.', symbol: 'kraeuterbund' },
  {
    name: 'Wacholder', monate: [1, 2, 9, 10, 11, 12],
    info: 'Die blauen Beeren würzen Kraut und Wild. Nur reife, dunkle Beeren sammeln.', symbol: 'beere',
    foto: 'bilder/wacholder.jpg'
  },
  { name: 'Huflattich', monate: [2, 3, 4], info: 'Einer der ersten Frühlingsboten. Die gelben Blüten erscheinen vor den Blättern.', symbol: 'bluete' },
  { name: 'Bärlauch', monate: [3, 4, 5], info: 'Riecht nach Knoblauch und wächst in feuchten Wäldern. Vorsicht: nicht mit Maiglöckchen verwechseln.', symbol: 'blatt' },
  { name: 'Brennnessel', monate: [3, 4, 5, 6, 7, 8, 9], info: 'Reich an Eisen und Eiweiß. Junge Triebe schmecken wie Spinat.', symbol: 'blatt' },
  { name: 'Löwenzahn', monate: [3, 4, 5, 6, 9, 10], info: 'Blätter im Frühling für Salat, Wurzeln im Herbst für Tee.', symbol: 'bluete' },
  { name: 'Giersch', monate: [4, 5, 6], info: 'Im Garten ungeliebt, in der Küche ein Schatz. Schmeckt nach Petersilie und Karotte.', symbol: 'blatt' },
  { name: 'Spitzwegerich', monate: [4, 5, 6, 7, 8, 9], info: 'Ein Klassiker bei Husten. Frisch zerrieben hilft er bei Mückenstichen.', symbol: 'blatt' },
  { name: 'Holunder', monate: [5, 6, 8, 9], info: 'Im Frühsommer Blüten für Sirup, im Spätsommer Beeren. Beeren nur gekocht essen.', symbol: 'beere' },
  { name: 'Schafgarbe', monate: [6, 7, 8, 9], info: 'Wächst auf Wiesen und an Wegrändern. Gut für Tee bei Bauchweh.', symbol: 'bluete' },
  { name: 'Johanniskraut', monate: [6, 7, 8], info: 'Blüht um den Johannistag am 24. Juni. Daraus entsteht das rote Johanniskrautöl.', symbol: 'sonne' },
  { name: 'Kamille', monate: [6, 7, 8], info: 'Bekannt als beruhigender Tee. Echte Kamille hat einen hohlen Blütenboden.', symbol: 'bluete' },
  { name: 'Ringelblume', monate: [6, 7, 8, 9, 10], info: 'Die orange Blüte ist die Grundlage für heilende Hautsalben.', symbol: 'sonne' },
  { name: 'Wilder Thymian', monate: [6, 7, 8], info: 'Wächst auf sonnigen, trockenen Hängen. Würzt Speisen und hilft bei Erkältung.', symbol: 'kraeuterbund' },
  { name: 'Hagebutte', monate: [9, 10, 11], info: 'Die Frucht der Wildrose steckt voller Vitamin C. Gut für Tee und Mus.', symbol: 'beere' },
  { name: 'Schlehe', monate: [10, 11, 12], info: 'Am besten nach dem ersten Frost sammeln, dann werden die Beeren milder.', symbol: 'beere' }
];
