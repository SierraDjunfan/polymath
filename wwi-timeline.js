// Dates identify specific milestones, including the start of longer campaigns.
const wwiTimelineEvents = [
  { id: 'sarajevo', date: '1914-06-28', title: 'Franz Ferdinand and Sophie are assassinated in Sarajevo', detail: 'Their deaths triggered the July Crisis amid existing European tensions.', source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates' },
  { id: 'serbia', date: '1914-07-28', title: 'Austria-Hungary declares war on Serbia', detail: 'The declaration set off a chain of mobilisations and declarations that widened the conflict.', source: 'https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf' },
  { id: 'belgium', date: '1914-08-04', title: 'Germany invades Belgium; Britain declares war on Germany', detail: 'The invasion of neutral Belgium was a major factor in Britain’s decision to enter the war.', source: 'https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf' },
  { id: 'marne', date: '1914-09-06', title: 'The First Battle of the Marne begins', detail: 'French and British forces halted the German advance towards Paris; trench lines later developed on the Western Front.', source: 'https://www.britannica.com/event/First-Battle-of-the-Marne' },
  { id: 'ottoman', date: '1914-10-29', title: 'Ottoman warships attack Russian Black Sea ports', detail: 'The attack brought the Ottoman Empire into active conflict with Russia and widened the war in the Middle East.', source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-the-armenian-genocide' },
  { id: 'qingdao', date: '1914-11-07', title: 'The German garrison at Tsingtao surrenders', detail: 'Japanese and British forces captured the German-held port in China, showing the war’s reach into East Asia.', source: 'https://www.nam.ac.uk/explore/siege-tsingtao' },
  { id: 'armenians', date: '1915-04-24', title: 'Ottoman authorities arrest Armenian leaders in Constantinople', detail: 'The arrests are commemorated as a key early event in the Armenian genocide, which included mass deportations and killings.', source: 'https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth' },
  { id: 'gallipoli', date: '1915-04-25', title: 'Allied troops land on the Gallipoli peninsula', detail: 'British, French, Australian, New Zealand and other forces fought Ottoman defenders; the campaign ended in Allied withdrawal.', source: 'https://memorials.iwm.org.uk/memorial/68587' },
  { id: 'lusitania', date: '1915-05-07', title: 'A German submarine sinks the passenger ship Lusitania', detail: 'The sinking killed civilians, including U.S. citizens, and intensified international opposition to submarine attacks.', source: 'https://history.state.gov/milestones/1914-1920/wwi' },
  { id: 'verdun', date: '1916-02-21', title: 'The Battle of Verdun begins', detail: 'A German attack on French defences began a prolonged and costly battle of attrition.', source: 'https://www.britannica.com/event/Battle-of-Verdun' },
  { id: 'jutland', date: '1916-05-31', title: 'The Battle of Jutland begins in the North Sea', detail: 'The British Grand Fleet and German High Seas Fleet fought the war’s largest major naval battle.', source: 'https://www.britannica.com/event/Battle-of-Jutland' },
  { id: 'arab-revolt', date: '1916-06-10', title: 'Sharif Hussein launches the Arab Revolt in Mecca', detail: 'Arab forces fought Ottoman rule with British support; Britain and France also made conflicting plans for influence in Ottoman territories.', source: 'https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959925/pdf/1914-1918-Online-revolutions_and_rebellions_arab_revolt_ottoman_empiremiddle_east-2018-05-25.pdf' },
  { id: 'somme', date: '1916-07-01', title: 'The Battle of the Somme begins', detail: 'British and French forces attacked German positions. The first day caused exceptionally heavy British losses.', source: 'https://www.britannica.com/event/Battle-of-the-Somme' },
  { id: 'submarines', date: '1917-02-01', title: 'Germany resumes unrestricted submarine warfare', detail: 'Attacks on shipping contributed to the United States entering the war against Germany.', source: 'https://history.state.gov/milestones/1914-1920/wwi' },
  { id: 'us', date: '1917-04-06', title: 'The United States declares war on Germany', detail: 'Unrestricted submarine warfare and the Zimmermann Telegram were among the factors behind the decision.', source: 'https://history.state.gov/milestones/1914-1920/wwi' },
  { id: 'balfour', date: '1917-11-02', title: 'Britain issues the Balfour Declaration', detail: 'The declaration supported a Jewish national home in Palestine and referred to the rights of existing non-Jewish communities; its legacy remains contested.', source: 'https://www.britannica.com/event/Balfour-Declaration' },
  { id: 'bolsheviks', date: '1917-11-07', title: 'The Bolsheviks seize power in Petrograd', detail: 'The new Russian government sought to end Russia’s participation in the war. The event is also called the October Revolution under Russia’s old calendar.', source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates' },
  { id: 'brest', date: '1918-03-03', title: 'Russia signs the Treaty of Brest-Litovsk', detail: 'The treaty ended Russia’s war with the Central Powers and imposed substantial territorial losses.', source: 'https://www.britannica.com/event/Treaty-of-Brest-Litovsk' },
  { id: 'spring', date: '1918-03-21', title: 'Germany launches its spring offensive on the Western Front', detail: 'German forces initially advanced, but the offensives did not secure victory before Allied counterattacks.', source: 'https://www.nam.ac.uk/explore/1918-victory' },
  { id: 'hundred', date: '1918-08-08', title: 'The Battle of Amiens begins the Hundred Days Offensive', detail: 'Allied offensives pushed German forces back on the Western Front in the final months of fighting.', source: 'https://ww1.nam.ac.uk/timeline/battle-amiens/' },
  { id: 'armistice', date: '1918-11-11', title: 'The armistice with Germany takes effect', detail: 'Fighting on the Western Front ceased. An armistice ends fighting; it is distinct from a peace treaty.', source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates' },
  { id: 'versailles', date: '1919-06-28', title: 'The Treaty of Versailles is signed', detail: 'The peace treaty with Germany imposed territorial, military and financial terms and included the covenant of the League of Nations.', source: 'https://history.state.gov/milestones/1914-1920/paris-peace' }
];

(() => {
  const el = id => document.getElementById(id);
  const list = el('wwi-timeline-list');
  const status = el('wwi-timeline-status');
  let events = [];
  let eventCount = 8;
  let submitted = false;
  let draggedId = null;
  let touchDrag = null;
  let touchTimer = null;
  let scrollFrame = null;
  let dropPreview = null;

  function timelineForWar() {
    return activeWorldWar === 'wwii' ? wwiiTimelineEvents : wwiTimelineEvents;
  }

  function dateText(date) {
    const [year, month, day] = date.split('-').map(Number);
    return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)));
  }

  function render(focusId) {
    const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
    list.replaceChildren();
    events.forEach((event, index) => {
      const card = document.createElement('li');
      card.className = 'wwi-timeline-card';
      card.dataset.id = event.id;
      card.draggable = !submitted;
      if (!submitted) {
        card.tabIndex = 0;
        const pronunciation = worldWarPronunciationText(event.title);
        card.setAttribute('aria-label', `${event.title}. ${pronunciation ? `Pronunciation: ${pronunciation}. ` : ''}Position ${index + 1} of ${events.length}. Use the up and down arrow keys to move this card.`);
      }
      const content = document.createElement('div');
      content.className = 'wwi-timeline-card-content';
      const title = document.createElement('strong');
      title.textContent = event.title;
      content.append(title);
      const pronunciation = createWorldWarPronunciation(event.title);
      if (pronunciation) content.append(pronunciation);
      card.append(content);
      if (submitted) {
        const correctIndex = sorted.findIndex(item => item.id === event.id);
        const result = document.createElement('p');
        result.className = 'wwi-timeline-card-result';
        result.textContent = `${dateText(event.date)} — ${correctIndex === index ? 'Correct position' : `Correct position: ${correctIndex + 1}`}`;
        content.append(result);
      }
      list.append(card);
    });
    if (focusId) {
      const card = [...list.children].find(item => item.dataset.id === focusId);
      card?.focus();
    }
  }

  function move(id, destination, keepFocus = false) {
    if (submitted) return;
    const from = events.findIndex(event => event.id === id);
    if (from < 0 || destination < 0 || destination >= events.length || from === destination) return;
    const [event] = events.splice(from, 1);
    events.splice(destination, 0, event);
    status.textContent = `${event.title} moved to position ${destination + 1} of ${events.length}.`;
    render(keepFocus ? id : null);
  }

  function start() {
    clearTouchDrag();
    clearDropPreview();
    events = shuffle(timelineForWar()).slice(0, eventCount);
    events = shuffle(events);
    submitted = false;
    draggedId = null;
    status.textContent = '';
    el('wwi-timeline-feedback').classList.add('hidden');
    el('wwi-timeline-check').classList.remove('hidden');
    show('wwi-timeline');
    render();
    el('wwi-timeline-title').focus({ preventScroll: true });
  }

  list.addEventListener('keydown', event => {
    const card = event.target.closest('.wwi-timeline-card');
    if (!card || submitted || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const index = events.findIndex(item => item.id === card.dataset.id);
    move(card.dataset.id, index + (event.key === 'ArrowUp' ? -1 : 1), true);
  });
  list.addEventListener('dragstart', event => {
    const card = event.target.closest('.wwi-timeline-card');
    if (!card || submitted) return event.preventDefault();
    draggedId = card.dataset.id;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', draggedId);
    beginDropPreview(card, true);
  });
  list.addEventListener('dragover', event => {
    if (submitted || !draggedId || !dropPreview) return;
    event.preventDefault();
    updateDropPreview(event.target, event.clientY);
  });
  list.addEventListener('drop', event => {
    if (submitted || !draggedId || !dropPreview) return;
    event.preventDefault();
    const destination = previewDestination();
    const id = draggedId;
    clearDropPreview();
    move(id, destination);
    draggedId = null;
  });
  list.addEventListener('dragend', () => { clearDropPreview(); draggedId = null; });

  function beginDropPreview(card, deferHiding = false) {
    clearDropPreview();
    const placeholder = document.createElement('li');
    placeholder.className = 'wwi-timeline-placeholder';
    placeholder.setAttribute('aria-hidden', 'true');
    placeholder.style.minHeight = `${card.getBoundingClientRect().height}px`;
    const label = document.createElement('span');
    label.textContent = 'Drop here';
    const title = document.createElement('strong');
    title.textContent = events.find(item => item.id === card.dataset.id)?.title || '';
    placeholder.append(label, title);
    list.insertBefore(placeholder, card);
    dropPreview = { id: card.dataset.id, card, placeholder };
    // Let the browser capture its native drag image before removing the source
    // from the layout. Touch dragging uses its own floating copy instead.
    if (deferHiding) {
      window.requestAnimationFrame(() => {
        if (dropPreview?.card === card) card.classList.add('wwi-timeline-drag-source');
      });
    } else card.classList.add('wwi-timeline-drag-source');
  }

  function updateDropPreview(target, y) {
    if (!dropPreview || !target || !list.contains(target)) return;
    if (target.closest('.wwi-timeline-placeholder')) return;
    const card = target.closest('.wwi-timeline-card');
    if (card && card !== dropPreview.card && list.contains(card)) {
      const bounds = card.getBoundingClientRect();
      list.insertBefore(dropPreview.placeholder, y < bounds.top + bounds.height / 2 ? card : card.nextSibling);
    } else if (!card) {
      const cards = [...list.querySelectorAll('.wwi-timeline-card')].filter(item => item !== dropPreview.card);
      const next = cards.find(item => y < item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2);
      list.insertBefore(dropPreview.placeholder, next || null);
    }
  }

  function previewDestination() {
    if (!dropPreview) return -1;
    const items = [...list.children];
    const index = items.indexOf(dropPreview.placeholder);
    if (index < 0) return -1;
    return items.slice(0, index).filter(item => item !== dropPreview.card && item.classList.contains('wwi-timeline-card')).length;
  }

  function clearDropPreview() {
    if (!dropPreview) return;
    dropPreview.card.classList.remove('wwi-timeline-drag-source');
    dropPreview.placeholder.remove();
    dropPreview = null;
  }

  function clearTouchDrag() {
    window.clearTimeout(touchTimer);
    touchTimer = null;
    if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
    scrollFrame = null;
    touchDrag?.ghost?.remove();
    clearDropPreview();
    touchDrag = null;
  }

  function updateTouchTarget() {
    if (!touchDrag?.active) return;
    const target = document.elementFromPoint(touchDrag.x, touchDrag.y);
    touchDrag.overList = Boolean(target && list.contains(target));
    if (touchDrag.overList) updateDropPreview(target, touchDrag.y);
  }

  function scrollDuringTouchDrag() {
    if (!touchDrag?.active) return;
    const edge = 70;
    if (touchDrag.y < edge) window.scrollBy(0, -12);
    else if (touchDrag.y > window.innerHeight - edge) window.scrollBy(0, 12);
    updateTouchTarget();
    scrollFrame = window.requestAnimationFrame(scrollDuringTouchDrag);
  }

  list.addEventListener('touchstart', event => {
    if (submitted || event.touches.length !== 1) return;
    const card = event.target.closest('.wwi-timeline-card');
    if (!card) return;
    clearTouchDrag();
    const touch = event.touches[0];
    touchDrag = { id: card.dataset.id, x: touch.clientX, y: touch.clientY, startX: touch.clientX, startY: touch.clientY, active: false };
    touchTimer = window.setTimeout(() => {
      if (!touchDrag) return;
      touchDrag.active = true;
      touchDrag.ghost = card.cloneNode(true);
      touchDrag.ghost.classList.add('wwi-timeline-drag-ghost');
      touchDrag.ghost.setAttribute('aria-hidden', 'true');
      touchDrag.ghost.removeAttribute('tabindex');
      touchDrag.ghost.style.width = `${card.getBoundingClientRect().width}px`;
      touchDrag.ghost.style.left = `${touchDrag.x}px`;
      touchDrag.ghost.style.top = `${touchDrag.y}px`;
      document.body.append(touchDrag.ghost);
      beginDropPreview(card);
      status.textContent = 'Card picked up. Drag to the outlined position and release to move it.';
      updateTouchTarget();
      scrollFrame = window.requestAnimationFrame(scrollDuringTouchDrag);
    }, 300);
  }, { passive: true });

  list.addEventListener('touchmove', event => {
    if (!touchDrag || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (!touchDrag.active) {
      if (Math.hypot(touch.clientX - touchDrag.startX, touch.clientY - touchDrag.startY) > 10) clearTouchDrag();
      return;
    }
    event.preventDefault();
    touchDrag.x = touch.clientX;
    touchDrag.y = touch.clientY;
    touchDrag.ghost.style.left = `${touchDrag.x}px`;
    touchDrag.ghost.style.top = `${touchDrag.y}px`;
    updateTouchTarget();
  }, { passive: false });

  list.addEventListener('touchend', event => {
    if (!touchDrag) return;
    const { active, id, overList } = touchDrag;
    const destination = active && overList ? previewDestination() : -1;
    if (active) event.preventDefault();
    clearTouchDrag();
    if (!active) return;
    if (destination < 0 || events[destination].id === id) status.textContent = 'Card returned to its original position.';
    else move(id, destination);
  }, { passive: false });
  list.addEventListener('touchcancel', clearTouchDrag);
  el('wwi-timeline-check').addEventListener('click', () => {
    if (submitted) return;
    clearTouchDrag();
    clearDropPreview();
    submitted = true;
    const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
    const count = events.filter((event, index) => event.id === sorted[index].id).length;
    render();
    el('wwi-timeline-score').textContent = `${count} of ${events.length} events were in their exact correct position.`;
    const solution = el('wwi-timeline-solution');
    solution.replaceChildren();
    sorted.forEach(event => {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = `${dateText(event.date)}: ${event.title}`;
      const detail = document.createElement('p');
      detail.textContent = event.detail;
      const source = document.createElement('a');
      source.href = event.source;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = 'Read more';
      source.setAttribute('aria-label', `Read more about ${event.title} (opens in a new tab)`);
      item.append(heading, detail);
      const pronunciation = createWorldWarPronunciation(`${event.title} ${event.detail}`);
      if (pronunciation) item.append(pronunciation);
      item.append(source);
      const maps = createWorldWarMapLinks(worldWarEventLocations[activeWorldWar]?.[event.id]);
      if (maps) item.append(maps);
      solution.append(item);
    });
    el('wwi-timeline-check').classList.add('hidden');
    el('wwi-timeline-feedback').classList.remove('hidden');
    el('wwi-timeline-feedback').focus();
  });
  el('wwi-timeline-mode').addEventListener('click', () => {
    el('wwi-timeline-total').textContent = `(${timelineForWar().length})`;
    show('wwi-timeline-setup');
  });
  el('wwi-timeline-setup-form').addEventListener('submit', event => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('eventCount');
    eventCount = value === 'all' ? timelineForWar().length : Number(value);
    if (![3, 8, timelineForWar().length].includes(eventCount)) return;
    start();
  });
  el('wwi-timeline-restart').addEventListener('click', start);
  el('wwi-timeline-again').addEventListener('click', start);
})();
