const fallbackDeck = [
  ['Australia','Canberra',27196853,2024],['Brazil','Brasília',212812405,2024],['Canada','Ottawa',41288599,2024],['China','Beijing',1408975000,2024],['Egypt','Cairo',116538258,2024],['France','Paris',66548530,2024],['Germany','Berlin',83517441,2024],['India','New Delhi',1450935791,2024],['Indonesia','Jakarta',283487931,2024],['Japan','Tokyo',124516650,2024],['Kenya','Nairobi',56432944,2024],['Mexico','Mexico City',130861007,2024],['New Zealand','Wellington',5213944,2024],['Nigeria','Abuja',232679478,2024],['Norway','Oslo',5577823,2024],['South Africa','Pretoria',64007187,2024],['South Korea','Seoul',51717590,2024],['Spain','Madrid',48373336,2024],['Thailand','Bangkok',71668011,2024],['United Kingdom','London',69138192,2024],['United States','Washington, D.C.',340110988,2024]
].map(([name, capital, population, year]) => ({ name, capital, population, year }));

const fallbackRegions = {
  'Australia':'East Asia & Pacific','Brazil':'Latin America & Caribbean','Canada':'North America','China':'East Asia & Pacific','Egypt':'Middle East, North Africa, Afghanistan & Pakistan','France':'Europe & Central Asia','Germany':'Europe & Central Asia','India':'South Asia','Indonesia':'East Asia & Pacific','Japan':'East Asia & Pacific','Kenya':'Sub-Saharan Africa','Mexico':'Latin America & Caribbean','New Zealand':'East Asia & Pacific','Nigeria':'Sub-Saharan Africa','Norway':'Europe & Central Asia','South Africa':'Sub-Saharan Africa','South Korea':'East Asia & Pacific','Spain':'Europe & Central Asia','Thailand':'East Asia & Pacific','United Kingdom':'Europe & Central Asia','United States':'North America'
};

