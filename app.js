const app = document.querySelector("#app-root");
const navigation = document.querySelector("#primary-navigation");
const menuToggle = document.querySelector(".menu-toggle");
const languagePicker = document.querySelector("#language-picker");
const languageStatus = document.querySelector("#language-status");
const supportedLanguages = new Set(["de", "en", "tr", "ar", "uk", "fr", "de-easy"]);
const sourceTextNodes = new WeakMap();
const sourceAttributes = new WeakMap();
const translatableAttributes = ["alt", "aria-label", "content", "placeholder", "title"];
let currentLanguage = "de";
let languageTranslations = { strings: {}, search: {}, review: [] };

const icons = {
  clothes: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m8 4 4 2 4-2 4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3Z"/><path d="M9 5c0 2 1.2 3 3 3s3-1 3-3"/></svg>',
  shoes: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 14c2 0 3-2 4-5l3 2c1 2 3 3 7 3 1.2 0 2 .8 2 2v3H4v-5Z"/><path d="M4 17h16"/></svg>',
  home: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 10h16l-1 10H5L4 10Z"/><path d="M3 10 5 5h14l2 5M8 5l1 5m6-5-1 5"/></svg>',
  book: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8"/></svg>',
  toy: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M8 10h.01M16 10h.01M8 15c1.1 1.2 2.4 2 4 2s2.9-.8 4-2"/></svg>',
  furniture: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 13v-2a3 3 0 0 1 6 0v2h4v-2a3 3 0 0 1 6 0v2"/><path d="M3 13h18v5H3zM5 18v3m14-3v3"/></svg>',
  plug: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M9 3v6m6-6v6M7 9h10v2a5 5 0 0 1-5 5v5m-5-5h10"/></svg>',
  decor: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3v18M5 7l14 10M19 7 5 17"/><circle cx="12" cy="12" r="8"/></svg>',
  donation: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 8h16l-1 12H5L4 8Z"/><path d="M9 8V5h6v3m-6 5h6"/></svg>',
  card: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/></svg>',
  pin: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg>',
  help: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.7 1.5c-1 1.2-2.2 1.3-2.2 3m0 3h.01"/></svg>'
};

const categories = [
  {
    id: "kleidung", title: "Kleidung", icon: "clothes", image: "images/Kleidung.jpg",
    status: "partial", summary: "Winterkleidung für Erwachsene und Kinder",
    search: [
      "Kleidung", "Klamotten", "Bekleidung", "Anziehsachen", "Textilien", "T-Shirts", "Hemden", "Blusen", "Pullover", "Hoodies", "Hosen", "Jeans", "Kleider", "Röcke", "Jacken", "Mäntel", "Unterwäsche", "Socken", "Schlafanzüge", "Sportkleidung", "Kinderkleidung", "Babykleidung", "Damenkleidung", "Herrenkleidung",
      "Winterkleidung", "Winterbekleidung", "Winterjacken", "Wintermantel", "Daunenjacken", "Steppjacken", "Parka", "Wollmantel", "Wolljacke", "Fleecejacke", "Winterpullover", "Thermokleidung", "Thermounterwäsche", "Skikleidung", "Schneeanzug", "Schneehose", "gefütterte Hose",
      "Kleindung", "Kledung", "Pullower", "Pulliwer", "Tshirt", "T Shirt", "Winterjakke", "Wintrjacke",
      "Sweater", "Shirt", "T-shirt", "Schal", "Mütze", "Handschuhe", "Winterjacke", "Winterpullover"
    ],
    acceptedSearchTerms: [
      "Winterkleidung", "Winterbekleidung", "Winterjacken", "Wintermantel", "Daunenjacken", "Steppjacken", "Parka", "Wollmantel", "Wolljacke", "Fleecejacke", "Winterpullover", "Thermokleidung", "Thermounterwäsche", "Skikleidung", "Schneeanzug", "Schneehose", "gefütterte Hose", "Winterjakke", "Wintrjacke", "Winterjacke"
    ],
    rejectedSearchTerms: ["Sommerbekleidung", "Sommerkleidung"]
  },
  {
    id: "schuhe", title: "Schuhe", icon: "shoes", image: "images/Schuhe.jpg",
    status: "partial", summary: "Winterschuhe",
    search: [
      "Schuhe", "Schuhwerk", "Sneaker", "Turnschuhe", "Sportschuhe", "Laufschuhe", "Halbschuhe", "Ballerinas", "Pumps", "Sandalen", "Hausschuhe", "Arbeitsschuhe", "Wanderschuhe", "Gummistiefel", "Stiefel", "Stiefeletten", "Kinderschuhe", "Babyschuhe", "Damenschuhe", "Herrenschuhe",
      "Winterschuhe", "Winterstiefel", "Winterboots", "Schneestiefel", "gefütterte Schuhe", "gefütterte Stiefel", "warme Schuhe", "Thermostiefel", "Winterwanderschuhe",
      "Schue", "Schuche", "Schueh", "Snaker", "Sneekers", "Sniker", "Stieffel", "Stifel", "Wintershuhe",
      "Schuh", "Winterschuh"
    ],
    acceptedSearchTerms: [
      "Winterschuhe", "Winterstiefel", "Winterboots", "Schneestiefel", "gefütterte Schuhe", "gefütterte Stiefel", "warme Schuhe", "Thermostiefel", "Winterwanderschuhe", "Wintershuhe", "Winterschuh"
    ]
  },
  {
    id: "hausrat", title: "Hausrat", icon: "home", image: "images/Haushalt (2).jpg",
    status: "partial", summary: "Porzellan, Töpfe, Pfannen und Tücher",
    search: [
      "Hausrat", "Haushaltswaren", "Küchenutensilien", "Geschirr", "Teller", "Tassen", "Becher", "Gläser", "Schüsseln", "Schalen", "Besteck", "Messer", "Gabeln", "Löffel", "Töpfe", "Pfannen", "Auflaufformen", "Backformen", "Schneidebretter", "Thermoskannen", "Karaffen", "Vorratsdosen", "Küchenhelfer", "Vasen", "Körbe", "Aufbewahrungsboxen", "Wäschekörbe", "Handtücher", "Bettwäsche", "Bettlaken", "Bettbezüge", "Decken", "Vorhänge", "Gardinen", "Tischdecken", "Werkzeug",
      "Geschir", "Geschier", "Tase", "Pfane", "Bettwasche", "Bettwäshe",
      "Hausratartikel", "Haushalt", "Geschirr", "Porzellan", "Topf", "Pfanne", "Kochtopf", "Bratpfanne", "Schüssel", "Tasse", "Glas", "Weinglas", "Sektglas", "Tuch", "Handtuch", "Duschtuch", "Duschtücher", "Badetuch", "Heimtextilien", "Kissen", "Decke", "Tischdecke", "Matratze", "Matratzen", "Hygieneartikel"
    ],
    acceptedSearchTerms: ["Porzellan", "Topf", "Töpfe", "Pfanne", "Pfannen", "Pfane", "Handtuch", "Handtücher", "Duschtuch", "Duschtücher"],
    rejectedSearchTerms: ["Glas", "Gläser", "Weinglas", "Sektglas"]
  },
  {
    id: "buecher", title: "Bücher", icon: "book", image: "images/Bücher.jpg",
    status: "accepted", summary: "Gut erhaltene Bücher",
    search: [
      "Bücher", "Buch", "Lesestoff", "Romane", "Krimis", "Thriller", "Fantasybücher", "Liebesromane", "Kinderbücher", "Bilderbücher", "Jugendbücher", "Sachbücher", "Fachbücher", "Kochbücher", "Ratgeber", "Reiseführer", "Wörterbücher", "Lexika", "Schulbücher", "Lernbücher", "Märchenbücher", "Comics", "Graphic Novels", "Mangas", "Biografien", "Bildbände", "Taschenbücher", "Hörbücher",
      "Büher", "Buecher", "Bücker", "Kinderbüher", "Kinder Buecher",
      "Roman", "Krimi", "Bilderbuch", "Kinderbuch", "Sachbuch", "Lexikon", "Comic"
    ]
  },
  {
    id: "spielzeug", title: "Spielzeug", icon: "toy", image: "images/Spielzeug.jpg",
    status: "accepted", summary: "Gut erhaltenes Spielzeug",
    search: [
      "Spielzeug", "Spielsachen", "Kinderspielzeug", "Babyspielzeug", "Kuscheltiere", "Stofftiere", "Teddybären", "Puppen", "Puppenhäuser", "Puppenkleidung", "Actionfiguren", "Lego", "Duplo", "Bausteine", "Bauklötze", "Puzzle", "Puzzles", "Brettspiele", "Gesellschaftsspiele", "Kartenspiele", "Würfelspiele", "Lernspiele", "Spielautos", "Eisenbahnen", "Spielküchen", "Kaufläden", "Kinderfahrzeuge", "Bobbycars", "Laufräder", "Holzspielzeug", "Bastelspielzeug",
      "Spielzeig", "Spielzueg", "Kuscheltire", "Leggo", "Leego", "Puzzel", "Pussle",
      "Spielwaren", "Kuscheltier", "Stofftier", "Puppe", "Baustein", "Ball", "Bälle", "Spielball", "Brettspiel", "Gesellschaftsspiel", "Spielzeugauto", "Spielzeugautos", "Teddy", "Spiel"
    ]
  },
  {
    id: "moebel", title: "Möbel", icon: "furniture", image: "images/Möbel.jpg",
    status: "inquiry", summary: "Fotos ans Spendenlager senden",
    search: [
      "Möbel", "Mobiliar", "Einrichtungsgegenstände", "Sofa", "Couch", "Sessel", "Stühle", "Esstisch", "Couchtisch", "Beistelltisch", "Schreibtisch", "Regale", "Bücherregal", "Wandregal", "Schrank", "Kleiderschrank", "Kommode", "Sideboard", "Vitrine", "Nachttisch", "Bett", "Einzelbett", "Doppelbett", "Kinderbett", "Lattenrost", "Bettgestell", "Küchenmöbel", "Garderobe", "Schuhschrank", "Schuhregal", "Bürostuhl", "Gartenmöbel", "Balkonmöbel",
      "Mobel", "Schranck", "Regaal", "Reagal", "Komode", "Komodee",
      "Moebel", "Stuhl", "Tisch", "Regal", "Bücherschrank", "Sitzbank"
    ]
  },
  {
    id: "elektrogeraete", title: "Elektrogeräte", icon: "plug", image: "images/elektrogeräte.jpg",
    status: "rejected", summary: "",
    search: [
      "Elektrogeräte", "Elektronik", "Haushaltsgeräte", "Küchengeräte", "Kaffeemaschine", "Kaffeevollautomat", "Wasserkocher", "Toaster", "Mikrowelle", "Mixer", "Handmixer", "Standmixer", "Pürierstab", "Küchenmaschine", "Föhn", "Haartrockner", "Lockenstab", "Glätteisen", "Bügeleisen", "Staubsauger", "Ventilator", "Heizlüfter", "Nähmaschine", "Radio", "Stereoanlage", "Lautsprecher", "CD-Player", "DVD-Player", "Plattenspieler", "Fernseher", "Computer", "PC", "Laptop", "Drucker", "Tastatur", "Maus", "Kopfhörer", "Headset", "Ladegeräte", "Spielkonsolen", "Digitalkamera", "Handy", "Smartphone", "Tablet",
      "Elektrogerähte", "Elektro Geräte", "Kaffe Maschine", "Kaffeemaschiene", "Kopfhöhrer", "Fehrnseher",
      "Elektrogerät", "Gerät", "Geräte", "Mikrowellen", "Kühlschrank", "Gefrierschrank", "Waschmaschine", "Trockner", "Kaffeemaschine", "Foehn", "TV", "Lampe", "Leuchte", "Bohrmaschine"
    ]
  },
  {
    id: "dekoration", title: "Dekoration", icon: "decor", image: "images/Deko.jpg",
    status: "accepted", summary: "Dekoartikel",
    search: [
      "Dekoration", "Deko", "Wohnaccessoires", "Wohnschmuck", "Vasen", "Kerzen", "Teelichthalter", "Kerzenständer", "Windlichter", "Laternen", "Bilderrahmen", "Wandbilder", "Gemälde", "Kunstdrucke", "Poster", "Spiegel", "Skulpturen", "Figuren", "Schalen", "Tischdeko", "Tischdekoration", "Kunstblumen", "Trockenblumen", "Pflanzenübertöpfe", "Übertöpfe", "Lichterketten", "Weihnachtsdeko", "Osterdeko", "Wanddekoration", "Türkränze", "Kränze", "Dekokissen", "Zierkissen",
      "Dekorazion", "Dekko", "Decco", "Wase", "Vaase", "Bilderramen",
      "Dekoartikel", "Dekogegenstand", "Vase", "Kerze", "Kerzenhalter", "Bilderrahmen", "Wandbild", "Bild", "Figur", "Dekofigur", "Laterne", "Wohndeko"
    ]
  },
  {
    id: "medien", title: "Medien", icon: "book", image: "images/Medien.jpg",
    status: "accepted", summary: "CDs, DVDs und Schallplatten",
    search: ["Medien", "Musik", "Film", "Filme", "CD", "CDs", "DVD", "DVDs", "Schallplatte", "Schallplatten", "Vinyl", "LP", "LPs"]
  }
];

