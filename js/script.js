var vistaCorrente = 'view-cassa';
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          bluePrimary: '#1d4ed8',
          blueHover: '#1e40af',
          steelBlue: '#5a82c4',
          navyText: '#0f172a',
          slateBody: '#334155',
          slateMuted: '#64748b',
          emeraldLive: '#10b981',
          bgLight: '#f8fafc',
          borderLight: '#e2e8f0'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        courier: ['Courier Prime', 'monospace'],
        fashion: ['Playfair Display', 'serif']
      }
    }
  }
};

// Catalogo prodotti demo
var prodotti = [
  // SCIARPE (Taglia Unica T.U)
  { id: 0, prodId: "550B", codice: "239771", nome: "SCALDA COLLO MAGLIA DOPPIO GIRO", cat: "UOMO ABBIGLIAM. -SCIARPA", descBreve: "SCIARPA", prezzo: 16.99, stagione: "AI 2022", taglie: ["T.U"], colori: ["BLU BLU [036]", "NERO NERO [130]"] },
  { id: 1, prodId: "550S", codice: "239788", nome: "SCIARPA MOULINE CON RIGHE IN TINTA UNITA 30x180", cat: "UOMO ABBIGLIAM. -SCIARPA", descBreve: "SCIARPA", prezzo: 19.99, stagione: "AI 2022", taglie: ["T.U"], colori: ["BLU BLU [036]", "NERO NERO [130]", "GRIGIO MELANGE [089]"] },
  { id: 3, prodId: "55BJ", codice: "240175", nome: "CUFFIA NYLON CON PON PON E RISVOLTO COSTINE", cat: "DONNA ABBIGLIAM -CAPPELLO", descBreve: "CAPPELLO", prezzo: 19.99, stagione: "AI 2022", taglie: ["T.U"], colori: ["BLU BLU [036]", "NERO NERO [130]", "ROSA CIPRIA [024]"] },
  { id: 4, prodId: "55CM", codice: "240214", nome: "BASCO CANNETTATO TINTA UNITA", cat: "DONNA ABBIGLIAM -CAPPELLO", descBreve: "CAPPELLO", prezzo: 14.99, stagione: "AI 2022", taglie: ["T.U"], colori: ["BLU BLU [036]", "NERO NERO [130]"] },

  // --- MAGLIERIA & FELPE ---
  { id: 2, prodId: "554U", codice: "239934", nome: "MEZZA MAGLIA MEZZA FELPA CON MARSUPIO E FIBBIE", cat: "B.NO ABBIGLIAM. -MAGLIA GRANDE", descBreve: "MAGLIA GRANDE", prezzo: 19.99, stagione: "AI 2022", taglie: ["S", "M", "L", "XL"], colori: ["BLU BLU [036]", "NERO NERO [130]", "BIANCO OTTICO [001]"] },
  { id: 5, prodId: "55DE", codice: "240242", nome: "MAGLIA STAMPA ASTRONAUTA", cat: "B.NO ABBIGLIAM. -NEONATO", descBreve: "MAGLIA NEONATO", prezzo: 9.99, stagione: "AI 2022", taglie: ["3A", "4A", "6A", "8A", "10A"], colori: ["BLU BLU [036]", "ROSSO VIVO [045]", "NERO NERO [130]"] },
  { id: 6, prodId: "55HT", codice: "240401", nome: "MAGLIA CON DINOSAURO", cat: "B.NO ABBIGLIAM. -NEONATO", descBreve: "MAGLIA NEONATO", prezzo: 9.99, stagione: "AI 2022", taglie: ["3A", "4A", "6A", "8A", "10A"], colori: ["VERDE BOSCO [062]", "BLU BLU [036]", "NERO NERO [130]"] },
  { id: 15, prodId: "55FL", codice: "241450", nome: "FELPA OVERSIZE CON CAPPUCCIO E STAMPA RETRO", cat: "DONNA ABBIGLIAM -FELPA", descBreve: "FELPA", prezzo: 45.99, stagione: "AI 2022", taglie: ["XS", "S", "M", "L"], colori: ["GRIGIO MELANGE [089]", "NERO NERO [130]", "PANNA [005]"] },
  { id: 16, prodId: "55TS", codice: "241510", nome: "T-SHIRT MANICA CORTA LOGO EMBOSSED", cat: "UOMO ABBIGLIAM. -T-SHIRT", descBreve: "T-SHIRT", prezzo: 22.99, stagione: "PE 2022", taglie: ["S", "M", "L", "XL", "XXL"], colori: ["BIANCO [001]", "NERO [130]", "BLU NAVY [037]"] },

  // --- ABITI ---
  { id: 7, prodId: "55IV", codice: "240439", nome: "ABITO MAGLIA TRECCE", cat: "DONNA ABBIGLIAM -MAGLIA GIOVANE", descBreve: "ABITO MAGLIA", prezzo: 29.99, stagione: "AI 2022", taglie: ["XS", "S", "M", "L", "XL"], colori: ["BLU BLU [036]", "NERO NERO [130]", "BEIGE CAMMELLO [018]"] },
  { id: 8, prodId: "55J-", codice: "240468", nome: "ABITO MAGLIA GC TASCHE A MARSUPIO", cat: "DONNA CONFEZ. -ABITO GIOV.", descBreve: "ABITO GIOV.", prezzo: 34.99, stagione: "AI 2022", taglie: ["S", "M", "L", "XL"], colori: ["BLU BLU [036]", "NERO NERO [130]"] },
  { id: 9, prodId: "55JN", codice: "240467", nome: "ABITO MAGLIA DV TASCHE A MARSUPIO", cat: "DONNA CONFEZ. -ABITO GIOV.", descBreve: "ABITO GIOV.", prezzo: 39.99, stagione: "AI 2022", taglie: ["S", "M", "L", "XL"], colori: ["BLU BLU [036]", "NERO NERO [130]"] },
  { id: 17, prodId: "55AB", codice: "241620", nome: "ABITO MIDI FLOREALE CON SCOLLO A V", cat: "DONNA CONFEZ. -ABITO", descBreve: "ABITO MIDI", prezzo: 49.99, stagione: "PE 2022", taglie: ["38", "40", "42", "44", "46"], colori: ["MULTICOLOR FIORE [999]", "NERO/BIANCO [131]"] },

  // --- PANTALONI & JEANS ---
  { id: 10, prodId: "55PA", codice: "241011", nome: "PANTALONE CLASSICO TINTA UNITA", cat: "UOMO ABBIGLIAM. -PANTALONI", descBreve: "PANTALONE", prezzo: 49.99, stagione: "AI 2022", taglie: ["44", "46", "48", "50", "52", "54"], colori: ["BLU BLU [036]", "NERO NERO [130]", "GRIGIO SCURO [091]"] },
  { id: 11, prodId: "55PB", codice: "241028", nome: "JEANS SLIM FIT CINQUE TASCHE", cat: "UOMO ABBIGLIAM. -JEANS", descBreve: "JEANS", prezzo: 59.99, stagione: "AI 2022", taglie: ["44", "46", "48", "50", "52"], colori: ["DENIM SCURO [040]", "DENIM CHIARO [041]"] },
  { id: 18, prodId: "55PC", codice: "241700", nome: "PANTALONE CARGO UTILITY CON TASCONI", cat: "UOMO ABBIGLIAM. -PANTALONI", descBreve: "CARGO", prezzo: 54.99, stagione: "AI 2022", taglie: ["46", "48", "50", "52", "54"], colori: ["VERDE MILITARE [065]", "NERO [130]", "BEIGE [015]"] },
  { id: 19, prodId: "55JD", codice: "241755", nome: "JEANS DONNA MOM FIT VITA ALTA", cat: "DONNA ABBIGLIAM -JEANS", descBreve: "JEANS MOM", prezzo: 49.99, stagione: "AI 2022", taglie: ["38", "40", "42", "44", "46"], colori: ["DENIM MEDIUM [042]", "DENIM VINTAGE [043]"] },
  { id: 20, prodId: "55PL", codice: "241810", nome: "PANTALONE PALAZZO ELEGANTE FLUIDO", cat: "DONNA ABBIGLIAM -PANTALONI", descBreve: "PANTALONE", prezzo: 44.99, stagione: "AI 2022", taglie: ["38", "40", "42", "44"], colori: ["NERO [130]", "BLU NAVY [037]", "PANNA [005]"] },

  // --- GIACCHE & CAPPOTTI ---
  { id: 12, prodId: "55GC", codice: "241150", nome: "GIACCA BLAZER IN TESSUTO STRUCTURED", cat: "DONNA ABBIGLIAM -GIACCA", descBreve: "GIACCA BLAZER", prezzo: 89.99, stagione: "AI 2022", taglie: ["38", "40", "42", "44", "46"], colori: ["NERO NERO [130]", "BLU NAVY [037]", "BEIGE [015]"] },
  { id: 13, prodId: "55GD", codice: "241182", nome: "CAPPOTTO LUNGO CON BOTTONI A CONTRASTO", cat: "DONNA CONFEZ. -CAPPOTTO", descBreve: "CAPPOTTO", prezzo: 129.99, stagione: "AI 2022", taglie: ["40", "42", "44", "46"], colori: ["CAMMELLO [018]", "NERO NERO [130]"] },
  { id: 21, prodId: "55GB", codice: "241900", nome: "GIUBBOTTO BOMBER IMBOTTITO EFFETTO LUCIDO", cat: "UOMO ABBIGLIAM. -GIUBBOTTO", descBreve: "BOMBER", prezzo: 99.99, stagione: "AI 2022", taglie: ["46", "48", "50", "52", "54"], colori: ["NERO [130]", "VERDE MILITARE [065]", "BLU [036]"] },
  { id: 22, prodId: "55CH", codice: "241950", nome: "GIACCA IN ECOPELLE CHIUSURA ASIMMETRICA", cat: "DONNA ABBIGLIAM -GIACCA", descBreve: "GIACCA PELLE", prezzo: 79.99, stagione: "AI 2022", taglie: ["38", "40", "42", "44"], colori: ["NERO [130]", "BORDEAUX [048]"] },

  // --- CAMICIE ---
  { id: 14, prodId: "55CA", codice: "241300", nome: "CAMICIA CLASSICA POPELINE COTONE", cat: "UOMO ABBIGLIAM. -CAMICIA", descBreve: "CAMICIA", prezzo: 39.99, stagione: "AI 2022", taglie: ["S", "M", "L", "XL", "XXL"], colori: ["BIANCO OTTICO [001]", "AZZURRO CIELO [042]", "BLU BLU [036]"] },
  { id: 23, prodId: "55CB", codice: "242010", nome: "CAMICIA OVERSIZE IN LINO Misto", cat: "DONNA ABBIGLIAM -CAMICIA", descBreve: "CAMICIA LINO", prezzo: 35.99, stagione: "PE 2022", taglie: ["XS", "S", "M", "L"], colori: ["BIANCO [001]", "BEIGE [015]", "VERDE SALVIA [063]"] },

  // --- GONNE & ALTRI ---
  { id: 24, prodId: "55GN", codice: "242100", nome: "GONNA PLISSETTATA MIDI EFFETTO SETA", cat: "DONNA ABBIGLIAM -GONNA", descBreve: "GONNA MIDI", prezzo: 39.99, stagione: "AI 2022", taglie: ["38", "40", "42", "44"], colori: ["NERO [130]", "BRONZO [075]", "VERDE BOTTIGLIA [066]"] },
  { id: 25, prodId: "55SH", codice: "242200", nome: "BERMUDA CHINOS IN COTONE STRETCH", cat: "UOMO ABBIGLIAM. -BERMUDA", descBreve: "BERMUDA", prezzo: 34.99, stagione: "PE 2022", taglie: ["44", "46", "48", "50", "52"], colori: ["BEIGE [015]", "BLU [036]", "VERDE [060]"] }
];

// Stato globale simulatore
// Stato globale simulatore
var carrello = [];
var prodottoCorrente = null;
var tagliaSelezionata = null;
var coloreSelezionato = "BLU";
var coloreLabelSelezionato = "BLU BLU [036]";
var rowSelezionata = 0;
var colSelezionata = 0;
var pagamenti = [];
var scontiTotaliScontrino = [];
var contatoreIdSconto = 0;
var pannelloDettagliScontoAperto = false;
var ultimaQueryRicerca = "";
var importoInseritoTastierino = "0,00";
var provenienzaRicerca = "cassa";
var vistaPrecedenteDettaglio = "view-ricerca-prodotti";

// Indice unico della riga attiva per modifiche (Prezzo / Sconto)
var indiceRigaSelezionata = null;
var prezzoInputVal = "0,00";
var prezzoValoreSelezionato = true;
var causaleSelezionataCorrente = "";
var causaleSelezionataId = "";
var modalitaCausalePrezzo = "percentuale";

// Variabili per modifica Quantità e IVA
var qtaInputVal = "1";
var indiceRigaQtaSelezionata = null;
var authInputVal = "0";
var indiceRigaIvaSelezionata = null;
var inputTastierino = "0,00";

function eur(v) { return v.toFixed(2).replace(".", ",") + " €"; }
function num(v) { return v.toFixed(2).replace(".", ","); }
function aliquotaIva(riga) {
  var aliquota = Number(riga.iva);
  return riga.iva === undefined || riga.iva === null || isNaN(aliquota) ? 22 : aliquota;
}
function $(id) { return document.getElementById(id); }

function creaIdSconto() {
  contatoreIdSconto += 1;
  return "sconto-" + Date.now().toString(36) + "-" + contatoreIdSconto;
}

function arrotondaEuro(valore) {
  return Math.round((Number(valore) + Number.EPSILON) * 100) / 100;
}

function aggiornaScontiRiga(riga) {
  var lordoRiga = (Number(riga.prezzo) || 0) * (Number(riga.qta) || 1);
  var residuo = 1;
  var scontoTotaleEuro = 0;

  riga.scontiApplicati.forEach(function (sconto) {
    sconto.perc = Math.max(0, Math.min(100, Number(sconto.perc) || 0));
    sconto.tipo = sconto.tipo === "totale" ? "totale" : "riga";
    sconto.motivo = sconto.motivo || "Sconto";
    sconto.valoreEuro = arrotondaEuro(lordoRiga * residuo * sconto.perc / 100);
    scontoTotaleEuro += sconto.valoreEuro;
    residuo *= 1 - sconto.perc / 100;
  });

  riga.sconto = arrotondaEuro((1 - residuo) * 100);
  riga.nomeSconto = riga.scontiApplicati.length
    ? riga.scontiApplicati[riga.scontiApplicati.length - 1].motivo
    : "";
  return arrotondaEuro(lordoRiga - scontoTotaleEuro);
}

function normalizzaScontiRiga(riga) {
  if (!riga || typeof riga !== "object") return null;
  riga.qta = Number(riga.qta) || 1;
  riga.prezzo = Number(riga.prezzo) || 0;

  if (!Array.isArray(riga.scontiApplicati)) riga.scontiApplicati = [];
  if (!riga.scontiApplicati.length && Number(riga.sconto) > 0) {
    riga.scontiApplicati.push({
      id: creaIdSconto(),
      motivo: riga.nomeSconto || "Sconto precedente",
      perc: Number(riga.sconto),
      valoreEuro: 0,
      tipo: "riga"
    });
  }

  riga.scontiApplicati = riga.scontiApplicati.map(function (sconto) {
    return {
      id: sconto.id || creaIdSconto(),
      motivo: sconto.motivo || sconto.nomeSconto || "Sconto",
      perc: Number(sconto.perc !== undefined ? sconto.perc : sconto.sconto) || 0,
      valoreEuro: Number(sconto.valoreEuro) || 0,
      tipo: sconto.tipo === "totale" ? "totale" : "riga"
    };
  });
  riga.espanso = riga.espanso === true;
  aggiornaScontiRiga(riga);
  return riga;
}

function normalizzaScontiTotali() {
  scontiTotaliScontrino = Array.isArray(scontiTotaliScontrino)
    ? scontiTotaliScontrino.map(function (sconto) {
      return {
        id: sconto.id || creaIdSconto(),
        motivo: sconto.motivo || "Sconto totale",
        perc: Math.max(0, Math.min(100, Number(sconto.perc) || 0))
      };
    })
    : [];

  carrello = Array.isArray(carrello) ? carrello.map(normalizzaScontiRiga).filter(Boolean) : [];
  scontiTotaliScontrino.forEach(function (scontoTotale) {
    carrello.forEach(function (riga) {
      var giaPresente = riga.scontiApplicati.some(function (sconto) { return sconto.id === scontoTotale.id; });
      if (!giaPresente) {
        riga.scontiApplicati.push({
          id: scontoTotale.id,
          motivo: scontoTotale.motivo,
          perc: scontoTotale.perc,
          valoreEuro: 0,
          tipo: "totale"
        });
      }
      aggiornaScontiRiga(riga);
    });
  });
}

function creaScontoApplicato(motivo, percentuale, tipo, id) {
  return {
    id: id || creaIdSconto(),
    motivo: motivo || "Sconto",
    perc: Math.max(0, Math.min(100, Number(percentuale) || 0)),
    valoreEuro: 0,
    tipo: tipo === "totale" ? "totale" : "riga"
  };
}

function aggiungiScontoAlleRighe(motivo, percentuale, tipo) {
  var sconto = creaScontoApplicato(motivo, percentuale, tipo);
  var righeDestinazione = tipo === "totale"
    ? carrello
    : (indiceRigaSelezionata !== null && carrello[indiceRigaSelezionata] ? [carrello[indiceRigaSelezionata]] : []);

  if (tipo === "totale") {
    scontiTotaliScontrino.push({ id: sconto.id, motivo: sconto.motivo, perc: sconto.perc });
  }

  righeDestinazione.forEach(function (riga) {
    normalizzaScontiRiga(riga);
    riga.scontiApplicati.push(Object.assign({}, sconto));
    riga.espanso = true;
    aggiornaScontiRiga(riga);
  });
  return sconto;
}

function rimuoviScontoRiga(rigaIndex, scontoIndex) {
  var r = carrello[rigaIndex];
  if (r && r.scontiApplicati) {
    var rimosso = r.scontiApplicati.splice(scontoIndex, 1)[0];
    if (rimosso && rimosso.tipo === "totale") {
      scontiTotaliScontrino = scontiTotaliScontrino.filter(function (s) { return s.id !== rimosso.id; });
    }
    if (r.scontiApplicati.length === 0) {
      r.espanso = false;
      r.sconto = 0;
      r.nomeSconto = "";
    } else {
      aggiornaScontiRiga(r);
    }
  }
  aggiornaCassa();
}

function rimuoviCausaleSconto(idSconto) {
  scontiTotaliScontrino = scontiTotaliScontrino.filter(function (sconto) { return sconto.id !== idSconto; });
  carrello.forEach(function (riga) {
    riga.scontiApplicati = (riga.scontiApplicati || []).filter(function (sconto) { return sconto.id !== idSconto; });
    aggiornaScontiRiga(riga);
  });
  aggiornaCassa();
}

function toggleDettaglioScontoRiga(indiceRiga) {
  var riga = carrello[indiceRiga];
  if (!riga || !riga.scontiApplicati || !riga.scontiApplicati.length) return;
  riga.espanso = !riga.espanso;
  aggiornaCassa();
}

function closePopup(id) {
  var el = $(id);
  if (!el) return;
  el.classList.remove("open");
  el.style.display = "none";
}

function clearSearch() {
  if ($("search-input")) {
    $("search-input").value = "";
    $("search-input").focus();
  }
}

// Uniforma le icone della sidebar destra
function uniformaSidebarOriginali() {
  document.querySelectorAll('.ipos-sidebar').forEach(function (sb) {
    var center = sb.querySelector('.ipos-sidebar-center');
    if (!center) return;

    var btnPag = center.querySelector('.ipos-btn-pagamento .ico-container');
    if (btnPag) {
      btnPag.innerHTML = '<svg width="34" height="34" viewBox="0 0 32 32" fill="none"><rect x="6" y="4" width="13" height="24" stroke="#fff" stroke-width="2" fill="rgba(255,255,255,0.15)"/><rect x="8" y="6" width="9" height="20" stroke="#fff" stroke-width="1"/><circle cx="12.5" cy="16" r="3" fill="#fff"/><path d="M20 16h7m0 0l-3.5-3.5M27 16l-3.5 3.5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }

    var btnCli = center.querySelector('.ipos-btn-cliente .ico-container');
    if (btnCli) {
      btnCli.innerHTML = '<svg width="36" height="36" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="7.5" r="4.2"/><path d="M4.5 21c0-3.8 3.2-6.5 7.5-6.5s7.5 2.7 7.5 6.5h-15z"/><path d="M11 14.5l1 4.5 1-4.5-1-1-1 1z" fill="#999"/></svg>';
    }
  });
}

function mostraPopupRicerca(query) {
  var modal = document.getElementById("modal-ricerca-avanzata");
  var btnOk = document.getElementById("btn-popup-ok");
  if (modal) {
    modal.style.display = "flex";
    if (btnOk) {
      btnOk.onclick = function () {
        chiudiPopupRicerca();
        provenienzaRicerca = "cassa";
        ultimaQueryRicerca = query;
        renderTabellaRisultati(ultimaQueryRicerca);
        showView('view-ricerca-prodotti');
      };
    }
  }
}

function chiudiPopupRicerca() {
  var modal = document.getElementById("modal-ricerca-avanzata");
  if (modal) modal.style.display = "none";
}

function funzioneNonDisponibile(e) {
  if (e && typeof e.preventDefault === "function") {
    e.preventDefault();
    e.stopPropagation();
  }
  mostraModalIpos("Funzione non disponibile per questa dimostrazione", "error", false, null);
}

function removeCustomer() {
  localStorage.removeItem('ipos_cliente_registrato');
  sincronizzaClienteConPos({ nomeCompleto: "", azienda: "", tessera: "", punti: "" });
}
function openPosInternalModal() { funzioneNonDisponibile(); }

function collegaBottoniNonDisponibili() {
  var selettoriDiretti = [
    // Rimuoviamo il selettore del bottone funzioni in modo che non venga bloccato
    '#view-cassa .ipos-btn-cliente',
    '#view-cassa .ipos-sidebar-center > button:last-child',
    '#view-cassa .ipos-subtotal-box',
    '#view-cassa .ipos-pts-row button',
    '#view-cassa .ipos-pts-icon',
    '#view-cassa .ipos-pts-row > div:last-child',
    '#view-dettaglio button[onclick^="alert"]',
    '#view-dettaglio button[title="Stile"]',
    '#view-dettaglio button[title="Colore"]'
  ];

  document.querySelectorAll(selettoriDiretti.join(', ')).forEach(function (el) {
    el.removeAttribute('onclick');
    el.style.cursor = 'pointer';
    el.onclick = funzioneNonDisponibile;
  });

  document.querySelectorAll('#view-pagamento button').forEach(function (btn) {
    var onclickAttr = btn.getAttribute('onclick') || '';
    var isAttivo = btn.classList.contains('ipos-btn-indietro') ||
      btn.id === 'btn-stampa' ||
      onclickAttr.indexOf('selezionaMetodoPagamento') !== -1 ||
      onclickAttr.indexOf('keypadPress') !== -1 ||
      onclickAttr.indexOf('confermaImportoPagamento') !== -1 ||
      onclickAttr.indexOf('stampaScontrino') !== -1 ||
      onclickAttr.indexOf('rimuoviPagamento') !== -1;
    if (!isAttivo) {
      btn.removeAttribute('onclick');
      btn.onclick = funzioneNonDisponibile;
    }
  });

  document.querySelectorAll('#view-ricerca-prodotti div[style*="cursor: pointer"]').forEach(function (el) {
    if (el.textContent.indexOf('Edit Filter') !== -1) {
      el.onclick = funzioneNonDisponibile;
    }
  });

  document.querySelectorAll('#view-filtro-prodotti input:not(#input-filtro-desc), #view-filtro-prodotti select').forEach(function (el) {
    el.addEventListener('mousedown', function (e) {
      e.preventDefault();
      this.blur();
      funzioneNonDisponibile(e);
    });
    el.addEventListener('click', function (e) {
      e.preventDefault();
      this.blur();
      funzioneNonDisponibile(e);
    });
  });

  document.querySelectorAll('#view-voucher button:not(.ipos-btn-indietro):not(.ipos-btn-uscita), #view-voucher div[style*="cursor: pointer"]').forEach(function (el) {
    el.removeAttribute('onclick');
    el.onclick = funzioneNonDisponibile;
  });

  document.querySelectorAll('.ipos-sidebar.inactive .ipos-side-btn').forEach(function (el) {
    el.style.cursor = 'pointer';
    el.onclick = funzioneNonDisponibile;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  uniformaSidebarOriginali();
  collegaBottoniNonDisponibili();

  var searchInput = $("search-input");
  if (searchInput) {
    searchInput.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var v = this.value.trim();
      if (!v) return;

      // Cerca nell'array globale dei prodotti verificando codice, nome, descrizione breve o categoria
      var prodottiTrovati = prodotti.filter(function (prodotto) {
        return prodotto.codice.toLowerCase().includes(v.toLowerCase()) ||
          (prodotto.nome && prodotto.nome.toLowerCase().includes(v.toLowerCase())) ||
          (prodotto.descBreve && prodotto.descBreve.toLowerCase().includes(v.toLowerCase())) ||
          (prodotto.cat && prodotto.cat.toLowerCase().includes(v.toLowerCase()));
      });

      // Se NON viene trovato alcun prodotto, mostra il popup di errore
      if (prodottiTrovati.length === 0) {
        mostraModalIpos("Codice non trovato!", "warning", false, null);
        return;
      }

      // Se è un codice numerico esatto o c'è un unico risultato, apre direttamente il dettaglio
      if (/^\d+$/.test(v) && prodottiTrovati.length === 1) {
        apriDettaglio(prodottiTrovati[0].id);
        return;
      }

      // Altrimenti mostra il popup di ricerca con i risultati trovati
      mostraPopupRicerca(v);
    });
  }

  // Gestione Menu Mobile unificato
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex', !isHidden);
      mobileBtn.setAttribute('aria-expanded', !isHidden);
      if (iconMenu) iconMenu.classList.toggle('hidden', !isHidden);
      if (iconClose) iconClose.classList.toggle('hidden', isHidden);
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        mobileBtn.setAttribute('aria-expanded', 'false');
        if (iconMenu) iconMenu.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      });
    });
  }
});

