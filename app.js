const fallbackDeck = [
  ['Australia','Canberra',27196853,2024],['Brazil','Brasília',212812405,2024],['Canada','Ottawa',41288599,2024],['China','Beijing',1408975000,2024],['Egypt','Cairo',116538258,2024],['France','Paris',66548530,2024],['Germany','Berlin',83517441,2024],['India','New Delhi',1450935791,2024],['Indonesia','Jakarta',283487931,2024],['Japan','Tokyo',124516650,2024],['Kenya','Nairobi',56432944,2024],['Mexico','Mexico City',130861007,2024],['New Zealand','Wellington',5213944,2024],['Nigeria','Abuja',232679478,2024],['Norway','Oslo',5577823,2024],['South Africa','Pretoria',64007187,2024],['South Korea','Seoul',51717590,2024],['Spain','Madrid',48373336,2024],['Thailand','Bangkok',71668011,2024],['United Kingdom','London',69138192,2024],['United States','Washington, D.C.',340110988,2024]
].map(([name,capital,population,year])=>({name,capital,population,year}));
let deck = fallbackDeck, queue=[], selectedFacts=['capital','population'], index=0, correct=0, needsWork=[], isFlipped=false, revisionMode=false;
const $ = id => document.getElementById(id);
const screens = ['library','setup','study','results'];
const show = name => { screens.forEach(s => $(s+'-screen').classList.toggle('hidden',s!==name)); window.scrollTo({top:0,behavior:'smooth'}); };
const shuffle = items => [...items].sort(()=>Math.random()-.5);
const number = n => new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(n);

async function loadDeck(){
  try {
    const [countriesResponse,popResponse] = await Promise.all([
      fetch('https://api.worldbank.org/v2/country?format=json&per_page=400'),
      fetch('https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=400&MRV=1')
    ]);
    const countriesData = await countriesResponse.json(), popData = await popResponse.json();
    if (!Array.isArray(countriesData) || !Array.isArray(popData)) throw new Error('Invalid API response');
    const populations = new Map(popData[1].filter(row=>row.countryiso3code && row.value).map(row=>[row.countryiso3code,{value:row.value,year:row.date}]));
    const fresh = countriesData[1].filter(c=>c.region?.id !== 'NA' && c.capitalCity && populations.has(c.id)).map(c=>({name:c.name,capital:c.capitalCity,population:populations.get(c.id).value,year:populations.get(c.id).year}));
    if(fresh.length > 100) deck = fresh;
  } catch (_) { /* fallback is intentionally available for offline study */ }
  $('country-count').textContent = `${deck.length} countries · 2 facts`;
  $('setup-total').textContent = `${deck.length} countries`;
}

function startSession(cards=deck, revision=false){
  queue=shuffle(cards); index=0; correct=0; needsWork=[]; revisionMode=revision; $('revision-badge').classList.toggle('hidden',!revision); $('study-mode').textContent=revision?'Revision round':'Countries deck'; $('study-title').textContent=revision?'Tackle the tricky ones.':'Name the facts'; show('study'); renderCard(); }
function renderCard(){
  if(index >= queue.length){ renderResults(); return; }
  isFlipped=false; $('flashcard').classList.remove('flipped'); $('answer-controls').classList.add('hidden'); $('flip-instruction').classList.remove('hidden');
  const card=queue[index]; $('country-name').textContent=card.name;
  $('fact-list').innerHTML=selectedFacts.map(f=>f==='capital'?`<div><span>Capital city</span><strong>${card.capital}</strong></div>`:`<div><span>Population</span><strong>${number(card.population)} <small>(${card.year})</small></strong></div>`).join('');
  $('progress-label').textContent=`${index+1} / ${queue.length}`; $('progress-bar').style.width=`${(index/queue.length)*100}%`;
}
function mark(result){ if(!isFlipped)return; if(result==='correct') correct++; else needsWork.push(queue[index]); index++; renderCard(); }
function renderResults(){ $('progress-bar').style.width='100%'; $('known-count').textContent=correct; $('review-count').textContent=needsWork.length; $('result-summary').textContent=needsWork.length?`You recalled ${correct} of ${queue.length}. Your ${needsWork.length} tricky ${needsWork.length===1?'card is':'cards are'} ready for a focused revision round.`:`You recalled every card in this round. That is some excellent atlas knowledge.`; $('revise-button').disabled=!needsWork.length; show('results'); }

$('countries-deck').addEventListener('click',()=>show('setup'));
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>show(el.dataset.go)));
$('setup-form').addEventListener('submit',event=>{event.preventDefault(); selectedFacts=[...new FormData(event.currentTarget).keys()]; $('selection-warning').classList.toggle('hidden',selectedFacts.length>0); if(selectedFacts.length) startSession();});
$('flashcard').addEventListener('click',()=>{isFlipped=!isFlipped; $('flashcard').classList.toggle('flipped',isFlipped); $('answer-controls').classList.toggle('hidden',!isFlipped); $('flip-instruction').classList.toggle('hidden',isFlipped);});
$('correct').addEventListener('click',()=>mark('correct')); $('needs-work').addEventListener('click',()=>mark('needs'));
$('restart-button').addEventListener('click',()=>startSession(revisionMode?queue:deck,revisionMode));
$('revise-button').addEventListener('click',()=>startSession(needsWork,true)); $('new-session-button').addEventListener('click',()=>startSession());
loadDeck();
