const app = document.querySelector("#app-root");
const navigation = document.querySelector("#primary-navigation");
const menuToggle = document.querySelector(".menu-toggle");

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
  { id: "kleidung", title: "Kleidung", icon: "clothes", image: "images/Kleidung.jpeg", status: "partial", summary: "Winterkleidung für Erwachsene und Kinder", search: ["kleidung", "bekleidung", "textilien", "winterkleidung", "sommerkleidung", "jacke", "winterjacke", "mantel", "wintermantel", "hose", "jeans", "pullover", "sweater", "hemd", "bluse", "shirt", "t-shirt", "kleid", "rock", "schal", "mütze", "handschuhe", "sportkleidung", "kinderkleidung"] },
  { id: "schuhe", title: "Schuhe", icon: "shoes", image: "images/Schuhe.jpeg", status: "partial", summary: "Winterschuhe", search: ["schuhe", "schuh", "winterschuhe", "winterstiefel", "stiefel", "sportschuhe", "sneaker", "turnschuhe", "sandalen", "hausschuhe", "schneestiefel", "pumps"] },
  { id: "hausrat", title: "Hausrat", icon: "home", image: "images/Haushalt (2).jpeg", status: "partial", summary: "Porzellan, Töpfe, Pfannen und Tücher", search: ["hausrat", "haushalt", "geschirr", "teller", "porzellan", "topf", "töpfe", "pfanne", "pfannen", "kochtopf", "bratpfanne", "schüssel", "besteck", "tasse", "becher", "glas", "gläser", "weinglas", "sektglas", "tuch", "handtuch", "handtücher", "duschtuch", "duschtücher", "badetuch", "heimtextilien", "bettwäsche", "kissen", "decke", "tischdecke", "matratze", "matratzen", "hygieneartikel"] },
  { id: "buecher", title: "Bücher", icon: "book", image: "images/Bücher.jpeg", status: "accepted", summary: "Gut erhaltene Bücher", search: ["buch", "bücher", "roman", "krimi", "bilderbuch", "kinderbuch", "sachbuch", "lexikon", "comic", "comics"] },
  { id: "spielzeug", title: "Spielzeug", icon: "toy", image: "images/Spielzeug.jpeg", status: "accepted", summary: "Gut erhaltenes Spielzeug", search: ["spielzeug", "spielwaren", "puppe", "puppen", "lego", "bausteine", "baustein", "ball", "bälle", "spielball", "brettspiel", "gesellschaftsspiel", "puzzle", "kuscheltier", "stofftier", "spielzeugauto", "spielzeugautos", "teddy", "spiel"] },
  { id: "moebel", title: "Möbel", icon: "furniture", image: "images/fairestore.jpeg", status: "inquiry", summary: "Fotos ans Spendenlager senden", search: ["möbel", "moebel", "sofa", "couch", "stuhl", "sessel", "schrank", "tisch", "bett", "regal", "kommode", "sideboard", "esstisch", "kleiderschrank", "bücherregal", "sitzbank"] },
  { id: "elektrogeraete", title: "Elektrogeräte", icon: "plug", image: "images/fairestore.jpeg", status: "rejected", summary: "", search: ["elektro", "elektrogerät", "elektrogeräte", "elektronik", "elektronisch", "gerät", "geräte", "mikrowelle", "mikrowellen", "toaster", "kühlschrank", "gefrierschrank", "waschmaschine", "trockner", "staubsauger", "kaffeemaschine", "kaffeevollautomat", "wasserkocher", "mixer", "küchenmaschine", "föhn", "foehn", "bügeleisen", "fernseher", "tv", "radio", "computer", "laptop", "tablet", "handy", "smartphone", "drucker", "lampe", "leuchte", "bohrmaschine"] },
  { id: "dekoration", title: "Dekoration", icon: "decor", image: "images/Deko.jpeg", status: "accepted", summary: "Dekoartikel", search: ["deko", "dekoration", "dekoartikel", "dekogegenstand", "vase", "kerze", "kerzen", "kerzenhalter", "bilderrahmen", "wandbild", "bild", "figur", "dekofigur", "laterne", "tischdeko", "wohndeko"] }
];

