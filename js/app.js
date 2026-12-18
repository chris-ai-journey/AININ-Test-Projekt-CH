/*
  Logik der Website Herbal Experience.
  Die Inhalte (Angebote, Kräuter) stehen in js/daten.js.
*/
'use strict';

const ARTEN = {
  wanderung: 'Wanderung',
  seminar: 'Seminar & Workshop',
  retreat: 'Retreat'
};

const MONATE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
];

const SPEICHER_SCHLUESSEL = 'herbal-buchungen';

/* ---------- Gezeichnete Symbole (SVG) ---------- */

function svg(inhalt) {
  return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + inhalt + '</svg>';
}

function bluetenblaetter() {
  let teile = '';
  for (let i = 0; i < 5; i++) {
    teile += '<ellipse cx="32" cy="17" rx="8" ry="12" transform="rotate(' + (i * 72) + ' 32 32)"/>';
  }
  return teile;
}

const LINIE = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const FLAECHE = 'fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="3" stroke-linejoin="round"';

const SYMBOLE = {
  blatt: svg(
    '<path d="M10 54C10 30 26 10 54 10c0 28-20 44-44 44z" ' + FLAECHE + '/>' +
    '<path d="M12 52L44 20M24 40h10M24 40V30M34 30h8M34 30v-8" ' + LINIE + '/>'
  ),
  bluete: svg(
    '<g ' + FLAECHE + '>' + bluetenblaetter() + '</g>' +
    '<circle cx="32" cy="32" r="6" fill="currentColor"/>'
  ),
  weg: svg(
    '<circle cx="48" cy="14" r="6" ' + FLAECHE + '/>' +
    '<path d="M2 36c8-8 16-10 24-4s16 4 22-2 10-4 14 0" ' + LINIE + '/>' +
    '<path d="M30 62c-6-6 10-10 4-16s-8-6-2-10" ' + LINIE + ' stroke-dasharray="4 5"/>'
  ),
  kraeuterbund: svg(
    '<path d="M32 60V10M32 60L18 16M32 60l14-44" ' + LINIE + '/>' +
    '<g ' + FLAECHE + '>' +
    '<ellipse cx="18" cy="16" rx="5" ry="8" transform="rotate(-20 18 16)"/>' +
    '<ellipse cx="32" cy="10" rx="5" ry="8"/>' +
    '<ellipse cx="46" cy="16" rx="5" ry="8" transform="rotate(20 46 16)"/>' +
    '<ellipse cx="24" cy="30" rx="4" ry="6" transform="rotate(-40 24 30)"/>' +
    '<ellipse cx="40" cy="30" rx="4" ry="6" transform="rotate(40 40 30)"/>' +
    '</g>' +
    '<rect x="25" y="44" width="14" height="6" rx="2" fill="currentColor"/>'
  ),
  haus: svg(
    '<path d="M14 28v28h36V28" ' + FLAECHE + '/>' +
    '<path d="M8 32L32 10l24 22" ' + LINIE + '/>' +
    '<rect x="27" y="40" width="10" height="16" rx="1" fill="currentColor"/>' +
    '<path d="M48 18c4-6 10-6 12-4-2 6-8 8-12 4z" ' + FLAECHE + '/>'
  ),
  sonne: svg(
    '<circle cx="32" cy="32" r="11" ' + FLAECHE + '/>' +
    '<path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7" ' + LINIE + '/>'
  ),
  beere: svg(
    '<path d="M32 22C30 14 36 6 46 6c0 10-6 16-14 16z" ' + FLAECHE + '/>' +
    '<path d="M32 22v8" ' + LINIE + '/>' +
    '<g ' + FLAECHE + '>' +
    '<circle cx="24" cy="38" r="9"/><circle cx="40" cy="38" r="9"/><circle cx="32" cy="52" r="9"/>' +
    '</g>'
  )
};

/* Füllt alle Elemente mit data-symbol="..." mit dem passenden Symbol. */
function setzeSymbole() {
  document.querySelectorAll('[data-symbol]').forEach(function (el) {
    el.innerHTML = SYMBOLE[el.dataset.symbol] || SYMBOLE.blatt;
  });
}

/* ---------- Hilfsfunktionen ---------- */