const largestUrbanAreas = {"Mali":"BAMAKO","Mozambique":"Matola","Saint Lucia":"CASTRIES","Isle of Man":"DOUGLAS","China":"Shanghai","Kyrgyzstan":"BISHKEK","Solomon Islands":"HONIARA","Guernsey":"SAINT PETER PORT","Italy":"ROME","Iraq":"BAGHDAD","Cayman Islands":"GEORGE TOWN","New Zealand":"Auckland","Maldives":"MALE","Mauritius":"PORT LOUIS","Liberia":"MONROVIA","Somalia":"MOGADISHU","Nigeria":"Lagos","Latvia":"RIGA","Holy See (Vatican City)":"VATICAN CITY","Lebanon":"BEIRUT","Malawi":"LILONGWE","Liechtenstein":"VADUZ","Bahrain":"MANAMA","Portugal":"LISBON","Samoa":"APIA","Ethiopia":"ADDIS ABABA","Brazil":"So Paulo","Germany":"BERLIN","Tunisia":"TUNIS","Hong Kong":"Hong Kong","Bhutan":"THIMPHU","Nicaragua":"MANAGUA","Serbia":"BELGRADE","Fiji":"SUVA","Saint Kitts and Nevis":"BASSETERRE","Israel":"Tel Aviv-Yafo","Mauritania":"NOUAKCHOTT","Egypt":"CAIRO","Guinea":"CONAKRY","Qatar":"Ar-Rayyan","India":"NEW DELHI","Curacao":"WILLEMSTAD","Uganda":"KAMPALA","Armenia":"YEREVAN","Uzbekistan":"TASHKENT","Kenya":"NAIROBI","Japan":"TOKYO","El Salvador":"SAN SALVADOR","Guam":"HAGATNA","South Korea":"SEOUL","Canada":"Toronto","Brunei":"BANDAR SERI BEGAWAN","Netherlands":"AMSTERDAM","Albania":"TIRANA","Turkmenistan":"ASHGABAT","Monaco":"MONACO","Angola":"LUANDA","Turkey":"Istanbul","Moldova":"CHISINAU","Malta":"VALLETTA","Slovakia":"BRATISLAVA","Croatia":"ZAGREB","Niger":"NIAMEY","Gaza, Gaza Strip":"Gaza","Burundi":"BUJUMBURA","Cuba":"HAVANA","The Dominican":"SANTO DOMINGO","Peru":"LIMA","Switzerland":"Zurich","Argentina":"BUENOS AIRES","Eritrea":"ASMARA","Austria":"VIENNA","Jamaica":"KINGSTON","Indonesia":"JAKARTA","Namibia":"WINDHOEK","Grenada":"SAINT GEORGE'S","New Caledonia":"NOUMEA","Mexico":"MEXICO CITY","Sierra Leone":"FREETOWN","Oman":"MUSCAT","Finland":"HELSINKI","Kazakhstan":"Almaty","Macau":"Macau","Iceland":"REYKJAVIK","British Virgin Islands":"ROAD TOWN","Bulgaria":"SOFIA","Belgium":"BRUSSELS","Montenegro":"PODGORICA","Wallis and Futuna":"MATA-UTU","French Polynesia":"PAPEETE","Colombia":"BOGOTA","Anguilla":"THE VALLEY","Gibraltar":"GIBRALTAR","Romania":"BUCHAREST","Djibouti":"DJIBOUTI","North Macedonia":"SKOPJE","South Africa":"Johannesburg","Botswana":"GABORONE","Chad":"N'DJAMENA","Suriname":"PARAMARIBO","Seychelles":"VICTORIA","Algeria":"ALGIERS","Bangladesh":"DHAKA","Norway":"OSLO","Mongolia":"ULAANBAATAR","Puerto Rico":"SAN JUAN","Philippines":"MANILA","American Samoa":"PAGO PAGO","Malaysia":"KUALA LUMPUR","Burma":"RANGOON","United Kingdom":"LONDON","France":"PARIS","Guatemala":"GUATEMALA CITY","Kiribati":"TARAWA","Russia":"MOSCOW","South Sudan":"JUBA","Zambia":"LUSAKA","Antigua and Barbuda":"SAINT JOHN'S","Cambodia":"PHNOM PENH","Australia":"Melbourne","C&ocirc;te d'Ivoire":"YAMOUSSOUKRO","Sint Maarten":"PHILIPSBURG","Costa Rica":"SAN JOSE","Rwanda":"KIGALI","United States":"New York-Newark","Saint Pierre and Miquelon":"SAINT-PIERRE","Taiwan":"New Taipei City","Togo":"LOME","Honduras":"TEGUCIGALPA","Faroe Islands":"TORSHAVN","Iran":"TEHRAN","Bosnia and Herzegovina":"SARAJEVO","Guinea-Bissau":"BISSAU","Greece":"ATHENS","Lithuania":"VILNIUS","Sao Tome and Principe":"SAO TOME","Tuvalu":"FUNAFUTI","Venezuela":"CARACAS","Yemen":"SANAA","Hungary":"BUDAPEST","Afghanistan":"KABUL","Saint Vincent and the Grenadines":"KINGSTOWN","Paraguay":"ASUNCION","Panama":"PANAMA CITY","Libya":"TRIPOLI","Trinidad and Tobago":"PORT-OF-SPAIN","Gabon":"LIBREVILLE","Turks and Caicos Islands":"GRAND TURK","Vietnam":"Ho Chi Minh City","Chile":"SANTIAGO","Estonia":"TALLINN","Belize":"BELMOPAN","Jersey":"SAINT HELIER","Benin":"PORTO-NOVO","Zimbabwe":"HARARE","North Korea":"PYONGYANG","Sri Lanka":"Sri Jayewardenepura Kotte","The Gambia":"BANJUL","Pakistan":"Karachi","Comoros":"MORONI","Timor-Leste":"DILI","Cabo Verde":"PRAIA","Lesotho":"MASERU","Western Sahara":"Laayoune","Singapore":"SINGAPORE","Vanuatu":"PORT-VILA","Czechia":"PRAGUE","Georgia":"TBILISI","Haiti":"PORT-AU-PRINCE","Burkina Faso":"OUAGADOUGOU","Greenland":"NUUK","Thailand":"BANGKOK","San Marino":"SAN MARINO","Kosovo":"PRISTINA","Cameroon":"YAOUNDE","The Bahamas":"NASSAU","Congo (Brazzaville)":"BRAZZAVILLE","Uruguay":"MONTEVIDEO","Cyprus":"NICOSIA","Madagascar":"ANTANANARIVO","Bolivia":"LA PAZ","Syria":"DAMASCUS","Bermuda":"HAMILTON","Jordan":"AMMAN","Belarus":"MINSK","Morocco":"Casablanca","Sweden":"STOCKHOLM","Luxembourg":"LUXEMBOURG","Papua New Guinea":"PORT MORESBY","Aruba":"ORANJESTAD","Marshall Islands":"MAJURO","Tonga":"NUKU'ALOFA","Ghana":"Kumasi","Guyana":"GEORGETOWN","Saudi Arabia":"RIYADH","Dominica":"ROSEAU","Nepal":"KATHMANDU","Andorra":"ANDORRA LA VELLA","Ecuador":"Guayaquil","Virgin Islands":"CHARLOTTE AMALIE","Poland":"WARSAW","Denmark":"COPENHAGEN","Slovenia":"LJUBLJANA","Eswatini":"MBABANE","Niue":"ALOFI","Spain":"MADRID","Azerbaijan":"BAKU","Palau":"NGERULMUD","Sudan":"KHARTOUM","Ukraine":"KYIV","Tajikistan":"DUSHANBE","Equatorial Guinea":"MALABO","Tanzania":"Dodoma","Kuwait":"KUWAIT","Laos":"VIENTIANE","Barbados":"BRIDGETOWN","Ireland":"DUBLIN","Northern Mariana Islands":"SAIPAN","DRC":"KINSHASA","Falkland Islands (Islas Malvinas)":"STANLEY","Senegal":"DAKAR"};