function showView(viewId, isDaCaricamento, mantieniFiltri) {
  if (!$(viewId)) viewId = "view-cassa";

  var initialViewStyle = $("ipos-initial-view-style");
  if (initialViewStyle) initialViewStyle.remove();

  if (viewId === "view-filtro-prodotti" && !isDaCaricamento && !mantieniFiltri) {
    pulisciFiltri();
  }

  if (viewId !== "view-cassa" && viewId !== "view-causale-prezzo") {
    chiudiTastieraPrezzo();
  }

  var views = document.querySelectorAll('.ipos-view');
  views.forEach(function (v) {
    v.style.display = 'none';
    v.classList.remove('active');
  });

  var target = document.getElementById(viewId);
  if (target) {
    target.style.display = 'flex';
    target.classList.add('active');
  }

  vistaCorrente = viewId;

  if (!isDaCaricamento) {
    salvaStato();
  }

  if (viewId === "view-cassa") {
    aggiornaCassa();
    if (typeof attivaPulsanteFunzioni === "function") attivaPulsanteFunzioni();
    if (typeof attivaPulsanteFinanziario === "function") attivaPulsanteFinanziario();
  }
  if (viewId === "view-pagamento") renderPagamento();
  if (viewId === "view-ricerca-prodotti") renderTabellaRisultati(ultimaQueryRicerca);
  if (viewId === "view-dettaglio" && prodottoCorrente) {
    popolaCampiDettaglio();
    disegnaMatriceDettaglio();
    aggiornaTitoloDettaglio();
  }
}

function pulisciFiltri() {
  document.querySelectorAll('#view-filtro-prodotti input[type=\'text\']').forEach(function (i) {
    i.value = '';
  });
  document.querySelectorAll('#view-filtro-prodotti select').forEach(function (s) {
    s.selectedIndex = 0;
  });

  var inputDesc = $("input-filtro-desc");
  if (inputDesc) inputDesc.focus();
}

function aggiornaTitoloDettaglio() {
  if (!prodottoCorrente) return;
  var titoloSpan = $("d-titolo-header");
  if (!titoloSpan) {
    var btnIndietro = document.querySelector("#view-dettaglio .ipos-btn-indietro");
    if (btnIndietro && btnIndietro.parentNode) {
      btnIndietro.setAttribute("onclick", "tornaIndietroDettaglio()");
      titoloSpan = document.createElement("span");
      titoloSpan.id = "d-titolo-header";
      titoloSpan.style.cssText = "font-size: 15px; color: #111; font-weight: normal; margin-left: 6px;";
      btnIndietro.parentNode.appendChild(titoloSpan);
    }
  }
  if (titoloSpan) {
    titoloSpan.textContent = prodottoCorrente.nome + " [" + coloreLabelSelezionato + " - " + tagliaSelezionata + "]";
  }
}

function prodottoCorrispondeQuery(prodotto, query) {
  var q = String(query || "").trim().toLowerCase();
  if (!q) return true;

  var parole = q.split(/\s+/).filter(function (w) { return w.length > 1; });
  if (parole.length === 0) parole = [q];

  var testoProdotto = [
    prodotto.nome,
    prodotto.cat,
    prodotto.codice,
    prodotto.prodId,
    prodotto.descBreve
  ].join(" ").toLowerCase();

  return parole.some(function (parola) {
    var radice = parola.length > 4 ? parola.slice(0, -1) : parola;
    return testoProdotto.indexOf(parola) >= 0 || testoProdotto.indexOf(radice) >= 0;
  });
}

function renderTabellaRisultati(query) {
  var risultati = prodotti.filter(function (prodotto) {
    return prodottoCorrispondeQuery(prodotto, query);
  });

  var containerTabella = $("risultati-ricerca-body");

  // Selezioniamo il contenitore delle card (se non esiste nella vista, lo creiamo o usiamo un ID dedicato)
  var viewRicerca = $("view-ricerca-prodotti");
  if (!viewRicerca) return;

  var containerGrid = viewRicerca.querySelector("#layout-grid-card");
  var wrapperTabella = viewRicerca.querySelector("table") ? viewRicerca.querySelector("table").parentNode : null;

  if (provenienzaRicerca === "f12") {
    // FLUSSO F12: Mostra la tabella classica
    if (containerGrid) containerGrid.style.display = "none";
    if (wrapperTabella) wrapperTabella.style.display = "block";

    if (containerTabella) {
      var htmlTabella = "";
      risultati.forEach(function (p) {
        htmlTabella += '<tr onclick="apriDettaglio(' + p.id + ')" style="cursor: pointer; border-bottom: 1px solid #b8bec8; background: #fff;">' +
          '<td style="padding: 6px; color: #222; border-right: 1px solid #e2e8f0;">No image data</td>' +
          '<td style="padding: 6px; color: #222; border-right: 1px solid #e2e8f0;">' + p.prodId + '</td>' +
          '<td style="padding: 0; border-right: 1px solid #e2e8f0;">' +
          '<div style="padding: 2px 6px; font-weight: bold; font-size: 12px; color: #111; border-bottom: 1px solid #f1f5f9;">' + p.nome + '</div>' +
          '<div style="padding: 2px 6px; font-size: 10px; color: #222; border-bottom: 1px solid #f1f5f9;">' + p.cat + '</div>' +
          '<div style="padding: 2px 6px; font-weight: bold; font-size: 12px; color: #111;">' + p.codice + '</div>' +
          '</td>' +
          '<td style="padding: 0; border-right: 1px solid #e2e8f0;">' +
          '<div style="padding: 2px 6px; border-bottom: 1px solid #f1f5f9;">&nbsp;</div>' +
          '<div style="padding: 2px 6px; font-size: 10px; color: #222; border-bottom: 1px solid #f1f5f9;">' + num(p.prezzo) + '</div>' +
          '<div style="padding: 2px 6px; font-size: 10px; color: #222;">' + p.stagione + '</div>' +
          '</td>' +
          '<td></td>' +
          '</tr>';
      });
      containerTabella.innerHTML = htmlTabella;
    }
  } else {
    // FLUSSO BARRA CASSA: Mostra la griglia a tessere con le borse gialle
    if (wrapperTabella) wrapperTabella.style.display = "none";

    if (!containerGrid) {
      containerGrid = document.createElement("div");
      containerGrid.id = "layout-grid-card";
      containerGrid.style.cssText = "padding: 10px; background: #eef2f6; display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; box-sizing: border-box;";
      if (wrapperTabella && wrapperTabella.parentNode) {
        wrapperTabella.parentNode.appendChild(containerGrid);
      } else {
        viewRicerca.appendChild(containerGrid);
      }
    }
    containerGrid.style.display = "grid";

    var htmlCards = "";
    risultati.forEach(function (p) {
      var borsaGiallaSvg = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M6 8H18L19 21H5L6 8Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M9 8V6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6V8" stroke="#CA8A04" stroke-width="1.5" stroke-linecap="round"/>' +
        '</svg>';

      htmlCards += '<div onclick="apriDettaglio(' + p.id + ')" style="background:#fff; border:1px solid #cbd5e1; border-radius:2px; padding:6px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; height:115px; font-family: Tahoma, sans-serif;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; color:#475569; border-bottom:1px solid #f1f5f9; padding-bottom:3px;">' +
        '<span style="font-weight:bold;">' + p.codice + '</span>' +
        '<span style="color:#15803d; font-weight:bold;">' + num(p.prezzo) + '</span>' +
        '</div>' +
        '<div style="display:flex; align-items:center; gap:6px; margin:4px 0;">' +
        '<div>' + borsaGiallaSvg + '</div>' +
        '<div style="font-size:9px; color:#334155; line-height:1.1; overflow:hidden; text-overflow:ellipsis; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">' + p.cat + '</div>' +
        '</div>' +
        '<div style="font-size:10px; font-weight:bold; color:#0f172a; text-transform:uppercase; overflow:hidden; text-overflow:ellipsis; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; border-top:1px solid #f1f5f9; padding-top:2px;">' + p.nome + '</div>' +
        '</div>';
    });
    containerGrid.innerHTML = htmlCards;
  }
}

function eseguiRicercaFiltrata() {
  var inputDesc = $("input-filtro-desc");
  var inputCod = $("input-codice");
  var query = "";

  if (inputDesc && inputDesc.value.trim() !== "") {
    query = inputDesc.value.toLowerCase().trim();
  } else if (inputCod && inputCod.value.trim() !== "") {
    query = inputCod.value.toLowerCase().trim();
  }

  if (!query) {
    if (inputDesc) inputDesc.focus();
    return;
  }

  var risultati = prodotti.filter(function (prodotto) {
    return prodottoCorrispondeQuery(prodotto, query);
  });

  if (risultati.length === 0) {
    mostraModalIpos("Nessun prodotto trovato con questa descrizione.", "error", false, null);
    return;
  }

  provenienzaRicerca = "f12";
  ultimaQueryRicerca = query;
  renderTabellaRisultati(ultimaQueryRicerca);
  showView('view-ricerca-prodotti');
}

function popolaCampiDettaglio() {
  if (!prodottoCorrente) return;
  if ($("d-code")) $("d-code").value = prodottoCorrente.codice;
  if ($("d-prezzo")) $("d-prezzo").textContent = eur(prodottoCorrente.prezzo);
  if ($("d-listino")) $("d-listino").textContent = "";
  if ($("d-desc")) $("d-desc").textContent = prodottoCorrente.cat.replace(" -", " ");
  if ($("d-taglia-badge")) $("d-taglia-badge").textContent = prodottoCorrente.prodId;
  if ($("btn-agg")) $("btn-agg").disabled = false;
}

function apriDettaglio(id) {
  vistaPrecedenteDettaglio = vistaCorrente === "view-cassa" ? "view-cassa" : "view-ricerca-prodotti";
  prodottoCorrente = prodotti.find(function (p) { return p.id === id; }) || prodotti[0];
  var taglieProd = prodottoCorrente.taglie || ["T.U"];
  var coloriProd = prodottoCorrente.colori || ["BLU BLU [036]", "NERO NERO [130]"];

  rowSelezionata = 0;
  colSelezionata = 0;
  tagliaSelezionata = taglieProd[0];
  coloreLabelSelezionato = coloriProd[0];
  coloreSelezionato = coloreLabelSelezionato.split(" ")[0];

  popolaCampiDettaglio();
  disegnaMatriceDettaglio();
  aggiornaTitoloDettaglio();

  showView("view-dettaglio");
}

function tornaIndietroDettaglio() {
  showView(vistaPrecedenteDettaglio || "view-ricerca-prodotti");
}

// =========================================================
// GESTIONE QUANTITÀ, PREZZO, CAUSALI E SCONTI SCONTRINO
// =========================================================

function modificaQuantitaCarrello(i) {
  indiceRigaQtaSelezionata = i;
  qtaInputVal = carrello[i].qta.toString();
  var disp = $("qta-display");
  if (disp) {
    disp.textContent = qtaInputVal;
    disp.style.setProperty("background", "#ffffff", "important");
    disp.style.setProperty("color", "#111111", "important");
  }
  var pop = $("popup-qta");
  if (pop) pop.style.display = "flex";
}

function qtaKey(val) {
  if (val === 'Clear') qtaInputVal = "0";
  else if (val === 'BkSp') qtaInputVal = qtaInputVal.length > 1 ? qtaInputVal.slice(0, -1) : "0";
  else if (val === '+/-') {
    if (qtaInputVal.startsWith("-")) qtaInputVal = qtaInputVal.substring(1);
    else if (qtaInputVal !== "0") qtaInputVal = "-" + qtaInputVal;
  } else {
    qtaInputVal = (qtaInputVal === "0") ? val : qtaInputVal + val;
  }
  if ($("qta-display")) $("qta-display").textContent = qtaInputVal;
}

function confermaModificaQta() {
  closePopup('popup-qta');
  if (indiceRigaQtaSelezionata !== null && carrello[indiceRigaQtaSelezionata]) {
    var qta = parseInt(qtaInputVal.replace(',', '.'), 10);
    if (!isNaN(qta) && qta > 0) {
      carrello[indiceRigaQtaSelezionata].qta = qta;
      aggiornaCassa();
    }
  }
}

// Chiamato quando clicchi sulla cella "Prezzo" nella tabella dello scontrino
function modificaPrezzoCarrello(i) {
  indiceRigaSelezionata = i;
  modalitaScontoTotale = false;
  chiudiTastieraPrezzo();
  showView('view-causale-prezzo');
}

function selezionaCausaleSconto(idCausale, nomeCausale) {
  causaleSelezionataId = idCausale;
  causaleSelezionataCorrente = nomeCausale || "Sconto";

  // 1. Mostra il tastierino sulla destra (usiamo il selettore corretto o il box tastierino attivo)
  var tastierino = document.getElementById("modifica-causale-box") || document.querySelector(".ipos-keypad-container, #popup-prezzo, .view-causale-prezzo");
  if (tastierino) {
    tastierino.style.display = "block";
  }

  // 2. Disattiva il background della lista causali rendendolo non cliccabile
  var tabelle = document.querySelectorAll(".view-causale-prezzo, #view-causale-prezzo, .ipos-causali-list");
  tabelle.forEach(function (el) {
    el.style.opacity = "0.5";
    el.style.pointerEvents = "none";
  });
}

function chiudiTastieraPrezzo() {
  var pop = $("popup-prezzo");
  if (pop) pop.style.display = "none";

  // Ripristina l'opacità e i click del background delle causali
  var tabelle = document.querySelectorAll(".view-causale-prezzo, #view-causale-prezzo, .ipos-causali-list");
  tabelle.forEach(function (el) {
    el.style.opacity = "1";
    el.style.pointerEvents = "auto";
  });

  // Forza l'uscita diretta alla cassa
  showView('view-cassa');
  aggiornaCassa();
}

function impostaModalitaCausale(modalita) {
  modalitaCausalePrezzo = modalita === "euro" ? "euro" : "percentuale";
  aggiornaDisplayPrezzo();
}

// Causale sconto automatico (es. "20% Discount single")
function applicaScontoAutomatico(nomeSconto, percentuale) {
  var percNum = parseFloat(String(percentuale).replace(',', '.')) || 0;
  if (percNum > 0) aggiungiScontoAlleRighe(nomeSconto, percNum, modalitaScontoTotale ? "totale" : "riga");
  modalitaScontoTotale = false;
  aggiornaCassa();
  chiudiTastieraPrezzo();
  showView('view-cassa');
}

// Chiamato quando clicchi su una causale che richiede l'inserimento del nuovo prezzo
function apriTastieraPrezzoDiretto(nomeCausale, idCausale) {
  if (indiceRigaSelezionata === null && carrello.length > 0) {
    indiceRigaSelezionata = carrello.length - 1;
  }
  if (indiceRigaSelezionata === null || !carrello[indiceRigaSelezionata]) {
    return;
  }

  causaleSelezionataCorrente = nomeCausale || "Modifica Prezzo";
  causaleSelezionataId = idCausale || causaleSelezionataId;
  prezzoInputVal = "0,00";
  prezzoValoreSelezionato = true;
  modalitaCausalePrezzo = causaleSelezionataId === "100" ? "euro" : "percentuale";

  var modalitaInput = document.querySelector('input[name="causale-prezzo-mode"][value="' + modalitaCausalePrezzo + '"]');
  if (modalitaInput) modalitaInput.checked = true;

  var rigaAttiva = carrello[indiceRigaSelezionata];
  var etichetta = $("prezzo-item-label");
  if (etichetta) {
    etichetta.textContent = "Sconto per unità di prodotto - " + (rigaAttiva.descrizione || rigaAttiva.prodotto);
  }

  var titoloPopup = $("prezzo-popup-title");
  if (titoloPopup) {
    titoloPopup.textContent = "Modifica: " + causaleSelezionataCorrente;
  }

  aggiornaDisplayPrezzo();

  var pop = $("popup-prezzo");
  if (pop) {
    pop.style.display = "block";
  }
}

function aggiornaDisplayPrezzo() {
  var display = $("prezzo-display");
  if (display) {
    var suffisso = causaleSelezionataId === "100" || modalitaCausalePrezzo === "euro" ? " €" : "%";
    display.textContent = prezzoInputVal + suffisso;
    var selezione = window.getSelection();
    selezione.removeAllRanges();
    if (prezzoValoreSelezionato) {
      var intervallo = document.createRange();
      intervallo.selectNodeContents(display);
      selezione.addRange(intervallo);
    }
  }
}

function prezzoKey(val) {
  if (val === 'Clear') {
    prezzoInputVal = "0,00";
    prezzoValoreSelezionato = false;
  } else if (val === 'BkSp') {
    if (prezzoValoreSelezionato) prezzoInputVal = "0,00";
    else prezzoInputVal = prezzoInputVal.length > 1 ? prezzoInputVal.slice(0, -1) : "0,00";
    prezzoValoreSelezionato = false;
  } else if (val === '+/-') {
    return;
  } else if (prezzoValoreSelezionato) {
    prezzoInputVal = val === ',' ? "0," : val;
    prezzoValoreSelezionato = false;
  } else {
    if (prezzoInputVal === "0,00" && val !== ',') {
      prezzoInputVal = val;
    } else if (val === ',' && prezzoInputVal.indexOf(',') !== -1) {
      return; // Evita doppia virgola
    } else {
      prezzoInputVal += val;
    }
  }
  aggiornaDisplayPrezzo();
}

function confermaModificaPrezzo() {
  var idx = (indiceRigaSelezionata !== null && carrello[indiceRigaSelezionata])
    ? indiceRigaSelezionata
    : (carrello.length > 0 ? carrello.length - 1 : null);

  if (idx !== null) {
    var p = parseFloat(prezzoInputVal.replace(',', '.'));

    // BLOCCA L'UTENTE SULLA TASTIERA: se il valore è 0 o negativo, mostra l'avviso e RESTA LÌ
    if (isNaN(p) || p <= 0) {
      if (typeof mostraModalIpos === 'function') {
        mostraModalIpos("Inserisci un valore di sconto maggiore di zero.", "error", false, null);
      }
      return; // Interrompe l'azione ma NON chiude la tastiera e NON va in cassa!
    }

    if (causaleSelezionataId === "100") {
      carrello[idx].prezzo = p;
      carrello[idx].causalePrezzo = causaleSelezionataCorrente;
      carrello[idx].causalePrezzoId = causaleSelezionataId;
    } else {
      var rigaAttiva = carrello[idx];
      var prezzoBase = (Number(rigaAttiva.prezzo) || 0) * (Number(rigaAttiva.qta) || 1);
      var percentuale = modalitaCausalePrezzo === "euro"
        ? (prezzoBase > 0 ? p / prezzoBase * 100 : 0)
        : p;

      if (percentuale > 100 || percentuale <= 0) {
        if (typeof mostraModalIpos === 'function') {
          mostraModalIpos("Percentuale di sconto non valida.", "error", false, null);
        }
        return; // Resta bloccato sulla tastiera
      }

      aggiungiScontoAlleRighe(
        causaleSelezionataCorrente,
        percentuale,
        modalitaScontoTotale ? "totale" : "riga"
      );
    }
  }

  modalitaScontoTotale = false;
  aggiornaCassa();
  chiudiTastieraPrezzo();
  showView('view-cassa');
}

function chiudiTastieraPrezzo() {
  var pop = $("popup-prezzo");
  if (pop) pop.style.display = "none";

  // Ripristina l'opacità e i click del background delle causali
  var tabelle = document.querySelectorAll(".view-causale-prezzo, #view-causale-prezzo, .ipos-causali-list");
  tabelle.forEach(function (el) {
    el.style.opacity = "1";
    el.style.pointerEvents = "auto";
  });

  // Riporta direttamente alla cassa
  showView('view-cassa');
  aggiornaCassa();
}

var modalitaScontoTotale = false;

function apriScontoTotale() {
  if (!carrello.length) {
    if (typeof mostraModalIpos === 'function') {
      mostraModalIpos("Il carrello è vuoto.", "error", false, null);
    } else {
      alert("Il carrello è vuoto.");
    }
    return;
  }

  modalitaScontoTotale = true;

  // 1. Mostra la vista delle causali di sconto
  showView('view-causale-prezzo');

  // 2. Assicura che il tastierino a destra resti chiuso finché non si sceglie una causale
  var tastierino = document.getElementById("modifica-causale-box");
  if (tastierino) tastierino.style.display = "none";

  // 3. Riattiva lo sfondo delle causali in modo che sia cliccabile
  var tabelle = document.querySelectorAll(".view-causale-prezzo, #view-causale-prezzo, .ipos-causali-list");
  tabelle.forEach(function (el) {
    el.style.opacity = "1";
    el.style.pointerEvents = "auto";
  });
}


// =========================================================
// MATRICE TAGLIE/COLORI, IVA E GESTIONE SCONTRINO
// =========================================================

function disegnaMatriceDettaglio() {
  if (!prodottoCorrente) return;
  var taglieProd = prodottoCorrente.taglie || ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60", "62", "64", "66", "68", "70", "72", "74"];
  var coloriProd = prodottoCorrente.colori || ["BLU BLU [036]", "SABBIA SABBIA [162]"];

  // Inizializza la matrice se non esiste
  if (!prodottoCorrente.stockMatrice) {
    prodottoCorrente.stockMatrice = {};
    coloriProd.forEach(function (col, r) {
      taglieProd.forEach(function (taglia, c) {
        // Assegniamo un valore di stock di default pulito (es. 8 per la prima cella o basato sugli indici)
        var val = ((r + 1) * (c + 1)) % 15;
        prodottoCorrente.stockMatrice[r + "_" + c] = val;
      });
    });
  }

  var head = '<tr><td style="background:#8a8a8a; width:140px; border:1px solid #c5cad2;"></td>' +
    taglieProd.map(function (t, cIdx) {
      var isColSel = (cIdx === colSelezionata);
      var bgTh = isColSel ? '#add8e6' : '#e8ebf0';
      var colorTh = isColSel ? '#991b1b' : '#222';
      return '<th onclick="selezionaCellaMatrice(' + rowSelezionata + ', ' + cIdx + ')" style="background:' + bgTh + '; color:' + colorTh + '; border:1px solid #c5cad2; font-size:11px; font-weight:bold; width:44px; height:22px; text-align:center; cursor:pointer;">' + t + '</th>';
    }).join("") + '</tr>';

  var body = coloriProd.map(function (colLabel, rIdx) {
    var isRowSel = (rIdx === rowSelezionata);
    var bgCol = isRowSel ? '#add8e6' : '#fff';

    var cells = taglieProd.map(function (t, cIdx) {
      var isSel = (rIdx === rowSelezionata && cIdx === colSelezionata);
      var stockVal = prodottoCorrente.stockMatrice[rIdx + "_" + cIdx];
      if (stockVal === undefined) stockVal = 0;

      var isNegativo = (Number(stockVal) < 0);
      var bgCell = isSel ? '#d0f0f8' : (isNegativo ? '#dc2626' : '#fff');
      var colorCell = isNegativo ? '#fff' : '#111';
      var borderCell = isSel ? '1px dotted #111' : '1px solid #c5cad2';

      return '<td onclick="selezionaCellaMatrice(' + rIdx + ', ' + cIdx + ')" style="background:' + bgCell + '; color:' + colorCell + '; border:' + borderCell + '; height:20px; width:44px; text-align:center; font-size:11px; font-weight:bold; cursor:pointer;">' + stockVal + '</td>';
    }).join("");

    return '<tr>' +
      '<td onclick="selezionaCellaMatrice(' + rIdx + ', ' + colSelezionata + ')" style="background:' + bgCol + '; color:#000; font-size:10px; font-weight:bold; padding:2px 4px; border:1px solid #c5cad2; cursor:pointer; white-space:nowrap;">' + colLabel + '</td>' +
      cells +
      '</tr>';
  }).join("");

  if ($("size-matrix")) $("size-matrix").innerHTML = head + body;
}

