const fallbackDeck = [
  ['Australia','Canberra',27196853,2024],['Brazil','Brasília',212812405,2024],['Canada','Ottawa',41288599,2024],['China','Beijing',1408975000,2024],['Egypt','Cairo',116538258,2024],['France','Paris',66548530,2024],['Germany','Berlin',83517441,2024],['India','New Delhi',1450935791,2024],['Indonesia','Jakarta',283487931,2024],['Japan','Tokyo',124516650,2024],['Kenya','Nairobi',56432944,2024],['Mexico','Mexico City',130861007,2024],['New Zealand','Wellington',5213944,2024],['Nigeria','Abuja',232679478,2024],['Norway','Oslo',5577823,2024],['South Africa','Pretoria',64007187,2024],['South Korea','Seoul',51717590,2024],['Spain','Madrid',48373336,2024],['Thailand','Bangkok',71668011,2024],['United Kingdom','London',69138192,2024],['United States','Washington, D.C.',340110988,2024]
].map(([name, capital, population, year]) => ({ name, capital, population, year }));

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

const $ = id => document.getElementById(id);
const screens = ['library', 'setup', 'study', 'results'];
const shuffle = items => [...items].sort(() => Math.random() - .5);
const number = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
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

function displayCountryName(name) {
  const commonName = commonCountryNames[name];
  return commonName && commonName !== name ? `${name} (${commonName})` : name;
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
  $('fact-list').innerHTML = selectedFacts.map(fact => fact === 'capital'
    ? `<div><span>Capital City</span><strong>${card.capital}</strong></div>`
    : `<div><span>Population</span><strong>${number(card.population)}<b class="population-band population-band-${band.code.toLowerCase()}" aria-label="${band.name} population band: ${band.range}">${band.code}</b></strong></div>`).join('');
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
    const [countriesResponse, populationResponse] = await Promise.all([
      fetch('https://api.worldbank.org/v2/country?format=json&per_page=400'),
      fetch('https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=400&MRV=1')
    ]);
    const [countriesData, populationData] = await Promise.all([countriesResponse.json(), populationResponse.json()]);
    if (!Array.isArray(countriesData) || !Array.isArray(populationData)) throw new Error('Invalid API response');
    const populations = new Map(populationData[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, { value: row.value, year: row.date }]));
    const freshDeck = countriesData[1].filter(country => country.region?.id !== 'NA' && country.capitalCity && populations.has(country.id)).map(country => ({ name: country.name, capital: country.capitalCity, population: populations.get(country.id).value, year: populations.get(country.id).year }));
    if (freshDeck.length > 100) deck = freshDeck;
  } catch (_) { /* The offline starter deck remains available. */ }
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