const urbanAreaAliases = {
  'Bahamas, The':'The Bahamas','Brunei Darussalam':'Brunei','Congo, Dem. Rep.':'DRC','Congo, Rep.':'Congo (Brazzaville)','Cote d\'Ivoire':"Côte d'Ivoire",'Dominican Republic':'The Dominican','Egypt, Arab Rep.':'Egypt','Gambia, The':'The Gambia','Iran, Islamic Rep.':'Iran',"Korea, Dem. People's Rep.":'North Korea','Korea, Rep.':'South Korea','Kyrgyz Republic':'Kyrgyzstan','Lao PDR':'Laos','Macao SAR, China':'Macau','Myanmar':'Burma','Russian Federation':'Russia','Slovak Republic':'Slovakia','Syrian Arab Republic':'Syria','Taiwan, China':'Taiwan','Turkiye':'Turkey','Türkiye':'Turkey','Venezuela, RB':'Venezuela','Viet Nam':'Vietnam','Yemen, Rep.':'Yemen'
};

const fallbackLandAreas = {
  'Australia':7682300,'Brazil':8358140,'Canada':9093510,'China':9388211,'Egypt':995450,'France':547557,'Germany':348560,'India':2973190,'Indonesia':1811570,'Japan':364555,'Kenya':569140,'Mexico':1943950,'New Zealand':263310,'Nigeria':910770,'Norway':365268,'South Africa':1213090,'South Korea':100210,'Spain':498800,'Thailand':510890,'United Kingdom':241930,'United States':9147420
};

fallbackDeck.forEach(card => { card.region = fallbackRegions[card.name]; });
fallbackDeck.forEach(card => { card.area = fallbackLandAreas[card.name]; card.density = card.area ? card.population / card.area : null; });

let deck = fallbackDeck;
let remaining = [];
let knownCards = [];
let needsWork = [];
let currentCard = null;
let heldDeckCard = null;
let reviewingPile = false;
let selectedFacts = ['capital', 'population'];
let sessionTotal = 0;
let revisionMode = false;
let isFlipped = false;
let isAnimating = false;
let medianPopulation = 11_000_000;