const locations = [
  { id: "kalk", name: "fairstore Kalk", address: "Kalker Hauptstraße 177", postcode: "51103 Köln", phone: "0221 168566-87", tel: "+4922116856687", image: "images/fairestore.jpeg", imageAlt: "Foto einer fairstore-Filiale", store: true, latitude: 50.9382088, longitude: 7.0039469 },
  { id: "muelheim", name: "fairstore Mülheim", address: "Buchheimer Straße 46", postcode: "51063 Köln", phone: "0221 1683094-0", tel: "+4922116830940", image: "images/fairestore.jpeg", imageAlt: "Foto einer fairstore-Filiale", store: true, latitude: 50.9628479, longitude: 7.0024665 },
  { id: "suedstadt", name: "fairstore Südstadt", address: "Severinstraße 57", postcode: "50678 Köln", phone: "0221 16822938", tel: "+4922116822938", image: "images/standort-suedstadt.jpeg", imageAlt: "Foto: fairstore Südstadt", store: true, latitude: 50.9241392, longitude: 6.958552 },
  { id: "eigelstein", name: "fairstore Eigelstein", address: "Eigelstein 117", postcode: "50668 Köln", phone: "0221 56088503", tel: "+4922156088503", image: "images/standort-eigelstein.jpeg", imageAlt: "Foto: fairstore Eigelstein", store: true, latitude: 50.9486331, longitude: 6.9566589 },
  { id: "porz", name: "fairstore Porz", address: "Hermannstr. 1–3", postcode: "51143 Köln", phone: "02203 1868410", tel: "+4922031868410", image: "images/standort-porz.jpeg", imageAlt: "Foto: fairstore Porz", store: true, latitude: 50.8842583, longitude: 7.0580089 },
  { id: "spendenlager", name: "Spendenlager Poll", address: "Poller Kirchweg 6", postcode: "Köln", phone: "0221 16889997", tel: "+4922116889997", image: "images/Spendenannahme.jpeg", imageAlt: "Hinweis zur Spendenannahme", store: false }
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
    kleidung: { accepted: ["Winterkleidung für Erwachsene und Kinder"], acceptedNote: "", no: "Sommerbekleidung wird derzeit nicht angenommen." },
    schuhe: { accepted: ["Winterschuhe"], acceptedNote: "", no: "Andere Schuharten sind in den vorliegenden Angaben zur aktuellen Annahme nicht bestätigt." },
    hausrat: { accepted: ["Hausratartikel", "Porzellan", "Töpfe und Pfannen", "Hand- und Duschtücher"], acceptedNote: "", no: "Gläser sowie Wein- und Sektgläser werden momentan nicht angenommen." },
    buecher: { accepted: ["Bücher"], acceptedNote: "", no: "Für Bücher sind keine besonderen Ausschlüsse genannt." },
    spielzeug: { accepted: ["Spielzeug"], acceptedNote: "", no: "Für Spielzeug sind keine besonderen Ausschlüsse genannt." },
    moebel: { accepted: [], acceptedNote: "Möbelspenden bitte vorab mit Fotos per E-Mail anfragen.", no: "Bitte Möbel nicht unangekündigt abgeben." },
    elektrogeraete: { accepted: [], acceptedNote: "Derzeit werden keine Elektrogeräte angenommen.", no: "Elektrogeräte werden nicht angenommen." },
    dekoration: { accepted: ["Dekoartikel"], acceptedNote: "", no: "Weitere Ausschlüsse für Dekoartikel sind nicht bestätigt." }
  };
  return information[id];
}