function apriAutorizzazioneIva(i) {
  indiceRigaIvaSelezionata = i;
  authInputVal = "0";
  var disp = $("auth-display");
  if (disp) {
    disp.textContent = authInputVal;
    disp.style.setProperty("background", "#ffffff", "important");
    disp.style.setProperty("color", "#111111", "important");
  }
  var pop = $("popup-auth-iva");
  if (pop) pop.style.display = "flex";
}

function authKey(val) {
  if (val === 'CLEAR' || val === 'Clear') authInputVal = "0";
  else if (val === 'BkSp') authInputVal = authInputVal.length > 1 ? authInputVal.slice(0, -1) : "0";
  else if (val === '+/-') {
    if (authInputVal.startsWith("-")) authInputVal = authInputVal.substring(1);
    else if (authInputVal !== "0") authInputVal = "-" + authInputVal;
  } else {
    authInputVal = (authInputVal === "0") ? val : authInputVal + val;
  }
  if ($("auth-display")) $("auth-display").textContent = authInputVal;
}

function confermaAutorizzazioneIva() {
  var valoreIva = authInputVal.replace(',', '.');
  var perc = Number(valoreIva);
  if (!/^\d+(?:\.\d{1,2})?$/.test(valoreIva) || !isFinite(perc) || perc < 0 || perc > 100) {
    mostraModalIpos("Inserisci un'aliquota IVA valida tra 0 e 100.", "error", false, null);
    return;
  }

  closePopup('popup-auth-iva');
  if (indiceRigaIvaSelezionata !== null && carrello[indiceRigaIvaSelezionata]) {
    carrello[indiceRigaIvaSelezionata].iva = perc;
    aggiornaCassa();
  }
}

function selezionaCellaMatrice(rIdx, cIdx) {
  var taglieProd = prodottoCorrente.taglie || ["42", "44", "46", "48", "50", "52", "54", "56", "58", "60", "62", "64", "66", "68", "70", "72", "74"];
  var coloriProd = prodottoCorrente.colori || ["BLU BLU [036]", "SABBIA SABBIA [162]"];

  rowSelezionata = rIdx;
  colSelezionata = cIdx;
  tagliaSelezionata = taglieProd[cIdx];
  coloreLabelSelezionato = coloriProd[rIdx];
  coloreSelezionato = coloreLabelSelezionato.split(" ")[0];

  disegnaMatriceDettaglio();
  aggiornaTitoloDettaglio();

  // Recupera lo stock numerico della cella selezionata
  var stockVal = 0;
  if (prodottoCorrente && prodottoCorrente.stockMatrice) {
    stockVal = parseFloat(prodottoCorrente.stockMatrice[rIdx + "_" + cIdx]) || 0;
  }
  prodottoCorrente.stockSelezionatoCorrente = stockVal;

  // Aggiorna la visualizzazione dello stock nella schermata dei dettagli
  var stockCampi = document.querySelectorAll("#stock-count, #stock-count2, span[id*='stock']");
  stockCampi.forEach(function (el) {
    if (el) el.textContent = stockVal.toFixed(3).replace('.', ',');
  });

  if ($("btn-agg")) $("btn-agg").disabled = false;
}

function aggAScontrino() {
  if (!prodottoCorrente) return;
  var t = tagliaSelezionata || "T.U";
  var c = coloreSelezionato || "BLU";
  var prod = prodottoCorrente.codice + "/" + c + "/" + t;

  var stockCorrente = 0;
  if (prodottoCorrente.stockMatrice && rowSelezionata !== undefined && colSelezionata !== undefined) {
    var chiaveCellac = rowSelezionata + "_" + colSelezionata;
    stockCorrente = parseFloat(prodottoCorrente.stockMatrice[chiaveCellac]) || 0;
  }

  var nuovaRiga = {
    prodotto: prod,
    descrizione: prodottoCorrente.descBreve || prodottoCorrente.nome,
    prezzo: prodottoCorrente.prezzo,
    iva: 22,
    qta: 1,
    sconto: 0,
    scontiApplicati: [],
    espanso: false,
    commessa: "",
    stock: stockCorrente
  };
  scontiTotaliScontrino.forEach(function (sconto) {
    nuovaRiga.scontiApplicati.push(creaScontoApplicato(sconto.motivo, sconto.perc, "totale", sconto.id));
  });
  carrello.push(nuovaRiga);
  normalizzaScontiRiga(nuovaRiga);

  if ($("search-input")) {
    $("search-input").value = "";
  }

  indiceRigaSelezionata = carrello.length - 1;
  showView("view-cassa");
}

function aggiornaCassa() {
  var tb = $("receipt-body");
  if (!tb) return;
  var righe = "", tot = 0, qta = 0, lordoTotale = 0, scontoTotale = 0;

  carrello.forEach(function (r, i) {
    normalizzaScontiRiga(r);
    var scontoVal = r.sconto || 0;
    var lordo = (Number(r.prezzo) || 0) * (Number(r.qta) || 1);
    var netto = aggiornaScontiRiga(r);
    tot += netto;
    qta += Number(r.qta) || 0;
    lordoTotale += lordo;
    scontoTotale += r.scontiApplicati.reduce(function (totaleSconto, sconto) {
      return totaleSconto + (Number(sconto.valoreEuro) || 0);
    }, 0);

    var commessaHtml = r.commessa ? '👥 <span style="font-size: 10px; background: rgba(0,0,0,0.2); padding: 1px 3px; border-radius: 2px;">' + escapeHtml(r.commessa) + '</span>' : '';

    // Evidenzia la riga se è quella attualmente selezionata dall'operatore
    var isReso = (Number(r.qta) < 0) || (r.isReso === true) || (r.descrizione && r.descrizione.indexOf('RESO') !== -1);

    // Stili dinamici in base al reso o alla selezione
    var isSelezionata = (i === indiceRigaSelezionata);

    var styleProdotto = isSelezionata
      ? 'background: #cfe0f0; color: #111; white-space: nowrap;'
      : (isReso ? 'background: #eef1f5; color: #cc0000; font-weight: bold; white-space: nowrap;' : 'background: #eef1f5; color: #111; white-space: nowrap;');
    var styleDescrizione = isSelezionata ? 'background: #cfe0f0; color: #111;' : (isReso ? 'background: #eef1f5; color: #cc0000; font-weight: bold;' : 'background: #eef1f5; color: #111;');

    // La colonna Quantità nel reso ha sfondo rosso scuro e testo bianco come nell'originale
    var styleQta = isSelezionata
      ? 'background: linear-gradient(90deg,#5a8fd6,#3871b8); color: #fff; font-weight: bold;'
      : (isReso ? 'background: #990000; color: #fff; font-weight: bold;' : 'background: linear-gradient(90deg,#4a7fbf,#2e5f9e); color: #fff; font-weight: bold;');

    var styleValore = isSelezionata ? 'background: #cfe0f0; color: #111; font-weight: bold;' : (isReso ? 'background: #eef1f5; color: #cc0000; font-weight: bold;' : 'background: #eef1f5; color: #111; font-weight: bold;');
    var blueStyle = isSelezionata ? 'background: linear-gradient(90deg,#5a8fd6,#3871b8); color: #fff; font-weight: bold;' : 'background: linear-gradient(90deg,#4a7fbf,#2e5f9e); color: #fff; font-weight: bold;';

    var haSconti = r.scontiApplicati && r.scontiApplicati.length > 0;
    var toggleSconto = haSconti
      ? '<button class="ipos-discount-toggle" onclick="event.stopPropagation(); toggleDettaglioScontoRiga(' + i + ')" style="display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; border: 1px solid #7a828d; background: #f0f2f5; color: #111; font-size: 10px; font-weight: bold; margin-left: 6px; margin-right: 12px; flex-shrink: 0; cursor: pointer; vertical-align: middle;">' + (r.espanso ? '−' : '+') + '</button>'
      : '<span style="display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; border: 1px solid #c5cad2; background: #f8fafc; color: #999; font-size: 10px; font-weight: bold; margin-left: 6px; margin-right: 12px; flex-shrink: 0; opacity: 0.5; vertical-align: middle; cursor: default;">+</span>';

    var etichettaResoOperatore = escapeHtml((r.operatoreReso || 'admin').toUpperCase());
    var badgeCommessaHtml = '';
    if (isReso) {
      badgeCommessaHtml = '<div style="display: block; width: 100%; color: #fff; padding: 3px 0; text-align: center; border-radius: 2px; font-family: monospace; font-size: 10px; font-weight: bold; text-transform: uppercase; box-sizing: border-box;">' +
        etichettaResoOperatore +
        '</div>';
    } else if (r.commessa && r.commessa.trim() !== '' && r.commessa.trim().toLowerCase() !== 'admin') {
      badgeCommessaHtml = '<span style="font-size:10px; font-weight:bold;">' + escapeHtml(r.commessa.trim()) + '</span>';
    }

    righe += '<tr class="data" onclick="selezionaRigaCassa(' + i + ')">' +
      '<td style="text-align:left; font-weight:bold; padding-left: 4px; padding-right: 10px; ' + styleProdotto + '">' +
      '<span style="display:inline-flex; align-items:center; white-space:nowrap;">' +
      toggleSconto +
      '<span>' + escapeHtml(r.prodotto) + '</span>' +
      '</span>' +
      '</td>' +
      '<td style="text-align:center; ' + styleDescrizione + '">' + escapeHtml(r.descrizione || '') + '</td>' +
      '<td style="text-align:center; cursor:pointer; ' + blueStyle + '; padding: 1px;" onclick="event.stopPropagation(); gestisciCommessaCarrello(' + i + ')">' + badgeCommessaHtml + '</td>' +
      '<td style="text-align:right; padding-right:6px; cursor:pointer; ' + blueStyle + '" onclick="event.stopPropagation(); apriAutorizzazioneIva(' + i + ')">' + num(aliquotaIva(r)) + '%</td>' +
      '<td style="text-align:right; padding-right:6px; cursor:pointer; ' + styleQta + '" onclick="event.stopPropagation(); modificaQuantitaCarrello(' + i + ')">' + r.qta + '</td>' +
      '<td style="text-align:right; padding-right:6px; cursor:pointer; ' + blueStyle + '" onclick="event.stopPropagation(); modificaPrezzoCarrello(' + i + ')">' + eur(r.prezzo) + '</td>' +
      '<td style="text-align:right; padding-right:6px; cursor:pointer; ' + blueStyle + '" onclick="event.stopPropagation(); modificaScontoCarrello(' + i + ')">' + num(scontoVal) + '%</td>' +
      '<td style="text-align:right; padding-right:6px; ' + styleValore + ';">' + eur(netto) + '</td>' +
      '<td onclick="event.stopPropagation(); eliminaRiga(' + i + ')" onmouseover="this.style.background=\'#b91c1c\';" onmouseout="this.style.background=\'#990000\';" style="padding:0; width:36px; background:#990000 !important; text-align:center; cursor:pointer; color:#fff; font-weight:bold; vertical-align:middle;">' +
      'X' +
      '</td>' +
      '</tr>';

    if (r.espanso) {
      r.scontiApplicati.forEach(function (sconto, indiceSconto) {
        var isScontoTotale = (sconto.tipo === "totale");

        // Se è uno sconto totale, il bottone X è visivo ma non cliccabile (nessun popup fastidioso)
        var clickAzione = isScontoTotale
          ? ""
          : "rimuoviScontoRiga(" + i + "," + indiceSconto + ")";

        var cursoreStile = isScontoTotale ? "cursor: not-allowed; opacity: 0.6;" : "cursor: pointer;";
        var azioneHtml = '<button onclick="event.stopPropagation(); ' + clickAzione + '" style="background: transparent; border: none; width: 100%; height: 100%; min-height: 24px; ' + cursoreStile + ' font-weight: bold; color: #fff; font-size: 11px; display: flex; align-items: center; justify-content: center;">X</button>';

        var bgColonnaX = isScontoTotale ? '#9ca3af !important' : '#a63d32 !important';
        var borderColonnaX = isScontoTotale ? '1px solid #6b7280' : '1px solid #8f2f27';

        righe += '<tr class="ipos-discount-detail-row">' +
          '<td colspan="2" style="text-align: left; font-weight: 500; border-right: 1px solid #d0d5dd; background: #f4f6f8; color: #111;">' +
          '<span style="display: inline-block; width: 12px; font-size: 9px; color: #666; margin-left: 2px;">►</span>' +
          '<span>' + escapeHtml(sconto.motivo) + '</span>' +
          '</td>' +
          '<td style="border-right: 1px solid #d0d5dd; background: #f4f6f8;"></td>' +
          '<td style="border-right: 1px solid #d0d5dd; background: #f4f6f8;"></td>' +
          '<td style="border-right: 1px solid #d0d5dd; background: #f4f6f8;"></td>' +
          '<td style="text-align: right; padding-right: 6px; font-family: monospace; border-right: 1px solid #d0d5dd; background: #f4f6f8; color: #111;">' + eur(r.prezzo) + '</td>' +
          '<td style="border-right: 1px solid #d0d5dd; background: #f4f6f8;"></td>' +
          '<td style="text-align: right; padding-right: 6px; font-weight: bold; font-family: monospace; border-right: 1px solid #d0d5dd; background: #f4f6f8; color: #111;">' + eur(sconto.valoreEuro) + '</td>' +
          '<td style="padding: 0; margin: 0; text-align: center; background: ' + bgColonnaX + '; border-left: ' + borderColonnaX + '; width: 36px;">' +
          azioneHtml +
          '</td>' +
          '</tr>';
      });
    }
  });

  tb.innerHTML = righe;
  if ($("total-banner")) $("total-banner").textContent = eur(tot);
  if ($("qta-tot")) $("qta-tot").textContent = num(qta);
  if ($("valore-tot-grigio")) $("valore-tot-grigio").textContent = eur(tot);

  var badgeSc = document.querySelector('.ipos-sc-badge');
  if (badgeSc) {
    var scontoMedio = lordoTotale > 0 ? scontoTotale / lordoTotale * 100 : 0;
    badgeSc.innerHTML = '<span>Sc ' + num(scontoMedio) + '</span><span>%</span>';
  }

  var elemQtaTot = document.querySelector("#qta-tot, .ipos-qta-totale, span[id*='qta']");
  if (elemQtaTot) {
    elemQtaTot.textContent = num(qta);
  }

  // Seleziona il campo del prezzo nella barra grigia (accanto alla quantità) e inserisce l'importo totale formattato
  var elemPrezzoGrigio = document.querySelector("#valore-tot-grigio, .ipos-prezzo-totale-grigio");
  if (elemPrezzoGrigio) {
    elemPrezzoGrigio.textContent = eur(tot);
  }

  aggiornaTabelleDropup();

  // Prende lo stock della riga attiva (o dell'ultima aggiunta), altrimenti 0
  var stockDaMostrare = 0;
  if (carrello.length > 0) {
    var rigaAttiva = (indiceRigaSelezionata !== null && carrello[indiceRigaSelezionata]) ? carrello[indiceRigaSelezionata] : carrello[carrello.length - 1];
    stockDaMostrare = rigaAttiva.stock !== undefined ? rigaAttiva.stock : 0;
  }
  var stockFormatted = num(stockDaMostrare);

  if ($("stock-count")) $("stock-count").textContent = stockFormatted;
  if ($("stock-count2")) $("stock-count2").textContent = stockFormatted;

  var bp = $("btn-pagamento");
  if (bp) {
    if (tot > 0) bp.classList.remove("disabled");
    else bp.classList.add("disabled");
  }
  if (typeof sincronizzaClienteConPos === "function") sincronizzaClienteConPos();
  salvaStato();
}

function escapeHtml(valore) {
  return String(valore === undefined || valore === null ? "" : valore)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderPannelloDettagliSconto() {
  var pannello = $("pannello-dettagli-sconto");
  var bottone = $("btn-dettagli-sconto");
  var corpoRighe = $("dettaglio-sconti-righe");
  var corpoCausali = $("dettaglio-sconti-causali");
  if (!pannello || !corpoRighe || !corpoCausali) return;

  pannello.style.display = pannelloDettagliScontoAperto ? "flex" : "none";
  pannello.setAttribute("aria-hidden", String(!pannelloDettagliScontoAperto));
  if (bottone) {
    bottone.classList.toggle("active", pannelloDettagliScontoAperto);
    bottone.setAttribute("aria-pressed", String(pannelloDettagliScontoAperto));
  }

  var righeScontate = carrello.filter(function (riga) {
    return Array.isArray(riga.scontiApplicati) && riga.scontiApplicati.length > 0;
  });
  var htmlRighe = "";
  righeScontate.forEach(function (riga) {
    var valoreSconti = riga.scontiApplicati.reduce(function (totale, sconto) {
      return totale + (Number(sconto.valoreEuro) || 0);
    }, 0);
    var motivi = riga.scontiApplicati.map(function (sconto) { return sconto.motivo; }).join(" + ");
    htmlRighe += '<tr><td title="' + escapeHtml(motivi) + '">' + escapeHtml(motivi) + '</td>' +
      '<td title="' + escapeHtml(riga.prodotto) + '">' + escapeHtml(riga.prodotto) + '</td>' +
      '<td>' + num(valoreSconti) + '</td><td>' + num(riga.sconto || 0) + '</td><td>' + (Number(riga.punti) || 0) + '</td></tr>';
  });
  corpoRighe.innerHTML = htmlRighe || '<tr><td colspan="5" class="ipos-discount-empty">Nessuno sconto</td></tr>';

  var causali = scontiTotaliScontrino.map(function (sconto) {
    return { id: sconto.id, motivo: sconto.motivo, perc: sconto.perc, tipo: "totale" };
  });
  carrello.forEach(function (riga) {
    (riga.scontiApplicati || []).forEach(function (sconto) {
      if (!causali.some(function (causale) { return causale.id === sconto.id; })) {
        causali.push({ id: sconto.id, motivo: sconto.motivo, perc: sconto.perc, tipo: sconto.tipo });
      }
    });
  });

  var htmlCausali = "";
  causali.forEach(function (causale) {
    var valoreSconto = carrello.reduce(function (totale, riga) {
      var applicazione = (riga.scontiApplicati || []).find(function (sconto) { return sconto.id === causale.id; });
      return totale + (applicazione ? Number(applicazione.valoreEuro) || 0 : 0);
    }, 0);
    htmlCausali += '<tr><td title="' + escapeHtml(causale.motivo) + '">' + escapeHtml(causale.motivo) + '</td>' +
      '<td>' + num(valoreSconto) + ' €</td><td>' + num(causale.perc) + '%</td>' +
      '<td><button class="ipos-discount-cause-remove" onclick="rimuoviCausaleSconto(\'' + escapeHtml(causale.id) + '\')" aria-label="Rimuovi ' + escapeHtml(causale.motivo) + '">X</button></td></tr>';
  });
  corpoCausali.innerHTML = htmlCausali || '<tr><td colspan="4" class="ipos-discount-empty">Nessuna causale attiva</td></tr>';
}

function togglePannelloDettagliSconto() {
  pannelloDettagliScontoAperto = !pannelloDettagliScontoAperto;
  renderPannelloDettagliSconto();
}

function eliminaRiga(i) {
  carrello.splice(i, 1);
  if (indiceRigaSelezionata === i) {
    indiceRigaSelezionata = carrello.length ? carrello.length - 1 : null;
  }
  aggiornaCassa();
}

function openCatalogo() { apriFiltroProdotti(); }


var isNuovaDigitazione = true;

function goPagamento() {
  if (!carrello.length) return;

  var tot = totaleCarrello();
  var eReso = carrello.some(function (r) { return Number(r.qta) < 0; });

  if (eReso) {
    mostraModalIpos(
      "Verrà emesso un Documento Commerciale di Reso per il rimborso! Continuare?",
      "question",
      true,
      function (conferma) {
        if (conferma) {
          pagamenti = [{ metodo: "BUONO RESO", importo: Math.abs(tot) }];
          // Per i resi, il tastierino deve partire a 0,00 come nell'immagine originale del reso
          importoInseritoTastierino = "0,00";
          isNuovaDigitazione = true;

          var keypadDisp = $("keypad-display");
          if (keypadDisp) {
            keypadDisp.textContent = "0,00 EUR";
            keypadDisp.style.setProperty("background", "#ffffff", "important");
            keypadDisp.style.setProperty("color", "#111111", "important");
          }

          renderPagamento();
          showView("view-pagamento");
        } else {
          showView('view-cassa');
        }
      }
    );
    return;
  }

  // Flusso normale di vendita
  pagamenti = [];
  importoInseritoTastierino = num(tot);
  isNuovaDigitazione = true;

  var keypadDisp = $("keypad-display");
  if (keypadDisp) {
    keypadDisp.textContent = importoInseritoTastierino + " EUR";
    keypadDisp.style.setProperty("background", "#ffffff", "important");
    keypadDisp.style.setProperty("color", "#111111", "important");
  }

  renderPagamento();
  showView("view-pagamento");
}

function procediAlPagamentoReso() {
  pagamenti = [];
  var tot = totaleCarrello();
  // Se è un reso, imposta di default "Buono Reso" o lascia la scelta
  if (tot < 0) {
    pagamenti = [{ metodo: "BUONO RESO", importo: Math.abs(tot) }];
  }

  importoInseritoTastierino = num(Math.abs(tot));
  isNuovaDigitazione = true;

  var keypadDisp = $("keypad-display");
  if (keypadDisp) {
    keypadDisp.textContent = importoInseritoTastierino + " EUR";
    keypadDisp.style.setProperty("background", "#ffffff", "important");
    keypadDisp.style.setProperty("color", "#111111", "important");
  }

  renderPagamento();
  showView("view-pagamento");
}

function totaleCarrello() {
  return carrello.reduce(function (s, r) {
    return s + (r.prezzo * r.qta) * (1 - (r.sconto || 0) / 100);
  }, 0);
}

function pagamentoCompletato() {
  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + p.importo; }, 0);
  return carrello.length > 0 && pagatoTotale >= totaleCarrello() - 0.005;
}