const fallbackReferenceFacts = {
  'Australia': { currency: 'Australian dollar', government: 'Federal parliamentary constitutional monarchy' },
  'Brazil': { currency: 'Brazilian real', government: 'Federal presidential republic' },
  'Canada': { currency: 'Canadian dollar', government: 'Federal parliamentary constitutional monarchy' },
  'China': { currency: 'Chinese yuan', government: 'Single-party socialist republic' },
  'Egypt': { currency: 'Egyptian pound', government: 'Presidential republic' },
  'France': { currency: 'Euro', government: 'Semi-presidential republic' },
  'Germany': { currency: 'Euro', government: 'Federal parliamentary republic' },
  'India': { currency: 'Indian rupee', government: 'Federal parliamentary republic' },
  'Indonesia': { currency: 'Indonesian rupiah', government: 'Presidential republic' },
  'Japan': { currency: 'Japanese yen', government: 'Parliamentary constitutional monarchy' },
  'Kenya': { currency: 'Kenyan shilling', government: 'Presidential republic' },
  'Mexico': { currency: 'Mexican peso', government: 'Federal presidential republic' },
  'New Zealand': { currency: 'New Zealand dollar', government: 'Parliamentary constitutional monarchy' },
  'Nigeria': { currency: 'Nigerian naira', government: 'Federal presidential republic' },
  'Norway': { currency: 'Norwegian krone', government: 'Parliamentary constitutional monarchy' },
  'South Africa': { currency: 'South African rand', government: 'Parliamentary republic' },
  'South Korea': { currency: 'South Korean won', government: 'Presidential republic' },
  'Spain': { currency: 'Euro', government: 'Parliamentary constitutional monarchy' },
  'Thailand': { currency: 'Thai baht', government: 'Constitutional monarchy' },
  'United Kingdom': { currency: 'Pound sterling', government: 'Parliamentary constitutional monarchy' },
  'United States': { currency: 'United States dollar', government: 'Federal presidential constitutional republic' }
};

const $ = id => document.getElementById(id);
const screens = ['library', 'setup', 'study', 'results'];
const shuffle = items => [...items].sort(() => Math.random() - .5);
const number = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
const decimal = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value);
const sameCard = (first, second) => first.name === second.name;

const commonCountryNames = {
  'Bahamas, The': 'The Bahamas',
  'Bosnia and Herzegovina': 'Bosnia',
  'Brunei Darussalam': 'Brunei',
  'Cabo Verde': 'Cape Verde',
  'Congo, Dem. Rep.': 'Democratic Republic of the Congo',
  'Congo, Rep.': 'Republic of the Congo',
  'Czechia': 'Czech Republic',
  'Egypt, Arab Rep.': 'Egypt',
  'Gambia, The': 'The Gambia',
  'Hong Kong SAR, China': 'Hong Kong',
  'Iran, Islamic Rep.': 'Iran',
  "Korea, Dem. People's Rep.": 'North Korea',
  'Korea, Rep.': 'South Korea',
  'Kyrgyz Republic': 'Kyrgyzstan',
  'Lao PDR': 'Laos',
  'Macao SAR, China': 'Macau',
  'Micronesia, Fed. Sts.': 'Micronesia',
  'Russian Federation': 'Russia',
  'Slovak Republic': 'Slovakia',
  'Syrian Arab Republic': 'Syria',
  'Taiwan, China': 'Taiwan',
  'Türkiye': 'Turkey',
  'Venezuela, RB': 'Venezuela',
  'Viet Nam': 'Vietnam',
  'West Bank and Gaza': 'Palestine',
  'Yemen, Rep.': 'Yemen'
};

