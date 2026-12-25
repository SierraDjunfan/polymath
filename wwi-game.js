// Each question has four statement fragments, three ordered answers and three distractors.
const wwiQuestions = [
  { parts: ['In June 1914, the assassination of ', ' in ', ' prompted Austria-Hungary to issue an ultimatum to ', '.'], answers: ['Franz Ferdinand', 'Sarajevo', 'Serbia'], distractors: ['Wilhelm II', 'Vienna', 'Russia'], explanation: 'The assassination triggered the July Crisis; the alliance system and earlier tensions helped turn the crisis into a wider war.', topic: 'July_Crisis' },
  { parts: ['Before the war, Britain and France formed the Entente ', ' in 1904; the 1907 agreement between Britain and ', ' helped complete the Triple ', '.'], answers: ['Cordiale', 'Russia', 'Entente'], distractors: ['Alliance', 'Germany', 'Monarchy'], explanation: 'The Triple Entente linked Britain, France and Russia through agreements, rather than one automatic military alliance.', topic: 'Triple_Entente' },
  { parts: ['Germany invaded neutral ', ' in August 1914 as its forces advanced toward ', '; Britain then declared war on ', '.'], answers: ['Belgium', 'France', 'Germany'], distractors: ['Switzerland', 'Russia', 'Austria-Hungary'], explanation: 'Britain had several strategic concerns; the violation of Belgian neutrality was a major immediate issue.', topic: 'German_invasion_of_Belgium_(1914)' },
  { parts: ['On the Western Front, opposing armies dug ', ' and defended them with ', '; this helped turn rapid advances into prolonged ', '.'], answers: ['trenches', 'machine guns', 'stalemate'], distractors: ['canals', 'cavalry', 'movement'], explanation: 'Defensive firepower and interconnected trenches made attacks costly, though the front was not completely motionless throughout the war.', topic: 'Western_Front_(World_War_I)' },
  { parts: ['The 1915 Gallipoli campaign sought to force the ', ' strait and open a sea route to ', ' by defeating the ', '.'], answers: ['Dardanelles', 'Russia', 'Ottoman Empire'], distractors: ['English Channel', 'Germany', 'Bulgaria'], explanation: 'Allied forces failed to capture the peninsula and withdrew after heavy losses on both sides.', topic: 'Gallipoli_campaign' },
  { parts: ['At ', ' in 1916, German forces attacked a French fortress area; the long battle became a symbol of ', ' and the enormous human cost of ', '.'], answers: ['Verdun', 'attrition', 'industrial warfare'], distractors: ['Gallipoli', 'neutrality', 'decolonisation'], explanation: 'Attrition means wearing down an opponent through sustained losses; Verdun cost both sides dearly.', topic: 'Battle_of_Verdun' },
  { parts: ['The 1916 ', ' offensive was fought on the Western Front by British and French forces against ', '; Britain suffered exceptionally heavy losses on the first ', '.'], answers: ['Somme', 'Germany', 'day'], distractors: ['Gallipoli', 'Ottoman Empire', 'winter'], explanation: 'The battle lasted from July to November 1916. Tanks first appeared in combat during the offensive.', topic: 'Battle_of_the_Somme' },
  { parts: ['Britain used a naval ', ' to restrict goods reaching Germany, while German ', ' attacked shipping with the aim of cutting supplies to ', '.'], answers: ['blockade', 'submarines', 'Britain'], distractors: ['alliance', 'airships', 'Austria-Hungary'], explanation: 'The war at sea affected soldiers and civilians; both sides tried to weaken the other by restricting supplies.', topic: 'Naval_warfare_of_World_War_I' },
  { parts: ['In 1917 Germany resumed ', ' submarine warfare; the ', ' Telegram also proposed an alliance with Mexico, helping push the ', ' toward war.'], answers: ['unrestricted', 'Zimmermann', 'United States'], distractors: ['limited', 'Balfour', 'Netherlands'], explanation: 'The United States entered the war in April 1917 after several developments, including attacks on shipping and the intercepted telegram.', topic: 'American_entry_into_World_War_I' },
  { parts: ['After revolutions in ', ', the Bolshevik government signed the Treaty of ', ' with the Central Powers in 1918, ending Russian participation on the ', ' Front.'], answers: ['Russia', 'Brest-Litovsk', 'Eastern'], distractors: ['France', 'Versailles', 'Western'], explanation: 'The treaty imposed severe territorial losses on Russia and allowed Germany to transfer forces west.', topic: 'Treaty_of_Brest-Litovsk' },
  { parts: ['The British and French fought alongside troops from their ', ': British forces drew soldiers from ', ', while French colonial forces included soldiers recruited in ', '.'], answers: ['empires', 'India', 'Senegal'], distractors: ['rival alliances', 'Switzerland', 'Sweden'], explanation: 'The war was global: soldiers and labourers from colonies and dominions served in many theatres, often under unequal colonial rule.', topic: 'World_War_I' },
  { parts: ['As armies expanded, women took on more paid work in ', ' and transport; wartime production depended on mobilisation of the ', ' as well as the ', '.'], answers: ['munitions factories', 'home front', 'armed forces'], distractors: ['trench assaults', 'peace talks', 'royal courts'], explanation: 'Women worked in many roles, including factories, agriculture and nursing, although their experiences varied widely by country and class.', topic: 'Women_in_World_War_I' },
  { parts: ['In 1915 the Ottoman authorities began the mass deportation and killing of ', ' civilians; historians widely recognise these events as the Armenian ', ', which took place during the ', '.'], answers: ['Armenian', 'genocide', 'First World War'], distractors: ['Belgian', 'armistice', 'Crimean War'], explanation: 'The genocide unfolded through deportations, massacres and deadly forced marches across Ottoman territories.', topic: 'Armenian_genocide' },
  { parts: ['The 1916 naval Battle of ', ' pitted the Grand Fleet of ', ' against the High Seas Fleet of ', ' in the North Sea.'], answers: ['Jutland', 'Britain', 'Germany'], distractors: ['Verdun', 'Russia', 'Italy'], explanation: 'Both sides claimed success, but the British Grand Fleet retained control of the North Sea.', topic: 'Battle_of_Jutland' },
  { parts: ['In 1918 the Allies halted Germany’s spring offensives and launched the ', ' Offensive; Germany agreed to an ', ' that stopped fighting on 11 November ', '.'], answers: ['Hundred Days', 'armistice', '1918'], distractors: ['Gallipoli', 'alliance', '1916'], explanation: 'An armistice stops fighting; it is not the same thing as a final peace treaty.', topic: 'Armistice_of_11_November_1918' },
  { parts: ['The 1919 Treaty of ', ' required Germany to accept responsibility under its war-guilt clause and make ', '; it also created the ', ' to promote international cooperation.'], answers: ['Versailles', 'reparations', 'League of Nations'], distractors: ['Brest-Litovsk', 'alliances', 'United Nations'], explanation: 'The treaty imposed territorial and military restrictions as well as reparations. The United States never joined the League.', topic: 'Treaty_of_Versailles' },
  { parts: ['The ', ' Empire collapsed after the war, and lands it had ruled became part of new ', ' European states, including ', '.'], answers: ['Austro-Hungarian', 'Central', 'Czechoslovakia'], distractors: ['British', 'South American', 'Canada'], explanation: 'The collapse of empires redrew borders, though the new settlements did not resolve every national or ethnic dispute.', topic: 'Aftermath_of_World_War_I' },
  { parts: ['In 1917, the British ', ' Declaration supported a national home for the ', ' people in ', ', while referring to the rights of existing non-Jewish communities.'], answers: ['Balfour', 'Jewish', 'Palestine'], distractors: ['Zimmermann', 'German', 'Belgium'], explanation: 'The declaration became an important and contested part of the history of Palestine and the wider Arab–Israeli conflict.', topic: 'Balfour_Declaration' }
];