function renderPagamento() {
  var tot = totaleCarrello(); // Valore totale (negativo in caso di reso)
  var importoDovuto = Math.abs(tot); // Importo effettivo da saldare in positivo

  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + Math.abs(p.importo); }, 0);
  var payBody = $("pay-body");

  var eReso = carrello.some(function (r) { return Number(r.qta) < 0; });

  // CORRETTO: Se la tabella dei pagamenti è vuota, non è MAI saldato!
  var pagamentoSaldato = pagamenti.length > 0 && pagamentoCompletato();

  // 1. Gestione dello stato del tastierino numerico
  var bottoniTastierino = document.querySelectorAll('#view-pagamento button[onclick*="inserisci"], #view-pagamento button[onclick*="cifra"], #view-pagamento button[onclick*="tasto"], #view-pagamento .keypad button, #view-pagamento .calculator button, #view-pagamento div[style*="grid"] button');
  bottoniTastierino.forEach(function (btn) {
    btn.disabled = pagamentoSaldato;
    btn.style.opacity = pagamentoSaldato ? "0.4" : "1";
    btn.style.pointerEvents = pagamentoSaldato ? "none" : "auto";
    btn.style.cursor = pagamentoSaldato ? "not-allowed" : "pointer";
  });

  // 2. Gestione dello stato e visibilità del bottone Contante
  var bottoniPagamento = document.querySelectorAll('#view-pagamento button[onclick*="selezionaMetodoPagamento"], #view-pagamento .btn-metodo-pagamento');
  bottoniPagamento.forEach(function (b) {
    var onclickAttr = b.getAttribute('onclick') || '';
    var eContante = onclickAttr.toUpperCase().indexOf('CONTANTE') !== -1;

    if (eReso && !eContante) {
      b.style.display = 'none';
      return;
    } else {
      b.style.display = 'flex';
    }

    if (pagamentoSaldato) {
      b.style.opacity = "0.4";
      b.style.pointerEvents = "none";
    } else {
      b.style.opacity = "1";
      b.style.pointerEvents = "auto";
    }
  });

  if (payBody) {
    var html = "";
    pagamenti.forEach(function (p, idx) {
      html += '<div style="display:flex; border-bottom:1px solid #e2e8f0; font-size:11px; align-items:center; background:#fff; padding:2px 0;">' +
        '<div style="flex:2; padding:4px 6px; color:#111; font-weight:bold;">' + p.metodo + '</div>' +
        '<div style="flex:1; padding:4px 6px; text-align:right; font-weight:bold; color:#111;">' + num(p.importo) + '</div>' +
        '<div style="flex:1; padding:4px 6px; text-align:center;"><button onclick="rimuoviPagamento(' + idx + ')" style="background:#990000; color:#fff; border:none; padding:2px 8px; cursor:pointer; border-radius:2px; font-size:10px; font-weight:bold;">X</button></div>' +
        '</div>';
    });
    payBody.innerHTML = html;
  }

  var bannerAmount = $("pay-banner-amount");
  var bannerSub = $("pay-banner-sub");
  var restoDiv = bannerAmount ? bannerAmount.parentNode : null;

  var pulsantiStampa = document.querySelectorAll("#view-pagamento button[onclick*='stampaScontrino']");
  pulsantiStampa.forEach(function (btn) {
    btn.disabled = !pagamentoSaldato;
    btn.setAttribute("aria-disabled", String(!pagamentoSaldato));
  });

  var differenza = pagatoTotale - importoDovuto;

  if (pagamentoSaldato) {
    var resto = differenza > 0 ? differenza : 0;
    if (restoDiv) {
      restoDiv.style.background = "#15803d"; // Verde quando saldato
    }
    if (bannerAmount) bannerAmount.textContent = num(resto) + " EUR Resto";
    if (bannerSub) bannerSub.textContent = "(Pagamento completato)";

  } else {
    var daPagare = differenza < 0 ? Math.abs(differenza) : importoDovuto;
    if (restoDiv) {
      restoDiv.style.background = "#990000"; // Rosso finché manca importo
    }
    if (bannerAmount) bannerAmount.textContent = num(daPagare) + " EUR Da pagare:";
    if (bannerSub) bannerSub.textContent = "(Totale dovuto: " + num(importoDovuto) + " EUR)";
  }
}


function selezionaMetodoPagamento(metodo) {
  if (metodo.toUpperCase() === 'SATISPAY') {
    mostraErroreSatispayNonAttivo();
    return;
  }

  var tot = totaleCarrello();
  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + p.importo; }, 0);
  var residuo = Math.max(0, tot - pagatoTotale);
  var importoDigitato = parseFloat(importoInseritoTastierino.replace(',', '.')) || 0;

  if (importoDigitato <= 0 && tot > 0 && pagamenti.length > 0) {
    pagamenti = [{ metodo: metodo.toUpperCase(), importo: tot }];
    finalizzaInserimentoPagamento();
    return;
  }

  if (importoDigitato <= 0) {
    mostraModalIpos("Inserisci un importo valido sul tastierino.", "error", false, null);
    return;
  }

  var metodoNorm = metodo.toUpperCase();
  if (metodoNorm !== 'CONTANTE' && residuo > 0 && importoDigitato > residuo) {
    importoDigitato = residuo;
  }

  var indexEsistente = pagamenti.findIndex(function (p) { return p.metodo.toUpperCase() === metodoNorm; });

  if (indexEsistente !== -1) {
    // Usiamo il modale personalizzato stile iPOS invece di confirm()
    mostraModalIpos(
      "Il tipo di pagamento " + metodo.toUpperCase() + " è già presente. Vuoi sostituire il valore con " + num(importoDigitato) + " EUR?",
      "question",
      true,
      function (conferma) {
        if (conferma) {
          pagamenti[indexEsistente].importo = importoDigitato;
          finalizzaInserimentoPagamento();
        }
      }
    );
  } else {
    pagamenti.push({ metodo: metodoNorm, importo: importoDigitato });
    finalizzaInserimentoPagamento();
  }
}

function mostraErroreSatispayNonAttivo() {
  mostraModalIpos(
    "Errore inatteso! Satispay non attivato. Contattare l'amministratore del sistema per attivare Satispay nelle impostazioni di IPos.",
    "error",
    true,
    function (riprova) {
      if (riprova) mostraErroreSatispayNonAttivo();
    }
  );

  var retryButton = $("ipos-modal-buttons").querySelector("button");
  if (retryButton) retryButton.textContent = "Riprova";
}

function finalizzaInserimentoPagamento() {
  var tot = totaleCarrello();
  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + p.importo; }, 0);
  var residuo = Math.max(0, tot - pagatoTotale);

  importoInseritoTastierino = num(residuo);
  if ($("keypad-display")) {
    $("keypad-display").textContent = importoInseritoTastierino + " EUR";
  }

  renderPagamento();
  salvaStato();
}

function rimuoviPagamento(idx) {
  if (typeof pagamenti === 'undefined' || !Array.isArray(pagamenti)) return;

  // 1. Rimuove il pagamento dall'array
  pagamenti.splice(idx, 1);

  // 2. Ricalcola i totali dovuti
  var tot = totaleCarrello();
  var importoDovuto = Math.abs(tot);
  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + Math.abs(p.importo); }, 0);
  var differenza = pagatoTotale - importoDovuto;
  var daPagare = differenza < 0 ? Math.abs(differenza) : importoDovuto;

  // 3. Aggiorna il tastierino con l'importo residuo pieno
  importoInseritoTastierino = num(daPagare);
  isNuovaDigitazione = true;

  var keypadDisp = $("keypad-display");
  if (keypadDisp) {
    keypadDisp.textContent = importoInseritoTastierino + " EUR";
    keypadDisp.style.setProperty("background", "#ffffff", "important");
    keypadDisp.style.setProperty("color", "#111111", "important");
  }

  // 4. Ridisegna istantaneamente la schermata riattivando tastiera e bottoni
  renderPagamento();
}

function keypadPress(val) {
  var display = $("keypad-display");
  if (!display) return;

  if (val === 'CLEAR' || val === 'Clear') {
    importoInseritoTastierino = "0,00";
    isNuovaDigitazione = false;
  } else if (val === 'BKSP' || val === 'BkSp') {
    importoInseritoTastierino = importoInseritoTastierino.length > 3 ? importoInseritoTastierino.slice(0, -1) : "0,00";
    isNuovaDigitazione = false;
  } else if (val !== '+/-') {
    if (isNuovaDigitazione) {
      importoInseritoTastierino = val;
      isNuovaDigitazione = false;
    } else {
      if (importoInseritoTastierino === "0,00") {
        importoInseritoTastierino = val;
      } else {
        importoInseritoTastierino += val;
      }
    }
  }

  display.textContent = importoInseritoTastierino + " EUR";
  display.style.setProperty("background", "#ffffff", "important");
  display.style.setProperty("color", "#111111", "important");
  salvaStato();
}

function confermaImportoPagamento() {
  var importo = parseFloat(importoInseritoTastierino.replace(',', '.')) || 0;
  if (importo <= 0) {
    mostraModalIpos("Inserisci un importo valido sul tastierino.", "error", false, null);
    return;
  }
  isNuovaDigitazione = false;
  salvaStato();
}

function pagaContante() { renderPagamento(); }

// Aggiungiamo un controllo di sicurezza anche dentro stampaScontrino
function stampaScontrino() {
  if (!pagamentoCompletato()) {
    mostraModalIpos("Attenzione: l'importo inserito non copre il totale da pagare!", "error", false, null);
    return;
  }



  var tot = totaleCarrello();
  var pagatoTotale = pagamenti.reduce(function (s, p) { return s + p.importo; }, 0);

  var now = new Date();
  var dataOra = now.toLocaleDateString('it-IT') + " " + now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  var ivaTotale = 0;

  var righeScontrinoHtml = "";
  carrello.forEach(function (r) {
    var prezzoUnitario = r.prezzo * (1 - (r.sconto || 0) / 100);
    var aliquota = aliquotaIva(r);
    ivaTotale += prezzoUnitario * r.qta * aliquota / (100 + aliquota);
    righeScontrinoHtml += '<div style="margin-bottom: 4px;">' +
      '<div>' + (r.descrizione || r.prodotto).toUpperCase() + '</div>' +
      '<div style="display:flex; justify-content:space-between;">' +
      '<span>' + num(aliquota) + '%</span>' +
      '<span>' + num(prezzoUnitario) + '</span>' +
      '</div>' +
      '<div style="font-size:10px; color:#555;">T' + Math.floor(Math.random() * 90000000 + 10000000) + 'H90</div>' +
      '</div>';
  });

  var dettagliPagamentiHtml = "";
  var totaleContante = 0;

  pagamenti.forEach(function (p) {
    if (p.metodo.toUpperCase() === 'CONTANTE') {
      totaleContante += p.importo;
    }
    dettagliPagamentiHtml += '<div style="display:flex; justify-content:space-between;"><span>Pagamento ' + p.metodo.toLowerCase() + '</span><span>' + num(p.importo) + '</span></div>';
  });

  var resto = Math.max(0, pagatoTotale - tot);
  if (totaleContante > 0 && resto > 0) {
    dettagliPagamentiHtml += '<div style="display:flex; justify-content:space-between;"><span>Importo pagato contante</span><span>' + num(totaleContante) + '</span></div>';
    dettagliPagamentiHtml += '<div style="display:flex; justify-content:space-between; font-weight:bold;"><span>Resto</span><span>' + num(resto) + '</span></div>';
  } else {
    dettagliPagamentiHtml += '<div style="display:flex; justify-content:space-between;"><span>Importo pagato</span><span>' + num(pagatoTotale) + '</span></div>';
  }

  var h = '<div style="font-family: \'Courier Prime\', monospace; font-size: 11px; width: 300px; margin: 0 auto; background: #fff; padding: 15px; color: #000; text-align: left;">' +
    '<div style="text-align:center; font-weight:bold; margin-bottom: 8px;">DOCUMENTO COMMERCIALE<br>di vendita o prestazione</div>' +
    '<hr style="border: dashed 1px #333; margin: 6px 0;">' +
    '<div style="display:flex; justify-content:space-between; font-weight:bold;"><span>DESCRIZIONE</span><span>IVA &nbsp; Prezzo(€)</span></div>' +
    '<hr style="border: dashed 1px #333; margin: 6px 0;">' +
    righeScontrinoHtml +
    '<hr style="border: dashed 1px #333; margin: 6px 0;">' +
    '<div style="display:flex; justify-content:space-between; font-weight:bold;"><span>TOTALE COMPLESSIVO</span><span>' + num(tot) + '</span></div>' +
    '<div style="display:flex; justify-content:space-between; font-size:10px;"><span>di cui IVA</span><span>' + num(ivaTotale) + '</span></div>' +
    dettagliPagamentiHtml +
    '<hr style="border: dashed 1px #333; margin: 6px 0;">' +
    '<div style="font-size: 10px; text-align:center; margin-top: 8px;">*NS = Non soggetta</div>' +
    '<div style="text-align:center; margin-top: 10px;">' + dataOra + '</div>' +
    '<div style="text-align:center; font-weight:bold; margin-top: 4px;">DOCUMENTO N. 0655-0001</div>' +
    '<div style="text-align:center; margin-top:12px;">' +
    '<button onclick="chiudiScontrino()" style="padding:6px 18px; cursor:pointer; background:#1e293b; color:#fff; border:none; font-weight:bold; border-radius:4px;">Chiudi</button>' +
    '</div>' +
    '</div>';

  var modalScontrino = $("popup-scontrino");
  if (!modalScontrino) {
    var modalHtml = '<div id="popup-scontrino" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:9999; align-items:center; justify-content:center;">' +
      '<div id="receipt-paper" style="background:#fff; padding:10px; border-radius:6px; box-shadow:0 10px 25px rgba(0,0,0,0.3); max-width:340px; width:100%;"></div>' +
      '</div>';
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    modalScontrino = $("popup-scontrino");
  }

  if ($("receipt-paper")) $("receipt-paper").innerHTML = h;
  modalScontrino.style.display = "flex";
}

function chiudiScontrino() {
  // Viene registrato qui, esattamente alla chiusura definitiva dello scontrino
  registraScontrinoVenduto();
  if (typeof accreditaPuntiLoyaltyVendita === "function") accreditaPuntiLoyaltyVendita();

  closePopup("popup-scontrino");
  carrello = [];
  scontiTotaliScontrino = [];
  pagamenti = [];
  indiceRigaSelezionata = null;
  salvaStato();
  showView("view-cassa");
}

function modificaScontoCarrello(i) {
  indiceRigaSelezionata = i;
  modalitaScontoTotale = false;
  chiudiTastieraPrezzo();
  showView('view-causale-prezzo');
}

function gestisciCommessaCarrello(i) {
  var codiceCommessa = prompt("Inserisci il codice della commessa:", carrello[i].commessa || "01");
  if (codiceCommessa !== null) {
    carrello[i].commessa = codiceCommessa.trim();
    aggiornaCassa();
  }
}

var iposModalCallback = null;

var iposModalCallback = null;

function mostraModalIpos(testo, tipo, isConferma, callback) {
  var modal = $("ipos-custom-modal");
  var textEl = $("ipos-modal-text");
  var titleEl = $("ipos-modal-title");
  var iconEl = $("ipos-modal-icon");
  var buttonsEl = $("ipos-modal-buttons");

  if (!modal) return;

  textEl.textContent = testo;
  titleEl.textContent = "IPOS";
  iconEl.textContent = tipo === 'error' ? "⚠️" : "❓";

  // Memorizziamo la callback globale
  iposModalCallback = callback;

  var btnHtml = "";
  if (isConferma) {
    btnHtml = '<button onclick="eseguiAzioneModal(true)" style="padding:4px 16px; background:linear-gradient(#f0f2f5, #d8dbe2); border:1px solid #7a828d; border-radius:3px; font-size:11px; font-weight:bold; cursor:pointer;">OK</button>' +
      '<button onclick="eseguiAzioneModal(false)" style="padding:4px 16px; background:linear-gradient(#f0f2f5, #d8dbe2); border:1px solid #7a828d; border-radius:3px; font-size:11px; cursor:pointer;">Annulla</button>';
  } else {
    btnHtml = '<button onclick="eseguiAzioneModal(true)" style="padding:4px 16px; background:linear-gradient(#f0f2f5, #d8dbe2); border:1px solid #7a828d; border-radius:3px; font-size:11px; font-weight:bold; cursor:pointer;">OK</button>';
  }

  buttonsEl.innerHTML = btnHtml;
  modal.style.display = "flex";
}

function eseguiAzioneModal(risultato) {
  var modal = $("ipos-custom-modal");
  if (modal) modal.style.display = "none";

  var cb = iposModalCallback;
  iposModalCallback = null; // Resetta per sicurezza

  if (cb) {
    cb(risultato);
  }
}

function chiudiModalIpos(risultato) {
  eseguiAzioneModal(risultato);
}

// =========================================================
// INTEGRAZIONE DATOCMS PER LOGHI CLIENTI (HOME PAGE)
// =========================================================
document.addEventListener("DOMContentLoaded", async () => {
  const DATOCMS_API_TOKEN = "c3b58b38f2d0cb27c05c8e765ad3e9";
  const container = document.getElementById("clients-marquee-container");

  if (!container) return;

  const query = `
    {
      allPartnerIposSuites {
        id
        nomeBrand
        logo {
          url
          alt
        }
      }
    }
  `;

  try {
    const res = await fetch("https://graphql.datocms.com/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${DATOCMS_API_TOKEN}`,
      },
      body: JSON.stringify({ query }),
    });

    const json = await res.json();
    const clients = json.data?.allPartnerIposSuites;

    if (clients && clients.length > 0) {
      container.innerHTML = "";
      const renderClients = () => {
        return clients.map(client => {
          const logoUrl = client.logo && client.logo.url ? client.logo.url : '';
          if (!logoUrl) return '';

          const nome = (client.nomeBrand || '').toLowerCase();
          let sizeClass = "max-h-10 sm:max-h-12 max-w-[160px]";
          let containerClass = "h-28";
          let extraStyle = "";

          if (nome.includes('terenzi') || nome.includes('ferrino')) {
            sizeClass = "max-h-16 sm:max-h-20 max-w-[210px]";
          } else if (nome.includes('scorpion')) {
            // Nessuno scale(1.25) così non esce dal bordo superiore, ma altezza piena
            sizeClass = "max-h-16 sm:max-h-20 max-w-[160px]";
          } else if (nome.includes('berlin')) {
            sizeClass = "max-h-12 sm:max-h-14 max-w-[130px]";
          } else if (nome.includes('nau')) {
            sizeClass = "max-h-16 sm:max-h-20 max-w-[190px]";
            extraStyle = "transform: scale(1.65);";
          } else if (nome.includes('ottico') || nome.includes('megavision')) {
            sizeClass = "max-h-14 sm:max-h-16 max-w-[190px]";
            extraStyle = "transform: scale(1.25);";
          } else if (nome.includes('thun') || nome.includes('primadonna')) {
            sizeClass = "max-h-12 sm:max-h-14 max-w-[180px]";
          }

          return `
            <span class="inline-flex items-center justify-center ${containerClass} px-8 align-middle">
              <img src="${logoUrl}" alt="${client.nomeBrand || 'Logo Partner'}" loading="lazy" decoding="async" class="${sizeClass} w-auto object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-all duration-300" style="${extraStyle}">
            </span>
          `;
        }).join("");
      };

      container.innerHTML = renderClients() + renderClients();
    } else {
      container.innerHTML = `<span class="text-red-400 text-xs">Nessun record trovato nella risposta.</span>`;
    }
  } catch (error) {
    console.error("Errore fetch DatoCMS:", error);
    container.innerHTML = `
      <img src="https://www.datocms-assets.com/216722/1792679350-myfamily.png" class="h-8 w-auto inline-block object-contain mx-6 grayscale opacity-80" alt="Partner">
      <img src="https://www.datocms-assets.com/216722/migross.png" class="h-8 w-auto inline-block object-contain mx-6 grayscale opacity-80" alt="Partner">
    `;
  }
});

// =========================================================
// AUTENTICAZIONE UNIFICATA BBC TECH (NORMATIVE + SIMULATORE)
// =========================================================
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxYpN_9IAPe8jQo8ToR3CYdthXJIssnbONmdSssFh-tQp8mrKxotWLiUBBMcCqwdMG0/exec';
const RECAPTCHA_SITE_KEY = '6LceRkEtAAAAACzy0dk7yVopSLHpE73Yya0hn4nW';
const SESSION_DURATION = 12 * 60 * 60 * 1000; // 12 ore