// The World Factbook language field gives percentages where available, otherwise
// lists languages in prevalence order. This compact local map keeps the deck
// usable without a second live data request.
const commonLanguages = {
  'Afghanistan':'Dari','Albania':'Albanian','Algeria':'Arabic','Andorra':'Catalan','Angola':'Portuguese','Antigua and Barbuda':'English','Argentina':'Spanish','Armenia':'Armenian','Australia':'English','Austria':'German','Azerbaijan':'Azerbaijani','Bahamas, The':'English','Bahrain':'Arabic','Bangladesh':'Bangla','Barbados':'English','Belarus':'Russian','Belgium':'Dutch','Belize':'English','Benin':'Fon','Bhutan':'Sharchopkha','Bolivia':'Spanish','Bosnia and Herzegovina':'Bosnian','Botswana':'Setswana','Brazil':'Portuguese','Brunei Darussalam':'Malay','Bulgaria':'Bulgarian','Burkina Faso':'Mossi','Burundi':'Kirundi','Cabo Verde':'Portuguese','Cambodia':'Khmer','Cameroon':'Cameroonian Pidgin English','Canada':'English','Central African Republic':'Sango','Chad':'Arabic','Chile':'Spanish','China':'Mandarin Chinese','Colombia':'Spanish','Comoros':'Comorian','Congo, Dem. Rep.':'French','Congo, Rep.':'French','Costa Rica':'Spanish','Cote d\'Ivoire':'Dioula','Croatia':'Croatian','Cuba':'Spanish','Cyprus':'Greek','Czechia':'Czech','Denmark':'Danish','Djibouti':'Somali','Dominican Republic':'Spanish','Ecuador':'Spanish','Egypt, Arab Rep.':'Arabic','El Salvador':'Spanish','Equatorial Guinea':'Spanish','Eritrea':'Tigrinya','Estonia':'Estonian','Eswatini':'siSwati','Ethiopia':'Oromo','Fiji':'Fijian','Finland':'Finnish','France':'French','Gabon':'French','Gambia, The':'Mandinka','Georgia':'Georgian','Germany':'German','Ghana':'Asante Twi','Greece':'Greek','Grenada':'English','Guatemala':'Spanish','Guinea':'Pular','Guinea-Bissau':'Guinea-Bissau Creole','Guyana':'English','Haiti':'Haitian Creole','Honduras':'Spanish','Hong Kong SAR, China':'Cantonese','Hungary':'Hungarian','Iceland':'Icelandic','India':'Hindi','Indonesia':'Indonesian','Iran, Islamic Rep.':'Persian','Iraq':'Arabic','Ireland':'English','Israel':'Hebrew','Italy':'Italian','Jamaica':'English','Japan':'Japanese','Jordan':'Arabic','Kazakhstan':'Kazakh','Kenya':'Swahili','Kiribati':'Gilbertese','Korea, Dem. People\'s Rep.':'Korean','Korea, Rep.':'Korean','Kosovo':'Albanian','Kuwait':'Arabic','Kyrgyz Republic':'Kyrgyz','Lao PDR':'Lao','Latvia':'Latvian','Lebanon':'Arabic','Lesotho':'Sesotho','Liberia':'English','Libya':'Arabic','Liechtenstein':'German','Lithuania':'Lithuanian','Luxembourg':'Luxembourgish','Macao SAR, China':'Cantonese','Madagascar':'Malagasy','Malawi':'Chichewa','Malaysia':'Malay','Maldives':'Dhivehi','Mali':'Bambara','Malta':'Maltese','Marshall Islands':'Marshallese','Mauritania':'Arabic','Mauritius':'Mauritian Creole','Mexico':'Spanish','Micronesia, Fed. Sts.':'English','Moldova':'Romanian','Monaco':'French','Mongolia':'Mongolian','Montenegro':'Serbian','Morocco':'Arabic','Mozambique':'Makhuwa','Myanmar':'Burmese','Namibia':'Oshiwambo','Nauru':'Nauruan','Nepal':'Nepali','Netherlands':'Dutch','New Zealand':'English','Nicaragua':'Spanish','Niger':'Hausa','Nigeria':'English','North Macedonia':'Macedonian','Norway':'Norwegian','Oman':'Arabic','Pakistan':'Punjabi','Palau':'Palauan','Panama':'Spanish','Papua New Guinea':'Tok Pisin','Paraguay':'Spanish','Peru':'Spanish','Philippines':'Tagalog','Poland':'Polish','Portugal':'Portuguese','Qatar':'Arabic','Romania':'Romanian','Russian Federation':'Russian','Rwanda':'Kinyarwanda','Samoa':'Samoan','San Marino':'Italian','Sao Tome and Principe':'Portuguese','Saudi Arabia':'Arabic','Senegal':'Wolof','Serbia':'Serbian','Seychelles':'Seychellois Creole','Sierra Leone':'Krio','Singapore':'English','Slovak Republic':'Slovak','Slovenia':'Slovene','Solomon Islands':'Pijin','Somalia':'Somali','South Africa':'Zulu','South Sudan':'Arabic','Spain':'Spanish','Sri Lanka':'Sinhala','St. Kitts and Nevis':'English','St. Lucia':'English','St. Vincent and the Grenadines':'English','Sudan':'Arabic','Suriname':'Dutch','Sweden':'Swedish','Switzerland':'German','Syrian Arab Republic':'Arabic','Taiwan, China':'Mandarin Chinese','Tajikistan':'Tajik','Tanzania':'Swahili','Thailand':'Thai','Timor-Leste':'Tetum','Togo':'Ewe','Tonga':'Tongan','Trinidad and Tobago':'English','Tunisia':'Arabic','Turkiye':'Turkish','T\u00fcrkiye':'Turkish','Turkmenistan':'Turkmen','Tuvalu':'Tuvaluan','Uganda':'English','Ukraine':'Ukrainian','United Arab Emirates':'Arabic','United Kingdom':'English','United States':'English','Uruguay':'Spanish','Uzbekistan':'Uzbek','Vanuatu':'Bislama','Venezuela, RB':'Spanish','Viet Nam':'Vietnamese','West Bank and Gaza':'Arabic','Yemen, Rep.':'Arabic','Zambia':'Bemba','Zimbabwe':'Shona'
};