const locations = [
  { id: "kalk", name: "fairstore Kalk", address: "Kalker Hauptstraße 177", postcode: "51103 Köln", phone: "0221 168566-87", tel: "+4922116856687", image: "images/standort-kalk.jpg", imageAlt: "Foto: fairstore Kalk", store: true },
  { id: "muelheim", name: "fairstore Mülheim", address: "Buchheimer Straße 46", postcode: "51063 Köln", phone: "0221 1683094-0", tel: "+4922116830940", image: "images/standort-mülheim.jpg", imageAlt: "Foto: fairstore Mülheim", store: true },
  { id: "suedstadt", name: "fairstore Südstadt", address: "Severinstraße 57", postcode: "50678 Köln", phone: "0221 16822938", tel: "+4922116822938", image: "images/standort-suedstadt.jpg", imageAlt: "Foto: fairstore Südstadt", store: true },
  { id: "eigelstein", name: "fairstore Eigelstein", address: "Eigelstein 117", postcode: "50668 Köln", phone: "0221 56088503", tel: "+4922156088503", image: "images/standort-eigelstein.jpg", imageAlt: "Foto: fairstore Eigelstein", store: true },
  { id: "porz", name: "fairstore Porz", address: "Hermannstr. 1–3", postcode: "51143 Köln", phone: "02203 1868410", tel: "+4922031868410", image: "images/standort-porz.jpg", imageAlt: "Foto: fairstore Porz", store: true },
  { id: "spendenlager", name: "Spendenlager Poll", address: "Poller Kirchweg 6", postcode: "Köln", phone: "0221 16889997", tel: "+4922116889997", image: "images/standort-spendenlager-poll.jpg", imageAlt: "Foto: Spendenlager Poll", store: false }
];

const faqs = [
  { question: "Was kann ich momentan spenden?", answer: "Gut erhaltene, saubere und vollständige Bücher und Spielzeug sowie Winterkleidung und Winterschuhe, Hausratartikel, Porzellan, Töpfe und Pfannen, Dekoartikel sowie Hand- und Duschtücher. Die Spenden können in kleinen Mengen (ein Sack oder eine Kiste) während der Öffnungszeiten in den fünf fairstores oder im Spendenlager in Poll abgegeben werden." },
  { question: "Wie viele Sachen darf ich spenden?", answer: "Sachen in kleinen Mengen (ein Sack oder eine Kiste) können während der Öffnungszeiten in den fünf fairstores oder im Spendenlager in Poll abgegeben werden." },
  { question: "Wann kann ich spenden?", answer: "Während der Öffnungszeiten in den fünf fairstores oder im Spendenlager in Poll." },
  { question: "Wer kann die faircard bekommen?", answer: "Alle Kund:innen erhalten mit der faircard bis zu 3 % Rabatt auf das Sortiment. Kund:innen mit einem nachweislich geringen Einkommen erhalten je nach Ware bis zu 30 % Rabatt. Mit einem Nachweis, zum Beispiel dem Köln-Pass, kannst du an der Kasse nach der faircard fragen." },
  { question: "Wo kann ich die faircard beantragen?", answer: "Mit einem Nachweis an der Kasse nach der faircard fragen und vor Ort ausfüllen, online ausfüllen und ausgedruckt im fairstore mit Nachweis abgeben oder online ausfüllen und per E-Mail mit Nachweis verschicken." },
  { question: "Wie viel Rabatt bekomme ich mit der faircard?", answer: "Alle Kund:innen erhalten mit der faircard bis zu 3 % Rabatt auf das Sortiment. Kund:innen mit einem nachweislich geringen Einkommen erhalten je nach Ware bis zu 30 % Rabatt." }
];

function icon(name) {
  return icons[name] || icons.help;
}

function routeTo(path) {
  window.location.hash = `#${path}`;
}

async function loadTranslations(language) {
  const response = await fetch(`translations/${language}.json`);
  if (!response.ok) {
    throw new Error(`Could not load translations/${language}.json (${response.status})`);
  }
  const translations = await response.json();
  if (!translations || typeof translations.strings !== "object") {
    throw new Error(`Invalid translation file: translations/${language}.json`);
  }
  return translations;
}