function showCustomAlert(message, callback) {
  const existing = document.getElementById('custom-alert-modal');
  if (existing) existing.remove();

  const modalHtml = `
    <div id="custom-alert-modal" style="position: fixed; inset: 0; z-index: 99999; display: flex; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(4px);">
      <div style="background: white; border-radius: 1rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); padding: 2rem; max-width: 24rem; width: 100%; margin: 0 1rem; text-align: center; border: 1px solid #f1f5f9; font-family: inherit;">
        <p style="color: #1e293b; font-size: 0.95rem; line-height: 1.5; margin-bottom: 1.5rem; font-weight: 500;">${message}</p>
        <button id="custom-alert-btn" style="width: 100%; background: #0f172a; color: white; font-weight: 700; padding: 0.75rem 1rem; border-radius: 0.75rem; border: none; cursor: pointer; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em;">
          OK
        </button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);

  document.getElementById('custom-alert-btn').onclick = function () {
    document.getElementById('custom-alert-modal').remove();
    if (typeof callback === 'function') callback();
  };
}

function switchAuthMode(mode) {
  const fLogin = document.getElementById('form-login');
  const fReg = document.getElementById('form-reg');
  const bLogin = document.getElementById('btn-tab-login');
  const bReg = document.getElementById('btn-tab-reg');

  if (!fLogin || !fReg) return;

  if (mode === 'login') {
    fLogin.classList.remove('hidden');
    fReg.classList.add('hidden');
    bLogin.className = "flex-1 py-2 rounded-lg bg-white text-slate-900 shadow-sm transition-all cursor-pointer";
    bReg.className = "flex-1 py-2 rounded-lg text-slate-500 transition-all cursor-pointer";
  } else {
    fLogin.classList.add('hidden');
    fReg.classList.remove('hidden');
    bReg.className = "flex-1 py-2 rounded-lg bg-white text-slate-900 shadow-sm transition-all cursor-pointer";
    bLogin.className = "flex-1 py-2 rounded-lg text-slate-500 transition-all cursor-pointer";
  }
}

async function getRecaptchaToken(actionName) {
  return new Promise((resolve) => {
    let resolved = false;
    const timer = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        resolve(null);
      }
    }, 3000);

    try {
      if (typeof grecaptcha === 'undefined' || !grecaptcha.ready) {
        if (!resolved) {
          resolved = true;
          clearTimeout(timer);
          resolve(null);
        }
        return;
      }
      grecaptcha.ready(async function () {
        try {
          const token = await grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: actionName });
          if (!resolved) {
            resolved = true;
            clearTimeout(timer);
            resolve(token);
          }
        } catch (e) {
          if (!resolved) {
            resolved = true;
            clearTimeout(timer);
            resolve(null);
          }
        }
      });
    } catch (err) {
      if (!resolved) {
        resolved = true;
        clearTimeout(timer);
        resolve(null);
      }
    }
  });
}

function togglePassword(fieldId, iconId) {
  const input = document.getElementById(fieldId);
  const icon = document.getElementById(iconId);
  if (!input || !icon) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a10.07 10.07 0 014.213-5.22m5.615-1.552a9.957 9.957 0 012.714.373m3.111 1.341A9.956 9.956 0 0121.542 12c-1.274 4.057-5.064 7-9.542 7-.978 0-1.933-.13-2.835-.375M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3l18 18"/>';
  } else {
    input.type = 'password';
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>';
  }
}

async function handleForgotPassword() {
  let email = document.getElementById('login-email')?.value.trim();
  if (!email) {
    email = prompt("Inserisci la tua email aziendale per ricevere le istruzioni di recupero:");
    if (!email) return;
    email = email.trim();
  }

  showCustomAlert("Invio delle istruzioni di recupero in corso...");

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'forgotPassword', email: email })
    });
    const result = await response.json();
    showCustomAlert(result.message);
  } catch (err) {
    showCustomAlert("Errore di connessione durante la richiesta di recupero.");
  }
}

async function requestResendEmail() {
  let email = document.getElementById('login-email')?.value.trim();
  if (!email) {
    email = prompt("Inserisci la tua email aziendale per ricevere nuovamente il link di attivazione:");
    if (!email) return;
    email = email.trim();
  }

  showCustomAlert("Invio email di attivazione in corso...");

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'resendEmail', email: email })
    });
    const result = await response.json();
    showCustomAlert(result.message || "Email di attivazione inviata.");
  } catch (err) {
    showCustomAlert("Errore di connessione durante l'invio dell'email.");
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('lead-gate-modal');
  const formLogin = document.getElementById('form-login');
  const formReg = document.getElementById('form-reg');
  if (formReg) {
    formReg.reset();
  }

  if (!modal) return;

  fetch(SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'ping' })
  }).catch(() => { });

  let isValidSession = false;
  try {
    const sessionData = JSON.parse(localStorage.getItem('bbc_normative_session'));
    if (sessionData && sessionData.active && (Date.now() - sessionData.timestamp < SESSION_DURATION)) {
      isValidSession = true;
    } else {
      localStorage.removeItem('bbc_normative_session');
    }
  } catch (e) {
    localStorage.removeItem('bbc_normative_session');
  }

  function unlockSimulatorUI() {
    localStorage.setItem('bbc_normative_session', JSON.stringify({
      active: true,
      timestamp: Date.now()
    }));

    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('flex');
      modal.classList.add('hidden');
    }
  }

  if (isValidSession) {
    unlockSimulatorUI();
  } else {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }

  if (formLogin) {
    formLogin.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = document.getElementById('btn-submit-login');
      const originalText = btn.innerText;
      btn.innerText = 'VERIFICA IN CORSO...';
      btn.disabled = true;

      const emailInput = document.getElementById('login-email').value.trim();
      const passwordInput = document.getElementById('login-password').value;

      if (!emailInput || !passwordInput) {
        showCustomAlert('Inserisci email e password.');
        btn.innerText = originalText;
        btn.disabled = false;
        return;
      }

      const recaptchaToken = await getRecaptchaToken('login');

      try {
        const response = await fetch(SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'login',
            email: emailInput,
            password: passwordInput,
            recaptchaToken: recaptchaToken
          })
        });

        const textRes = await response.text();
        let result;
        try {
          result = JSON.parse(textRes);
        } catch (err) {
          result = { success: false, message: "Errore di parsing dalla risposta server. Riprova." };
        }

        if (result.success) {
          var nomeDaEmail = emailInput.split('@')[0].replace('.', ' ');
          nomeDaEmail = nomeDaEmail.charAt(0).toUpperCase() + nomeDaEmail.slice(1);
          salvaClienteAttivoSessione(result.nome || "", result.cognome || "", result.azienda || "", emailInput, result.telefono || "");
          unlockSimulatorUI();
        } else {
          showCustomAlert(result.message);
          document.getElementById('login-password').value = '';
          btn.innerText = originalText;
          btn.disabled = false;
        }
      } catch (err) {
        console.error(err);
        showCustomAlert('Errore di connessione al server di autenticazione.');
        document.getElementById('login-password').value = '';
        btn.innerText = originalText;
        btn.disabled = false;
      }
    });
  }

  if (formReg) {
    formReg.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = document.getElementById('btn-submit-reg');
      const originalText = btn.innerText;
      btn.innerText = 'REGISTRAZIONE IN CORSO...';
      btn.disabled = true;

      const nome = document.getElementById('lead-nome').value.trim();
      const cognome = document.getElementById('lead-cognome').value.trim();
      const azienda = document.getElementById('lead-azienda').value.trim();
      const telefono = document.getElementById('lead-telefono').value.trim();
      const email = document.getElementById('lead-email').value.trim();
      const password = document.getElementById('lead-password').value;
      const privacyChecked = document.getElementById('lead-privacy').checked;

      if (!nome || !cognome || !azienda || !telefono || !email || !password || !privacyChecked) {
        showCustomAlert('Tutti i campi (incluso il numero di telefono) e l\'accettazione della privacy sono obbligatori.');
        btn.innerText = originalText;
        btn.disabled = false;
        return;
      }


      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        showCustomAlert('Inserisci un indirizzo email valido (es. nome@dominio.it)');
        btn.innerText = originalText;
        btn.disabled = false;
        return;
      }

      const recaptchaToken = await getRecaptchaToken('register');

      try {
        const response = await fetch(SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'register',
            nome,
            cognome,
            azienda,
            telefono,
            email,
            password,
            recaptchaToken,
            origine: 'simulatore',
            richiedeApprovazione: true
          })
        });

        const textRes = await response.text();
        let result;

        try {
          result = JSON.parse(textRes);
        } catch (err) {
          console.error("Il server ha restituito HTML anziché JSON:", textRes);
          showCustomAlert("Il server di Google si è avviato ora. Riprova a registrarti: il secondo tentativo andrà a buon fine.");
          btn.innerText = originalText;
          btn.disabled = false;
          return;
        }

        if (result.success) {
          showCustomAlert(
            result.message || 'Richiesta di accesso inviata con successo! Il team BBC Technologies verificherà i tuoi dati aziendali e ti invierà una conferma appena il tuo account sarà abilitato.'
          );
          switchAuthMode('login');
          formReg.reset();
        } else {
          showCustomAlert(result.message || 'Errore durante la registrazione.');
          if (result.message && result.message.toLowerCase().includes('già registrata')) {
            switchAuthMode('login');
          }
        }

        btn.innerText = originalText;
        btn.disabled = false;
      } catch (err) {
        console.error(err);
        showCustomAlert('Errore di connessione durante la registrazione.');
        btn.innerText = originalText;
        btn.disabled = false;
      }
    });
  }
});

function salvaStato() {
  var stato = {
    carrello: carrello,
    scontiTotaliScontrino: scontiTotaliScontrino,
    pagamenti: pagamenti,
    vistaCorrente: vistaCorrente,
    prodottoCorrente: prodottoCorrente,
    indiceRigaSelezionata: indiceRigaSelezionata,
    tagliaSelezionata: tagliaSelezionata,
    coloreSelezionato: coloreSelezionato,
    coloreLabelSelezionato: coloreLabelSelezionato,
    rowSelezionata: rowSelezionata,
    colSelezionata: colSelezionata,
    ultimaQueryRicerca: ultimaQueryRicerca,
    provenienzaRicerca: provenienzaRicerca,
    vistaPrecedenteDettaglio: vistaPrecedenteDettaglio,
    importoInseritoTastierino: importoInseritoTastierino,
    isNuovaDigitazione: isNuovaDigitazione
  };
  localStorage.setItem('ipos_simulator_state', JSON.stringify(stato));
}

function caricaStato() {
  var salvato = localStorage.getItem('ipos_simulator_state');
  if (salvato) {
    try {
      var s = JSON.parse(salvato);
      carrello = Array.isArray(s.carrello) ? s.carrello : [];
      scontiTotaliScontrino = Array.isArray(s.scontiTotaliScontrino) ? s.scontiTotaliScontrino : [];
      pagamenti = Array.isArray(s.pagamenti) ? s.pagamenti : [];
      normalizzaScontiTotali();
      prodottoCorrente = s.prodottoCorrente || null;
      indiceRigaSelezionata = s.indiceRigaSelezionata !== undefined ? s.indiceRigaSelezionata : null;
      tagliaSelezionata = s.tagliaSelezionata || null;
      coloreSelezionato = s.coloreSelezionato || "BLU";
      coloreLabelSelezionato = s.coloreLabelSelezionato || "BLU BLU [036]";
      rowSelezionata = s.rowSelezionata !== undefined ? s.rowSelezionata : 0;
      colSelezionata = s.colSelezionata !== undefined ? s.colSelezionata : 0;
      ultimaQueryRicerca = s.ultimaQueryRicerca || "";
      provenienzaRicerca = s.provenienzaRicerca || "cassa";
      vistaPrecedenteDettaglio = s.vistaPrecedenteDettaglio || "view-ricerca-prodotti";
      importoInseritoTastierino = s.importoInseritoTastierino || "0,00";
      isNuovaDigitazione = s.isNuovaDigitazione !== undefined ? s.isNuovaDigitazione : true;
      var vistaDaMostrare = s.vistaCorrente || 'view-cassa';
      vistaCorrente = vistaDaMostrare;

      aggiornaCassa();

      if ($("input-filtro-desc") && ultimaQueryRicerca) {
        $("input-filtro-desc").value = ultimaQueryRicerca;
      }
      renderTabellaRisultati(ultimaQueryRicerca);

      if ($("keypad-display")) {
        $("keypad-display").textContent = importoInseritoTastierino + " EUR";
      }

      showView(vistaDaMostrare, true);
    } catch (e) {
      console.error("Errore nel caricamento dello stato:", e);
      showView('view-cassa', true);
    }
  } else {
    showView('view-cassa', true);
  }
}

caricaStato();


function apriFiltroProdotti() {
  provenienzaRicerca = "f12";
  showView('view-filtro-prodotti');
}

function tornaIndietroRisultati() {
  if (provenienzaRicerca === "f12") {
    showView('view-filtro-prodotti', false, true);
  } else {
    // Se siamo arrivati dalla barra di ricerca della cassa, torniamo direttamente in cassa
    showView('view-cassa');
  }
}

function apriTastieraSconto(i) {
  indiceRigaSelezionata = i !== undefined ? i : (carrello.length > 0 ? carrello.length - 1 : 0);
  if (!carrello[indiceRigaSelezionata]) return;
  modalitaScontoTotale = false;

  var riga = carrello[indiceRigaSelezionata];
  scontoInputVal = riga.sconto ? num(riga.sconto) : "0,00";
  showView('view-causale-prezzo');
  var lbl = $("view-causale-prezzo").querySelector("#sconto-prod-label");
  if (lbl) {
    lbl.textContent = "Sconto per unità di prodotto - " + riga.prodotto;
  }

  aggiornaDisplaySconto();
}

var scontoInputVal = "0,00";

function aggiornaDisplaySconto() {
  var vistaAttiva = document.querySelector('.ipos-view.active');
  var disp = vistaAttiva ? vistaAttiva.querySelector('#sconto-display, #sconto-legacy-display') : $("sconto-display");
  if (disp) {
    disp.textContent = scontoInputVal + "%";
  }
}

function scontoKey(val) {
  if (val === 'Clear') {
    scontoInputVal = "0,00";
  } else if (val === 'BkSp') {
    scontoInputVal = scontoInputVal.length > 3 ? scontoInputVal.slice(0, -1) : "0,00";
  } else if (val === '+/-') {
    return;
  } else {
    if (scontoInputVal === "0,00" && val !== ',') {
      scontoInputVal = val;
    } else if (val === ',' && scontoInputVal.indexOf(',') !== -1) {
      return;
    } else {
      scontoInputVal += val;
    }
  }
  aggiornaDisplaySconto();
}

function confermaTastieraSconto() {
  // Legge il valore dal display della tastierina sconto
  var display = document.getElementById("sconto-legacy-display");
  var valStr = display ? display.textContent.replace('%', '').trim().replace(',', '.') : "0";
  var valoreInserito = parseFloat(valStr) || 0;

  var tipoRadio = document.querySelector('input[name="tipo-sconto"]:checked');
  var isPercentuale = tipoRadio ? tipoRadio.value === 'perc' : true;

  if (carrello.length > 0) {
    var rigaTarget = carrello[indiceRigaSelezionata] || carrello[carrello.length - 1];

    if (!rigaTarget.scontiApplicati) {
      rigaTarget.scontiApplicati = [];
    }

    var valoreEuro = 0;
    var perc = 0;

    var prezzoLordoUnitario = Number(rigaTarget.prezzo) || 0;
    var qta = Number(rigaTarget.qta) || 1;

    if (isPercentuale) {
      perc = valoreInserito;
      valoreEuro = (prezzoLordoUnitario * qta * perc) / 100;
    } else {
      valoreEuro = valoreInserito;
      perc = (prezzoLordoUnitario > 0) ? (valoreEuro / (prezzoLordoUnitario * qta)) * 100 : 0;
    }

    // Aggiunge la causale scelta e calcolata alla riga selezionata
    rigaTarget.scontiApplicati.push({
      motivo: causaleScontoCorrente,
      valoreEuro: valoreEuro,
      perc: perc
    });

    rigaTarget.espanso = true;
  }

  showView('view-cassa');
  aggiornaCassa();
}


function attivaInserimentoValoreCausale(idCausale) {
  // Disattiva il background della lista causali
  var listaCausali = document.getElementById("tabella-causali-container");
  if (listaCausali) {
    listaCausali.style.pointerEvents = "none";
    listaCausali.style.opacity = "0.6";
  }

  // Attiva la tastiera numerica e il box a destra
  var tastierino = document.getElementById("tastierino-sconto-destra");
  if (tastierino) {
    tastierino.style.pointerEvents = "auto";
  }
}

var pannelloDettagliAperto = false;

function togglePannelloDettagliSconto() {
  pannelloDettagliAperto = !pannelloDettagliAperto;
  var pannello = document.getElementById("pannello-dettagli-sconto");
  var btn = document.getElementById("btn-dettagli-sconto");

  if (pannello) {
    pannello.style.display = pannelloDettagliAperto ? "block" : "none";
  }
  if (btn) {
    btn.style.textDecoration = pannelloDettagliAperto ? "underline" : "none";
    btn.style.background = pannelloDettagliAperto ? "#cbd5e1" : "transparent";
  }

  if (pannelloDettagliAperto) {
    aggiornaTabelleDropup();
  }
}

function aggiornaTabelleDropup() {
  var tbodyArticoli = document.getElementById("dropup-articoli-body");
  var tbodyCausali = document.getElementById("dropup-causali-body");
  if (!tbodyArticoli || !tbodyCausali) return;

  var htmlArticoli = "";
  var htmlCausali = "";

  // 1. BOX DI SINISTRA: Mostra tutti gli sconti applicati sui singoli prodotti (righe del carrello)
  carrello.forEach(function (r) {
    if (r.scontiApplicati && r.scontiApplicati.length > 0) {
      r.scontiApplicati.forEach(function (s) {
        // Filtriamo per mostrare solo quelli di tipo "riga" o non globali
        if (s.tipo !== "totale") {
          var puntiStr = (s.punti && s.punti > 0) ? s.punti : "";
          var motivoSafe = s.motivo || "Sconto";

          htmlArticoli += '<tr style="border-bottom: 1px solid #e2e8f0; height: 30px;">' +
            '<td style="padding: 6px 8px; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-right: 1px solid #e2e8f0; color: #111;" title="' + escapeHtml(motivoSafe) + '">' + escapeHtml(motivoSafe) + '</td>' +
            '<td style="padding: 6px 8px; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-right: 1px solid #e2e8f0; font-family: monospace; color: #111;" title="' + escapeHtml(r.prodotto) + '">' + escapeHtml(r.prodotto) + '</td>' +
            '<td style="padding: 6px 8px; text-align: right; font-family: monospace; border-right: 1px solid #e2e8f0; color: #111;">' + eur(s.valoreEuro) + '</td>' +
            '<td style="padding: 6px 8px; text-align: center; border-right: 1px solid #e2e8f0; color: #111;">' + num(s.perc) + '%</td>' +
            '<td style="padding: 6px 8px; text-align: center; color: #111;">' + puntiStr + '</td>' +
            '</tr>';
        }
      });
    }
  });

  // 2. BOX DI DESTRA: Mostra esclusivamente gli sconti sul totale scontrino (scontiTotaliScontrino)
  if (Array.isArray(scontiTotaliScontrino) && scontiTotaliScontrino.length > 0) {
    scontiTotaliScontrino.forEach(function (sTots) {
      var motivoSafe = sTots.motivo || "Sconto Totale";
      var idSconto = sTots.id || "";
      var idScontoEscaped = idSconto.replace(/'/g, "\\'");

      htmlCausali += '<tr style="border-bottom: 1px solid #e2e8f0; height: 30px;">' +
        '<td style="padding: 6px 8px; text-align: left; border-right: 1px solid #e2e8f0; color: #111;">' + escapeHtml(motivoSafe) + '</td>' +
        '<td style="padding: 6px 8px; text-align: left; border-right: 1px solid #e2e8f0; color: #111; font-family: monospace; font-size: 10px;">SCONTRINO</td>' +
        '<td style="padding: 6px 8px; text-align: right; font-family: monospace; border-right: 1px solid #e2e8f0; color: #111;">' + num(sTots.perc) + '%</td>' +
        '<td style="padding: 0; text-align: center; background-color: #a63d32 !important; width: 36px; border-bottom: 1px solid #8f2f27;">' +
        '<button onclick="rimuoviScontoTotaleGlobale(\'' + idScontoEscaped + '\')" style="background: transparent; color: #fff; border: none; width: 100%; height: 100%; cursor: pointer; font-weight: bold; font-size: 11px;">X</button>' +
        '</td>' +
        '</tr>';
    });
  }

  tbodyArticoli.innerHTML = htmlArticoli || '<tr><td colspan="5" style="text-align:center; color:#888; padding:12px;">Nessuno sconto articolo</td></tr>';
  tbodyCausali.innerHTML = htmlCausali || '<tr><td colspan="4" style="text-align:center; color:#888; padding:12px;">Nessuno sconto totale attivo</td></tr>';
}


function rimuoviScontoTotaleGlobale(idSconto) {
  if (!idSconto) return;

  // Rimuove dall'array globale degli sconti totali
  scontiTotaliScontrino = scontiTotaliScontrino.filter(function (s) {
    return s.id !== idSconto;
  });

  // Rimuove lo sconto corrispondente da tutte le righe del carrello
  carrello.forEach(function (r) {
    if (r.scontiApplicati) {
      r.scontiApplicati = r.scontiApplicati.filter(function (s) {
        return s.id !== idSconto;
      });
      if (r.scontiApplicati.length === 0) {
        r.espanso = false;
        r.sconto = 0;
        r.nomeSconto = "";
      } else {
        aggiornaScontiRiga(r);
      }
    }
  });

  aggiornaCassa();
}

function rimuoviScontoRigaSelezionata(sIndex) {
  var idx = (indiceRigaSelezionata !== null && carrello[indiceRigaSelezionata])
    ? indiceRigaSelezionata
    : (carrello.length > 0 ? carrello.length - 1 : null);

  if (idx !== null && carrello[idx] && carrello[idx].scontiApplicati) {
    carrello[idx].scontiApplicati.splice(sIndex, 1);
    if (carrello[idx].scontiApplicati.length === 0) {
      carrello[idx].espanso = false;
      carrello[idx].sconto = 0;
      carrello[idx].nomeSconto = "";
    } else {
      aggiornaScontiRiga(carrello[idx]);
    }
    aggiornaCassa();
  }
}

function selezionaRigaCassa(i) {
  indiceRigaSelezionata = i;
  aggiornaCassa();
}

function rimuoviCausaleGlobale(scontoId) {
  if (!scontoId) return;

  // Rimuove dagli sconti totali scontrino se presenti
  scontiTotaliScontrino = scontiTotaliScontrino.filter(function (s) {
    return s.id !== scontoId;
  });

  // Rimuove lo sconto specifico dalla riga del carrello usando l'ID univoco
  carrello.forEach(function (r) {
    if (r.scontiApplicati && r.scontiApplicati.length > 0) {
      r.scontiApplicati = r.scontiApplicati.filter(function (s) {
        return s.id !== scontoId;
      });
      if (r.scontiApplicati.length === 0) {
        r.espanso = false;
        r.sconto = 0;
        r.nomeSconto = "";
      } else {
        aggiornaScontiRiga(r);
      }
    }
  });

  aggiornaCassa();
}

function selezionaRigaCassa(i) {
  indiceRigaSelezionata = i;
  aggiornaCassa();
}

function rimuoviCausaleGlobale(motivo) {
  carrello.forEach(function (r) {
    if (r.scontiApplicati) {
      r.scontiApplicati = r.scontiApplicati.filter(function (s) {
        return s.motivo !== motivo;
      });
      if (r.scontiApplicati.length === 0) {
        r.espanso = false;
      }
    }
  });
  aggiornaCassa();
}

function annullaCausaleSconto() {
  // 1. Riattiva completamente il background e rimuove l'opacità
  var tabelle = document.querySelectorAll(".view-causale-prezzo, #view-causale-prezzo, .ipos-causali-list");
  tabelle.forEach(function (el) {
    el.style.opacity = "1";
    el.style.pointerEvents = "auto";
  });

  // 2. Nasconde eventuali tastierini a destra o box modali aperti
  var tastierino = document.getElementById("modifica-causale-box");
  if (tastierino) tastierino.style.display = "none";

  var popupPrezzo = document.getElementById("popup-prezzo");
  if (popupPrezzo) popupPrezzo.style.display = "none";

  // 3. Ritorna forzatamente alla schermata principale della cassa
  if (typeof showView === 'function') {
    showView('view-cassa');
  }
  if (typeof aggiornaCassa === 'function') {
    aggiornaCassa();
  }
}


// =========================================================
// GESTIONE MENU FUNZIONI E VENDITE SCONTRINI (PULITO E UNIFICATO)
// =========================================================

// Scontrino demo iniziale per permettere agli utenti esterni di testare subito il reso
var scontriniDefaultDemo = [
  {
    id: 1,
    data: getDataOraCorrente ? getDataOraCorrente().soloData + " 09:15:22" : "03/11/2026 09:15:22",
    totale: 74.98,
    sconto: 0,
    cassiere: "admin",
    cassa: "99",
    articoli: [
      { codice: "240467/BLU/M", descrizione: "ABITO GIOV.", qta: 1, qtaResa: "", prezzo: 39.99, cassiere: "admin", fattura: "" },
      { codice: "240468/BLU/L", descrizione: "ABITO GIOV.", qta: 1, qtaResa: "", prezzo: 34.99, cassiere: "admin", fattura: "" }
    ]
  }
];

var scontriniStorici = JSON.parse(localStorage.getItem('ipos_scontrini_storici') || 'null');
if (!Array.isArray(scontriniStorici) || scontriniStorici.length === 0) {
  scontriniStorici = scontriniDefaultDemo;
}

// Calcola sempre il progressivo in modo pulito basandosi sul numero di scontrino più alto (o parte da 1)
var progressivoScontrino = scontriniStorici.reduce(function (max, s) {
  return Math.max(max, Number(s.id) || 0);
}, 0) + 1;

var scontrinoCorrenteSelezionato = null;

function salvaScontriniStoriciStorage() {
  try {
    localStorage.setItem('ipos_scontrini_storici', JSON.stringify(scontriniStorici));
    localStorage.setItem('ipos_progressivo_scontrino', String(progressivoScontrino));
  } catch (e) {
    console.error("Errore salvataggio storico scontrini:", e);
  }
}

// Formattazione data e ora corrente (es. "03/11/2026 09:35:12")
function getDataOraCorrente() {
  var d = new Date();
  var gg = String(d.getDate()).padStart(2, '0');
  var mm = String(d.getMonth() + 1).padStart(2, '0');
  var aaaa = d.getFullYear();
  var hh = String(d.getHours()).padStart(2, '0');
  var min = String(d.getMinutes()).padStart(2, '0');
  var ss = String(d.getSeconds()).padStart(2, '0');
  return {
    completa: gg + '/' + mm + '/' + aaaa + ' ' + hh + ':' + min + ':' + ss,
    soloData: gg + '/' + mm + '/' + aaaa
  };
}

// Registra la vendita reale leggendo direttamente l'array globale `carrello`
function getOperatoreEStoreCorrente() {
  var operatore = "admin";
  var storeHeader = "PUNTO VENDITA - CASSA 99";
  try {
    var cliente = JSON.parse(localStorage.getItem("ipos_cliente_registrato") || "null");
    if (cliente) {
      if (cliente.nomeCompleto) operatore = cliente.nomeCompleto;
      if (cliente.azienda) storeHeader = cliente.azienda.toUpperCase();
    }
  } catch (e) { }
  return { operatore: operatore, storeHeader: storeHeader };
}

function registraScontrinoVenduto() {
  if (!Array.isArray(carrello) || carrello.length === 0) return;

  var totaleScontrino = 0;
  var scontoTotaleEuro = 0;

  var articoliSalvati = carrello.map(function (riga) {
    normalizzaScontiRiga(riga);
    var qta = Number(riga.qta) || 1;
    var prezzoUnitario = Number(riga.prezzo) || 0;
    var lordoRiga = arrotondaEuro(prezzoUnitario * qta);
    var nettoRiga = aggiornaScontiRiga(riga);
    var scontoEuroRiga = arrotondaEuro(lordoRiga - nettoRiga);

    totaleScontrino = arrotondaEuro(totaleScontrino + nettoRiga);
    scontoTotaleEuro = arrotondaEuro(scontoTotaleEuro + scontoEuroRiga);

    return {
      codice: riga.prodotto || 'ART001',
      descrizione: riga.descrizione || 'PRODOTTO',
      qta: qta,
      qtaResa: '',
      prezzo: nettoRiga,
      cassiere: riga.commessa || 'admin',
      fattura: ''
    };
  });

  var dataOra = getDataOraCorrente();
  var info = getOperatoreEStoreCorrente();

  scontriniStorici.unshift({
    id: progressivoScontrino++,
    data: dataOra.completa,
    totale: totaleScontrino,
    sconto: scontoTotaleEuro,
    cassiere: info.operatore,
    cassa: '99',
    chiusoInFiscale: false,
    pagamenti: JSON.parse(JSON.stringify(pagamenti || [])),
    articoli: articoliSalvati
  });

  salvaScontriniStoriciStorage();
}

// Attiva il pulsante "Funzioni" nella sidebar
function attivaPulsanteFunzioni() {
  var btnFunzioni = document.querySelector('#view-cassa .ipos-btn-funzioni');
  if (btnFunzioni) {
    btnFunzioni.removeAttribute('onclick');
    btnFunzioni.style.cursor = 'pointer';
    btnFunzioni.onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      apriMenuFunzioni();
    };
  }
}

function apriMenuFunzioni() {
  var sidebarCenter = document.querySelector('#view-cassa .ipos-sidebar-center');
  if (!sidebarCenter) return;

  if (!sidebarCenter.dataset.originalHtml) {
    sidebarCenter.dataset.originalHtml = sidebarCenter.innerHTML;
  }

  var btnUscita = document.querySelector('#view-cassa .ipos-sidebar .ipos-btn-uscita span');
  if (btnUscita) btnUscita.textContent = "Menu";

  sidebarCenter.innerHTML = `
    <!-- Venduto -->
    <button onclick="apriSottomenuVenduto()" style="width: 100%; height: 64px; background: linear-gradient(155deg, #6e9124 0%, #547319 52%, #32441b 100%); border: 1px solid #526e1a; color: #fff; border: 1px solid #166534; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 8px; margin-bottom: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <span style="font-size: 11px; font-weight: bold; text-align: left; width: 100%;">Venduto</span>
      <div style="display: flex; justify-content: flex-start; width: 100%;">
        <svg width="34" height="22" viewBox="0 0 28 18" fill="none"><rect x="1" y="1" width="18" height="16" rx="2" stroke="#fff" stroke-width="2"/><circle cx="10" cy="9" r="3" stroke="#fff" stroke-width="2"/><path d="M21 9h6m0 0l-3-3m3 3l-3 3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
    </button>

    <!-- Sospendi Scontrino e Ripristina affiancati -->
    <div class="ipos-row-2btns" style="margin-bottom: 4px; display: flex; gap: 4px;">
      <button onclick="funzioneNonDisponibile()" style="flex: 1; height: 64px; background: linear-gradient(155deg, #4b78b8 0%, #385c8c 55%, #2c4352 100%); color: #fff; border: 1px solid #1e40af; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <span style="font-size: 9px; font-weight: bold; text-align: left; line-height: 1.0; width: 100%;">Sospendi Scontrino</span>
        <div style="display: flex; justify-content: flex-start; width: 100%;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8"><path d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
        </div>
      </button>
      <button onclick="funzioneNonDisponibile()" style="flex: 1; height: 64px; background: linear-gradient(155deg, #4b78b8 0%, #385c8c 55%, #2c4352 100%); color: #fff; border: 1px solid #1e40af; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <span style="font-size: 9px; font-weight: bold; text-align: left; line-height: 1.0; width: 100%;">Ripristina</span>
        <div style="display: flex; justify-content: flex-start; width: 100%;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8"><path d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
        </div>
      </button>
    </div>

    <!-- Lista Ordini -->
    <button onclick="funzioneNonDisponibile()" style="width: 100%; height: 64px; background: linear-gradient(155deg, #cf4c0e 0%, #943710 55%, #3b302b 100%); color: #fff; border: 1px solid #9a3412; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 8px; margin-bottom: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <span style="font-size: 11px; font-weight: bold; text-align: left; width: 100%;">Lista Ordini</span>
      <div style="display: flex; justify-content: flex-start; width: 100%;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
      </div>
    </button>

    <!-- Ordini Cliente -->
    <button onclick="funzioneNonDisponibile()" style="width: 100%; height: 64px; background: linear-gradient(180deg, #f97316 0%, #c2410c 100%); color: #fff; border: 1px solid #9a3412; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 8px; margin-bottom: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <span style="font-size: 11px; font-weight: bold; text-align: left; width: 100%;">Ordini Cliente</span>
      <div style="display: flex; justify-content: flex-start; width: 100%;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>
      </div>
    </button>

    <!-- Contenuto Prodotti e Vendite Perse affiancati -->
    <div class="ipos-row-2btns" style="display: flex; gap: 4px;">
      <button onclick="funzioneNonDisponibile()" style="flex: 1; height: 64px; background: linear-gradient(155deg, #6e9124 0%, #547319 52%, #32441b 100%); color: #fff; border: 1px solid #166534; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <span style="font-size: 8px; font-weight: bold; text-align: left; line-height: 1.0; width: 100%;">Contenuto Prodotti</span>
        <div style="display: flex; justify-content: flex-start; width: 100%;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>
        </div>
      </button>
      <button onclick="funzioneNonDisponibile()" style="flex: 1; height: 64px; background: linear-gradient(155deg, #3fb09c 0%, #5bb5a5 52%, #dceae7 100%); color: #fff; border: 1px solid #166534; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <span style="font-size: 8px; font-weight: bold; text-align: left; line-height: 1.0; width: 100%;">Vendite Perse</span>
        <div style="display: flex; justify-content: flex-start; width: 100%;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
        </div>
      </button>
    </div>
  `;
}

function apriSottomenuVenduto() {
  var sidebarCenter = document.querySelector('#view-cassa .ipos-sidebar-center');
  if (!sidebarCenter) return;

  if (!sidebarCenter.dataset.originalHtml) {
    sidebarCenter.dataset.originalHtml = sidebarCenter.innerHTML;
  }

  var btnUscita = document.querySelector('#view-cassa .ipos-sidebar .ipos-btn-uscita span');
  if (btnUscita) btnUscita.textContent = "Funzioni";

  sidebarCenter.innerHTML = `
    <!-- Vendite scontrini -->
    <button onclick="mostraVenditeScontrini()" style="width: 100%; height: 64px; background: linear-gradient(180deg, #0EA5E9 0%, #15803d 100%); color: #fff; border: 1px solid #166534; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 8px; margin-bottom: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <span style="font-size: 11px; font-weight: bold; text-align: left; width: 100%;">Vendite scontrini</span>
      <div style="display: flex; justify-content: flex-start; width: 100%;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8m8 4H8m2-8H8"/></svg>
      </div>
    </button>

    <!-- Vendite giornaliere per prodotto -->
    <button onclick="funzioneNonDisponibile()" style="width: 100%; height: 64px; background: linear-gradient(180deg, #0EA5E9 0%, #15803d 100%); color: #fff; border: 1px solid #166534; border-radius: 4px; position: relative; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; padding: 5px 8px; margin-bottom: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <span style="font-size: 10px; font-weight: bold; text-align: left; line-height: 1.1; width: 100%;">Vendite giornaliere per prodotto</span>
      <div style="display: flex; justify-content: flex-start; width: 100%;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 12l3 3 7-7"/></svg>
      </div>
    </button>
  `;
}

function tornaCassaDaFunzioni() {
  var sidebarCenter = document.querySelector('#view-cassa .ipos-sidebar-center');
  var btnUscita = document.querySelector('#view-cassa .ipos-sidebar .ipos-btn-uscita span');
  if (btnUscita) btnUscita.textContent = "Uscita";

  if (sidebarCenter && sidebarCenter.dataset.originalHtml) {
    sidebarCenter.innerHTML = sidebarCenter.dataset.originalHtml;
    uniformaSidebarOriginali();
    collegaBottoniNonDisponibili();
    attivaPulsanteFunzioni();
    attivaPulsanteFinanziario();
  }
}

function tornaCassaDaPagamento() {
  // Controlla se ci sono pagamenti inseriti o se la lista pagamenti non è vuota
  if (Array.isArray(pagamenti) && pagamenti.length > 0) {
    if (typeof mostraModalIpos === 'function') {
      mostraModalIpos("Cancella tutti i pagamenti per tornare alla schermata della vendita!", "error", false, null);
    } else {
      alert("Cancella tutti i pagamenti per tornare alla schermata della vendita!");
    }
    return; // Blocca il ritorno in cassa
  }

  // Se non ci sono pagamenti pendenti, torna regolarmente in cassa
  showView('view-cassa');
}

// Visualizzazione della tabella degli scontrini reali
function mostraVenditeScontrini() {
  showView('view-vendite-scontrini');

  var inputData = document.querySelector('#view-vendite-scontrini input[type="text"]');
  if (inputData) {
    inputData.value = getDataOraCorrente().soloData;
  }

  var tbody = document.getElementById('tabella-scontrini-body');
  if (!tbody) return;

  if (scontriniStorici.length === 0) {
    tbody.innerHTML = `
      <tr style="background:#eef2f6; border-bottom:1px solid #cbd5e1; color:#475569;">
        <td colspan="8" style="padding:5px 8px; font-weight:bold;">▾ Cassa: 99</td>
      </tr>
    `;
    return;
  }

  var html = `
    <tr style="background:#eef2f6; border-bottom:1px solid #cbd5e1; color:#475569;">
      <td colspan="8" style="padding:5px 8px; font-weight:bold;">▾ Cassa: 99</td>
    </tr>
  `;

  scontriniStorici.forEach(function (s) {
    var totFormatted = num(Number(s.totale) || 0);
    var scontoFormatted = num(Number(s.sconto) || 0);

    html += `
      <tr onclick="apriDettaglioScontrino(${s.id})" style="cursor:pointer; border-bottom:1px solid #e2e8f0; background:#fff; height:32px;" onmouseover="this.style.background='#e0f2fe'" onmouseout="this.style.background='#fff'">
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${s.id}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;">${s.data}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${totFormatted} €</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${scontoFormatted} €</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;">${s.cassiere || 'admin'}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;"></td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;"></td>
        <td style="padding:6px 8px;"></td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

// Apertura del dettaglio di uno scontrino specifico
function apriDettaglioScontrino(idScontrino) {
  var scontrino = scontriniStorici.find(function (s) { return s.id === idScontrino; });
  if (!scontrino) return;

  scontrinoCorrenteSelezionato = scontrino;
  showView('view-dettaglio-scontrino');

  // Aggiorna istantaneamente la barra dei bottoni in basso
  aggiornaBarraBottoniReso(scontrino);

  var soloData = (scontrino.data || getDataOraCorrente().soloData).split(' ')[0];
  var elTitolo = document.getElementById('titolo-scontrino-selezionato');
  if (elTitolo) {
    elTitolo.textContent = 'Scontrino ' + scontrino.id + ' - ' + soloData;
  }

  var chkAll = document.getElementById('chk-all-scontrino');
  if (chkAll) {
    chkAll.checked = false;
    chkAll.indeterminate = false;
  }

  var tbody = document.getElementById('tabella-articoli-scontrino-body');
  if (!tbody) return;

  var articoli = scontrino.articoli || [];
  var html = '';

  articoli.forEach(function (art, idx) {
    var prezzoFmt = num(Number(art.prezzo) || 0);
    var qtaResaVal = (art.qtaResa !== undefined && art.qtaResa !== null && art.qtaResa !== '' && art.qtaResa !== 0) ? art.qtaResa : '';
    var operatore = art.cassiere || scontrino.cassiere || 'admin';
    var descrizioneArt = art.descrizione || art.desc || '';

    html += `
      <tr id="riga-art-scontrino-${idx}" onclick="toggleRigaArticoloScontrino(${idx}, event)" style="cursor:pointer; border-bottom:1px solid #e2e8f0; background:#fff; color:#1e293b; height:36px;">
        <td style="padding:4px; border-right:1px solid #e2e8f0; text-align:center;">
          <input type="checkbox" class="chk-art-scontrino" data-idx="${idx}" onclick="aggiornaStileRigaScontrino(${idx}); event.stopPropagation();" style="cursor:pointer;">
        </td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;">${escapeHtml(art.codice || '')}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;">${escapeHtml(descrizioneArt)}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${art.qta || 1}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${qtaResaVal}</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0; text-align:right;">${prezzoFmt} €</td>
        <td style="padding:6px 8px; border-right:1px solid #e2e8f0;">${escapeHtml(art.fattura || '')}</td>
        <td style="padding:6px 8px;">${escapeHtml(operatore)}</td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

function toggleRigaArticoloScontrino(idx, event) {
  var chk = document.querySelector('.chk-art-scontrino[data-idx="' + idx + '"]');
  if (!chk) return;
  if (event && event.target !== chk) {
    chk.checked = !chk.checked;
  }
  aggiornaStileRigaScontrino(idx);
}

function aggiornaStileRigaScontrino(idx) {
  var chk = document.querySelector('.chk-art-scontrino[data-idx="' + idx + '"]');
  var tr = document.getElementById('riga-art-scontrino-' + idx);
  if (!chk || !tr) return;

  if (chk.checked) {
    tr.style.background = '#ff0000';
    tr.style.color = '#000000';
  } else {
    tr.style.background = '#ffffff';
    tr.style.color = '#1e293b';
  }

  var tuttiChk = document.querySelectorAll('.chk-art-scontrino');
  var selezionati = document.querySelectorAll('.chk-art-scontrino:checked');
  var chkAll = document.getElementById('chk-all-scontrino');
  if (chkAll) {
    if (selezionati.length === 0) {
      chkAll.checked = false;
      chkAll.indeterminate = false;
    } else if (selezionati.length === tuttiChk.length) {
      chkAll.checked = true;
      chkAll.indeterminate = false;
    } else {
      chkAll.checked = false;
      chkAll.indeterminate = true;
    }
  }
}

function toggleTuttiArticoliScontrino(masterChk) {
  var tuttiChk = document.querySelectorAll('.chk-art-scontrino');
  tuttiChk.forEach(function (chk) {
    chk.checked = masterChk.checked;
    var idx = chk.getAttribute('data-idx');
    var tr = document.getElementById('riga-art-scontrino-' + idx);
    if (tr) {
      tr.style.background = chk.checked ? '#ff0000' : '#ffffff';
      tr.style.color = chk.checked ? '#000000' : '#1e293b';
    }
  });
}

function selezionaTuttiArticoliUI() {
  var chkAll = document.getElementById('chk-all-scontrino');
  if (!chkAll) return;
  chkAll.checked = !chkAll.checked;
  chkAll.indeterminate = false;
  toggleTuttiArticoliScontrino(chkAll);
}

var articoliSelezionatiPerReso = [];

function azioneRendiSelezione() {
  var selezionati = document.querySelectorAll('.chk-art-scontrino:checked');
  if (selezionati.length === 0) {
    mostraModalIpos("Seleziona almeno un articolo per effettuare il reso.", "error", false, null);
    return;
  }

  // Verifica se tra gli articoli selezionati ce n'è uno che è già stato restituito in precedenza
  var giaReso = false;
  var codiceArticoloReso = "";

  selezionati.forEach(function (chk) {
    var idx = parseInt(chk.getAttribute('data-idx'), 10);
    if (scontrinoCorrenteSelezionato && scontrinoCorrenteSelezionato.articoli && scontrinoCorrenteSelezionato.articoli[idx]) {
      var art = scontrinoCorrenteSelezionato.articoli[idx];
      // Controlla se qtaResa è già valorizzato (es. ha un numero o un valore diverso da vuoto)
      if (art.qtaResa !== undefined && art.qtaResa !== null && art.qtaResa !== '' && art.qtaResa !== 0) {
        giaReso = true;
        codiceArticoloReso = art.codice;
      }
    }
  });

  if (giaReso) {
    mostraModalIpos("Prodotto " + codiceArticoloReso + " già restituito!", "error", false, null);
    return; // Blocca il flusso del reso
  }

  // Salva temporaneamente gli indici degli articoli spuntati e procede alla scelta del motivo
  articoliSelezionatiPerReso = [];
  selezionati.forEach(function (chk) {
    var idx = parseInt(chk.getAttribute('data-idx'), 10);
    if (!isNaN(idx)) articoliSelezionatiPerReso.push(idx);
  });

  showView('view-motivo-reso');
}

function confermaMotivoReso(motivo) {
  if (scontrinoCorrenteSelezionato && Array.isArray(scontrinoCorrenteSelezionato.articoli)) {
    // Rimuoviamo eventuale flag errato dallo scontrino di vendita originale
    delete scontrinoCorrenteSelezionato.isReso;

    articoliSelezionatiPerReso.forEach(function (idx) {
      var art = scontrinoCorrenteSelezionato.articoli[idx];
      if (art) {
        art.qtaResa = -(art.qta || 1);

        var descPura = art.descrizione || art.desc || '';
        descPura = descPura.replace(/^RESO\s*\([^)]+\):\s*/i, '');

        if (typeof carrello !== 'undefined' && Array.isArray(carrello)) {
          carrello.push({
            prodotto: art.codice,
            descrizione: descPura,
            qta: -Math.abs(art.qta || 1),
            prezzo: art.prezzo,
            iva: 22,
            sconto: 0,
            scontiApplicati: [],
            commessa: '',
            isReso: true,
            operatoreReso: art.cassiere || 'admin'
          });
        }
      }
    });
    salvaScontriniStoriciStorage();
  }

  if (typeof aggiornaCassa === 'function') aggiornaCassa();

  showView('view-cassa');
  if (typeof tornaCassaDaFunzioni === 'function') {
    tornaCassaDaFunzioni();
  } else {
    uniformaSidebarOriginali();
  }
}

function azioneScontrino(tipoAzione) {
  var selezionati = document.querySelectorAll('.chk-art-scontrino:checked');
  if (selezionati.length === 0) {
    mostraModalIpos("Seleziona almeno un articolo per effettuare l'operazione di " + tipoAzione + ".", "error", false, null);
    return;
  }
  mostraModalIpos("Operazione '" + tipoAzione + "' eseguita con successo per gli articoli selezionati.", "error", false, null);
}

// Inizializza il tasto Funzioni e il pulsante Uscita/Menu/Funzioni all'avvio
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    attivaPulsanteFunzioni();
    var btnUscitaTop = document.querySelector('#view-cassa .ipos-btn-uscita');
    if (btnUscitaTop) {
      btnUscitaTop.onclick = function (e) {
        e.preventDefault();
        var spanTesto = btnUscitaTop.querySelector('span');
        var testoCorrente = spanTesto ? spanTesto.textContent.trim() : "";

        if (testoCorrente === "Funzioni") {
          apriMenuFunzioni();
          return;
        }
        if (testoCorrente === "Menu") {
          tornaCassaDaFunzioni();
          return;
        }
        location.reload();
      };
    }
  }, 500);
});

function svuotaStoricoScontrini() {
  scontriniStorici = [];
  progressivoScontrino = 1;
  localStorage.removeItem('ipos_scontrini_storici');
  localStorage.removeItem('ipos_progressivo_scontrino');
  mostraVenditeScontrini();
}


function aggiornaBarraBottoniReso(scontrino) {
  var view = document.getElementById('view-dettaglio-scontrino');
  if (!view) return;

  // Trova i bottoni sia tramite ID, sia tramite attributo onclick, sia tramite il testo interno
  var btnRendi = document.getElementById('btn-rendi-selezione') ||
    view.querySelector('button[onclick*="azioneRendiSelezione"]');
  var btnSelezionaTutto = document.getElementById('btn-seleziona-tutto') ||
    view.querySelector('button[onclick*="selezionaTuttiArticoliUI"]');
  var btnFattura = view.querySelector('button[onclick*="Fattura"], button[onclick*="Nota di Credito"]');

  // Fallback extra sul testo dei bottoni nel caso gli onclick siano diversi
  if (!btnRendi || !btnSelezionaTutto) {
    view.querySelectorAll('button').forEach(function (b) {
      var txt = (b.textContent || '').toLowerCase();
      if (txt.indexOf('rendi selezione') !== -1) btnRendi = b;
      if (txt.indexOf('seleziona tutto') !== -1) btnSelezionaTutto = b;
    });
  }

  // Uno scontrino è un DOCUMENTO DI RESO solo se ha totale negativo o righe con Quantità negativa (es. -1)
  var eScontrinoDiReso = scontrino && (
    Number(scontrino.totale) < 0 ||
    (Array.isArray(scontrino.articoli) && scontrino.articoli.some(function (art) {
      return Number(art.qta) < 0;
    }))
  );

  if (eScontrinoDiReso) {
    // SCONTRINO DI RESO (es. Scontrino 10 con Quantità -1): nasconde i 2 bottoni
    if (btnRendi) btnRendi.style.setProperty('display', 'none', 'important');
    if (btnSelezionaTutto) btnSelezionaTutto.style.setProperty('display', 'none', 'important');

    if (btnFattura) {
      btnFattura.setAttribute('onclick', "azioneScontrino('Nota di Credito')");
      var spans = btnFattura.querySelectorAll('span');
      if (spans.length > 1) spans[1].textContent = 'Nota di Credito';
    }
  } else {
    // SCONTRINO DI VENDITA NORMALE (es. Scontrino 9 con Quantità 1): mostra i 2 bottoni
    if (btnRendi) btnRendi.style.setProperty('display', 'flex', 'important');
    if (btnSelezionaTutto) btnSelezionaTutto.style.setProperty('display', 'flex', 'important');

    if (btnFattura) {
      btnFattura.setAttribute('onclick', "azioneScontrino('Fattura')");
      var spans = btnFattura.querySelectorAll('span');
      if (spans.length > 1) spans[1].textContent = 'Fattura';
    }
  }
}


function generaCodiceLoyalty() {
  return "Loyalty 983000" + Math.floor(1000000 + Math.random() * 9000000);
}

function salvaClienteAttivoSessione(nome, cognome, azienda, email, telefono) {
  var emailNorm = (email || "").trim().toLowerCase();

  // Recuperiamo una rubrica locale per non perdere Nome e Cognome tra Registrazione e Login
  var rubrica = {};
  try {
    rubrica = JSON.parse(localStorage.getItem('ipos_rubrica_utenti') || '{}');
  } catch (e) {
    rubrica = {};
  }

  var precedente = (emailNorm && rubrica[emailNorm]) ? rubrica[emailNorm] : {};

  var nomeReale = (nome || precedente.nome || "").trim();
  var cognomeReale = (cognome || precedente.cognome || "").trim();
  var aziendaReale = (azienda || precedente.azienda || "").trim();
  var telefonoReale = (telefono || precedente.telefono || "").trim();

  var nomeCompleto = (nomeReale + " " + cognomeReale).trim();

  // Fallback: se un vecchio utente fa login senza essersi registrato su questo browser
  if (!nomeCompleto && emailNorm) {
    var parteEmail = emailNorm.split('@')[0].replace(/[._-]/g, ' ');
    nomeCompleto = parteEmail;
  }
  nomeCompleto = nomeCompleto.toUpperCase();

  // Se aveva la vecchia tessera FID- o conteneva il nome del cliente di test, genera il formato pulito
  var tesseraValida = precedente.tessera;
  if (!tesseraValida || tesseraValida.indexOf("FID-") === 0 || tesseraValida.toLowerCase().indexOf("facit") !== -1) {
    tesseraValida = generaCodiceLoyalty();
  }

  // Parte da 0 punti (azzera i vecchi 450 punti fittizi se proveniva dalla vecchia versione)
  var puntiIniziali = (precedente.punti !== undefined && precedente.tessera && precedente.tessera.indexOf("FID-") === -1)
    ? Number(precedente.punti)
    : 0;

  var datiCliente = {
    nome: nomeReale,
    cognome: cognomeReale,
    nomeCompleto: nomeCompleto,
    azienda: aziendaReale,
    email: emailNorm,
    telefono: telefonoReale,
    tessera: tesseraValida,
    punti: puntiIniziali
  };

  if (emailNorm) {
    rubrica[emailNorm] = datiCliente;
    localStorage.setItem('ipos_rubrica_utenti', JSON.stringify(rubrica));
  }

  localStorage.setItem('ipos_cliente_registrato', JSON.stringify(datiCliente));
  sincronizzaClienteConPos(datiCliente);
}

// Calcola i punti generati dal carrello attuale (es. 14,99 € -> 14 punti)
function calcolaPuntiAccumuloCarrello() {
  var tot = (typeof totaleCarrello === "function") ? totaleCarrello() : 0;
  if (tot > 0) {
    return Math.floor(tot + 1e-6);
  } else if (tot < 0) {
    return -Math.floor(Math.abs(tot) + 1e-6);
  }
  return 0;
}

// Somma i punti di "Accumulo" nel saldo "Punti" quando si chiude lo scontrino
function accreditaPuntiLoyaltyVendita() {
  var clienteSalvato = localStorage.getItem('ipos_cliente_registrato');
  if (!clienteSalvato) return;

  try {
    var cliente = JSON.parse(clienteSalvato);
    if (!cliente || !cliente.nomeCompleto) return;

    var puntiMaturati = calcolaPuntiAccumuloCarrello();
    if (puntiMaturati === 0) return;

    cliente.punti = Math.max(0, (Number(cliente.punti) || 0) + puntiMaturati);
    localStorage.setItem('ipos_cliente_registrato', JSON.stringify(cliente));

    if (cliente.email) {
      var rubrica = JSON.parse(localStorage.getItem('ipos_rubrica_utenti') || '{}');
      if (rubrica[cliente.email]) {
        rubrica[cliente.email].punti = cliente.punti;
        localStorage.setItem('ipos_rubrica_utenti', JSON.stringify(rubrica));
      }
    }
  } catch (e) { }
}

// Scrive Nome, Tessera Loyalty, Saldo Punti e Accumulo nei 4 box in basso a sinistra nella cassa
function sincronizzaClienteConPos(cliente) {
  if (!cliente) {
    try {
      cliente = JSON.parse(localStorage.getItem('ipos_cliente_registrato') || 'null');
    } catch (e) {
      cliente = null;
    }
  }
  if (!cliente) return;

  // Pulizia automatica se in memoria c'erano ancora "FID-..." o i 450 punti fissi
  if (cliente.tessera && (cliente.tessera.indexOf("FID-") === 0 || cliente.tessera.toLowerCase().indexOf("facit") !== -1)) {
    cliente.tessera = generaCodiceLoyalty();
    cliente.nomeCompleto = (cliente.nomeCompleto || "").toUpperCase();
    if (cliente.punti === 450) cliente.punti = 0;
    localStorage.setItem('ipos_cliente_registrato', JSON.stringify(cliente));
    if (cliente.email) {
      try {
        var rubrica = JSON.parse(localStorage.getItem('ipos_rubrica_utenti') || '{}');
        if (rubrica[cliente.email]) {
          rubrica[cliente.email] = cliente;
          localStorage.setItem('ipos_rubrica_utenti', JSON.stringify(rubrica));
        }
      } catch (e) { }
    }
  }

  var testoCliente = (cliente.nomeCompleto || "").toUpperCase();
  var tessera = cliente.tessera || "";
  var punti = testoCliente ? String(Number(cliente.punti) || 0) : "";
  var accumulo = testoCliente ? String(calcolaPuntiAccumuloCarrello()) : "";

  function scriviNelBox(el, valore, allineaDestra) {
    if (!el) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.value = valore;
      el.style.textAlign = allineaDestra ? "right" : "left";
    } else {
      el.textContent = valore;
      el.style.display = "flex";
      el.style.alignItems = "center";
      el.style.justifyContent = allineaDestra ? "flex-end" : "flex-start";
    }
    el.style.color = "#0f172a";
    el.style.fontWeight = "700";
    el.style.fontSize = "11px";
    el.style.paddingLeft = "6px";
    el.style.paddingRight = "6px";
    el.style.overflow = "hidden";
    el.style.whiteSpace = "nowrap";
  }

  var viewCassa = document.getElementById("view-cassa") || document;

  // Popola le righe cliente (.ipos-pts-row) della cassa
  var righeCliente = viewCassa.querySelectorAll(".ipos-pts-row");
  if (righeCliente.length >= 2) {
    var boxNome = righeCliente[0].querySelector("input, .ipos-pts-val, div:nth-child(2)");
    scriviNelBox(boxNome, testoCliente, false);

    var boxTessera = righeCliente[1].querySelector("input, .ipos-pts-val, div:nth-child(2)");
    scriviNelBox(boxTessera, tessera, false);

    if (righeCliente[2]) {
      var boxPuntiRiga = righeCliente[2].querySelectorAll("input, div");
      if (boxPuntiRiga.length >= 2) scriviNelBox(boxPuntiRiga[1], punti, true);
    }
  }

  // Popola i box Punti (saldo) e Accumulo (punti dello scontrino corrente)
  var tuttiElementi = viewCassa.querySelectorAll("div, span, button");
  tuttiElementi.forEach(function (el) {
    var txt = (el.textContent || "").trim();
    if (txt === "Punti" && el.nextElementSibling) {
      scriviNelBox(el.nextElementSibling, punti, true);
    }
    if (txt === "Accumulo" && el.nextElementSibling) {
      scriviNelBox(el.nextElementSibling, accumulo, true);
    }
  });
}

// Ricarica automaticamente il cliente registrato quando si apre la pagina
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    sincronizzaClienteConPos();
  }, 400);
});

// =========================================================
// MODULO FINANZIARIO & CHIUSURA FISCALE
// =========================================================
var chiusureDefaultDemo = [
  { id: "c-1", giorno: "18/11/2026 16:21", isoDate: "2026-11-18", cassiere: "admin", apertura: 0, chiusuraCassa: 0, contante: 29.90, bancomat: 0, cartaCredito: 0, monete: [0, 0, 0, 0, 0, 0, 0], banconote: [0, 0, 0, 0, 0, 0], motivoDifferenza: "" },
  { id: "c-2", giorno: "18/11/2026 16:14", isoDate: "2026-11-18", cassiere: "admin", apertura: 0, chiusuraCassa: 0, contante: 29.90, bancomat: 0, cartaCredito: 0, monete: [0, 0, 0, 0, 0, 0, 0], banconote: [0, 0, 0, 0, 0, 0], motivoDifferenza: "" },
  { id: "c-3", giorno: "18/11/2026 16:09", isoDate: "2026-11-18", cassiere: "admin", apertura: 0, chiusuraCassa: 30.00, contante: 30.00, bancomat: 0, cartaCredito: 0, monete: [0, 0, 0, 0, 0, 0, 0], banconote: [0, 0, 0, 0, 0, 0], motivoDifferenza: "" },
  { id: "c-4", giorno: "12/11/2026 11:25", isoDate: "2026-11-12", cassiere: "admin", apertura: 0, chiusuraCassa: 12.90, contante: 12.90, bancomat: 0, cartaCredito: 0, monete: [1, 0, 1, 2, 0, 0, 0], banconote: [0, 0, 0, 0, 1, 0], motivoDifferenza: "" },
  { id: "c-5", giorno: "12/11/2026 11:18", isoDate: "2026-11-12", cassiere: "admin", apertura: 0, chiusuraCassa: 2511.67, contante: 2512.67, bancomat: 169.00, cartaCredito: 86.00, monete: [0, 0, 0, 0, 0, 0, 0], banconote: [0, 0, 0, 0, 0, 0], motivoDifferenza: "" }
];

// =========================================================
// MODULO FINANZIARIO & CHIUSURA FISCALE
// =========================================================
var chiusureFiscali = (function () {
  try {
    var salvate = JSON.parse(localStorage.getItem("ipos_chiusure_fiscali") || "[]");
    return Array.isArray(salvate) ? salvate : [];
  } catch (e) {
    return [];
  }
})();

var indiceChiusuraSelezionata = 0;
var chiusuraBozzaCorrente = null;
var modalitaNuovaChiusura = false;

function salvaChiusureStorage() {
  try {
    localStorage.setItem("ipos_chiusure_fiscali", JSON.stringify(chiusureFiscali));
  } catch (e) { }
}

function normalizzaDataIso(valore) {
  if (!valore) return "";
  var s = String(valore).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  var matchIt = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (matchIt) {
    var gg = String(matchIt[1]).padStart(2, "0");
    var mm = String(matchIt[2]).padStart(2, "0");
    var aaaa = matchIt[3];
    return aaaa + "-" + mm + "-" + gg;
  }
  return "";
}

function estraiIsoDaChiusura(c) {
  if (!c) return "";
  if (c.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(c.isoDate)) return c.isoDate;
  var parteData = String(c.giorno || "").split(" ")[0];
  return normalizzaDataIso(parteData);
}

function collegaEventiFiltroChiusure() {
  var elDal = $("chiusure-dal");
  var elA = $("chiusure-a");
  [elDal, elA].forEach(function (inp) {
    if (!inp || inp.dataset.boundFiltroDate === "1") return;
    inp.dataset.boundFiltroDate = "1";
    inp.addEventListener("change", caricaElencoChiusure);
    inp.addEventListener("keyup", function (e) {
      if (e.key === "Enter") caricaElencoChiusure();
    });
  });
}

function ripristinaSidebarCassa() {
  var sidebarCenter = document.querySelector("#view-cassa .ipos-sidebar-center");
  if (sidebarCenter && sidebarCenter.dataset.originalHtml) {
    sidebarCenter.innerHTML = sidebarCenter.dataset.originalHtml;
  }

  var btnUscita = document.querySelector("#view-cassa .ipos-sidebar .ipos-btn-uscita span");
  if (btnUscita && btnUscita.dataset.originalText) {
    btnUscita.textContent = btnUscita.dataset.originalText;
  }

  if (typeof uniformaSidebarOriginali === "function") uniformaSidebarOriginali();
  if (typeof collegaBottoniNonDisponibili === "function") collegaBottoniNonDisponibili();
  if (typeof attivaPulsanteFunzioni === "function") attivaPulsanteFunzioni();
  attivaPulsanteFinanziario();
}

function attivaPulsanteFinanziario() {
  var btnFin = document.querySelector("#view-cassa .ipos-btn-finanziario");
  if (!btnFin) return;
  btnFin.removeAttribute("onclick");
  btnFin.style.cursor = "pointer";
  btnFin.onclick = function (e) {
    e.preventDefault();
    e.stopPropagation();
    apriMenuFinanziario();
  };
}

function apriMenuFinanziario() {
  var sidebarCenter = document.querySelector("#view-cassa .ipos-sidebar-center");
  if (!sidebarCenter) return;

  if (!sidebarCenter.dataset.originalHtml) {
    sidebarCenter.dataset.originalHtml = sidebarCenter.innerHTML;
  }

  var btnUscita = document.querySelector("#view-cassa .ipos-sidebar .ipos-btn-uscita span");
  if (btnUscita) btnUscita.textContent = "Menu";

  sidebarCenter.innerHTML = `
    <button onclick="apriElencoChiusureFiscali()" style="width:100%; height:70px; background: linear-gradient(155deg, #6b8e23 0%, #55731a 48%, #35471c 100%); color:#fff; border: 1px solid #4d6619; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 8px; margin-bottom:4px; font-weight:bold; box-sizing:border-box;">
      <span style="font-size:11px; text-align:left;">Chiusura fiscale</span>
      <span style="display:flex; justify-content:flex-start; align-items:center;">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="7.5" cy="15.5" r="4.5"/>
          <path d="M10.7 12.3L20 3"/>
          <path d="M17 6l3 3"/>
          <path d="M14.5 8.5l2.5 2.5"/>
        </svg>
      </span>
    </button>
    <div style="display:flex; gap:4px; margin-bottom:4px;">
      <button onclick="funzioneNonDisponibile(event)" style="flex:1; height:68px; background: linear-gradient(155deg, #e01b1b 0%, #a81515 52%, #4a2323 100%); color:#fff; border: 1px solid #991b1b; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:5px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Prelievo dal cassetto</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="6" width="14" height="11" rx="1.5"/>
            <circle cx="9" cy="11.5" r="1.8"/>
            <path d="M18 12h4"/>
            <path d="M20 9.5l2.5 2.5-2.5 2.5"/>
          </svg>
        </span>
      </button>
      <button onclick="funzioneNonDisponibile(event)" style="flex:1; height:68px; background: linear-gradient(155deg, #5d9c52 0%, #3d7a36 55%, #465c44 100%); color:#fff; border: 1px solid #3c6e37; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:5px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Versamento nel cassetto</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="8" y="6" width="14" height="11" rx="1.5"/>
            <circle cx="15" cy="11.5" r="1.8"/>
            <path d="M2 12h4"/>
            <path d="M4 9.5L6.5 12 4 14.5"/>
          </svg>
        </span>
      </button>
    </div>
    <div style="display:flex; gap:4px; margin-bottom:4px;">
      <button onclick="funzioneNonDisponibile(event)" style="flex:1; height:68px; background: linear-gradient(155deg, #c84b11 0%, #8f3612 55%, #3d332d 100%); color:#fff; border: 1px solid #8c3714; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:5px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Saldo Gift Card</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2"/>
            <line x1="2" y1="10" x2="22" y2="10"/>
            <line x1="6" y1="15" x2="11" y2="15"/>
          </svg>
        </span>
      </button>
      <button onclick="funzioneNonDisponibile(event)" style="flex:1; height:68px; background: linear-gradient(155deg, #4b77be 0%, #32568c 55%, #2b4554 100%); color:#fff; border: 1px solid #355887; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:5px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Cambia Buono</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7z"/>
            <path d="M9 12h6"/>
            <path d="M13 10l2 2-2 2"/>
          </svg>
        </span>
      </button>
    </div>
    <button onclick="funzioneNonDisponibile(event)" style="width:calc(50% - 2px); height:68px; background: linear-gradient(155deg, #4a7ec2 0%, #345c8a 55%, #2e4857 100%); color:#fff; border: 1px solid #365887; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:5px 6px; font-weight:bold; box-sizing:border-box;">
      <span style="font-size:9px; text-align:left; line-height:1.1;">Movimento Denaro</span>
      <span style="display:flex; justify-content:flex-start; align-items:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="7" width="16" height="11" rx="1.5"/>
          <circle cx="11" cy="12.5" r="1.8"/>
          <path d="M7 4h13a1.5 1.5 0 0 1 1.5 1.5V14"/>
        </svg>
      </span>
    </button>
  `;
}

function apriElencoChiusureFiscali() {
  collegaEventiFiltroChiusure();
  var oggiIso = new Date().toISOString().slice(0, 10);
  var elDal = $("chiusure-dal");
  var elA = $("chiusure-a");

  if (elDal && !elDal.value) {
    elDal.value = elDal.type === "date" ? oggiIso : oggiIso.split("-").reverse().join("/");
  }
  if (elA && !elA.value) {
    elA.value = elA.type === "date" ? oggiIso : oggiIso.split("-").reverse().join("/");
  }

  caricaElencoChiusure();
  if (typeof allineaSidebarChiusureFiscali === "function") {
    allineaSidebarChiusureFiscali();
  }
  showView("view-chiusure-fiscali");
}

function caricaElencoChiusure() {
  collegaEventiFiltroChiusure();
  var tbody = $("tabella-chiusure-body");
  if (!tbody) return;

  var dalIso = normalizzaDataIso($("chiusure-dal") ? $("chiusure-dal").value : "");
  var aIso = normalizzaDataIso($("chiusure-a") ? $("chiusure-a").value : "");

  var filtrati = chiusureFiscali.filter(function (c) {
    var isoChiusura = estraiIsoDaChiusura(c);
    if (!isoChiusura) return true;
    if (dalIso && isoChiusura < dalIso) return false;
    if (aIso && isoChiusura > aIso) return false;
    return true;
  });

  if (!filtrati.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="padding:14px; text-align:center; color:#64748b;">Nessuna chiusura registrata per il periodo selezionato.</td></tr>';
    return;
  }

  if (indiceChiusuraSelezionata >= chiusureFiscali.length) {
    indiceChiusuraSelezionata = 0;
  }

  tbody.innerHTML = filtrati.map(function (c) {
    var realIdx = chiusureFiscali.indexOf(c);
    var isSel = realIdx === indiceChiusuraSelezionata;
    return '<tr onclick="selezionaRigaChiusura(' + realIdx + ')" ondblclick="apriDettaglioChiusura(' + realIdx + ')" style="cursor:pointer; border-bottom:1px solid #e2e8f0; background:' + (isSel ? '#dbeafe' : '#fff') + ';">' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0;">' + (isSel ? '▸ ' : '') + escapeHtml(c.giorno) + '</td>' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0;">' + escapeHtml(c.cassiere || 'admin') + '</td>' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0; text-align:right;">' + num(c.apertura || 0) + ' €</td>' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0; text-align:right;">' + num(c.chiusuraCassa || 0) + ' €</td>' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0; text-align:right;">' + num(c.contante || 0) + ' €</td>' +
      '<td style="padding:6px 10px; border-right:1px solid #e2e8f0; text-align:right;">' + num(c.bancomat || 0) + ' €</td>' +
      '<td style="padding:6px 10px; text-align:right;">' + num(c.cartaCredito || 0) + ' €</td>' +
      '</tr>';
  }).join("");
}

function selezionaRigaChiusura(idx) {
  indiceChiusuraSelezionata = idx;
  caricaElencoChiusure();
}

function apriChiusuraSelezionata() {
  if (!chiusureFiscali.length) return;
  apriDettaglioChiusura(indiceChiusuraSelezionata >= 0 ? indiceChiusuraSelezionata : 0);
}

function apriDettaglioChiusura(idx) {
  var chiusura = chiusureFiscali[idx];
  if (!chiusura) return;
  modalitaNuovaChiusura = false;
  chiusuraBozzaCorrente = JSON.parse(JSON.stringify(chiusura));
  renderFoglioChiusura(chiusuraBozzaCorrente, false);
  if ($("btn-salva-chiusura")) $("btn-salva-chiusura").style.display = "none";
  showView("view-dettaglio-chiusura");
}

function apriNuovaChiusuraFiscale() {
  var now = getDataOraCorrente();
  var info = getOperatoreEStoreCorrente();

  var scontriniOggi = (Array.isArray(scontriniStorici) ? scontriniStorici : []).filter(function (s) {
    return (s.data || "").indexOf(now.soloData) === 0 && !s.chiusoInFiscale;
  });

  if (!scontriniOggi.length) {
    if (typeof mostraModalIpos === "function") {
      mostraModalIpos("Nessuna vendita registrata da chiudere per la giornata odierna.", "error", false, null);
    }
    return;
  }

  var totVenduto = 0;
  var totContante = 0;
  var totBancomat = 0;
  var totCarta = 0;

  scontriniOggi.forEach(function (s) {
    var totS = Number(s.totale) || 0;
    totVenduto = arrotondaEuro(totVenduto + totS);

    if (Array.isArray(s.pagamenti) && s.pagamenti.length) {
      s.pagamenti.forEach(function (p) {
        var m = (p.metodo || "").toUpperCase();
        var imp = Number(p.importo) || 0;
        if (m.indexOf("CONTANT") !== -1) totContante = arrotondaEuro(totContante + imp);
        else if (m.indexOf("BANCOMAT") !== -1) totBancomat = arrotondaEuro(totBancomat + imp);
        else totCarta = arrotondaEuro(totCarta + imp);
      });
    } else {
      totContante = arrotondaEuro(totContante + totS);
    }
  });

  modalitaNuovaChiusura = true;
  chiusuraBozzaCorrente = {
    id: "c-" + Date.now(),
    giorno: now.completa,
    isoDate: new Date().toISOString().slice(0, 10),
    storeHeader: info.storeHeader,
    cassiere: info.operatore,
    apertura: 0,
    chiusuraCassa: totVenduto,
    contante: totContante,
    bancomat: totBancomat,
    cartaCredito: totCarta,
    scontriniIds: scontriniOggi.map(function (s) { return s.id; }),
    monete: [0, 0, 0, 0, 0, 0, 0],
    banconote: [0, 0, 0, 0, 0, 0],
    motivoDifferenza: ""
  };

  renderFoglioChiusura(chiusuraBozzaCorrente, true);
  if ($("btn-salva-chiusura")) $("btn-salva-chiusura").style.display = "inline-block";
  showView("view-dettaglio-chiusura");
}

function renderFoglioChiusura(c, editabile) {
  var wrap = $("chiusura-foglio-container");
  if (!wrap) return;

  var tagliMonete = [2, 1, 0.5, 0.2, 0.1, 0.05, 0.02];
  var etichetteMonete = ["2\u20AC", "1\u20AC", "0,50\u20AC", "0,20\u20AC", "0,10\u20AC", "0,05\u20AC", "0,02\u20AC"];
  var tagliBanconote = [200, 100, 50, 20, 10, 5];
  var etichetteBanconote = ["200\u20AC", "100\u20AC", "50\u20AC", "20\u20AC", "10\u20AC", "5\u20AC"];

  var monete = Array.isArray(c.monete) ? c.monete : [0, 0, 0, 0, 0, 0, 0];
  var banconote = Array.isArray(c.banconote) ? c.banconote : [0, 0, 0, 0, 0, 0];

  var totMonete = tagliMonete.reduce(function (acc, v, i) {
    return arrotondaEuro(acc + v * (Number(monete[i]) || 0));
  }, 0);
  var totBanconote = tagliBanconote.reduce(function (acc, v, i) {
    return arrotondaEuro(acc + v * (Number(banconote[i]) || 0));
  }, 0);

  var haConteggio = (totMonete + totBanconote) > 0 || !editabile;
  var nelCassetto = haConteggio ? arrotondaEuro(totMonete + totBanconote) : null;
  var teoricoPc = Number(c.contante) || 0;
  var bancomat = Number(c.bancomat) || 0;
  var carta = Number(c.cartaCredito) || 0;
  var elettronico = arrotondaEuro(bancomat + carta);
  var venduto = Number(c.chiusuraCassa) || arrotondaEuro(teoricoPc + elettronico);
  var incassato = arrotondaEuro(teoricoPc + elettronico);
  var diff = nelCassetto !== null ? arrotondaEuro(nelCassetto - teoricoPc) : null;

  var dataParte = (c.giorno || "").split(" ")[0] || getDataOraCorrente().soloData;
  var info = typeof getOperatoreEStoreCorrente === "function"
    ? getOperatoreEStoreCorrente()
    : { operatore: "admin", storeHeader: "PUNTO VENDITA - CASSA 99" };

  var celleMonete = tagliMonete.map(function (val, i) {
    var q = Number(monete[i]) || 0;
    if (editabile) {
      return '<td style="border:1px solid #9ca3af; padding:1px; background:#ffff00; text-align:center;">' +
        '<div style="font-size:8px; font-weight:bold; color:#1e293b; line-height:1;">' + etichetteMonete[i] + '</div>' +
        '<input type="number" min="0" value="' + q + '" onchange="aggiornaConteggioChiusura(\'monete\',' + i + ',this.value)" style="width:34px; height:15px; text-align:center; font-size:10px; font-weight:bold; border:1px solid #64748b; background:#fff; padding:0;">' +
        '</td>';
    }
    return '<td style="border:1px solid #9ca3af; padding:2px; background:#ffff00; text-align:center; font-weight:bold; font-size:10px;">' + q + '</td>';
  }).join("");

  var celleBanconote = tagliBanconote.map(function (val, i) {
    var q = Number(banconote[i]) || 0;
    if (editabile) {
      return '<td style="border:1px solid #9ca3af; padding:1px; background:#ffff00; text-align:center;">' +
        '<div style="font-size:8px; font-weight:bold; color:#1e293b; line-height:1;">' + etichetteBanconote[i] + '</div>' +
        '<input type="number" min="0" value="' + q + '" onchange="aggiornaConteggioChiusura(\'banconote\',' + i + ',this.value)" style="width:34px; height:15px; text-align:center; font-size:10px; font-weight:bold; border:1px solid #64748b; background:#fff; padding:0;">' +
        '</td>';
    }
    return '<td style="border:1px solid #9ca3af; padding:2px; background:#ffff00; text-align:center; font-weight:bold; font-size:10px;">' + q + '</td>';
  }).join("");

  function rigaVoce(label, pcVal, rtVal, rilVal, gialloRilevato) {
    var bgRil = gialloRilevato ? "background:#ffff00; font-weight:bold;" : "";
    return '<tr>' +
      '<td style="padding:1px 5px; border-bottom:1px solid #e5e7eb; color:#111827; line-height:1.15;">' + label + '</td>' +
      '<td style="padding:1px 5px; border-bottom:1px solid #e5e7eb; text-align:right; color:#374151; line-height:1.15;">' + (pcVal !== undefined && pcVal !== null && pcVal !== "" ? pcVal : "-") + '</td>' +
      '<td style="padding:1px 5px; border-bottom:1px solid #e5e7eb; text-align:right; color:#374151; line-height:1.15;">' + (rtVal !== undefined && rtVal !== null && rtVal !== "" ? rtVal : "-") + '</td>' +
      '<td style="padding:1px 5px; border-bottom:1px solid #e5e7eb; text-align:right; color:#111827; line-height:1.15; ' + bgRil + '">' + (rilVal !== undefined && rilVal !== null && rilVal !== "" ? rilVal : "-") + '</td>' +
      '</tr>';
  }

  var schedeDisabilitate = [
    "Chiusura Negozio",
    "Movimenti Finanziari",
    "Report Scontrini",
    "Chiusura Terminale Bancario",
    "Chiusura Stampante Fiscale",
    "Totali Fatture",
    "Chiusura di cassa per stampare"
  ];

  var htmlSchedeDisabilitate = schedeDisabilitate.map(function (titoloTab) {
    return '<button type="button" onclick="funzioneNonDisponibile(event)" style="background:#d4d8dd; color:#1f2937; border:none; border-right:1px solid #9ca3af; padding:2px 8px; font-size:9.5px; font-family:Tahoma,sans-serif; cursor:pointer; white-space:nowrap;">' + escapeHtml(titoloTab) + '</button>';
  }).join("");

  var html = '' +
    '<div style="background:#f3f4f6; border:1px solid #9ca3af; max-width:1240px; margin:0 auto; font-family:Tahoma,sans-serif; font-size:10px; color:#111827;">' +
    '<div style="display:flex; justify-content:space-between; align-items:center; background:#e5e7eb; padding:2px 6px; border-bottom:1px solid #9ca3af; font-size:10px; color:#111827;">' +
    '<span style="font-weight:500;">Chiusura di Cassa</span>' +
    '<button type="button" onclick="apriElencoChiusureFiscali()" title="Chiudi e torna alle chiusure fiscali" aria-label="Chiudi" style="background:transparent; border:none; color:#374151; font-size:12px; font-weight:bold; line-height:1; padding:1px 5px; cursor:pointer; border-radius:2px;" onmouseover="this.style.background=\'#dc2626\'; this.style.color=\'#fff\';" onmouseout="this.style.background=\'transparent\'; this.style.color=\'#374151\';">&#10005;</button>' +
    '</div>' +
    '<div style="display:flex; justify-content:space-between; align-items:center; background:#c5e4be; padding:3px 8px; border-bottom:1px solid #9ca3af; font-weight:bold; color:#14532d; font-size:10.5px;">' +
    '<span>' + escapeHtml(c.storeHeader || info.storeHeader) + '</span>' +
    '<span>Cassa &nbsp; 99 &nbsp;&nbsp; ' + escapeHtml(dataParte) + ' &nbsp;&nbsp; ' + escapeHtml(c.cassiere || info.operatore) + '</span>' +
    '</div>' +
    '<div style="display:grid; grid-template-columns: 1.05fr 1fr; gap:8px; padding:5px; align-items:start;">' +
    '<div style="background:#fff; border:1px solid #d1d5db;">' +
    '<table style="width:100%; border-collapse:collapse; font-size:9.5px;">' +
    '<thead>' +
    '<tr style="background:#e5e7eb; color:#111827; font-weight:bold;">' +
    '<th style="text-align:left; padding:1px 5px; border-bottom:1px solid #9ca3af;">Descrizione</th>' +
    '<th style="text-align:right; padding:1px 5px; border-bottom:1px solid #9ca3af; width:58px;">PC</th>' +
    '<th style="text-align:right; padding:1px 5px; border-bottom:1px solid #9ca3af; width:58px;">RT/POS</th>' +
    '<th style="text-align:right; padding:1px 5px; border-bottom:1px solid #9ca3af; width:68px;">Rilevato</th>' +
    '</tr>' +
    '</thead>' +
    '<tbody>' +
    '<tr><th colspan="3" style="background:#2563eb; color:#fff; text-align:center; padding:1px 5px; font-size:9.5px;">MOVIMENTAZIONE DENARO</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px; font-size:9.5px;">- \u20AC</th></tr>' +
    rigaVoce("Fondo Cassa", "-", "-", "-", false) +
    rigaVoce("Versamenti contante nel cassetto", "", "", "-", false) +
    rigaVoce("Prelievi contante dal cassetto", "", "", "-", false) +
    rigaVoce("Spese Contante", "", "", "-", false) +
    rigaVoce("Varie Entrate", "", "", "-", false) +
    rigaVoce("Varie Uscite", "", "", "-", false) +
    '<tr><th colspan="3" style="background:#8f1414; color:#fff; text-align:center; padding:1px 5px; font-size:9.5px;">VENDUTO</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px; font-size:9.5px;">' + (venduto > 0 ? num(venduto) + " \u20AC" : "- \u20AC") + '</th></tr>' +
    rigaVoce("Totale Vendite", venduto > 0 ? num(venduto) : "-", venduto > 0 ? num(venduto) : "-", venduto > 0 ? num(venduto) : "-", true) +
    rigaVoce("Caparre incamerate", "-", "", "-", false) +
    rigaVoce("Caparre incassate", "-", "", "-", false) +
    rigaVoce("Caparre rese", "-", "", "-", false) +
    rigaVoce("Gift Card Vendute", "-", "", "-", false) +
    '<tr><th colspan="3" style="background:#15803d; color:#fff; text-align:center; padding:1px 5px; font-size:9.5px;">INCASSATO</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px; font-size:9.5px;">' + (incassato > 0 ? num(incassato) + " \u20AC" : "- \u20AC") + '</th></tr>' +
    rigaVoce("CONTANTE", teoricoPc > 0 ? num(teoricoPc) : "-", "-", teoricoPc > 0 ? num(teoricoPc) : "-", true) +
    rigaVoce("ELETTRONICO", elettronico > 0 ? num(elettronico) : "-", "-", elettronico > 0 ? num(elettronico) : "-", false) +
    rigaVoce("PAY-PAL", "-", "-", "-", true) +
    rigaVoce("TICKET", "-", "-", "-", true) +
    rigaVoce("ASSEGNI", "-", "-", "-", false) +
    rigaVoce("FINANZIAM.", "-", "-", "-", false) +
    rigaVoce("NON RISCOSSO", "-", "-", "-", false) +
    rigaVoce("SATISPAY", "-", "-", "-", true) +
    rigaVoce("Not_Paid", "-", "-", "-", false) +
    rigaVoce("CASHMATIC", "-", "-", "-", false) +
    rigaVoce("BUONI PROMO", "-", "-", "-", true) +
    '<tr><th colspan="3" style="background:#e5e7eb; color:#111827; text-align:center; padding:1px 5px; border-top:1px solid #9ca3af; border-bottom:1px solid #9ca3af;">ARROTONDAMENTI</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px;">- \u20AC</th></tr>' +
    rigaVoce("ARROT. ECCESSO", "-", "", "-", true) +
    rigaVoce("ARROT. DIFETTO", "-", "", "-", false) +
    '<tr><th colspan="3" style="background:#e5e7eb; color:#111827; text-align:center; padding:1px 5px; border-top:1px solid #9ca3af; border-bottom:1px solid #9ca3af;">DIFFERENZA VENDUTO / INCASSATO E ARROTONDAMENTI</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px;">- \u20AC</th></tr>' +
    rigaVoce("Buoni Reso Emessi", "", "", "-", true) +
    '<tr><th colspan="3" style="background:#15803d; color:#fff; text-align:center; padding:1px 5px; font-size:9.5px;">DETTAGLIO ELETTRONICO</th><th style="background:#14532d; color:#fff; text-align:right; padding:1px 5px; font-size:9.5px;">' + (elettronico > 0 ? num(elettronico) + " \u20AC" : "- \u20AC") + '</th></tr>' +
    rigaVoce("BANCOMAT - NON CONNESSO", bancomat > 0 ? num(bancomat) : "-", "-", bancomat > 0 ? num(bancomat) : "-", true) +
    rigaVoce("CARTA DI CREDITO - NON CONNESSO", carta > 0 ? num(carta) : "-", "-", carta > 0 ? num(carta) : "-", true) +
    rigaVoce("CARTA DI CREDITO SELLA", "-", "-", "-", false) +
    rigaVoce("BANCOMAT SELLA", "-", "-", "-", false) +
    '</tbody>' +
    '</table>' +
    '</div>' +
    '<div style="display:flex; flex-direction:column; gap:4px;">' +
    '<div style="background:#fff; border:1px solid #9ca3af; padding:3px;">' +
    '<div style="background:#c5e4be; padding:2px 5px; font-weight:bold; text-align:center; border:1px solid #86efac; margin-bottom:3px; font-size:9.5px;">CONTEGGIO CONTANTE NEL CASSETTO</div>' +
    '<table style="width:100%; border-collapse:collapse; margin-bottom:2px;"><tr>' + celleMonete + '<td style="padding:2px 4px; text-align:right; font-weight:bold; white-space:nowrap; width:56px; font-size:9.5px;">' + (totMonete > 0 ? num(totMonete) + " \u20AC" : "- \u20AC") + '</td></tr></table>' +
    '<table style="width:100%; border-collapse:collapse;"><tr>' + celleBanconote + '<td style="padding:2px 4px; text-align:right; font-weight:bold; white-space:nowrap; width:56px; font-size:9.5px;">' + (totBanconote > 0 ? num(totBanconote) + " \u20AC" : "- \u20AC") + '</td></tr></table>' +
    '</div>' +
    '<div style="background:#fff; border:1px solid #9ca3af; padding:3px;">' +
    '<div style="background:#c5e4be; padding:2px 5px; font-weight:bold; text-align:center; border:1px solid #86efac; margin-bottom:3px; font-size:9.5px;">CONFRONTO FRA CONTANTE TEORICO / RILEVATO</div>' +
    '<table style="width:100%; border-collapse:collapse; font-size:10.5px; font-weight:bold;">' +
    '<tr><td style="padding:1.5px 6px;">Nel cassetto</td><td style="background:#14532d; color:#fff; text-align:right; padding:1.5px 8px; width:110px; border-bottom:1px solid #1f6f43;">' + (nelCassetto !== null ? num(nelCassetto) + " \u20AC" : "- \u20AC") + '</td></tr>' +
    '<tr><td style="padding:1.5px 6px;">Teorico PC</td><td style="background:#14532d; color:#fff; text-align:right; padding:1.5px 8px; border-bottom:1px solid #1f6f43;">' + (teoricoPc > 0 ? num(teoricoPc) + " \u20AC" : "- \u20AC") + '</td></tr>' +
    '<tr><td style="padding:1.5px 6px;">Differenza</td><td style="background:#14532d; color:#fff; text-align:right; padding:1.5px 8px;">' + (diff !== null ? num(diff) + " \u20AC" : "- \u20AC") + '</td></tr>' +
    '</table>' +
    '<div style="margin-top:4px; border:1px solid #111827;">' +
    '<div style="text-align:center; font-weight:bold; font-size:9px; padding:1px; background:#fff; border-bottom:1px solid #111827;">MOTIVO DIFFERENZE:</div>' +
    '<textarea ' + (editabile ? "" : "readonly") + ' onchange="chiusuraBozzaCorrente.motivoDifferenza = this.value" style="width:100%; height:30px; border:none; background:#ffff00; padding:2px 5px; font-size:9.5px; resize:none; box-sizing:border-box; display:block;">' + escapeHtml(c.motivoDifferenza || "") + '</textarea>' +
    '</div>' +
    '<div style="margin-top:4px; background:#c5e4be; padding:1.5px 5px; font-weight:bold; font-size:9.5px; border:1px solid #86efac;">Fatture emesse</div>' +
    '<div style="text-align:center; padding:2px; font-size:9px; color:#374151; border-bottom:1px solid #d1d5db;">Nessuna fattura emessa</div>' +
    '<table style="width:100%; border-collapse:collapse; margin-top:2px; font-size:9px;">' +
    '<thead><tr style="font-weight:bold; color:#111827;"><th style="text-align:left; padding:1px 4px;">Causale</th><th style="text-align:left; padding:1px 4px;">Totale</th><th style="text-align:left; padding:1px 4px;">Pagamento</th><th style="text-align:left; padding:1px 4px;">Note</th></tr></thead>' +
    '<tbody><tr><td style="padding:1px 4px;">Apertura Fondo Cassa</td><td style="padding:1px 4px;">' + num(Number(c.apertura) || 0) + ' \u20AC</td><td style="padding:1px 4px;">CONTANTE</td><td style="padding:1px 4px;"></td></tr></tbody>' +
    '</table>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<div style="display:flex; align-items:center; background:#c8cdd3; border-top:1px solid #9ca3af; padding:0 4px; height:22px; overflow-x:auto; gap:0;">' +
    '<span style="font-size:9px; color:#374151; padding:0 6px; font-weight:bold; user-select:none;">|&#9664; &#9664; &#9654; &#9654;|</span>' +
    '<button type="button" style="background:#fff; color:#111827; border:1px solid #9ca3af; border-bottom:2px solid #15803d; padding:2px 8px; font-size:9.5px; font-weight:bold; font-family:Tahoma,sans-serif; cursor:default; white-space:nowrap;">Chiusura di cassa</button>' +
    htmlSchedeDisabilitate +
    '</div>' +
    '</div>';

  wrap.innerHTML = html;
}

function aggiornaConteggioChiusura(tipo, idx, valore) {
  if (!chiusuraBozzaCorrente) return;
  var q = Math.max(0, parseInt(valore, 10) || 0);
  chiusuraBozzaCorrente[tipo][idx] = q;
  renderFoglioChiusura(chiusuraBozzaCorrente, modalitaNuovaChiusura);
}

function salvaNuovaChiusuraFiscale() {
  if (!chiusuraBozzaCorrente) return;
  var tagliMonete = [2, 1, 0.5, 0.2, 0.1, 0.05, 0.02];
  var tagliBanconote = [200, 100, 50, 20, 10, 5];
  var totMonete = tagliMonete.reduce(function (acc, v, i) { return arrotondaEuro(acc + v * (Number(chiusuraBozzaCorrente.monete[i]) || 0)); }, 0);
  var totBanconote = tagliBanconote.reduce(function (acc, v, i) { return arrotondaEuro(acc + v * (Number(chiusuraBozzaCorrente.banconote[i]) || 0)); }, 0);

  if ((totMonete + totBanconote) > 0) {
    chiusuraBozzaCorrente.contanteRilevato = arrotondaEuro(totMonete + totBanconote);
  }

  if (Array.isArray(chiusuraBozzaCorrente.scontriniIds) && chiusuraBozzaCorrente.scontriniIds.length && Array.isArray(scontriniStorici)) {
    scontriniStorici.forEach(function (s) {
      if (chiusuraBozzaCorrente.scontriniIds.indexOf(s.id) !== -1) {
        s.chiusoInFiscale = true;
      }
    });
    if (typeof salvaScontriniStoriciStorage === "function") salvaScontriniStoriciStorage();
  }

  chiusureFiscali.unshift(chiusuraBozzaCorrente);
  indiceChiusuraSelezionata = 0;
  salvaChiusureStorage();
  caricaElencoChiusure();
  showView("view-chiusure-fiscali");
}

function esportaChiusuraJson() {
  if (!chiusuraBozzaCorrente) return;
  var blob = new Blob([JSON.stringify(chiusuraBozzaCorrente, null, 2)], { type: "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "chiusura-cassa-" + (chiusuraBozzaCorrente.isoDate || "export") + ".json";
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(attivaPulsanteFinanziario, 550);
});

function allineaSidebarChiusureFiscali() {
  var sidebar = document.querySelector("#view-chiusure-fiscali .ipos-sidebar");
  var center = document.querySelector("#view-chiusure-fiscali .ipos-sidebar-center");
  if (!center) return;

  if (sidebar) {
    sidebar.style.display = "flex";
    sidebar.style.flexDirection = "column";
    sidebar.style.justifyContent = "flex-start";
    sidebar.style.gap = "8px";
    sidebar.style.padding = "8px";
    sidebar.style.boxSizing = "border-box";
  }

  center.style.display = "flex";
  center.style.flexDirection = "column";
  center.style.gap = "6px";
  center.style.width = "100%";
  center.style.boxSizing = "border-box";
  center.style.opacity = "1";
  center.style.filter = "none";

  center.innerHTML = `
    <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:72px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 8px; font-weight:bold; box-sizing:border-box;">
      <span style="font-size:11px; text-align:left; line-height:1.1;">Chiusura fiscale</span>
      <span style="display:flex; justify-content:flex-start; align-items:center;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="7.5" cy="15.5" r="4.5"/>
          <path d="M10.7 12.3L20 3"/>
          <path d="M17 6l3 3"/>
          <path d="M14.5 8.5l2.5 2.5"/>
        </svg>
      </span>
    </button>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%;">
      <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:70px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Prelievo dal cassetto</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="6" width="14" height="11" rx="1.5"/>
            <circle cx="9" cy="11.5" r="1.8"/>
            <path d="M18 12h4"/>
            <path d="M20 9.5l2.5 2.5-2.5 2.5"/>
          </svg>
        </span>
      </button>

      <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:70px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Versamento nel cassetto</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="8" y="6" width="14" height="11" rx="1.5"/>
            <circle cx="15" cy="11.5" r="1.8"/>
            <path d="M2 12h4"/>
            <path d="M4 9.5L6.5 12 4 14.5"/>
          </svg>
        </span>
      </button>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%;">
      <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:70px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Saldo Gift Card</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2"/>
            <line x1="2" y1="10" x2="22" y2="10"/>
            <line x1="6" y1="15" x2="11" y2="15"/>
          </svg>
        </span>
      </button>

      <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:70px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Cambia Buono</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7z"/>
            <path d="M9 12h6"/>
            <path d="M13 10l2 2-2 2"/>
          </svg>
        </span>
      </button>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; width:100%;">
      <button type="button" onclick="funzioneNonDisponibile(event)" style="width:100%; height:70px; background:linear-gradient(180deg, #b8bec7 0%, #969ea9 100%); color:#f8fafc; border:1px solid #838b96; border-radius:4px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:6px 6px; font-weight:bold; box-sizing:border-box;">
        <span style="font-size:9px; text-align:left; line-height:1.1;">Movimento Denaro</span>
        <span style="display:flex; justify-content:flex-start; align-items:center;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="7" width="16" height="11" rx="1.5"/>
            <circle cx="11" cy="12.5" r="1.8"/>
            <path d="M7 4h13a1.5 1.5 0 0 1 1.5 1.5V14"/>
          </svg>
        </span>
      </button>
      <div></div>
    </div>
  `;
}

window.setActiveVertical = function (key) {
  document.querySelectorAll('#verticals-tabs .vertical-tab-btn').forEach(function (btn) {
    var active = btn.getAttribute('data-vertical') === key;
    var iconBox = btn.querySelector('.v-icon-box');
    var iconEl = btn.querySelector('.v-icon, svg');
    var title = btn.querySelector('.v-tab-title');
    var sub = btn.querySelector('.v-tab-sub');
    var arrow = btn.querySelector('.v-tab-arrow');
    var isAndroid = btn.getAttribute('data-vertical') === 'android';

    btn.classList.toggle('active', active);
    btn.classList.toggle('bg-slate-900', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('shadow-md', active);
    btn.classList.toggle('hover:bg-slate-900', !active);
    btn.classList.toggle('hover:border-slate-900', !active);
    btn.classList.toggle('bg-slate-50/90', !active && !isAndroid);
    btn.classList.toggle('bg-slate-50/70', !active && isAndroid);
    btn.classList.toggle('border', !active);
    btn.classList.toggle('border-slate-200/80', !active && !isAndroid);
    btn.classList.toggle('border-dashed', !active && isAndroid);
    btn.classList.toggle('border-slate-300', !active && isAndroid);

    if (iconBox) {
      iconBox.classList.toggle('bg-[#0EA5E9]', active);
      iconBox.classList.toggle('border-[#0EA5E9]', active);
      iconBox.classList.toggle('text-white', active);
      iconBox.classList.toggle('bg-white', !active);
      iconBox.classList.toggle('border', !active);
      iconBox.classList.toggle('border-slate-200', !active);
      iconBox.classList.toggle('text-slate-700', !active && !isAndroid);
      iconBox.classList.toggle('text-slate-600', !active && isAndroid);
    }
    if (iconEl) {
      iconEl.classList.toggle('text-white', active);
      iconEl.classList.toggle('text-slate-700', !active && !isAndroid);
      iconEl.classList.toggle('text-slate-600', !active && isAndroid);
    }
    if (title) {
      title.classList.toggle('text-white', active);
      title.classList.toggle('text-slate-900', !active);
    }
    if (sub) {
      sub.classList.toggle('text-slate-300', active);
      sub.classList.toggle('text-slate-500', !active);
    }
    if (arrow) {
      arrow.classList.toggle('text-[#38BDF8]', active);
      arrow.classList.toggle('text-slate-400', !active);
    }
  });

  document.querySelectorAll('.vertical-panel').forEach(function (pane) {
    pane.classList.toggle('hidden', pane.id !== 'panel-' + key);
  });
};

(function () {
  var fashionData = {
    navy: { label: 'Navy', qty: { S: 4, M: 7, L: 3, XL: 0 } },
    sand: { label: 'Sabbia', qty: { S: 2, M: 5, L: 6, XL: 1 } },
    black: { label: 'Nero', qty: { S: 8, M: 9, L: 4, XL: 2 } }
  };
  var fashionModes = {
    resi: 'Emissione e scarico immediato di buoni reso, cambi merce e promozioni attive direttamente in cassa.',
    crm: 'Storico acquisti, fidelity card e continuità tra punto vendita, app e canali omnicanale.',
    riordini: 'Monitoraggio giacenze per variante, inventari agili e proposte di riassortimento allineate.'
  };
  var currentColor = 'navy';
  var currentSize = 'M';
  var currentMode = 'resi';

  function renderFashionMatrix() {
    var data = fashionData[currentColor];
    var lbl = document.getElementById('f-var-label');
    if (lbl) lbl.textContent = data.label;

    document.querySelectorAll('#panel-fashion .f-color-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-color') === currentColor;
      btn.className = 'f-color-btn px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border transition-colors cursor-pointer ' +
        (active
          ? 'bg-[#0EA5E9]/20 text-[#38BDF8] border-[#38BDF8]/40'
          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white');
    });

    ['S', 'M', 'L', 'XL'].forEach(function (sz) {
      var q = data.qty[sz];
      var qtyEl = document.getElementById('f-qty-' + sz);
      var btnEl = document.querySelector('#panel-fashion .f-size-btn[data-size="' + sz + '"]');
      if (qtyEl) qtyEl.textContent = q;
      if (!btnEl) return;

      var selected = sz === currentSize;
      if (selected) {
        btnEl.className = 'f-size-btn rounded-lg py-2 px-1 border transition-colors cursor-pointer bg-[#0EA5E9]/20 border-[#38BDF8] text-[#38BDF8]';
      } else if (q === 0) {
        btnEl.className = 'f-size-btn rounded-lg py-2 px-1 border transition-colors cursor-pointer bg-slate-900/50 border-slate-800/70 text-slate-600 hover:border-slate-700';
      } else if (q <= 3) {
        btnEl.className = 'f-size-btn rounded-lg py-2 px-1 border transition-colors cursor-pointer bg-emerald-950/35 border-emerald-800/50 text-emerald-300 hover:border-emerald-600';
      } else {
        btnEl.className = 'f-size-btn rounded-lg py-2 px-1 border transition-colors cursor-pointer bg-emerald-950/50 border-emerald-700/60 text-emerald-300 hover:border-emerald-500';
      }
    });

    var activeQty = data.qty[currentSize];
    var statusText = document.getElementById('f-status-text');
    var statusBadge = document.getElementById('f-status-badge');
    if (statusText && statusBadge) {
      if (activeQty === 0) {
        statusText.textContent = 'Taglia ' + currentSize + ' · Esaurita in store (verifica altri punti vendita)';
        statusBadge.textContent = 'Riordino';
        statusBadge.className = 'text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 shrink-0';
      } else {
        statusText.textContent = 'Taglia ' + currentSize + ' · ' + activeQty + ' pz disponibili in store';
        statusBadge.textContent = 'Pronto';
        statusBadge.className = 'text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 shrink-0';
      }
    }
  }

  function renderFashionMode() {
    document.querySelectorAll('#panel-fashion .f-mode-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-fmode') === currentMode;
      btn.className = 'f-mode-btn px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ' +
        (active
          ? 'bg-white text-slate-900 border-white'
          : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white');
    });
    var desc = document.getElementById('f-mode-desc');
    if (desc) desc.textContent = fashionModes[currentMode];
  }

  window.fashionSetColor = function (color) {
    if (!fashionData[color]) return;
    currentColor = color;
    renderFashionMatrix();
  };

  window.fashionSelectSize = function (size) {
    if (!['S', 'M', 'L', 'XL'].includes(size)) return;
    currentSize = size;
    renderFashionMatrix();
  };

  window.fashionSetMode = function (mode) {
    if (!fashionModes[mode]) return;
    currentMode = mode;
    renderFashionMode();
  };

  function initFashionPanel() {
    renderFashionMatrix();
    renderFashionMode();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFashionPanel);
  } else {
    initFashionPanel();
  }
})();