function displayCountryName(name) {
  const commonName = commonCountryNames[name];
  return commonName && commonName !== name ? `${name} (${commonName})` : name;
}

function commonLanguage(card) {
  return card.language || commonLanguages[card.name] || 'No single language listed';
}

function largestUrbanArea(card) {
  return card.largestUrbanArea || largestUrbanAreas[urbanAreaAliases[card.name] || card.name] || 'Not available';
}

function referenceFact(card, field) {
  return card[field] || fallbackReferenceFacts[card.name]?.[field] || 'Not available';
}

function setMedianPopulation(cards) {
  if (cards.length < 100) return;
  const values = cards.map(card => card.population).filter(Number.isFinite).sort((first, second) => first - second);
  const middle = Math.floor(values.length / 2);
  medianPopulation = values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
}

function populationBand(population) {
  if (population < medianPopulation / 4) return { code: 'XS', name: 'Extra small', range: 'under one quarter of the global median' };
  if (population < medianPopulation / 1.5) return { code: 'S', name: 'Small', range: 'one quarter to two thirds of the global median' };
  if (population <= medianPopulation * 1.5) return { code: 'M', name: 'Medium', range: 'within one and a half times the global median' };
  if (population <= medianPopulation * 8) return { code: 'L', name: 'Large', range: 'one and a half to eight times the global median' };
  if (population <= medianPopulation * 30) return { code: 'XL', name: 'Extra large', range: 'eight to thirty times the global median' };
  return { code: 'XXL', name: 'Giant', range: 'more than thirty times the global median' };
}