function donationInformationGrid(info) {
  const accepted = info.accepted.length
    ? `<p>Zum Beispiel:</p><ul class="fact-list">${info.accepted.map(item => `<li>${item}</li>`).join("")}</ul>`
    : `<p>${info.acceptedNote}</p>`;
  return `<div class="detail-columns donation-information-grid">
    <section class="card"><h2>Geeignete Spenden</h2>${accepted}</section>
    <section class="card"><h2>Was wird nicht angenommen?</h2><p>${info.no}</p></section>
    <section class="card"><h2>Zustand & Abgabe</h2><p>Spenden müssen gut erhalten, sauber und vollständig sein.</p><p>Pro Spende: ein blauer Sack oder eine Umzugskiste.</p></section>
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
    ? `<a class="search-result-more" href="#/spenden/${category.id}">Alle Hinweise zur Kategorie ${category.title}</a>`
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
  const stores = locations.filter(location => location.store);
  const width = 420;
  const height = 440;
  const padding = 48;
  const averageLatitude = stores.reduce((sum, location) => sum + location.latitude, 0) / stores.length;
  const longitudeFactor = Math.cos(averageLatitude * Math.PI / 180);
  const points = stores.map(location => ({
    ...location,
    mapX: location.longitude * longitudeFactor,
    mapY: location.latitude
  }));
  const minX = Math.min(...points.map(point => point.mapX));
  const maxX = Math.max(...points.map(point => point.mapX));
  const minY = Math.min(...points.map(point => point.mapY));
  const maxY = Math.max(...points.map(point => point.mapY));
  const scale = Math.min((width - padding * 2) / (maxX - minX), (height - padding * 2) / (maxY - minY));
  const mapWidth = (maxX - minX) * scale;
  const mapHeight = (maxY - minY) * scale;
  const offsetX = (width - mapWidth) / 2;
  const offsetY = (height - mapHeight) / 2;
  const markers = points.map(point => {
    const x = offsetX + (point.mapX - minX) * scale;
    const y = offsetY + (maxY - point.mapY) * scale;
    const labelOnLeft = x > width / 2;
    const labelX = x + (labelOnLeft ? -12 : 12);
    return `<g class="location-map-point">
      <circle class="location-map-marker" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8"></circle>
      <text class="location-map-label" x="${labelX.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="${labelOnLeft ? "end" : "start"}">${point.name}</text>
    </g>`;
  }).join("");

  return `<figure class="location-map">
    <svg class="location-map-graphic" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="location-map-title location-map-description">
      <title id="location-map-title">Schematische Lagekarte der fünf fairstores in Köln</title>
      <desc id="location-map-description">Die markierten Standorte sind Kalk, Mülheim, Südstadt, Eigelstein und Porz. Das Spendenlager ist nicht eingezeichnet.</desc>
      ${markers}
    </svg>
    <figcaption class="location-map-caption">Schematische Übersicht zur Lage. Für die genaue Adresse nutze die Standortliste darunter. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap-Mitwirkende</a></figcaption>
  </figure>`;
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
      <div class="photo-placeholder" role="img" aria-label="Foto-Platzhalter"></div>
      <div class="feature-copy"><h2>Ich möchte etwas spenden</h2><p>Was kann ich abgeben? Bedingungen, Kategorien und Abgabeorte.</p></div>
      <span class="button">Spenden entdecken</span>
    </a>
    <a class="card feature-card" href="#/faircard">
      <div class="photo-placeholder" role="img" aria-label="Foto-Platzhalter"></div>
      <div class="feature-copy"><h2>Ich möchte die faircard nutzen</h2><p>Bis zu 3 % Rabatt für alle; bis zu 30 % mit passendem Nachweis.</p></div>
      <span class="button">faircard entdecken</span>
    </a>
  </div>
  <section class="section-block" aria-labelledby="home-about-heading">
    <div class="section-heading"><h2 id="home-about-heading">Über fairstore</h2></div>
    <div class="photo-placeholder about-photo-placeholder" role="img" aria-label="Foto-Platzhalter"></div>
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
  <section class="section-block">
    <div class="section-heading"><h2>Häufige Fragen</h2></div>
    <div class="faq-list">${faqs.map((item, index) => `<details${index === 0 ? " open" : ""}><summary>${item.question}</summary><div class="faq-answer">${item.answer}</div></details>`).join("")}</div>
  </section>
  `;
}

