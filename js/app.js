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
        (ausgebucht ? 'Ausgebucht' : 'Buchen') +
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

function zeigeAngebote() {
  const bereich = document.getElementById('angebote');
  if (!bereich) return;

  const sortiert = ANGEBOTE.slice().sort(function (a, b) {
    return a.datum.localeCompare(b.datum);
  });

  bereich.innerHTML = '';
  sortiert.forEach(function (angebot) {
    bereich.appendChild(erstelleKarte(angebot));
  });
}

/* ---------- Buchung ---------- */

let aktuellesAngebot = null;

function initBuchung() {
  const dialog = document.getElementById('buchung');
  const bereich = document.getElementById('angebote');
  if (!dialog || !bereich) return;

  bereich.addEventListener('click', function (ereignis) {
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
    'ich möchte gerne folgendes Angebot buchen:',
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

  zeigeAngebote();

  const mailLink = erstelleMailLink(angebot, daten);
  const bestaetigung = document.getElementById('buchung-bestaetigung');
  bestaetigung.innerHTML =
    '<span class="bestaetigung-symbol">' + SYMBOLE.bluete + '</span>' +
    '<h2 id="bestaetigung-titel" tabindex="-1">Vielen Dank, ' + schuetze(daten.name) + '!</h2>' +
    '<p>Ihr Platz für <strong>' + schuetze(angebot.titel) + '</strong> am ' +
      schuetze(formatiereTermin(angebot)) + ' ist vorgemerkt (' +
      (daten.personen === 1 ? '1 Person' : daten.personen + ' Personen') + ').</p>' +
    '<p><strong>Wichtig:</strong> Ihr E-Mail-Programm öffnet sich jetzt mit einer fertigen Buchungsanfrage. ' +
      'Bitte senden Sie diese E-Mail ab. Erst dann ist Ihre Buchung bei uns angekommen.</p>' +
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

/* ---------- Kräuter-Liste (Seite Kräuter-Kalender) ---------- */

function zeigeKraeuterListe() {
  const bereich = document.getElementById('kraeuter-liste');
  if (!bereich) return;

  const jetzt = new Date().getMonth() + 1;
  let html = '';

  for (let monat = 1; monat <= 12; monat++) {
    const kraeuter = KRAEUTER.filter(function (k) { return k.monate.indexOf(monat) !== -1; });
    const istJetzt = monat === jetzt;

    html += '<section class="monat' + (istJetzt ? ' monat--jetzt' : '') + '" aria-labelledby="monat-' + monat + '">' +
      '<h2 id="monat-' + monat + '">' + MONATE[monat - 1] +
        (istJetzt ? ' <span class="jetzt-marke">jetzt</span>' : '') +
      '</h2>' +
      '<ul class="kraeuter">';

    kraeuter.forEach(function (kraut) {
      html += '<li>' +
        '<span class="kraut-symbol">' + (SYMBOLE[kraut.symbol] || SYMBOLE.blatt) + '</span>' +
        '<span><strong>' + schuetze(kraut.name) + '</strong><br>' + schuetze(kraut.info) + '</span>' +
        '</li>';
    });

    html += '</ul></section>';
  }

  bereich.innerHTML = html;
}

/* ---------- Start ---------- */

document.addEventListener('DOMContentLoaded', function () {
  initMenue();
  setzeSymbole();
  zeigeAngebote();
  initBuchung();
  zeigeKraeuterListe();
});