function show(name) {
  screens.forEach(screen => $(`${screen}-screen`).classList.toggle('hidden', screen !== name));
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function removeCard(list, card) {
  const cardIndex = list.findIndex(item => sameCard(item, card));
  if (cardIndex !== -1) list.splice(cardIndex, 1);
}

function moveToPile(card, pile) {
  removeCard(knownCards, card);
  removeCard(needsWork, card);
  pile.push(card);
}

function renderPile(kind) {
  const isNeeds = kind === 'needs';
  const cards = isNeeds ? needsWork : knownCards;
  const list = $(`${isNeeds ? 'needs-work' : 'known'}-list`);
  const count = $(`${isNeeds ? 'needs-work-count' : 'known-count-live'}`);
  const emptyMessage = isNeeds ? 'Cards you mark for review appear here.' : 'Cards you know appear here.';
  count.textContent = cards.length;
  list.innerHTML = cards.length
    ? cards.map(card => `<li><button type="button" class="pile-card" data-pile="${kind}" data-card="${card.name}">${displayCountryName(card.name)}</button></li>`).join('')
    : `<li>${emptyMessage}</li>`;
}

function renderPiles() {
  renderPile('needs');
  renderPile('known');
}

function updateStudyStatus() {
  const viewed = sessionTotal - remaining.length;
  $('progress-label').textContent = `${Math.max(viewed, 1)} / ${sessionTotal}`;
  $('progress-bar').style.width = `${sessionTotal ? (viewed / sessionTotal) * 100 : 0}%`;
  $('reviewing-badge').classList.toggle('hidden', !reviewingPile);
  $('resume-deck').classList.toggle('hidden', !reviewingPile);
}

function renderFront(card) {
  $('country-name').textContent = displayCountryName(card.name);
}

function renderBack(card) {
  const band = populationBand(card.population);
  $('fact-list').innerHTML = selectedFacts.map(fact => {
    if (fact === 'capital') return `<div><span>Capital City</span><strong>${card.capital}</strong></div>`;
    if (fact === 'population') return `<div><span>Population</span><strong>${number(card.population)}<b class="population-band population-band-${band.code.toLowerCase()}" aria-label="${band.name} population band: ${band.range}">${band.code}</b></strong></div>`;
    if (fact === 'language') return `<div><span>Common language</span><strong>${commonLanguage(card)}</strong></div>`;
    if (fact === 'region') return `<div><span>Region</span><strong>${card.region || 'Not available'}</strong></div>`;
    if (fact === 'area') return `<div><span>Land area</span><strong>${card.area ? `${number(card.area)} km²` : 'Not available'}</strong></div>`;
    if (fact === 'density') return `<div><span>Population density</span><strong>${card.density ? `${decimal(card.density)} people / km²` : 'Not available'}</strong></div>`;
    if (fact === 'largestCity') return `<div><span>Largest urban area</span><strong>${largestUrbanArea(card)}</strong></div>`;
    if (fact === 'currency') return `<div><span>Currency</span><strong>${referenceFact(card, 'currency')}</strong></div>`;
    return `<div><span>Government type</span><strong>${referenceFact(card, 'government')}</strong></div>`;
  }).join('');
}

function renderCard() {
  if (!currentCard) {
    renderResults();
    return;
  }
  isFlipped = false;
  const flashcard = $('flashcard');
  flashcard.classList.remove('flipped');
  // Ensure the browser commits the front face before a first user-triggered flip.
  void flashcard.offsetWidth;
  $('answer-controls').classList.add('hidden');
  renderFront(currentCard);
  renderBack(currentCard);
  updateStudyStatus();
}

function drawNextCard() {
  currentCard = remaining.shift() || null;
  renderCard();
}

function startSession(cards = deck, revision = false, keepPiles = false) {
  remaining = shuffle(cards);
  sessionTotal = remaining.length;
  revisionMode = revision;
  reviewingPile = false;
  heldDeckCard = null;
  isAnimating = false;
  if (!keepPiles) {
    knownCards = [];
    needsWork = [];
  }
  $('revision-badge').classList.toggle('hidden', !revision);
  $('study-mode').textContent = revision ? 'Revision round' : 'Countries';
  renderPiles();
  show('study');
  drawNextCard();
}

function finishCurrentCard(outcome) {
  if (!isFlipped || isAnimating) return;
  isAnimating = true;
  $('answer-controls').classList.add('hidden');
  const nextCard = reviewingPile ? heldDeckCard : remaining.shift() || null;
  if (nextCard) renderFront(nextCard);
  isFlipped = false;
  $('flashcard').classList.remove('flipped');

  window.setTimeout(() => {
    moveToPile(currentCard, outcome === 'needs' ? needsWork : knownCards);
    renderPiles();
    if (reviewingPile) {
      reviewingPile = false;
      heldDeckCard = null;
    }
    currentCard = nextCard;
    if (currentCard) {
      renderBack(currentCard);
      updateStudyStatus();
    } else {
      renderResults();
    }
    isAnimating = false;
  }, 460);
}

function openPileCard(kind, name) {
  if (isAnimating) return;
  const pile = kind === 'needs' ? needsWork : knownCards;
  const card = pile.find(item => item.name === name);
  if (!card) return;
  if (!reviewingPile) heldDeckCard = currentCard;
  currentCard = card;
  reviewingPile = true;
  renderCard();
}

function resumeDeck() {
  reviewingPile = false;
  currentCard = heldDeckCard;
  heldDeckCard = null;
  renderCard();
}

function renderResults() {
  $('progress-bar').style.width = '100%';
  $('known-count').textContent = knownCards.length;
  $('review-count').textContent = needsWork.length;
  $('result-summary').textContent = needsWork.length
    ? `You have ${needsWork.length} card${needsWork.length === 1 ? '' : 's'} ready for another review round.`
    : 'Every card in this round is in your known pile.';
  $('revise-button').disabled = !needsWork.length;
  show('results');
}

async function loadDeck() {
  try {
    const [countriesResponse, populationResponse, areaResponse, densityResponse] = await Promise.all([
      fetch('https://api.worldbank.org/v2/country?format=json&per_page=400'),
      fetch('https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=400&MRV=1'),
      fetch('https://api.worldbank.org/v2/country/all/indicator/AG.LND.TOTL.K2?format=json&per_page=400&MRV=1'),
      fetch('https://api.worldbank.org/v2/country/all/indicator/EN.POP.DNST?format=json&per_page=400&MRV=1')
    ]);
    const [countriesData, populationData, areaData, densityData] = await Promise.all([countriesResponse.json(), populationResponse.json(), areaResponse.json(), densityResponse.json()]);
    if (!Array.isArray(countriesData) || !Array.isArray(populationData) || !Array.isArray(areaData) || !Array.isArray(densityData)) throw new Error('Invalid API response');
    const populations = new Map(populationData[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, { value: row.value, year: row.date }]));
    const areas = new Map(areaData[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, row.value]));
    const densities = new Map(densityData[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, row.value]));
    const freshDeck = countriesData[1].filter(country => country.region?.id !== 'NA' && country.capitalCity && populations.has(country.id)).map(country => ({ id: country.id, name: country.name, capital: country.capitalCity, population: populations.get(country.id).value, year: populations.get(country.id).year, region: country.region.value, area: areas.get(country.id), density: densities.get(country.id) }));
    if (freshDeck.length > 100) deck = freshDeck;
  } catch (_) { /* The offline starter deck remains available. */ }
  try {
    const query = `SELECT ?iso3 ?currencyLabel ?governmentLabel WHERE {
      ?country wdt:P298 ?iso3 .
      OPTIONAL { ?country wdt:P38 ?currency . }
      OPTIONAL { ?country wdt:P122 ?government . }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }`;
    const response = await fetch(`https://query.wikidata.org/sparql?${new URLSearchParams({ query, format: 'json' })}`);
    const data = await response.json();
    const factsByCode = new Map();
    data.results.bindings.forEach(row => {
      const code = row.iso3?.value;
      if (!code) return;
      const facts = factsByCode.get(code) || {};
      if (!facts.currency && row.currencyLabel?.value) facts.currency = row.currencyLabel.value;
      if (!facts.government && row.governmentLabel?.value) facts.government = row.governmentLabel.value;
      factsByCode.set(code, facts);
    });
    deck = deck.map(card => ({ ...card, ...factsByCode.get(card.id) }));
  } catch (_) { /* Built-in answers cover the compact offline deck. */ }
  setMedianPopulation(deck);
  $('country-count').textContent = `${deck.length} countries`;
}