function pageDonations() {
  return `<a class="back-link" href="#/">← Zur Startseite</a>
    <p class="eyebrow">Spenden</p>
    <h1>Was kann ich spenden?</h1>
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
    summary = {
      status: category.status,
      label: donationStatusLabel(category.status),
      message: `Aktuell angenommen: ${info.accepted.join(", ")}. ${info.no}`,
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach, wenn dein Gegenstand hier nicht ausdrücklich als angenommen aufgeführt ist. Eine Abgabe ist nur während der Öffnungszeiten möglich."
    };
  } else {
    summary.status = category.status;
    summary.label = donationStatusLabel(category.status);
  }
  return `<a class="back-link" href="#/spenden">← Zurück zu Spenden</a>
    <p class="eyebrow">Spenden · ${category.title}</p>
    <div class="donation-result-group">
      ${donationSummaryCard(category, summary, `${category.title} spenden`, "h1", false)}
      ${donationInformationGrid(info)}
    </div>`;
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
  return `<a class="back-link" href="#/">← Zur Startseite</a>
    <p class="eyebrow">faircard</p><h1>Die faircard – fair einkaufen für alle.</h1>
    <p class="lede">Die faircard bietet Einkaufsvorteile in allen fünf fairstores.</p>
    <div class="grid grid-two">
      <section class="card"><h2>Bis zu 3 % Rabatt für alle Kund:innen</h2><p>Der Rabatt gilt auf das Sortiment.</p></section>
      <section class="card"><h2>Bis zu 30 % Rabatt mit Nachweis</h2><p>Menschen mit nachweislich geringem Einkommen erhalten je nach Ware bis zu 30 % Rabatt.</p></section>
    </div>
    <div class="detail-columns">
      <section class="card"><h2>Wer kann sie bekommen?</h2><p>Alle Kund:innen können die faircard erhalten. Für den höheren Rabatt wird ein Nachweis über geringes Einkommen benötigt. Auch Student:innen können sie mit Student:innenausweis erhalten.</p></section>
      <section class="card"><h2>Nachweise</h2><ul class="fact-list"><li>Köln-Pass</li><li>Bewilligungsbescheid (ALG I, ALG II, Sozialgeld)</li><li>BAföG-/BAB-Bescheid</li><li>Wohngeldbescheid</li><li>Bescheid über Kindergeldzuschlag</li><li>Einkommensnachweis (Gehalt, Rente, Ausbildung)</li><li>Student:innenausweis</li></ul></section>
    </div>
    <div class="action-row section-block"><a class="button" href="#/faircard/beantragen">faircard beantragen</a></div>`;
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
    <p class="lede">Ablauf der Beantragung</p>
    <ol class="fact-list">
      <li>Nachweis vorbereiten; für den höheren Rabatt ist ein aktuell gültiger Nachweis erforderlich.</li>
      <li>faircard an der Kasse erfragen oder den Antrag ausfüllen.</li>
      <li>Antrag und Kopie des Nachweises per E-Mail oder Post einreichen.</li>
      <li>Die faircard wird laut den vorliegenden Angaben zeitnah zugeschickt.</li>
    </ol>
    <div class="section-block"><a class="button" href="https://www.diakonie-michaelshoven.de/fileadmin/default/downloads/angebote/weitere-angebote/antrag-faircard-fairstore.pdf" target="_blank" rel="noopener noreferrer">Offiziellen Antrag herunterladen</a><p class="status-note">Der offizielle Antrag liegt als PDF auf der Diakonie-Seite vor. Telefon: <a href="tel:+4922116814685">0221 16814685</a>.</p></div>
    <div class="grid grid-three section-block">
      <section class="card"><h2>Im fairstore</h2><p>An der Kasse nach der faircard fragen.</p></section>
      <section class="card"><h2>Per E-Mail</h2><p>fairstore@michaelshoven.de</p><a href="mailto:fairstore@michaelshoven.de">E-Mail öffnen</a></section>
      <section class="card"><h2>Per Post</h2><address>Diakonie Michaelshoven Soziale Hilfen gGmbH<br>Verwaltung fairstore<br>Poller Kirchweg 61<br>51105 Köln</address></section>
    </div>`;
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
  return `<a class="back-link" href="#/">← Zur Startseite</a>
    <p class="eyebrow">Standorte</p><h1>Finde deinen fairstore</h1>
    <p class="lede">Fünf fairstores in Köln sowie das Spendenlager in Poll.</p>
    <section class="section-block" aria-labelledby="location-map-heading">
      <h2 id="location-map-heading">Standorte auf der Karte</h2>
      ${locationMap()}
      <p class="muted">Die Karte zeigt nur die fünf fairstores, nicht das Spendenlager in Poll.</p>
    </section>
    <div class="grid grid-three section-block">${locations.map(locationCard).join("")}</div>`;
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
        Sarah Nachname
         Str. x, 
        PLZ Stadt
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
      <p>Der Projektcode setzt keine Cookies und verwendet weder Local Storage noch Analyse- oder Trackingdienste. Es sind keine externen Schriftarten, Karten oder sonstigen Inhalte eingebettet. Diese Aussage betrifft den Website-Code; eine eigenständige Verarbeitung durch den Hostinganbieter bleibt davon unberührt.</p>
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

function render() {
  const route = window.location.hash.replace(/^#\/?/, "");
  const [section = "", sub = ""] = route.split("/");
  let html;
  if (!section) html = pageHome();
  else if (section === "spenden" && !sub) html = pageDonations();
  else if (section === "spenden" && sub === "bedingungen") html = pageDonationConditions();
  else if (section === "spenden" && sub === "pruefer") html = pageDonationChecker();
  else if (section === "spenden") html = pageDonationCategory(sub);
  else if (section === "faircard" && !sub) html = pageFaircard();
  else if (section === "faircard" && sub === "pruefen") html = pageFaircardCheck();
  else if (section === "faircard" && sub === "beantragen") html = pageFaircardApply();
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
  navigation.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function donationSearchDetails(category, query) {
  if (query.includes("matrat")) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Große Hygieneartikel wie Matratzen, die nicht in der Waschmaschine gereinigt werden können, werden nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (query.includes("hygieneartikel")) {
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
  if (category.id === "hausrat" && (query.includes("glas") || query.includes("gläser"))) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Gläser sowie Wein- und Sektgläser werden momentan nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (category.id === "kleidung" && query.includes("sommer")) {
    return {
      status: "rejected",
      label: donationStatusLabel("rejected"),
      message: "Sommerbekleidung wird momentan nicht angenommen.",
      dropoff: "Bitte nicht abgeben."
    };
  }
  if (category.id === "kleidung" && !query.includes("winter")) {
    return {
      status: "unknown",
      label: donationStatusLabel("partial"),
      message: "Aktuell wird Winterkleidung angenommen. Ob andere Kleidung angenommen wird, ist nicht bestätigt.",
      dropoff: "Bitte frage vor der Abgabe beim fairstore nach. Angenommene Spenden können in kleinen Mengen (ein Sack oder eine Kiste) in den fünf fairstores oder im Spendenlager Poll abgegeben werden."
    };
  }
  if (category.id === "schuhe" && !query.includes("winter")) {
    return {
      status: "unknown",
      label: donationStatusLabel("partial"),
      message: "Aktuell werden Winterschuhe angenommen. Ob andere Schuharten angenommen werden, ist nicht bestätigt.",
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
  const normalized = String(query || "").trim().toLocaleLowerCase("de");
  if (!normalized) {
    container.innerHTML = "";
    if (input) input.dataset.status = "";
    if (categoryGrid) categoryGrid.querySelectorAll(".category-card").forEach(card => {
      card.hidden = false;
    });
    if (categorySection) categorySection.hidden = false;
    return;
  }
  const normalizeTerm = value => value.toLocaleLowerCase("de")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
  const searchTerms = normalizeTerm(normalized).split(/\s+/);
  const matches = categories.filter(category => category.search.some(term => {
    const normalizedTerm = normalizeTerm(term);
    return searchTerms.some(searchTerm => normalizedTerm.startsWith(searchTerm));
  }));
  const results = matches.length ? matches : [null];
  if (categoryGrid) {
    const matchedIds = new Set(matches.map(category => category.id));
    const cards = [...categoryGrid.querySelectorAll(".category-card")];
    cards.forEach(card => {
      card.hidden = matchedIds.has(card.dataset.categoryId);
    });
    if (categorySection) categorySection.hidden = matches.length > 0 && cards.every(card => card.hidden);
  }
  if (input) {
    const firstResult = donationSearchDetails(results[0], normalized);
    input.dataset.status = donationStatusType(firstResult.status);
  }
  container.innerHTML = `<div class="search-results-list">${results.map(category => {
    const info = donationSearchDetails(category, normalized);
    const title = category ? category.title : normalized.includes("matrat") ? "Matratzen" : normalized.includes("hygieneartikel") ? "Hygieneartikel" : "Keine passende Kategorie gefunden";
    const detailInfo = category ? donationCategoryInformation(category.id) : null;
    return `<div class="donation-result-group">
      ${donationSummaryCard(category, info, title, "h2", Boolean(category))}
      ${detailInfo ? donationInformationGrid(detailInfo) : ""}
    </div>`;
  }).join("")}</div>`;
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
  result.innerHTML = `<h3>${title}</h3><p>${message}</p><p>Nächster Schritt: ${next}</p>${quantityNote}<p><a href="#/spenden/${categoryId}">Alle Hinweise zu ${category.title}</a></p>`;
  result.hidden = false;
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
render();