function schuetze(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function alsDatum(text) {
  const teile = text.split('-').map(Number);
  return new Date(teile[0], teile[1] - 1, teile[2]);
}

function formatiereTermin(angebot) {
  const start = alsDatum(angebot.datum);
  if (angebot.bisDatum) {
    const ende = alsDatum(angebot.bisDatum);
    return start.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long' }) +
      ' – ' +
      ende.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  let text = start.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  if (angebot.uhrzeit) {
    text += ', ' + angebot.uhrzeit + ' Uhr';
  }
  return text;
}

function formatierePreis(betrag) {
  return betrag.toLocaleString('de-DE') + ' €';
}

/* ---------- Menü ---------- */

function initMenue() {
  document.body.classList.add('js-aktiv');

  const seite = document.body.dataset.seite;
  document.querySelectorAll('.menue a').forEach(function (link) {
    if (link.dataset.seite === seite) {
      link.setAttribute('aria-current', 'page');
    }
  });

  const knopf = document.querySelector('.menue-knopf');
  const menue = document.getElementById('hauptmenue');
  if (!knopf || !menue) return;

  knopf.addEventListener('click', function () {
    const offen = menue.classList.toggle('offen');
    knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
  });
}

/* ---------- Buchungen im Browser speichern ---------- */

function ladeBuchungen() {
  try {
    const gespeichert = JSON.parse(localStorage.getItem(SPEICHER_SCHLUESSEL));
    return Array.isArray(gespeichert) ? gespeichert : [];
  } catch (fehler) {
    return [];
  }
}

function speichereBuchung(buchung) {
  try {
    const buchungen = ladeBuchungen();
    buchungen.push(buchung);
    localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(buchungen));
    return true;
  } catch (fehler) {
    return false;
  }
}

function freiePlaetze(angebot) {
  const gebucht = ladeBuchungen()
    .filter(function (b) { return b.angebotId === angebot.id; })
    .reduce(function (summe, b) { return summe + (Number(b.personen) || 0); }, 0);
  return Math.max(0, angebot.plaetzeGesamt - angebot.plaetzeBelegt - gebucht);
}

function findeAngebot(id) {
  return ANGEBOTE.find(function (a) { return a.id === id; });
}

/* ---------- Angebotskarten ---------- */

function erstelleKarte(angebot) {
  const frei = freiePlaetze(angebot);
  const ausgebucht = frei === 0;
  const anteil = Math.round((frei / angebot.plaetzeGesamt) * 100);
  const wenig = !ausgebucht && frei <= 3;

  let platzText;
  if (ausgebucht) {
    platzText = 'Ausgebucht';
  } else if (frei === 1) {
    platzText = 'Nur noch 1 Platz frei';
  } else {
    platzText = frei + ' von ' + angebot.plaetzeGesamt + ' Plätzen frei';
  }

  const karte = document.createElement('article');
  karte.className = 'karte karte--' + angebot.art + (ausgebucht ? ' karte--ausgebucht' : '');
  karte.innerHTML =
    '<div class="karte-bild">' +
      '<span class="karte-symbol">' + (SYMBOLE[angebot.symbol] || SYMBOLE.blatt) + '</span>' +
    '</div>' +
    '<div class="karte-inhalt">' +
      '<span class="marke marke--' + angebot.art + '">' + schuetze(ARTEN[angebot.art] || angebot.art) + '</span>' +
      '<h3>' + schuetze(angebot.titel) + '</h3>' +
      '<p class="karte-text">' + schuetze(angebot.beschreibung) + '</p>' +
      '<dl class="fakten">' +
        '<div><dt>Termin</dt><dd>' + schuetze(formatiereTermin(angebot)) + '</dd></div>' +
        '<div><dt>Dauer</dt><dd>' + schuetze(angebot.dauer) + '</dd></div>' +
        '<div><dt>Ort</dt><dd>' + schuetze(angebot.ort) + '</dd></div>' +
        '<div><dt>Preis</dt><dd>' + formatierePreis(angebot.preis) + ' pro Person</dd></div>' +
      '</dl>' +
      '<div class="plaetze' + (wenig ? ' plaetze--wenig' : '') + '">' +
        '<div class="plaetze-balken" aria-hidden="true"><span style="width:' + anteil + '%"></span></div>' +
        '<p class="plaetze-text">' + platzText + '</p>' +
      '</div>' +
      '<button type="button" class="knopf karte-knopf" data-id="' + schuetze(angebot.id) + '"' +
        (ausgebucht ? ' disabled' : '') + '>' +
        (ausgebucht ? 'Ausgebucht' : 'Anfragen') +
      '</button>' +
    '</div>';

  // Eigenes Foto: Gibt es bilder/<id>.jpg, liegt es über dem Symbol.
  // Fehlt die Datei, wird das Bild entfernt und das Symbol bleibt sichtbar.
  const foto = document.createElement('img');
  foto.alt = 'Foto: ' + angebot.titel;
  foto.loading = 'lazy';
  foto.addEventListener('error', function () { foto.remove(); });
  foto.src = 'bilder/' + angebot.id + '.jpg';
  karte.querySelector('.karte-bild').appendChild(foto);

  return karte;
}

function nachDatum(a, b) {
  return a.datum.localeCompare(b.datum);
}

function zeigeAngebote() {
  const bereich = document.getElementById('angebote');
  if (!bereich) return;

  const sichtbar = ANGEBOTE
    .filter(function (a) { return aktiverFilter === 'alle' || a.art === aktiverFilter; })
    .sort(nachDatum);

  bereich.innerHTML = '';
  sichtbar.forEach(function (angebot) {
    bereich.appendChild(erstelleKarte(angebot));
  });

  if (sichtbar.length === 0) {
    bereich.innerHTML = '<p>Zurzeit gibt es hier keine Termine. ' +
      '<a href="kontakt.html">Fragen Sie uns gerne nach einem Termin.</a></p>';
  }

  document.querySelectorAll('.filter-knopf[data-art]').forEach(function (knopf) {
    knopf.setAttribute('aria-pressed', knopf.dataset.art === aktiverFilter ? 'true' : 'false');
  });

  const anzahl = document.getElementById('anzahl');
  if (anzahl) {
    anzahl.textContent = sichtbar.length === 1 ? '1 Angebot' : sichtbar.length + ' Angebote';
  }
}

/* ---------- Highlight 1: Angebote filtern ---------- */

let aktiverFilter = 'alle';

function initFilter() {
  const knoepfe = document.querySelectorAll('.filter-knopf[data-art]');
  if (knoepfe.length === 0) return;

  // Filter aus der Adresse übernehmen, z. B. angebote.html?art=retreat
  const art = new URLSearchParams(window.location.search).get('art');
  if (art && ARTEN[art]) {
    aktiverFilter = art;
  }

  knoepfe.forEach(function (knopf) {
    knopf.addEventListener('click', function () {
      aktiverFilter = knopf.dataset.art;
      zeigeAngebote();
      try {
        const adresse = new URL(window.location.href);
        if (aktiverFilter === 'alle') {
          adresse.searchParams.delete('art');
        } else {
          adresse.searchParams.set('art', aktiverFilter);
        }
        history.replaceState(null, '', adresse.href);
      } catch (fehler) {
        // Manche Browser erlauben das bei Dateien nicht. Der Filter funktioniert trotzdem.
      }
    });
  });
}

/* ---------- Buchung ---------- */

let aktuellesAngebot = null;

/* Fügt das Buchungsfenster in die Seite ein (Seiten Angebote und Kräuter-Kalender). */
function erzeugeBuchungsDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'buchung';
  dialog.className = 'buchung';
  dialog.setAttribute('aria-labelledby', 'buchung-titel');
  dialog.innerHTML =
    '<div class="dialog-innen">' +
      '<button type="button" class="dialog-zu" data-schliessen aria-label="Fenster schließen">×</button>' +
      '<div id="buchung-formular-bereich">' +
        '<h2 id="buchung-titel">Platz anfragen</h2>' +
        '<p id="buchung-angebot" class="buchung-angebot"></p>' +
        '<form id="buchung-formular" novalidate>' +
          '<div class="feld">' +
            '<label for="b-name">Name *</label>' +
            '<input type="text" id="b-name" name="name" autocomplete="name" aria-describedby="f-name">' +
            '<p class="fehler" id="f-name"></p>' +
          '</div>' +
          '<div class="feld">' +
            '<label for="b-email">E-Mail *</label>' +
            '<input type="email" id="b-email" name="email" autocomplete="email" aria-describedby="f-email">' +
            '<p class="fehler" id="f-email"></p>' +
          '</div>' +
          '<div class="feld">' +
            '<label for="b-telefon">Telefon (freiwillig)</label>' +
            '<input type="tel" id="b-telefon" name="telefon" autocomplete="tel">' +
          '</div>' +
          '<div class="feld">' +
            '<label for="b-personen">Anzahl Personen *</label>' +
            '<input type="number" id="b-personen" name="personen" min="1" step="1" value="1" inputmode="numeric" aria-describedby="f-personen">' +
            '<p class="fehler" id="f-personen"></p>' +
          '</div>' +
          '<div class="feld">' +
            '<label for="b-nachricht">Nachricht (freiwillig)</label>' +
            '<textarea id="b-nachricht" name="nachricht" rows="3" placeholder="z. B. Fragen, Ernährungswünsche"></textarea>' +
          '</div>' +
          '<div class="feld feld--haken">' +
            '<label for="b-einverstanden">' +
              '<input type="checkbox" id="b-einverstanden" name="einverstanden" aria-describedby="f-einverstanden">' +
              '<span>Ich bin einverstanden, dass meine Angaben für die Anfrage und Buchung verwendet werden. *</span>' +
            '</label>' +
            '<p class="fehler" id="f-einverstanden"></p>' +
          '</div>' +
          '<p class="hinweis-box hinweis-verbindlich">Nach Bestätigung Ihrer Anfrage durch uns ist die Buchung verbindlich.</p>' +
          '<p class="hinweis">* Pflichtfeld. Nach dem Absenden öffnet sich Ihr E-Mail-Programm mit einer fertigen Anfrage.</p>' +
          '<p class="knopf-reihe">' +
            '<button type="submit" class="knopf">Anfrage absenden</button>' +
            '<button type="button" class="knopf knopf--hell" data-schliessen>Abbrechen</button>' +
          '</p>' +
        '</form>' +
      '</div>' +
      '<div id="buchung-bestaetigung" hidden></div>' +
    '</div>';
  document.body.appendChild(dialog);
  return dialog;
}