$('countries-deck').addEventListener('click', () => show('setup'));
document.querySelectorAll('[data-go]').forEach(element => element.addEventListener('click', () => show(element.dataset.go)));
$('setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = [...new FormData(event.currentTarget).keys()];
  $('selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession();
});
$('flashcard').addEventListener('click', () => {
  if (isAnimating) return;
  isFlipped = !isFlipped;
  $('flashcard').classList.toggle('flipped', isFlipped);
  $('answer-controls').classList.toggle('hidden', !isFlipped);
});
$('correct').addEventListener('click', () => finishCurrentCard('known'));
$('needs-work').addEventListener('click', () => finishCurrentCard('needs'));
$('resume-deck').addEventListener('click', resumeDeck);
$('needs-work-list').addEventListener('click', event => {
  const button = event.target.closest('.pile-card');
  if (button) openPileCard('needs', button.dataset.card);
});
$('known-list').addEventListener('click', event => {
  const button = event.target.closest('.pile-card');
  if (button) openPileCard('known', button.dataset.card);
});
$('restart-button').addEventListener('click', () => startSession(revisionMode ? [...remaining, currentCard].filter(Boolean) : deck, revisionMode));
$('revise-button').addEventListener('click', () => startSession(needsWork, true, true));
$('new-session-button').addEventListener('click', () => startSession());

loadDeck();