(() => {
  const el = id => document.getElementById(id);
  let questions = [], index = 0, answers = [], choices = [], selected = null, checked = false, correctSlots = 0;
  const statement = el('wwi-statement');
  const choiceBox = el('wwi-choices');
  const status = el('wwi-status');

  function render(focusTarget) {
    const question = questions[index];
    const visibleTerms = new Set();
    statement.replaceChildren();
    question.parts.forEach((part, i) => {
      statement.append(document.createTextNode(worldWarWithPronunciations(part, visibleTerms)));
      if (i === 3) return;
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'wwi-slot';
      slot.dataset.slot = i;
      const visibleAnswer = answers[i] ? worldWarWithPronunciations(answers[i], visibleTerms) : '';
      slot.textContent = visibleAnswer || `Blank ${i + 1}`;
      slot.setAttribute('aria-label', `Blank ${i + 1}: ${visibleAnswer || 'empty'}. ${checked ? '' : 'Select to place or remove a choice.'}`);
      slot.disabled = checked;
      statement.append(slot);
    });
    choiceBox.replaceChildren();
    choices.forEach(word => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wwi-choice';
      button.textContent = worldWarWithPronunciations(word);
      button.dataset.word = word;
      button.draggable = !checked && !answers.includes(word);
      button.disabled = checked || answers.includes(word);
      button.setAttribute('aria-pressed', String(selected === word));
      choiceBox.append(button);
    });
    el('wwi-check').disabled = checked || answers.some(answer => !answer);
    if (focusTarget) {
      const target = focusTarget.slot !== undefined
        ? statement.querySelector(`[data-slot="${focusTarget.slot}"]`)
        : [...choiceBox.querySelectorAll('button')].find(button => button.dataset.word === focusTarget.word);
      target?.focus();
    }
  }

  function placeWord(word, slotIndex) {
    if (checked || !choices.includes(word)) return;
    const oldIndex = answers.indexOf(word);
    if (oldIndex !== -1) answers[oldIndex] = null;
    answers[slotIndex] = word;
    selected = null;
    status.textContent = `${word} placed in blank ${slotIndex + 1}.`;
    render({ slot: slotIndex });
  }

  function draw() {
    if (index === questions.length) {
      el('wwi-question').classList.add('hidden');
      el('wwi-complete').classList.remove('hidden');
      el('wwi-progress-bar').style.width = '100%';
      el('wwi-result').textContent = `You placed ${correctSlots} of ${questions.length * 3} words correctly on your first check. Try another round whenever you like.`;
      el('wwi-play-again').focus();
      return;
    }
    answers = [null, null, null];
    choices = shuffle([...questions[index].answers, ...questions[index].distractors]);
    selected = null;
    checked = false;
    status.textContent = '';
    el('wwi-progress').textContent = `${index + 1} / ${questions.length}`;
    el('wwi-progress-bar').style.width = `${(index / questions.length) * 100}%`;
    el('wwi-feedback').classList.add('hidden');
    el('wwi-next').classList.add('hidden');
    el('wwi-check').classList.remove('hidden');
    render();
  }

  function start() {
    questions = shuffle(activeWorldWar === 'wwii' ? wwiiQuestions : wwiQuestions);
    index = 0;
    correctSlots = 0;
    el('wwi-question').classList.remove('hidden');
    el('wwi-complete').classList.add('hidden');
    show('wwi-game');
    draw();
  }

  choiceBox.addEventListener('click', event => {
    const button = event.target.closest('[data-word]');
    if (!button || checked) return;
    selected = selected === button.dataset.word ? null : button.dataset.word;
    status.textContent = selected ? `${selected} selected. Choose a blank.` : 'Choice deselected.';
    render({ word: button.dataset.word });
  });
  choiceBox.addEventListener('dragstart', event => {
    const button = event.target.closest('[data-word]');
    if (!button || checked || button.disabled) return event.preventDefault();
    event.dataTransfer.setData('text/plain', button.dataset.word);
    event.dataTransfer.effectAllowed = 'move';
  });
  statement.addEventListener('dragover', event => {
    if (!checked && event.target.closest('[data-slot]')) event.preventDefault();
  });
  statement.addEventListener('drop', event => {
    const slot = event.target.closest('[data-slot]');
    if (!slot || checked) return;
    event.preventDefault();
    placeWord(event.dataTransfer.getData('text/plain'), Number(slot.dataset.slot));
  });
  statement.addEventListener('click', event => {
    const slot = event.target.closest('[data-slot]');
    if (!slot || checked) return;
    const i = Number(slot.dataset.slot);
    if (selected) placeWord(selected, i);
    else if (answers[i]) {
      const removed = answers[i];
      answers[i] = null;
      status.textContent = `${removed} removed from blank ${i + 1}.`;
      render({ slot: i });
    } else status.textContent = 'First select a choice, then select a blank.';
  });
  el('wwi-check').addEventListener('click', () => {
    if (checked || answers.some(answer => !answer)) return;
    checked = true;
    const question = questions[index];
    const count = answers.filter((answer, i) => answer === question.answers[i]).length;
    correctSlots += count;
    render();
    const feedback = el('wwi-feedback');
    feedback.replaceChildren();
    const score = document.createElement('strong');
    score.textContent = `${count} of 3 correct`;
    const solution = document.createElement('p');
    const feedbackTerms = new Set();
    const solutionText = question.parts.map((part, i) => part + (question.answers[i] || '')).join('');
    solution.textContent = worldWarWithPronunciations(solutionText, feedbackTerms);
    const explanation = document.createElement('p');
    explanation.textContent = worldWarWithPronunciations(question.explanation, feedbackTerms);
    const source = document.createElement('a');
    source.href = `https://en.wikipedia.org/wiki/${question.topic}`;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = 'Read more on Wikipedia';
    feedback.append(score, solution, explanation);
    feedback.append(source);
    const locations = worldWarLocationsForText(`${solutionText} ${question.explanation}`, worldWarQuestionLocations[activeWorldWar]?.[question.topic] || []);
    const maps = createWorldWarMapLinks(locations);
    if (maps) feedback.append(maps);
    feedback.classList.remove('hidden');
    el('wwi-check').classList.add('hidden');
    el('wwi-next').textContent = index === questions.length - 1 ? 'FINISH ROUND' : 'NEXT STATEMENT';
    el('wwi-next').classList.remove('hidden');
    feedback.focus();
  });
  el('wwi-next').addEventListener('click', () => {
    index++;
    draw();
    if (index < questions.length) el('wwi-title').focus();
  });
  function openWorldWar(war) {
    activeWorldWar = war;
    const name = war === 'wwii' ? 'World War II' : 'World War I';
    el('wwi-mode-war').textContent = name;
    el('wwi-fill-war').textContent = name;
    el('wwi-timeline-war').textContent = name;
    el('wwi-timeline-setup-war').textContent = `${name} · Timeline`;
    el('world-war-flash-selection-label').textContent = `${name} · Flashcards`;
    el('world-war-events-order-label').textContent = `${name} · Events`;
    show('wwi-mode');
  }
  el('wwi-deck').addEventListener('click', () => openWorldWar('wwi'));
  el('wwii-deck').addEventListener('click', () => openWorldWar('wwii'));
  function startWarFlashcards(war, order = 'random') {
    const title = war === 'wwii' ? 'World War II' : 'World War I';
    const timeline = war === 'wwii' ? wwiiTimelineEvents : wwiTimelineEvents;
    const cards = timeline.map(event => {
      const study = war === 'wwi' ? { ...wwiStudyContent[event.id], context: wwiEventContext[event.id] } : wwiiStudyContent[event.id];
      const passage = [event.title, study.overview, study.context, ...study.points, study.bigPicture].join(' ');
      return {
        name: event.title,
        traits: [new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${event.date}T00:00:00Z`)), event.detail],
        sourceUrl: event.source,
        worldWarLocations: worldWarLocationsForText(passage, worldWarEventLocations[war]?.[event.id] || []),
        worldWarFlashcard: true,
        wwiStudy: study,
        wwiDate: event.date,
        wwiOrder: order,
        warTitle: title,
        knowledgeDeck: true,
        cardKicker: title,
        deckName: `${title} · Events`
      };
    });
    selectedFacts = [];
    startSession(cards);
  }
  el('wwi-flash-mode').addEventListener('click', () => {
    show('wwi-flash-selection');
  });
  el('wwi-events-choice').addEventListener('click', () => show('wwi-events-order'));
  el('wwi-events-chronological').addEventListener('click', () => startWarFlashcards(activeWorldWar, 'chronological'));
  el('wwi-events-random').addEventListener('click', () => startWarFlashcards(activeWorldWar, 'random'));
  el('wwi-terms-choice').addEventListener('click', () => {
    const title = activeWorldWar === 'wwii' ? 'World War II' : 'World War I';
    const cards = (activeWorldWar === 'wwii' ? wwiiConcepts : wwiConcepts).map(concept => ({
      name: concept.name,
      wwiStudy: concept,
      sourceUrl: concept.source,
      worldWarLocations: worldWarLocationsForText([concept.name, concept.overview, concept.context, ...concept.points, concept.bigPicture].join(' ')),
      worldWarFlashcard: true,
      knowledgeDeck: true,
      warTitle: title,
      deckName: `${title} · Terms or concepts`
    }));
    selectedFacts = [];
    startSession(cards);
  });
  el('wwi-fill-mode').addEventListener('click', start);
  el('wwi-restart').addEventListener('click', start);
  el('wwi-play-again').addEventListener('click', start);
})();