function initBuchung() {
  if (!document.getElementById('angebote') && !document.getElementById('monatsraster')) return;
  const dialog = erzeugeBuchungsDialog();

  document.addEventListener('click', function (ereignis) {
    const knopf = ereignis.target.closest('.karte-knopf');
    if (knopf && !knopf.disabled) {
      oeffneBuchung(knopf.dataset.id);
    }
  });

  dialog.querySelectorAll('[data-schliessen]').forEach(function (knopf) {
    knopf.addEventListener('click', function () { dialog.close(); });
  });

  // Klick auf den abgedunkelten Hintergrund schließt das Fenster.
  dialog.addEventListener('click', function (ereignis) {
    if (ereignis.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', setzeFormularZurueck);

  document.getElementById('buchung-formular').addEventListener('submit', sendeBuchung);
}

function oeffneBuchung(id) {
  const angebot = findeAngebot(id);
  if (!angebot) return;
  const frei = freiePlaetze(angebot);
  if (frei === 0) return;

  aktuellesAngebot = angebot;
  setzeFormularZurueck();

  document.getElementById('buchung-angebot').innerHTML =
    '<strong>' + schuetze(angebot.titel) + '</strong><br>' +
    schuetze(formatiereTermin(angebot)) + ' · ' + schuetze(angebot.ort) + '<br>' +
    formatierePreis(angebot.preis) + ' pro Person · ' +
    (frei === 1 ? 'noch 1 Platz frei' : 'noch ' + frei + ' Plätze frei');

  const personen = document.getElementById('b-personen');
  personen.max = frei;
  personen.value = 1;

  const dialog = document.getElementById('buchung');
  dialog.showModal();
  document.getElementById('b-name').focus();
}

function setzeFormularZurueck() {
  const formular = document.getElementById('buchung-formular');
  formular.reset();
  formular.querySelectorAll('.fehler').forEach(function (el) { el.textContent = ''; });
  formular.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
  document.getElementById('buchung-formular-bereich').hidden = false;
  document.getElementById('buchung-bestaetigung').hidden = true;
}

function setzeFehler(feldId, text) {
  const feld = document.getElementById(feldId);
  const fehler = document.getElementById('f-' + feldId.replace('b-', ''));
  fehler.textContent = text;
  if (text) {
    feld.setAttribute('aria-invalid', 'true');
  } else {
    feld.removeAttribute('aria-invalid');
  }
  return !text;
}

function pruefeFormular() {
  const name = document.getElementById('b-name').value.trim();
  const email = document.getElementById('b-email').value.trim();
  const personenText = document.getElementById('b-personen').value.trim();
  const personen = Number(personenText);
  const einverstanden = document.getElementById('b-einverstanden').checked;
  const frei = freiePlaetze(aktuellesAngebot);

  const ergebnisse = [
    setzeFehler('b-name', name ? '' : 'Bitte geben Sie Ihren Namen ein.'),
    setzeFehler('b-email',
      !email ? 'Bitte geben Sie Ihre E-Mail-Adresse ein.' :
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Diese E-Mail-Adresse sieht nicht richtig aus. Beispiel: name@beispiel.de' :
      ''),
    setzeFehler('b-personen',
      (personenText === '' || !Number.isInteger(personen) || personen < 1 || personen > frei)
        ? (frei === 1 ? 'Es ist nur noch 1 Platz frei.' : 'Bitte geben Sie eine Zahl von 1 bis ' + frei + ' ein.')
        : ''),
    setzeFehler('b-einverstanden', einverstanden ? '' : 'Bitte bestätigen Sie, dass wir Ihre Angaben verwenden dürfen.')
  ];

  const ids = ['b-name', 'b-email', 'b-personen', 'b-einverstanden'];
  const ersterFehler = ergebnisse.indexOf(false);
  if (ersterFehler !== -1) {
    document.getElementById(ids[ersterFehler]).focus();
    return null;
  }

  return {
    name: name,
    email: email,
    telefon: document.getElementById('b-telefon').value.trim(),
    nachricht: document.getElementById('b-nachricht').value.trim(),
    personen: personen
  };
}

function erstelleMailLink(angebot, daten) {
  const zeilen = [
    'Hallo ' + FIRMA.name + ',',
    '',
    'ich möchte gerne folgendes Angebot anfragen:',
    '',
    'Angebot: ' + angebot.titel,
    'Termin: ' + formatiereTermin(angebot),
    'Ort: ' + angebot.ort,
    'Personen: ' + daten.personen,
    'Preis: ' + daten.personen + ' × ' + formatierePreis(angebot.preis) + ' = ' + formatierePreis(daten.personen * angebot.preis),
    '',
    'Name: ' + daten.name,
    'E-Mail: ' + daten.email,
    'Telefon: ' + (daten.telefon || '–'),
    '',
    'Nachricht:',
    daten.nachricht || '–',
    '',
    'Viele Grüße',
    daten.name
  ];
  const betreff = 'Buchungsanfrage: ' + angebot.titel + ' (' + formatiereTermin(angebot) + ')';
  return 'mailto:' + FIRMA.email +
    '?subject=' + encodeURIComponent(betreff) +
    '&body=' + encodeURIComponent(zeilen.join('\r\n'));
}

function sendeBuchung(ereignis) {
  ereignis.preventDefault();
  if (!aktuellesAngebot) return;

  const daten = pruefeFormular();
  if (!daten) return;

  const angebot = aktuellesAngebot;
  speichereBuchung({
    angebotId: angebot.id,
    personen: daten.personen,
    name: daten.name,
    email: daten.email,
    zeitpunkt: new Date().toISOString()
  });

  aktualisiereAnsicht();

  const mailLink = erstelleMailLink(angebot, daten);
  const bestaetigung = document.getElementById('buchung-bestaetigung');
  bestaetigung.innerHTML =
    '<span class="bestaetigung-symbol">' + SYMBOLE.bluete + '</span>' +
    '<h2 id="bestaetigung-titel" tabindex="-1">Vielen Dank, ' + schuetze(daten.name) + '!</h2>' +
    '<p>Ihre Anfrage für <strong>' + schuetze(angebot.titel) + '</strong> am ' +
      schuetze(formatiereTermin(angebot)) + ' ist vorgemerkt (' +
      (daten.personen === 1 ? '1 Person' : daten.personen + ' Personen') + ').</p>' +
    '<p><strong>Wichtig:</strong> Ihr E-Mail-Programm öffnet sich jetzt mit einer fertigen Anfrage. ' +
      'Bitte senden Sie diese E-Mail ab. Erst dann ist Ihre Anfrage bei uns angekommen.</p>' +
    '<p>Wir melden uns mit einer Bestätigung bei Ihnen. Nach Bestätigung Ihrer Anfrage durch uns ist die Buchung verbindlich.</p>' +
    '<p>Hat sich kein E-Mail-Programm geöffnet? Dann schreiben Sie uns bitte direkt an ' +
      '<a href="mailto:' + FIRMA.email + '">' + FIRMA.email + '</a>.</p>' +
    '<p class="knopf-reihe">' +
      '<a class="knopf" href="' + schuetze(mailLink) + '">E-Mail erneut öffnen</a> ' +
      '<button type="button" class="knopf knopf--hell" data-schliessen-bestaetigung>Schließen</button>' +
    '</p>';

  bestaetigung.querySelector('[data-schliessen-bestaetigung]').addEventListener('click', function () {
    document.getElementById('buchung').close();
  });

  document.getElementById('buchung-formular-bereich').hidden = true;
  bestaetigung.hidden = false;
  document.getElementById('bestaetigung-titel').focus();

  window.location.href = mailLink;
}

/* ---------- Highlight 2: Kräuter-Jahreskalender ---------- */

const MONATE_KURZ = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const JETZT_MONAT = new Date().getMonth() + 1;
const FOLGE_MONAT = JETZT_MONAT % 12 + 1;

let aktiverZeitraum = 'alle';

/* 12 Monatsnummern ab dem aktuellen Monat, z. B. [12, 1, 2, ..., 11] */
function monatsReihenfolge() {
  const liste = [];
  for (let i = 0; i < 12; i++) {
    liste.push((JETZT_MONAT - 1 + i) % 12 + 1);
  }
  return liste;
}

function angeboteImMonat(monat) {
  return ANGEBOTE
    .filter(function (a) { return alsDatum(a.datum).getMonth() + 1 === monat; })
    .sort(nachDatum);
}

function kraeuterImMonat(monat) {
  return KRAEUTER.filter(function (k) { return k.monate.indexOf(monat) !== -1; });
}

function initKalender() {
  const raster = document.getElementById('monatsraster');
  const liste = document.getElementById('monate-liste');
  if (!raster || !liste) return;

  // Filterknöpfe: Texte mit Monatsnamen, Klicks
  document.querySelectorAll('.filter-knopf[data-zeitraum]').forEach(function (knopf) {
    if (knopf.dataset.zeitraum === 'aktuell') knopf.textContent = 'Aktueller Monat (' + MONATE[JETZT_MONAT - 1] + ')';
    if (knopf.dataset.zeitraum === 'folge') knopf.textContent = 'Folgemonat (' + MONATE[FOLGE_MONAT - 1] + ')';
    knopf.addEventListener('click', function () {
      aktiverZeitraum = knopf.dataset.zeitraum;
      zeigeKalender();
    });
  });

  // Sprungleiste: 12 Monate ab dem aktuellen Monat
  raster.innerHTML = '';
  monatsReihenfolge().forEach(function (monat) {
    const termine = angeboteImMonat(monat).length;
    const istJetzt = monat === JETZT_MONAT;
    const link = document.createElement('a');
    link.href = '#monat-' + monat;
    link.className = 'monat-knopf' + (istJetzt ? ' monat-knopf--jetzt' : '');
    link.dataset.monat = monat;

    let beschreibung = MONATE[monat - 1];
    if (termine > 0) beschreibung += ', ' + (termine === 1 ? '1 Termin' : termine + ' Termine');
    if (istJetzt) beschreibung += ', aktueller Monat';
    link.setAttribute('aria-label', beschreibung);

    link.innerHTML =
      '<span class="monat-name">' + MONATE_KURZ[monat - 1] + '</span>' +
      (istJetzt ? '<span class="jetzt-marke">jetzt</span>' : '') +
      (termine > 0 ? '<span class="monat-punkt" aria-hidden="true"></span>' : '');

    link.addEventListener('click', function (ereignis) {
      ereignis.preventDefault();
      springeZuMonat(monat);
    });
    raster.appendChild(link);
  });

  zeigeKalender();
}

/* Zeigt alle Monate, nur den aktuellen oder nur den Folgemonat. */
function zeigeKalender() {
  const liste = document.getElementById('monate-liste');
  if (!liste) return;

  let monate = monatsReihenfolge();
  if (aktiverZeitraum === 'aktuell') monate = [JETZT_MONAT];
  if (aktiverZeitraum === 'folge') monate = [FOLGE_MONAT];

  liste.innerHTML = '';
  monate.forEach(function (monat) {
    liste.appendChild(erstelleMonatAbschnitt(monat));
  });

  document.querySelectorAll('.filter-knopf[data-zeitraum]').forEach(function (knopf) {
    knopf.setAttribute('aria-pressed', knopf.dataset.zeitraum === aktiverZeitraum ? 'true' : 'false');
  });
}

/* Sprung aus der Sprungleiste. Ist der Monat versteckt, erst auf „Alle Monate“ umstellen. */
function springeZuMonat(monat) {
  if (!document.getElementById('monat-' + monat)) {
    aktiverZeitraum = 'alle';
    zeigeKalender();
  }
  const abschnitt = document.getElementById('monat-' + monat);
  const ueberschrift = document.getElementById('monat-titel-' + monat);
  abschnitt.scrollIntoView({ behavior: 'smooth', block: 'start' });
  ueberschrift.focus({ preventScroll: true });
}

/* Baut den Abschnitt eines Monats: Kräuter und Termine. */
function erstelleMonatAbschnitt(monat) {
  const name = MONATE[monat - 1];
  const kraeuter = kraeuterImMonat(monat);
  const termine = angeboteImMonat(monat);
  const istJetzt = monat === JETZT_MONAT;

  const detail = document.createElement('section');
  detail.className = 'monat-detail' + (istJetzt ? ' monat-detail--jetzt' : '');
  detail.id = 'monat-' + monat;
  detail.setAttribute('aria-labelledby', 'monat-titel-' + monat);

  let html = '<h2 id="monat-titel-' + monat + '" tabindex="-1">' + name +
      (istJetzt ? ' <span class="jetzt-marke">jetzt</span>' : '') + '</h2>' +
    '<div class="monat-spalten">' +
      '<div class="monat-kraeuter">' +
        '<h3>Kräuter im ' + name + '</h3>' +
        '<ul class="kraeuter">';

  kraeuter.forEach(function (kraut) {
    // Mit Foto: Foto statt Symbol, darunter der Bildnachweis.
    const bild = kraut.foto
      ? '<img class="kraut-foto" src="' + schuetze(kraut.foto) + '" alt="Foto: ' + schuetze(kraut.name) + '" loading="lazy">'
      : '<span class="kraut-symbol">' + (SYMBOLE[kraut.symbol] || SYMBOLE.blatt) + '</span>';
    html += '<li>' + bild +
      '<span><strong>' + schuetze(kraut.name) + '</strong><br>' + schuetze(kraut.info) +
        (kraut.foto && kraut.fotoNachweis ? '<small class="foto-nachweis">' + schuetze(kraut.fotoNachweis) + '</small>' : '') +
      '</span>' +
      '</li>';
  });

  html += '</ul></div>' +
    '<div class="monat-termine">' +
      '<h3>Termine im ' + name + '</h3>';

  if (termine.length === 0) {
    html += '<p class="kein-termin">In diesem Monat haben wir keine festen Termine. ' +
      'Sie möchten trotzdem mit uns auf Kräutersuche gehen, zum Beispiel mit Ihrer Gruppe? ' +
      '<a href="kontakt.html">Schreiben Sie uns gerne.</a></p>';
  } else {
    html += '<div class="raster raster--monat"></div>';
  }

  html += '</div></div>';
  detail.innerHTML = html;

  const raster = detail.querySelector('.raster--monat');
  if (raster) {
    termine.forEach(function (angebot) {
      raster.appendChild(erstelleKarte(angebot));
    });
  }
  return detail;
}

/* Nach einer Buchung: Karten mit neuen freien Plätzen zeichnen. */
function aktualisiereAnsicht() {
  zeigeAngebote();
  zeigeKalender();
}

/* ---------- Start ---------- */

document.addEventListener('DOMContentLoaded', function () {
  initMenue();
  setzeSymbole();
  initFilter();
  zeigeAngebote();
  initBuchung();
  initKalender();
});