function updateLanguageMetadata() {
  document.documentElement.lang = currentLanguage === "de-easy" ? "de" : currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  languagePicker.querySelectorAll("[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });
}

function preserveWhitespace(source, translated) {
  const leading = source.match(/^\s*/)[0];
  const trailing = source.match(/\s*$/)[0];
  return `${leading}${translated}${trailing}`;
}

function translateTree(root) {
  const reviewedStrings = new Set(languageTranslations.review || []);
  const fallbackElements = new Set();
  root.querySelectorAll("[data-translation-fallback]").forEach(element => {
    delete element.dataset.translationFallback;
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest("script, style")) continue;
    if (!sourceTextNodes.has(node)) sourceTextNodes.set(node, node.nodeValue);
    const source = sourceTextNodes.get(node);
    const key = source.trim();
    if (!key || !/[\p{L}\p{N}]/u.test(key)) continue;
    const hasTranslation = Object.prototype.hasOwnProperty.call(languageTranslations.strings, key);
    const translated = hasTranslation ? languageTranslations.strings[key] : key;
    node.nodeValue = preserveWhitespace(source, translated);
    if (currentLanguage !== "de" && !hasTranslation) fallbackElements.add(node.parentElement);
    if (reviewedStrings.has(key)) {
      node.parentElement.dataset.translationReview = "manual";
    } else {
      delete node.parentElement.dataset.translationReview;
    }
  }

  root.querySelectorAll("*").forEach(element => {
    if (!sourceAttributes.has(element)) sourceAttributes.set(element, {});
    const originals = sourceAttributes.get(element);
    translatableAttributes.forEach(attribute => {
      if (!element.hasAttribute(attribute) && !(attribute in originals)) return;
      if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
      const source = originals[attribute];
      if (source === null) return;
      const hasTranslation = Object.prototype.hasOwnProperty.call(languageTranslations.strings, source);
      element.setAttribute(attribute, hasTranslation ? languageTranslations.strings[source] : source);
      if (currentLanguage !== "de" && !hasTranslation) fallbackElements.add(element);
    });
  });
  fallbackElements.forEach(element => { element.dataset.translationFallback = "de"; });
}

function updateLanguageStatus(message = "") {
  languageStatus.textContent = message;
  languageStatus.hidden = !message;
}

function languageMessage(key) {
  return languageTranslations.status && languageTranslations.status[key] || key;
}

async function initializeLanguage() {
  let savedLanguage = "de";
  let storageReadFailed = false;
  try {
    const storedLanguage = localStorage.getItem("fairstore-language");
    if (supportedLanguages.has(storedLanguage)) savedLanguage = storedLanguage;
  } catch (error) {
    console.error("Could not read the saved language preference.", error);
    storageReadFailed = true;
  }

  let translationLoadFailed = false;
  try {
    languageTranslations = await loadTranslations(savedLanguage);
    currentLanguage = savedLanguage;
  } catch (error) {
    console.error(error);
    languageTranslations = await loadTranslations("de");
    currentLanguage = "de";
    translationLoadFailed = true;
  }
  if (translationLoadFailed) updateLanguageStatus(languageMessage("languageLoadError"));
  else if (storageReadFailed) updateLanguageStatus(languageMessage("storageReadError"));
  updateLanguageMetadata();
  render();
}

function localizedSearchTerms(category, group) {
  const germanTerms = category[group] || [];
  const translatedTerms = languageTranslations.search &&
    languageTranslations.search[category.id] &&
    languageTranslations.search[category.id][group === "search" ? "all" : group];
  return [...new Set([...germanTerms, ...(translatedTerms || [])])];
}

function localizedSpecialSearchTerms(key) {
  const terms = languageTranslations.search && languageTranslations.search.special &&
    languageTranslations.search.special[key];
  return terms || [];
}

function donationStatusLabel(status) {
  const labels = {
    accepted: "Aktuell angenommen",
    partial: "Teilweise angenommen",
    inquiry: "Vorher anfragen",
    rejected: "Nicht angenommen"
  };
  return labels[status] || "Noch nicht bestätigt";
}

function donationStatusType(status) {
  return status === "unknown" ? "partial" : status;
}

function donationCategoryInformation(id) {
  const information = {
    kleidung: { accepted: ["Winterjacken", "Daunenjacken", "Steppjacken", "Winterpullover", "Schneeanzüge"], acceptedSummary: ["Winterkleidung für Erwachsene und Kinder"], acceptedNote: "", no: "Sommerbekleidung wird derzeit nicht angenommen." },
    schuhe: { accepted: ["Winterstiefel", "Winterboots", "Schneestiefel", "gefütterte Schuhe", "Thermostiefel"], acceptedSummary: ["Winterschuhe"], acceptedNote: "", no: "Andere Schuharten sind in den vorliegenden Angaben zur aktuellen Annahme nicht bestätigt." },
    hausrat: { accepted: ["Porzellan", "Töpfe", "Pfannen", "Handtücher", "Duschtücher"], acceptedSummary: ["Hausratartikel", "Porzellan", "Töpfe und Pfannen", "Hand- und Duschtücher"], acceptedNote: "", no: "Gläser sowie Wein- und Sektgläser werden momentan nicht angenommen." },
    buecher: { accepted: ["Romane", "Krimis", "Kinderbücher", "Sachbücher", "Kochbücher"], acceptedNote: "", no: "Für Bücher sind keine besonderen Ausschlüsse genannt." },
    spielzeug: { accepted: ["Kuscheltiere", "Puppen", "Bausteine", "Puzzle", "Brettspiele"], acceptedNote: "", no: "Für Spielzeug sind keine besonderen Ausschlüsse genannt." },
    moebel: { accepted: [], examples: ["Sofa", "Sessel", "Stühle", "Esstisch", "Schrank"], examplesHeading: "Möbelbeispiele", examplesNote: "Möbelspenden bitte vorab mit Fotos per E-Mail anfragen.", acceptedNote: "Möbelspenden bitte vorab mit Fotos per E-Mail anfragen.", no: "Bitte Möbel nicht unangekündigt abgeben." },
    elektrogeraete: { accepted: [], examples: ["Kaffeemaschine", "Mikrowelle", "Wasserkocher", "Toaster", "Staubsauger"], examplesHeading: "Nicht angenommen", examplesNote: "Elektrogeräte werden nicht angenommen. Beispiele:", acceptedNote: "Derzeit werden keine Elektrogeräte angenommen.", no: "Elektrogeräte werden nicht angenommen." },
    dekoration: { accepted: ["Vasen", "Kerzen", "Bilderrahmen", "Spiegel", "Figuren"], acceptedNote: "", no: "Weitere Ausschlüsse für Dekoartikel sind nicht bestätigt." },
    medien: { accepted: ["Musik", "Filme", "CDs", "DVDs", "Schallplatten"], acceptedNote: "", no: "Besondere Ausschlüsse für Medien sind nicht bestätigt." }
  };
  return information[id];
}

function donationInformationGrid(info, categoryId) {
  const examples = info.accepted.length ? info.accepted : info.examples || [];
  const examplesHeading = info.examplesHeading || "Geeignete Spenden";
  const examplesNote = info.examplesNote || (info.accepted.length ? "Zum Beispiel:" : info.acceptedNote);
  const accepted = examples.length
    ? `<p>${examplesNote}</p><ul class="fact-list">${examples.map(item => `<li>${item}</li>`).join("")}</ul>`
    : `<p>${info.acceptedNote}</p>`;
  const clothingQuantityNote = categoryId === "kleidung"
    ? '<p>Bei größeren Mengen an Kleidung wenden Sie sich bitte telefonisch an unser Spendenlager. Sie erreichen uns montags bis freitags von 8:30 bis 16 Uhr unter <a href="tel:+492216889997">0221 16889997</a>.</p>'
    : "";
  return `<div class="detail-columns donation-information-grid">
    <section class="card"><h2>${examplesHeading}</h2>${accepted}</section>
    <section class="card"><h2>Was wird nicht angenommen?</h2><p>${info.no}</p></section>
    <section class="card"><h2>Zustand & Abgabe</h2><p>Spenden müssen gut erhalten, sauber und vollständig sein.</p><p>Pro Spende: ein blauer Sack oder eine Umzugskiste.</p>${clothingQuantityNote}</section>
    <section class="card"><h2>Wo abgeben?</h2><p>Spenden dürfen nur während der jeweiligen Öffnungszeiten abgegeben werden: in den fünf fairstores oder im Spendenlager in Poll.</p><a href="#/standorte">Standorte ansehen</a></section>
  </div>`;
}

function donationSummaryCard(category, info, title, headingTag, showCategoryLink) {
  const image = category
    ? `<img class="donation-summary-photo" src="${category.image}" alt="">`
    : "";
  const heading = `<${headingTag}>${title}</${headingTag}>`;
  const dropoffHeading = info.status === "rejected" ? "Abgabe" : "Wo abgeben?";
  const hoursNote = !["rejected", "inquiry"].includes(info.status) &&
    !info.dropoff.toLocaleLowerCase("de").includes("öffnungszeiten")
    ? "<p>Spenden dürfen nur während der jeweiligen Öffnungszeiten abgegeben werden.</p>"
    : "";
  const moreLink = showCategoryLink
    ? `<a class="search-result-more" href="#/spenden/${category.id}">Alle Hinweise zur Kategorie <span>${category.title}</span></a>`
    : "";
  return `<article class="search-result-card donation-summary-card">
    ${image}
    <div class="donation-summary-content">
      <div class="search-result-heading"><span class="search-result-status search-result-status--${donationStatusType(info.status)}">${info.label}</span>${heading}</div>
      <p>${info.message}</p>
      <div class="search-result-dropoff"><h3>${dropoffHeading}</h3><p>${info.dropoff}</p>${hoursNote}</div>
      ${moreLink}
    </div>
  </article>`;
}

function categoryCard(category) {
  return `<a class="category-card category-card--${category.status}" data-category-id="${category.id}" href="#/spenden/${category.id}">
    <img class="category-photo" src="${category.image}" alt="">
    <span class="category-card-content"><h3>${category.title}</h3>${category.summary ? `<p>${category.summary}</p>` : ""}
    <span class="donation-status donation-status--${category.status}">${donationStatusLabel(category.status)}</span></span>
  </a>`;
}

function locationCard(location) {
  const hours = location.store
    ? "<p><strong>Öffnungszeiten</strong><br>Mo–Fr 10–18 Uhr<br>Samstag 10–16 Uhr</p>"
    : "<p><strong>Spendenannahme</strong><br>Mo–Fr 08:30–16 Uhr</p>";
  return `<a class="card address-card location-link" href="#/standorte/${location.id}">
    <img class="location-photo" src="${location.image}" alt="${location.imageAlt}">
    <div class="location-card-content">
      <h3>${location.name}</h3>
      <address>${location.address}<br>${location.postcode}</address>
      ${hours}
      <span class="phone">${location.phone}</span>
    </div>
  </a>`;
}

function locationMap() {
  return `<figure class="location-map">
    <img class="location-map-image" src="images/fairstore-karte.png" alt="Übersichtskarte mit markierten Standorten in Köln">
    <figcaption class="location-map-caption">Für genaue Adressen und Öffnungszeiten nutze die Standortliste darunter.</figcaption>
  </figure>`;
}

function pageHero(variant, eyebrow, title, description) {
  return `<section class="hero ${variant}">
    <p class="eyebrow">${eyebrow}</p>
    <div class="hero-layout">
      <div class="hero-content">
        <h1>${title}</h1>
        <p class="lede">${description}</p>
      </div>
    </div>
  </section>`;
}

function pageHome() {
  return `<section class="hero">
    <p class="eyebrow">fairstore Köln</p>
    <div class="hero-layout">
      <div class="hero-content">
        <h1><span class="hero-red">Gut erhaltenes<br>weitergeben.</span><br><span class="hero-blue">Fair einkaufen.</span></h1>
        <p class="lede">Der fairstore ist ein Secondhand-Kaufhaus in Köln, in dem du einkaufen und Sachspenden abgeben kannst.</p>
      </div>
    </div>
  </section>
  <section class="home-sortiment" aria-labelledby="home-sortiment-heading">
    <h2 id="home-sortiment-heading">Entdecke unser Sortiment</h2>
    <p>Unser Secondhandkaufhaus bietet alles, was das Herz begehrt: Bei uns findest du Bekleidung, Spielzeug, Dekoartikel, Hausrat und Heimtextilien. Außerdem gibt es Bücher, Musik, Filme, Taschen, Koffer, Rucksäcke und Möbel. Komm bei uns vorbei. Wir freuen uns auf deinen Besuch.</p>
  </section>
  <section class="home-hours" aria-labelledby="home-stores-heading">
    <div class="section-heading"><h2 id="home-stores-heading">fairstores in den Kölner Veedeln</h2></div>
    <div class="home-store-districts">
      <details>
        <summary>fairstore Kalk</summary>
        <address>Kalker Hauptstraße 177<br>51103 Köln</address>
      </details>
      <details>
        <summary>fairstore Mülheim</summary>
        <address>Buchheimer Straße 46<br>51063 Köln</address>
      </details>
      <details>
        <summary>fairstore Südstadt</summary>
        <address>Severinstraße 57<br>50678 Köln</address>
      </details>
      <details>
        <summary>fairstore Eigelstein</summary>
        <address>Eigelstein 117<br>50668 Köln</address>
      </details>
      <details>
        <summary>fairstore Porz</summary>
        <address>Hermannstr. 1–3<br>51143 Köln</address>
      </details>
    </div>
    <div class="section-heading"><h2 id="home-hours-heading">Öffnungszeiten</h2></div>
    <div class="grid grid-two">
      <article class="card">
        <h3>Öffnungszeiten der fairstores Köln</h3>
        <p><strong>Montag bis Freitag</strong><br>10–18 Uhr</p>
        <p><strong>Samstag</strong><br>10–16 Uhr</p>
      </article>
      <article class="card">
        <h3>Öffnungszeiten des Spendenlagers Poll</h3>
        <p><strong>Montag bis Freitag</strong><br>08:30–16 Uhr</p>
        <p class="muted">Öffnungszeiten für Spendenannahmen</p>
      </article>
    </div>
  </section>
  <div class="grid grid-two home-feature-grid">
    <a class="card feature-card" href="#/spenden">
      <img class="feature-photo" src="images/Spenden-hero.jpg" alt="">
      <div class="feature-copy"><h2>Ich möchte etwas spenden</h2><p>Was kann ich abgeben? Bedingungen, Kategorien und Abgabeorte.</p></div>
      <span class="button">Spenden entdecken</span>
    </a>
    <a class="card feature-card" href="#/faircard">
      <img class="feature-photo" src="images/faircard-hero.jpg" alt="">
      <div class="feature-copy"><h2>Ich möchte die faircard nutzen</h2><p>Bis zu 3 % Rabatt für alle; bis zu 30 % mit passendem Nachweis.</p></div>
      <span class="button">faircard entdecken</span>
    </a>
  </div>
  <section class="section-block home-about" aria-labelledby="home-about-heading">
    <div class="home-about-banner">
      <h2 id="home-about-heading">Über fairstore</h2>
      <p>Mehr als Secondhand – nachhaltig, sozial und fair.</p>
    </div>
    <div class="grid grid-three">
      <article class="card">
        <h3>Nachhaltig in Köln</h3>
        <p>Warenspenden aus dem Kölner Raum werden in den fairstores für Kölner angeboten. Die Wiederverwendung schont Ressourcen.</p>
      </article>
      <article class="card">
        <h3>Faire Chancen</h3>
        <p>Als Inklusionsbetrieb beschäftigt fairstore seit 2011 Menschen mit Schwerbehinderung und Menschen, die nach längerer Arbeitslosigkeit eine neue Perspektive suchen.</p>
      </article>
      <article class="card">
        <h3>Gerechte Preise</h3>
        <p>Secondhandware gibt es zu günstigen Preisen. Mit der faircard erhalten Menschen mit nachweislich geringem Einkommen je nach Ware bis zu 30 % Rabatt.</p>
      </article>
    </div>
  </section>
  <section class="section-block home-faq" aria-labelledby="home-faq-heading">
    <div class="section-heading"><h2 id="home-faq-heading">Häufige Fragen</h2></div>
    <div class="faq-list">${faqs.map((item, index) => `<details${index === 0 ? " open" : ""}><summary>${item.question}</summary><div class="faq-answer">${item.answer}</div></details>`).join("")}</div>
  </section>
  `;
}

function pageAbout() {
  return `${pageHero("hero--about", "fairstore Köln", "Über fairstore", "Der fairstore ist ein Secondhand-Kaufhaus in Köln, in dem du einkaufen und Sachspenden abgeben kannst.")}
    <a class="back-link" href="#/">← Zur Startseite</a>
    <section class="section-block" aria-label="Über fairstore">
      <div class="section-heading"><h2>Was uns ausmacht</h2></div>
      <div class="grid grid-three">
        <article class="card">
          <h3>Nachhaltig in Köln</h3>
          <p>Warenspenden aus dem Kölner Raum werden in den fairstores für Kölner angeboten. Die Wiederverwendung schont Ressourcen.</p>
        </article>
        <article class="card">
          <h3>Faire Chancen</h3>
          <p>Als Inklusionsbetrieb beschäftigt fairstore seit 2011 Menschen mit Schwerbehinderung und Menschen, die nach längerer Arbeitslosigkeit eine neue Perspektive suchen.</p>
          <p>Unsere Mitarbeitenden probieren sich bei uns aus, finden ihren Weg und haben Spaß an ihrer Tätigkeit.</p>
        </article>
        <article class="card">
          <h3>Gerechte Preise</h3>
          <p>Secondhandware gibt es zu günstigen Preisen. Mit der faircard erhalten Menschen mit nachweislich geringem Einkommen je nach Ware bis zu 30 % Rabatt.</p>
        </article>
      </div>
    </section>
    <section class="section-block" aria-labelledby="about-assortment-heading">
      <div class="section-heading"><h2 id="about-assortment-heading">Entdecke unser Sortiment</h2></div>
      <p>Unser Secondhandkaufhaus bietet alles, was das Herz begehrt: Bei uns findest du Bekleidung, Spielzeug, Dekoartikel, Hausrat und Heimtextilien. Außerdem gibt es Bücher, Musik, Filme, Taschen, Koffer, Rucksäcke und Möbel. Komm bei uns vorbei. Wir freuen uns auf deinen Besuch.</p>
    </section>
    <section class="section-block card" aria-label="faircard">
      <h2>Die faircard – fair einkaufen für alle.</h2>
      <p>Die faircard bietet Einkaufsvorteile in allen fünf fairstores.</p>
      <p>Bis zu 3 % Rabatt für alle Kund:innen</p>
      <p>Bis zu 30 % Rabatt mit Nachweis</p>
      <a class="button" href="#/faircard">faircard entdecken</a>
    </section>
    <p class="section-block"><a href="https://www.diakonie-michaelshoven.de/fileadmin/default/downloads/angebote/weitere-angebote/fairstore-altarfalz.pdf" target="_blank" rel="noopener noreferrer">fairstore-Broschüre als PDF ansehen</a></p>`;
}

function pageDonations() {
  return `${pageHero("hero--donations", "Spenden", "Was kann ich spenden?", "Finde heraus, welche Spenden aktuell angenommen werden.")}
    <a class="back-link" href="#/">← Zur Startseite</a>
    <form class="search-form" id="donation-search">
      <label class="sr-only" for="donation-query">Was möchtest du spenden?</label>
      <input id="donation-query" name="query" type="search" placeholder="Was möchtest du spenden?" autocomplete="off">
      <button type="submit">Suchen</button>
    </form>
    <div id="search-results" class="search-results" role="status" aria-live="polite"></div>
    <section class="donation-categories" id="donation-categories" aria-labelledby="donation-categories-heading">
      <div class="section-heading"><h2 id="donation-categories-heading">Kategorien</h2></div>
      <div class="category-grid" id="category-grid">${categories.map(categoryCard).join("")}</div>
    </section>`;
}

function pageDonationCategory(id) {
  const category = categories.find(item => item.id === id);
  if (!category) return pageDonations();
  const info = donationCategoryInformation(id);
  let summary = donationSearchDetails(category, category.search[0]);
  if (category.status === "partial") {
    const acceptedSummary = info.acceptedSummary || info.accepted;
    summary = {
      status: category.status,
      label: donationStatusLabel(category.status),
      message: `<span>Aktuell angenommen:</span> ${acceptedSummary.map(item => `<span>${item}</span>`).join(", ")}. <span>${info.no}</span>`,
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach, wenn dein Gegenstand hier nicht ausdrücklich als angenommen aufgeführt ist. Eine Abgabe ist nur während der Öffnungszeiten möglich."
    };
  } else {
    summary.status = category.status;
    summary.label = donationStatusLabel(category.status);
  }
  return `<a class="back-link" href="#/spenden">← Zurück zu Spenden</a>
    <p class="eyebrow"><span>Spenden</span> · <span>${category.title}</span></p>
    <div class="donation-result-group">
      ${donationSummaryCard(category, summary, `${category.title} spenden`, "h1", false)}
      ${donationInformationGrid(info, category.id)}
    </div>
    <section class="section-block donation-categories" aria-labelledby="more-donation-categories">
      <div class="section-heading"><h2 id="more-donation-categories">Weitere Spendenkategorien</h2></div>
      <div class="category-grid">${categories.filter(item => item.id !== category.id).map(categoryCard).join("")}</div>
    </section>`;
}

function pageDonationConditions() {
  return `<a class="back-link" href="#/spenden">← Zurück zu Spenden</a>
    <p class="eyebrow">Spenden</p><h1>Spendenbedingungen</h1>
    <p class="lede">Die wichtigsten bekannten Hinweise auf einen Blick.</p>
    <div class="grid grid-two">
      <section class="card"><h2>Zustand</h2><p>Spenden müssen gut erhalten, sauber und vollständig sein.</p></section>
      <section class="card"><h2>Mengenbegrenzung</h2><p>Pro Spende ist ein blauer Sack oder eine Umzugskiste vorgesehen.</p></section>
      <section class="card"><h2>Derzeit nicht angenommen</h2><ul class="fact-list"><li>Gläser sowie Wein- und Sektgläser</li><li>Sommerbekleidung</li><li>Elektrogeräte</li></ul></section>
      <section class="card"><h2>Möbel & größere Spenden</h2><p>Möbelspenden bitte vorab mit Fotos per E-Mail anfragen: <a href="mailto:spendenlager@diakonie-michaelshoven.de">spendenlager@diakonie-michaelshoven.de</a>.</p><p>Weitere Regeln für Großspenden sind nicht bestätigt.</p></section>
      <section class="card"><h2>Abgabe</h2><p>Spenden können während der Öffnungszeiten in den fairstores oder im Spendenlager in Poll abgegeben werden.</p><a href="#/standorte">Standorte und Zeiten</a></section>
      <section class="card"><h2>Saisonale Spendenzeiten</h2><p>Im April: Frühlings- und Sommersachen. Ende September: Herbst- und Wintersachen.</p><p class="muted">Die aktuell angenommene Auswahl kann davon abweichen; beachte die Hinweise zu aktuellen Sachspenden.</p></section>
    </div>`;
}

function pageDonationChecker() {
  return `<a class="back-link" href="#/spenden">← Zurück zu Spenden</a>
    <p class="eyebrow">Spenden</p><h1>Spende prüfen</h1>
    <p class="lede">Eine schnelle, unverbindliche Orientierung anhand der vorliegenden Annahmehinweise.</p>
    <form class="check-form" id="donation-check">
      <div class="field"><label for="item-category">Was möchtest du abgeben?</label><select class="form-control" id="item-category" name="category" required>
        ${categories.map(item => `<option value="${item.id}">${item.title}</option>`).join("")}
      </select></div>
      <div class="field"><label for="item-condition">In welchem Zustand ist der Gegenstand?</label><select class="form-control" id="item-condition" name="condition" required>
        <option value="good">Gut erhalten, sauber und vollständig</option><option value="uncertain">Ich bin unsicher</option><option value="poor">Beschädigt, schmutzig oder unvollständig</option>
      </select></div>
      <div class="field"><label for="item-quantity">Menge (optional)</label><select class="form-control" id="item-quantity" name="quantity">
        <option value="one">Ein Sack oder eine Umzugskiste</option><option value="more">Mehr als ein Sack/eine Kiste</option>
      </select></div>
      <button type="submit">Ergebnis anzeigen</button>
    </form><div class="result" id="donation-result" role="status" aria-live="polite" hidden></div>`;
}

function pageFaircard() {
  return `${pageHero("hero--faircard", "faircard", "Die faircard – fair einkaufen für alle.", "Die faircard bietet Einkaufsvorteile in allen fünf fairstores.")}
    <a class="back-link" href="#/">← Zur Startseite</a>
    <div class="grid grid-two">
      <section class="card faircard-tile"><img class="faircard-tile-image" src="images/faircard-kachel.png" alt="faircard-Karte"><div class="faircard-tile-content"><h2>Bis zu 3 % Rabatt für alle Kund:innen</h2></div></section>
      <section class="card faircard-tile"><img class="faircard-tile-image" src="images/faircard-kachel.png" alt="faircard-Karte"><div class="faircard-tile-content"><h2>Bis zu 30 % Rabatt mit Nachweis</h2></div></section>
    </div>
    <div class="detail-columns">
      <section class="card"><h2>Wer kann sie bekommen?</h2><p>Alle Kund:innen können die faircard erhalten. Für den höheren Rabatt wird ein Nachweis über geringes Einkommen benötigt. Auch Student:innen können sie mit Student:innenausweis erhalten.</p></section>
      <section class="card proof-card"><h2>Nachweise</h2><ul class="fact-list"><li>Köln-Pass</li><li>Bewilli&shy;gungs&shy;bescheid (ALG I, ALG II, Sozial&shy;geld)</li><li>BAföG-/BAB-Bescheid</li><li>Wohngeld&shy;bescheid</li><li>Bescheid über Kinder&shy;geld&shy;zuschlag</li><li>Einkommens&shy;nachweis (Gehalt, Rente, Ausbildung)</li><li>Student:innen&shy;ausweis</li></ul></section>
    </div>
    <section class="faircard-application section-block" aria-labelledby="faircard-application-heading">
      <h2 id="faircard-application-heading">faircard beantragen</h2>
      <p>Ablauf der Beantragung</p>
      <ol class="fact-list">
        <li>Nachweis vorbereiten; für den höheren Rabatt ist ein aktuell gültiger Nachweis erforderlich.</li>
        <li>faircard an der Kasse erfragen oder den Antrag ausfüllen.</li>
        <li>Antrag und Kopie des Nachweises per E-Mail oder Post einreichen.</li>
        <li>Die faircard wird laut den vorliegenden Angaben zeitnah zugeschickt.</li>
      </ol>
      <a class="button faircard-application-button" href="#/faircard/beantragen">faircard beantragen</a>
    </section>`;
}

function pageFaircardCheck() {
  const options = [
    ["koelnpass", "Köln-Pass"],
    ["alg", "Bewilligungsbescheid: ALG I / ALG II / Sozialgeld"],
    ["wohngeld", "Wohngeldbescheid"],
    ["grundsicherung", "Grundsicherung"],
    ["bafoeg", "BAföG- oder BAB-Bescheid"],
    ["kinderzuschlag", "Bescheid über Kindergeldzuschlag"],
    ["einkommen", "Sonstiger Einkommensnachweis"],
    ["student", "Student:innenausweis"],
    ["unsicher", "Ich bin unsicher"]
  ];
  return `<a class="back-link" href="#/faircard">← Zurück zur faircard</a>
    <p class="eyebrow">faircard</p><h1>Nachweis prüfen</h1>
    <p class="lede">Wähle deinen Nachweis. Die Rückmeldung ist eine unverbindliche Orientierung, keine Anspruchsbestätigung.</p>
    <form class="check-form" id="faircard-check">
      <div class="field"><label for="proof-type">Welchen Nachweis hast du?</label><select class="form-control" id="proof-type" name="proof" required>
        ${options.map(([id, title]) => `<option value="${id}">${title}</option>`).join("")}
      </select></div><button type="submit">Hinweis anzeigen</button>
    </form><div class="result" id="faircard-result" role="status" aria-live="polite" hidden></div>`;
}

function pageFaircardApply() {
  return `<a class="back-link" href="#/faircard">← Zurück zur faircard</a>
    <p class="eyebrow">faircard</p><h1>faircard beantragen</h1>
    <div class="section-block"><a class="button" href="#/faircard/antrag">Offiziellen Antrag herunterladen</a></div>
    <div class="grid grid-three section-block">
      <section class="card"><h2>Im fairstore</h2><p>An der Kasse nach der faircard fragen.</p></section>
      <section class="card"><h2>Per E-Mail</h2><p>fairstore@michaelshoven.de</p><a href="mailto:fairstore@michaelshoven.de">E-Mail öffnen</a></section>
      <section class="card"><h2>Per Post</h2><address>Diakonie Michaelshoven Soziale Hilfen gGmbH<br>Verwaltung fairstore<br>Poller Kirchweg 61<br>51105 Köln</address></section>
    </div>`;
}

function pageFaircardForm() {
  const pdfPath = "daten/antrag-faircard-fairstore.pdf";
  return `<a class="back-link" href="#/faircard/beantragen">← Zurück zur Antragstellung</a>
    <p class="eyebrow">faircard</p><h1>Offizieller faircard-Antrag</h1>
    <p class="lede">Fülle den Antrag im PDF-Viewer aus. Speichere anschließend die ausgefüllte PDF-Datei über die Download- oder Speichern-Funktion des Viewers lokal auf deinem Gerät.</p>
    <p class="section-block"><a class="button" href="${pdfPath}" target="_blank" rel="noopener noreferrer">PDF separat öffnen</a></p>
    <iframe class="pdf-viewer" src="${pdfPath}" title="Offizieller faircard-Antrag als PDF"></iframe>`;
}

function pageLocations(id) {
  if (id) {
    const location = locations.find(item => item.id === id);
    if (!location) return pageLocations();
    return `<a class="back-link" href="#/standorte">← Zurück zu Standorten</a>
      <p class="eyebrow">Standorte</p><h1>${location.name}</h1>
      <section class="card address-card"><h2>Adresse & Kontakt</h2><address>${location.address}<br>${location.postcode}</address><a class="phone" href="tel:${location.tel}">${location.phone}</a>
      ${location.store
        ? "<h2 class=\"section-block\">Öffnungszeiten</h2><p>Montag bis Freitag 10–18 Uhr<br>Samstag 10–16 Uhr</p>"
        : "<h2 class=\"section-block\">Spendenannahme</h2><p>Montag bis Freitag 08:30–16 Uhr</p>"}
      <p>Spendenannahme gemäß den vorliegenden Angaben: während der Öffnungszeiten in den fairstores oder im Spendenlager in Poll.</p></section>`;
  }
  return `${pageHero("hero--locations", "Standorte", "Finde deinen fairstore", "Fünf fairstores in Köln sowie das Spendenlager in Poll.")}
    <a class="back-link" href="#/">← Zur Startseite</a>
    <section class="section-block" aria-labelledby="location-map-heading">
      <h2 id="location-map-heading">Standorte auf der Karte</h2>
      ${locationMap()}
      <p class="muted">Die Karte zeigt nur die fünf fairstores, nicht das Spendenlager in Poll.</p>
    </section>
    <div class="grid grid-three location-grid section-block">${locations.map(locationCard).join("")}</div>`;
}

function pageFaq() {
  return `<a class="back-link" href="#/">← Zur Startseite</a>
    <p class="eyebrow">Hilfe</p><h1>Häufige Fragen</h1>
    <div class="faq-list">${faqs.map((item, index) => `<details${index === 0 ? " open" : ""}><summary>${item.question}</summary><div class="faq-answer">${item.answer}</div></details>`).join("")}</div>`;
}

function pageLegal(name) {
  if (name === "impressum") {
    return `<a class="back-link" href="#/">← Zur Startseite</a>
      <p class="eyebrow">Information</p><h1>Impressum</h1>
      <p class="lede">Angaben nach § 5 Digitale-Dienste-Gesetz (DDG), soweit anwendbar.</p>
      <section class="card" aria-labelledby="impressum-betreiber">
        <h2 id="impressum-betreiber">Betreiberin dieser Website</h2>
        <address>
          Sarah Nachname<br>
           Str. XY<br>
          PLZ Stadt
        </address>
        <p>Kontakt: E-Mail</p>
        <p>Diese Website ist ein eigenständiges Studierendenprojekt und keine offizielle Website der Diakonie Michaelshoven.</p>
      </section>
      <section class="card section-block" aria-labelledby="impressum-weitere-angaben">
        <h2 id="impressum-weitere-angaben">Weitere Angaben, falls zutreffend</h2>
        <p>Bitte vor der Veröffentlichung prüfen und nur die Angaben ergänzen, die auf die Betreiberin zutreffen:</p>
        <ul class="fact-list">
          <li>Rechtsform und vertretungsberechtigte Person, falls eine juristische Person Betreiberin ist</li>
          <li>Register, Registergericht und Registernummer</li>
          <li>Umsatzsteuer-Identifikationsnummer oder Wirtschafts-Identifikationsnummer</li>
          <li>Zuständige Aufsichtsbehörde oder berufsrechtliche Angaben, falls erforderlich</li>
        </ul>
        <p>Falls Angaben zum Gesellschaftskapital gemacht werden, sind außerdem die gesetzlich geforderten Kapitalangaben zu prüfen.</p>
      </section>
      <p class="status-note section-block">Vor Veröffentlichung müssen die markierten Kontakt- und Adressfelder ausgefüllt und die Anwendbarkeit der weiteren Pflichtangaben geprüft werden.</p>
      <p><a href="https://www.gesetze-im-internet.de/ddg/__5.html" target="_blank" rel="noopener noreferrer">§ 5 DDG im Wortlaut</a></p>`;
  }

  return `<a class="back-link" href="#/">← Zur Startseite</a>
    <p class="eyebrow">Information</p><h1>Datenschutz</h1>
    <p class="lede">Hinweise zur Verarbeitung personenbezogener Daten auf dieser Projektwebsite.</p>
    <p class="status-note">Vor Veröffentlichung ergänzen bzw. prüfen: vollständiger rechtlicher Name, ladungsfähige Anschrift und E-Mail-Adresse der verantwortlichen Person sowie die für das GitHub-Hosting geltenden Angaben zu Speicherdauer, Unterauftragnehmern und möglichen Drittlandübermittlungen.</p>

    <section class="card section-block" aria-labelledby="datenschutz-verantwortliche">
      <h2 id="datenschutz-verantwortliche">Verantwortliche</h2>
      <address>
        <span>Sarah Nachname</span>
        <span>Str. x,</span>
        <span>PLZ Stadt</span>
      </address>
      <p>E-Mail: e-mail</p>
      <p>Diese Website ist ein eigenständiges Studierendenprojekt und wird nicht von der Diakonie Michaelshoven als offizielle Website betrieben.</p>
      <p>Nach den vorliegenden Angaben ist keine Datenschutzbeauftragte bestellt.</p>
    </section>

    <section class="card section-block" aria-labelledby="datenschutz-hosting">
      <h2 id="datenschutz-hosting">Aufruf der Website und Hosting durch GitHub Pages</h2>
      <p>Diese statische Website wird über GitHub Pages bereitgestellt. Beim Aufruf werden technisch erforderliche Verbindungsdaten an den Hostinganbieter übermittelt. GitHub weist darauf hin, dass bei Besuchen von GitHub-Pages-Websites IP-Adressen zu Sicherheitszwecken protokolliert und gespeichert werden. Welche weiteren Zugriffsdaten verarbeitet werden und wie lange sie gespeichert bleiben, richtet sich nach dem konkreten Hostingverhältnis und den aktuellen Angaben von GitHub.</p>
      <p>Soweit die Betreiberin Zugriffsdaten verarbeitet, dient dies der Bereitstellung und Sicherheit der Website. Rechtsgrundlage ist ihr berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an einem funktionsfähigen und sicheren Onlineangebot. GitHub verarbeitet Daten außerdem nach den eigenen Datenschutzinformationen.</p>
      <p>Bitte prüfe vor Veröffentlichung die für dein Hosting geltenden Vertragsbedingungen, insbesondere die Rollenverteilung, Speicherdauer, Unterauftragnehmer und etwaige Übermittlungen außerhalb des Europäischen Wirtschaftsraums. Eine konkrete Speicherdauer oder ein bestimmter Übermittlungsmechanismus lässt sich aus den Projektdateien nicht feststellen.</p>
      <ul class="fact-list">
        <li><a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener noreferrer">GitHub Pages: Informationen zum Hosting und zu Zugriffsdaten</a></li>
        <li><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a></li>
      </ul>
    </section>

    <section class="card section-block" aria-labelledby="datenschutz-formulare">
      <h2 id="datenschutz-formulare">Such- und Prüf-Funktionen</h2>
      <p>Die Suchfunktion für Spenden sowie die Auswahlfelder zur Spenden- und faircard-Prüfung werden ausschließlich in deinem Browser verarbeitet. Die eingegebenen Suchbegriffe und Auswahlwerte werden nach dem geprüften Projektcode nicht an die Betreiberin übertragen und von dieser Website nicht dauerhaft gespeichert.</p>
      <p>Der Projektcode setzt keine Cookies und verwendet Local Storage ausschließlich zum Speichern der Sprachauswahl. Analyse- oder Trackingdienste werden nicht eingesetzt. Es sind keine externen Schriftarten, Karten oder sonstigen Inhalte eingebettet. Diese Aussage betrifft den Website-Code; eine eigenständige Verarbeitung durch den Hostinganbieter bleibt davon unberührt.</p>
      <p>Die Website verlangt keine personenbezogenen Angaben für ihre Such- und Prüffunktionen. Eine automatisierte Entscheidungsfindung oder Profiling im Sinne von Art. 22 DSGVO findet durch diese Funktionen nicht statt.</p>
    </section>

    <section class="card section-block" aria-labelledby="datenschutz-links">
      <h2 id="datenschutz-links">E-Mail- und externe Links</h2>
      <p>Ein E-Mail-Link öffnet dein E-Mail-Programm. Erst wenn du selbst eine Nachricht absendest, werden die darin enthaltenen Daten an die ausgewählte E-Mail-Adresse übermittelt. Der Kontaktlink dieser Projektwebsite verweist auf fairstore@michaelshoven.de; für die dortige Verarbeitung ist die jeweilige empfangende Stelle verantwortlich.</p>
      <p>Links zur Website der Diakonie Michaelshoven und zu dort gehosteten Dokumenten führen zu externen Angeboten. Beim Aufruf können technische Daten, insbesondere deine IP-Adresse, an deren Betreiber übermittelt werden. Für deren Datenverarbeitung gelten die Datenschutzhinweise des jeweiligen Anbieters.</p>
    </section>

    <section class="card section-block" aria-labelledby="datenschutz-rechte">
      <h2 id="datenschutz-rechte">Deine Rechte</h2>
      <p>Im Rahmen der gesetzlichen Voraussetzungen hast du das Recht auf Auskunft über deine personenbezogenen Daten (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Soweit eine Verarbeitung auf einer Einwilligung beruht, kannst du diese mit Wirkung für die Zukunft widerrufen.</p>
      <p>Du kannst dich außerdem bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere bei der für Nordrhein-Westfalen zuständigen Landesbeauftragten für Datenschutz und Informationsfreiheit (LDI NRW): <a href="https://www.ldi.nrw.de/kontakt" target="_blank" rel="noopener noreferrer">Kontakt zur LDI NRW</a>.</p>
      <p>Zur Ausübung deiner Rechte kannst du die oben genannte verantwortliche Person kontaktieren. Bitte ergänze deren Kontaktangaben vor der Veröffentlichung.</p>
    </section>

    <p class="section-block"><a href="https://www.gesetze-im-internet.de/ttdsg/__25.html" target="_blank" rel="noopener noreferrer">§ 25 TDDDG im Wortlaut</a></p>`;
}

function render(shouldScroll = true) {
  const route = window.location.hash.replace(/^#\/?/, "");
  const [section = "", sub = ""] = route.split("/");
  let html;
  if (!section) html = pageHome();
  else if (section === "ueber-fairstore") html = pageAbout();
  else if (section === "spenden" && !sub) html = pageDonations();
  else if (section === "spenden" && sub === "bedingungen") html = pageDonationConditions();
  else if (section === "spenden" && sub === "pruefer") html = pageDonationChecker();
  else if (section === "spenden") html = pageDonationCategory(sub);
  else if (section === "faircard" && !sub) html = pageFaircard();
  else if (section === "faircard" && sub === "pruefen") html = pageFaircardCheck();
  else if (section === "faircard" && sub === "beantragen") html = pageFaircardApply();
  else if (section === "faircard" && sub === "antrag") html = pageFaircardForm();
  else if (section === "standorte") html = pageLocations(sub);
  else if (section === "faq") html = pageFaq();
  else if (section === "impressum" || section === "datenschutz") html = pageLegal(section);
  else html = pageHome();

  app.innerHTML = html;
  const currentPath = `/${section}${sub ? `/${sub}` : ""}`;
  document.querySelectorAll(".primary-navigation a, .mobile-tab-bar a").forEach(link => {
    const path = link.dataset.route;
    const active = path === currentPath || (path !== "/" && currentPath.startsWith(`${path}/`));
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  translateTree(document.documentElement);
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (shouldScroll) window.scrollTo(0, 0);
}

function normalizeDonationSearch(value) {
  const locale = currentLanguage === "de-easy" ? "de" : currentLanguage;
  let normalized = String(value || "")
    .toLocaleLowerCase(locale)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss");
  if (locale === "de") {
    normalized = normalized.replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u");
  }
  return normalized.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function donationSearchTermMatches(query, term) {
  const normalizedQuery = normalizeDonationSearch(query);
  const normalizedTerm = normalizeDonationSearch(term);
  if (!normalizedQuery) return false;

  const queryTokens = normalizedQuery.split(/\s+/);
  const termTokens = normalizedTerm.split(/\s+/);
  const compactQuery = normalizedQuery.replace(/\s/g, "");
  const compactTerm = normalizedTerm.replace(/\s/g, "");
  const meaningfulQueryTokens = queryTokens.filter(token => token.length > 1);

  return compactTerm.startsWith(compactQuery) ||
    compactQuery.startsWith(compactTerm) ||
    meaningfulQueryTokens.length > 0 &&
      meaningfulQueryTokens.every(queryToken =>
        termTokens.some(termToken => termToken.startsWith(queryToken)));
}

function exactDonationTerms(query, terms) {
  const normalizedQuery = normalizeDonationSearch(query);
  const compactQuery = normalizedQuery.replace(/\s/g, "");
  return terms.filter(term =>
    normalizeDonationSearch(term).replace(/\s/g, "") === compactQuery);
}

function pluralDonationTerms(query, terms) {
  const compactQuery = normalizeDonationSearch(query).replace(/\s/g, "");
  const pluralEndings = ["e", "en", "n", "er", "s"];
  return terms.filter(term => {
    const compactTerm = normalizeDonationSearch(term).replace(/\s/g, "");
    return pluralEndings.some(ending =>
      compactTerm === `${compactQuery}${ending}` ||
      compactQuery === `${compactTerm}${ending}`);
  });
}

function matchingDonationTerms(query, terms) {
  const exactMatches = exactDonationTerms(query, terms);
  return exactMatches.length
    ? exactMatches
    : terms.filter(term => donationSearchTermMatches(query, term));
}

function matchingSpecificDonationTerms(query, terms) {
  const compactQuery = normalizeDonationSearch(query).replace(/\s/g, "");
  if (compactQuery.length < 2) return [];

  const exactMatches = exactDonationTerms(query, terms);
  if (exactMatches.length) return exactMatches;

  const queryTokens = normalizeDonationSearch(query).split(/\s+/).filter(token => token.length > 1);
  return terms.filter(term => {
    const normalizedTerm = normalizeDonationSearch(term);
    const termTokens = normalizedTerm.split(/\s+/);
    if (termTokens.length === 1) {
      const compactTerm = normalizedTerm.replace(/\s/g, "");
      return compactTerm.startsWith(compactQuery) || compactQuery.startsWith(compactTerm);
    }
    return termTokens.every(termToken =>
      queryTokens.some(queryToken => termToken.startsWith(queryToken)));
  });
}

function donationSearchDetails(category, query) {
  if (matchingDonationTerms(query, [...localizedSpecialSearchTerms("mattress"), "Matratze"]).length) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Große Hygieneartikel wie Matratzen, die nicht in der Waschmaschine gereinigt werden können, werden nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (matchingDonationTerms(query, [...localizedSpecialSearchTerms("hygiene"), "Hygieneartikel"]).length) {
    return {
      status: "unknown",
      label: "Noch nicht bestätigt",
      message: "Große Hygieneartikel, die nicht in der Waschmaschine gereinigt werden können, werden nicht angenommen. Für andere Hygieneartikel ist die Annahme nicht bestätigt.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach. Bei bestätigter Annahme sind kleine Mengen (ein Sack oder eine Kiste) in den fünf fairstores oder im Spendenlager Poll abzugeben."
    };
  }
  if (!category) {
    return {
      status: "unknown",
      label: "Noch nicht bestätigt",
      message: "Für diesen Gegenstand finde ich keine bestätigte Annahmeinformation.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach. Bei bestätigter Annahme sind kleine Mengen (ein Sack oder eine Kiste) in den fünf fairstores oder im Spendenlager Poll abzugeben."
    };
  }
  if (category.id === "elektrogeraete") {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Elektrogeräte werden nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (category.id === "hausrat" && matchingSpecificDonationTerms(query, localizedSearchTerms(category, "rejectedSearchTerms")).length) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Gläser sowie Wein- und Sektgläser werden momentan nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (category.id === "kleidung" && matchingSpecificDonationTerms(query, localizedSearchTerms(category, "rejectedSearchTerms")).length) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Sommerbekleidung wird momentan nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (category.id === "kleidung" && !matchingSpecificDonationTerms(query, localizedSearchTerms(category, "acceptedSearchTerms")).length) {
    return {
      status: "partial",
      label: donationStatusLabel("partial"),
      message: "Aktuell angenommen: Winterkleidung für Erwachsene und Kinder. Sommerbekleidung wird derzeit nicht angenommen.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach, wenn dein Gegenstand hier nicht ausdrücklich als angenommen aufgeführt ist. Eine Abgabe ist nur während der Öffnungszeiten möglich."
    };
  }
  if (category.id === "schuhe" && !matchingSpecificDonationTerms(query, localizedSearchTerms(category, "acceptedSearchTerms")).length) {
    return {
      status: "unknown",
      label: "Noch nicht bestätigt",
      message: "Aktuell werden Winterschuhe angenommen. Für diese konkreten Schuhe ist die Annahme nicht bestätigt.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach. Angenommene Spenden können in kleinen Mengen (ein Sack oder eine Kiste) in den fünf fairstores oder im Spendenlager Poll abgegeben werden."
    };
  }
  if (category.id === "hausrat" && !matchingSpecificDonationTerms(query, localizedSearchTerms(category, "acceptedSearchTerms")).length) {
    return {
      status: "unknown",
      label: "Noch nicht bestätigt",
      message: "Einige Hausratartikel werden angenommen. Für diesen konkreten Gegenstand ist die Annahme nicht bestätigt.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach. Angenommene Spenden können in kleinen Mengen (ein Sack oder eine Kiste) in den fünf fairstores oder im Spendenlager Poll abgegeben werden."
    };
  }
  if (category.id === "moebel") {
    return {
      status: "inquiry",
      label: donationStatusLabel("inquiry"),
      message: "Möbelspenden bitte vorab mit Fotos per E-Mail anfragen.",
      dropoff: '<a href="mailto:spendenlager@diakonie-michaelshoven.de">Möbelanfrage an das Spendenlager senden</a>.'
    };
  }
  if (category.id === "medien") {
    return {
      status: "accepted",
      label: donationStatusLabel("accepted"),
      message: "Musik und Filme werden als Spende angenommen, darunter CDs, DVDs und Schallplatten.",
      dropoff: "In einem der fünf fairstores oder im Spendenlager Poll. Abgabe in kleinen Mengen (ein Sack oder eine Kiste) während der Öffnungszeiten."
    };
  }
  return {
    status: "accepted",
    label: donationStatusLabel("accepted"),
    message: "Diese Spendenart wird aktuell angenommen. Der Gegenstand muss gut erhalten, sauber und vollständig sein.",
    dropoff: "In einem der fünf fairstores oder im Spendenlager Poll. Abgabe in kleinen Mengen (ein Sack oder eine Kiste) während der Öffnungszeiten."
  };
}

function showDonationResults(query) {
  const container = document.querySelector("#search-results");
  const input = document.querySelector("#donation-query");
  const categoryGrid = document.querySelector("#category-grid");
  const categorySection = document.querySelector("#donation-categories");
  if (!container) return;
  const normalized = String(query || "").trim();
  if (!normalized) {
    container.innerHTML = "";
    if (input) input.dataset.status = "";
    if (categorySection) categorySection.hidden = false;
    if (categoryGrid) categoryGrid.querySelectorAll(".category-card").forEach(card => {
      card.hidden = false;
    });
    return;
  }
  const exactMatches = categories.map(category => ({
    category,
    terms: exactDonationTerms(normalized, localizedSearchTerms(category, "search"))
  })).filter(match => match.terms.length);
  const matches = exactMatches.length
    ? categories.map(category => ({
      category,
      terms: exactDonationTerms(normalized, localizedSearchTerms(category, "search")).length
        ? exactDonationTerms(normalized, localizedSearchTerms(category, "search"))
        : pluralDonationTerms(normalized, localizedSearchTerms(category, "search"))
    })).filter(match => match.terms.length)
    : categories.map(category => ({
      category,
      terms: matchingDonationTerms(normalized, localizedSearchTerms(category, "search"))
    })).filter(match => match.terms.length);
  const results = matches.length ? matches : [null];
  if (categorySection) categorySection.hidden = false;
  if (categoryGrid) {
    const matchedIds = new Set(matches.map(match => match.category.id));
    const cards = [...categoryGrid.querySelectorAll(".category-card")];
    cards.forEach(card => {
      card.hidden = matchedIds.has(card.dataset.categoryId);
    });
  }
  if (input) {
    const firstResult = donationSearchDetails(results[0] && results[0].category, normalized);
    input.dataset.status = donationStatusType(firstResult.status);
  }
  container.innerHTML = `<div class="search-results-list">${results.map(match => {
    const category = match && match.category;
    const info = donationSearchDetails(category, normalized);
    const title = category ? `${category.title} spenden` : "Keine passende Kategorie gefunden";
    const detailInfo = category ? donationCategoryInformation(category.id) : null;
    return `<div class="donation-result-group">
      ${donationSummaryCard(category, info, title, "h2", Boolean(category))}
      ${detailInfo ? donationInformationGrid(detailInfo, category.id) : ""}
    </div>`;
  }).join("")}</div>`;
  translateTree(container);
}

function donationResult(data) {
  const category = categories.find(item => item.id === data.get("category"));
  const categoryId = category.id;
  const result = document.querySelector("#donation-result");
  let title;
  let message;
  let next;

  if (data.get("condition") === "poor") {
    title = "Wird voraussichtlich nicht angenommen";
    message = "Die vorliegenden Bedingungen verlangen gut erhaltene, saubere und vollständige Spenden.";
    next = "Bitte nur gut erhaltene, saubere und vollständige Gegenstände abgeben.";
  } else if (["elektrogeraete", "kleidung", "schuhe", "hausrat"].includes(categoryId)) {
    title = "Bitte Bedingungen beachten";
    message = categoryId === "elektrogeraete"
      ? "Elektrogeräte werden nicht angenommen."
      : categoryId === "hausrat"
        ? "Hausrat wird teilweise angenommen; Gläser sowie Wein- und Sektgläser werden momentan nicht angenommen."
        : categoryId === "schuhe"
          ? "Aktuell werden Winterschuhe angenommen; andere Schuharten sind nicht bestätigt."
          : "Aktuell wird Winterkleidung angenommen; Sommerbekleidung wird momentan nicht angenommen.";
    next = "Lies die Hinweise für diese Kategorie und beachte die aktuellen Annahmeregeln.";
  } else if (categoryId === "moebel") {
    title = "Bitte Bedingungen beachten";
    message = "Möbelspenden bitte vorab mit Fotos per E-Mail anfragen.";
    next = '<a href="mailto:spendenlager@diakonie-michaelshoven.de">Möbelanfrage per E-Mail senden</a>.';
  } else if (data.get("condition") === "uncertain") {
    title = "Bitte Bedingungen beachten";
    message = "Die aktuellen Annahmeregeln für diesen Gegenstand sind nicht bestätigt.";
    next = "Bitte direkt beim fairstore nachfragen oder die Detailansicht öffnen.";
  } else {
    title = "Grundsätzlich geeignet";
    message = "Die vorliegenden Angaben nennen diese Art von Spende aktuell als angenommen.";
    next = "Bitte sauber, vollständig und gut erhalten abgeben.";
  }

  const quantityNote = data.get("quantity") === "more"
    ? "<p>Beachte: Pro Spende ist ein blauer Sack oder eine Umzugskiste vorgesehen.</p>"
    : "";
  result.innerHTML = `<h3>${title}</h3><p>${message}</p><p><span>Nächster Schritt:</span> <span>${next}</span></p>${quantityNote}<p><a href="#/spenden/${categoryId}"><span>Alle Hinweise zu</span> ${category.title}</a></p>`;
  result.hidden = false;
  translateTree(result);
}

function faircardResult(proof) {
  const result = document.querySelector("#faircard-result");
  const known = {
    koelnpass: "Der Köln-Pass ist als möglicher Nachweis genannt.",
    alg: "Ein Bewilligungsbescheid zu ALG I, ALG II oder Sozialgeld ist als möglicher Nachweis genannt.",
    wohngeld: "Ein Wohngeldbescheid ist als möglicher Nachweis genannt.",
    bafoeg: "Ein BAföG- oder BAB-Bescheid ist als möglicher Nachweis genannt.",
    kinderzuschlag: "Ein Bescheid über Kindergeldzuschlag ist als möglicher Nachweis genannt.",
    einkommen: "Ein Einkommensnachweis, zum Beispiel Gehalt, Rente oder Ausbildung, ist als möglicher Nachweis genannt.",
    student: "Ein Student:innenausweis wird als Nachweis für die faircard genannt."
  };
  if (proof === "unsicher") {
    result.innerHTML = "<h3>Du bist unsicher?</h3><p>Die vorliegenden Angaben nennen mehrere mögliche Nachweise. Frage direkt an der Kasse nach oder wende dich an das fairstore-Team.</p><p><a href=\"mailto:fairstore@michaelshoven.de\">fairstore@michaelshoven.de</a></p>";
  } else if (proof === "grundsicherung") {
    result.innerHTML = "<h3>Noch nicht bestätigt</h3><p>Grundsicherung ist in den vorliegenden fairstore-Angaben nicht ausdrücklich aufgeführt. Bitte frage nach, bevor du den Antrag einreichst.</p><p><a href=\"mailto:fairstore@michaelshoven.de\">fairstore@michaelshoven.de</a></p>";
  } else {
    result.innerHTML = `<h3>Möglicher Nachweis</h3><p>${known[proof]}</p><p>Die Auswahl bestätigt keinen individuellen Anspruch. Frage an der Kasse nach oder sende eine Kopie des aktuell gültigen Nachweises mit dem Antrag ein.</p><a href="#/faircard/beantragen">Antrag und Einreichung</a>`;
  }
  result.hidden = false;
  translateTree(result);
}

app.addEventListener("submit", event => {
  if (event.target.id === "donation-search") {
    event.preventDefault();
    showDonationResults(new FormData(event.target).get("query"));
  }
  if (event.target.id === "donation-check") {
    event.preventDefault();
    donationResult(new FormData(event.target));
  }
  if (event.target.id === "faircard-check") {
    event.preventDefault();
    faircardResult(new FormData(event.target).get("proof"));
  }
});

app.addEventListener("input", event => {
  if (event.target.id === "donation-query") {
    showDonationResults(event.target.value);
  }
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});

window.addEventListener("hashchange", () => {
  render();
  document.querySelector("#app").focus({ preventScroll: true });
});
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

languagePicker.addEventListener("click", async event => {
  const button = event.target.closest("[data-language]");
  if (!button) return;
  const selectedLanguage = button.dataset.language;
  const searchQuery = document.querySelector("#donation-query")?.value || "";
  updateLanguageStatus("");

  try {
    languageTranslations = await loadTranslations(selectedLanguage);
    currentLanguage = selectedLanguage;
    updateLanguageMetadata();
    render(false);
    if (searchQuery) {
      const input = document.querySelector("#donation-query");
      input.value = searchQuery;
      showDonationResults(searchQuery);
    }
    try {
      localStorage.setItem("fairstore-language", selectedLanguage);
    } catch (error) {
      console.error("Could not save the selected language.", error);
      updateLanguageStatus(languageMessage("storageWriteError"));
    }
  } catch (error) {
    console.error(error);
    languageTranslations = await loadTranslations("de");
    currentLanguage = "de";
    updateLanguageMetadata();
    render(false);
    updateLanguageStatus(languageMessage("languageLoadError"));
  }
  languagePicker.open = false;
  languagePicker.querySelector("summary").focus();
});

initializeLanguage();
