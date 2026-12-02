const fallbackDeck = [
  ['Australia','Canberra',27196853,2024],['Brazil','Brasília',212812405,2024],['Canada','Ottawa',41288599,2024],['China','Beijing',1408975000,2024],['Egypt','Cairo',116538258,2024],['France','Paris',66548530,2024],['Germany','Berlin',83517441,2024],['India','New Delhi',1450935791,2024],['Indonesia','Jakarta',283487931,2024],['Japan','Tokyo',124516650,2024],['Kenya','Nairobi',56432944,2024],['Mexico','Mexico City',130861007,2024],['New Zealand','Wellington',5213944,2024],['Nigeria','Abuja',232679478,2024],['Norway','Oslo',5577823,2024],['South Africa','Pretoria',64007187,2024],['South Korea','Seoul',51717590,2024],['Spain','Madrid',48373336,2024],['Thailand','Bangkok',71668011,2024],['United Kingdom','London',69138192,2024],['United States','Washington, D.C.',340110988,2024]
].map(([name, capital, population, year]) => ({ name, capital, population, year }));

let deck = fallbackDeck;
let queue = [];
let index = 0;
let selectedFacts = ['capital', 'population'];
let needsWork = [];
let knownCards = [];
let reviewQueued = new Set();
let isFlipped = false;
let revisionMode = false;

const $ = id => document.getElementById(id);
const screens = ['library', 'setup', 'study', 'results'];
const shuffle = items => [...items].sort(() => Math.random() - .5);
const number = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
const sameCard = (a, b) => a.name === b.name;

function show(name) {
  screens.forEach(screen => $(`${screen}-screen`).classList.toggle('hidden', screen !== name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function removeCard(list, card) {
  const cardIndex = list.findIndex(item => sameCard(item, card));
  if (cardIndex !== -1) list.splice(cardIndex, 1);
}

function recordOutcome(card, outcome) {
  removeCard(needsWork, card);
  removeCard(knownCards, card);
  if (outcome === 'needs') needsWork.push(card);
  else knownCards.push(card);
}

function renderPile(kind) {
  const isNeeds = kind === 'needs';
  const cards = isNeeds ? needsWork : knownCards;
  const list = $(`${isNeeds ? 'needs-work' : 'known'}-list`);
  const count = $(`${isNeeds ? 'needs-work-count' : 'known-count-live'}`);
  const button = $(`review-${isNeeds ? 'needs-work' : 'known'}`);
  const available = cards.filter(card => !reviewQueued.has(card.name));
  count.textContent = cards.length;
  list.innerHTML = cards.length
    ? cards.map(card => `<li>${card.name}</li>`).join('')
    : `<li>${isNeeds ? 'Cards you mark for review appear here.' : 'Cards you know appear here.'}</li>`;
  button.disabled = available.length === 0;
  button.textContent = available.length ? `Review ${available.length} card${available.length === 1 ? '' : 's'} next` : 'Review this pile next';
}

function renderPiles() {
  renderPile('needs');
  renderPile('known');
}

function queuePileReview(kind) {
  const cards = (kind === 'needs' ? needsWork : knownCards)
    .filter(card => !reviewQueued.has(card.name) && !sameCard(card, queue[index]));
  if (!cards.length) return;
  const reviewCards = shuffle(cards);
  reviewCards.forEach(card => reviewQueued.add(card.name));
  queue.splice(index + 1, 0, ...reviewCards);
  renderPiles();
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
    const freshDeck = countriesData[1]
      .filter(country => country.region?.id !== 'NA' && country.capitalCity && populations.has(country.id))
      .map(country => ({ name: country.name, capital: country.capitalCity, population: populations.get(country.id).value, year: populations.get(country.id).year }));
    if (freshDeck.length > 100) deck = freshDeck;
  } catch (_) { /* The offline starter deck remains available. */ }
  $('country-count').textContent = `${deck.length} countries`;
}

function startSession(cards = deck, revision = false, keepPiles = false) {
  queue = shuffle(cards);
  index = 0;
  reviewQueued = new Set();
  revisionMode = revision;
  if (!keepPiles) {
    needsWork = [];
    knownCards = [];
  }
  $('revision-badge').classList.toggle('hidden', !revision);
  $('study-mode').textContent = revision ? 'Revision round' : 'Countries';
  renderPiles();
  show('study');
  renderCard();
}

function renderCard() {
  if (index >= queue.length) {
    renderResults();
    return;
  }
  isFlipped = false;
  $('flashcard').classList.remove('flipped');
  $('answer-controls').classList.add('hidden');
  const card = queue[index];
  $('country-name').textContent = card.name;
  $('fact-list').innerHTML = selectedFacts.map(fact => fact === 'capital'
    ? `<div><span>Capital City</span><strong>${card.capital}</strong></div>`
    : `<div><span>Population</span><strong>${number(card.population)} <small>(${card.year})</small></strong></div>`).join('');
  $('progress-label').textContent = `${index + 1} / ${queue.length}`;
  $('progress-bar').style.width = `${(index / queue.length) * 100}%`;
}

function mark(outcome) {
  if (!isFlipped) return;
  const card = queue[index];
  recordOutcome(card, outcome);
  reviewQueued.delete(card.name);
  index += 1;
  renderPiles();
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

$('countries-deck').addEventListener('click', () => show('setup'));
document.querySelectorAll('[data-go]').forEach(element => element.addEventListener('click', () => show(element.dataset.go)));
$('setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = [...new FormData(event.currentTarget).keys()];
  $('selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession();
});
$('flashcard').addEventListener('click', () => {
  isFlipped = !isFlipped;
  $('flashcard').classList.toggle('flipped', isFlipped);
  $('answer-controls').classList.toggle('hidden', !isFlipped);
});
$('correct').addEventListener('click', () => mark('correct'));
$('needs-work').addEventListener('click', () => mark('needs'));
$('review-needs-work').addEventListener('click', () => queuePileReview('needs'));
$('review-known').addEventListener('click', () => queuePileReview('known'));
$('restart-button').addEventListener('click', () => startSession(revisionMode ? queue : deck, revisionMode));
$('revise-button').addEventListener('click', () => startSession(needsWork, true, true));
$('new-session-button').addEventListener('click', () => startSession());

loadDeck();
