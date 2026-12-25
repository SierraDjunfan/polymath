// Terms are matched against text actually shown to the learner. Place guides
// come from the app-wide registry so the same place keeps one pronunciation.
const worldWarTerms = [
  'Franz Ferdinand', 'Gavrilo Princip', 'Brest-Litovsk', 'El Alamein', 'Babyn Yar',
  'Sarajevo', 'Gallipoli', 'Dardanelles', 'Constantinople', 'Munich', 'Tsingtao', 'Qingdao', 'Compiègne', 'Verdun', 'Somme',
  'Amiens', 'Marne', 'Versailles', 'Lusitania', 'Jutland', 'Petrograd', 'Mecca',
  'Buna', 'Gona', 'Guadalcanal', 'Kokoda', 'Auschwitz', 'Hiroshima',
  'Nagasaki', 'Nuremberg', 'Stalingrad', 'Dunkirk', 'Normandy', 'Wannsee',
  'Kyiv', 'Sudetenland', 'Treblinka', 'Manchuria', 'Volgograd', 'Zimmermann', 'Balfour', 'Luftwaffe', 'Einsatzgruppen', 'Barbarossa',
  'Bolshevik', 'Bolsheviks', 'Cordiale', 'Entente', 'Czechoslovakia'
];

const worldWarOtherPronunciations = {
  'Franz Ferdinand': 'FRAHNTS FUR-di-nand',
  'Gavrilo Princip': 'GAV-rih-lo PRIN-tsip',
  'Marne': 'MAHRN',
  'Lusitania': 'loo-sih-TAY-nee-uh',
  'Zimmermann': 'TSIM-er-mahn',
  'Balfour': 'BAL-fur',
  'Luftwaffe': 'LOOFT-vah-fuh',
  'Einsatzgruppen': 'EYN-zahts-groo-pen',
  'Barbarossa': 'bar-buh-ROSS-uh',
  'Bolshevik': 'BOL-shuh-vik',
  'Bolsheviks': 'BOL-shuh-viks',
  'Cordiale': 'kor-dee-AL',
  'Entente': 'on-TONT',
  'Czechoslovakia': 'chek-oh-sloh-VAK-ee-uh'
};

const worldWarTermByLowercase = new Map(worldWarTerms.map(term => [term.toLowerCase(), term]));
const worldWarTermPattern = new RegExp(`\\b(?:${[...worldWarTerms]
  .sort((a, b) => b.length - a.length)
  .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');

// Pass one set across a visible passage so each guide appears at its first mention.
function worldWarWithPronunciations(text, seen = new Set()) {
  return String(text || '').replace(worldWarTermPattern, match => {
    const term = worldWarTermByLowercase.get(match.toLowerCase());
    const guide = pronunciationForPlace(term) || worldGeographyFeaturePronunciations[term] || worldWarOtherPronunciations[term];
    if (!guide || seen.has(term)) return match;
    seen.add(term);
    return `${match} (${guide})`;
  });
}

// Locations are explicit, rather than inferred from arbitrary text: many war
// events spanned multiple places. Labels distinguish a site from a region.
const worldWarEventLocations = {
  wwi: {
    sarajevo: [['Sarajevo assassination site', 'Latin Bridge Sarajevo Bosnia and Herzegovina']],
    serbia: [['Serbia', 'Serbia']],
    belgium: [['Belgium', 'Belgium']],
    marne: [['Marne area, France', 'Marne River France']],
    qingdao: [['Tsingtao (Qingdao), China', 'Qingdao Shandong China']],
    armenians: [['Istanbul (Constantinople)', 'Istanbul Türkiye']],
    gallipoli: [['Gallipoli peninsula', 'Gallipoli Peninsula Historical National Park Türkiye'], ['Dardanelles Strait', 'Dardanelles Strait Türkiye']],
    lusitania: [['Near the sinking, off Kinsale', 'Old Head of Kinsale Ireland']],
    verdun: [['Verdun, France', 'Verdun France']],
    jutland: [['Jutland coast, Denmark (approximate)', 'Jutland west coast Denmark']],
    'arab-revolt': [['Mecca', 'Mecca Saudi Arabia']],
    somme: [['Somme battlefield area', 'Somme battlefields France']],
    bolsheviks: [['Petrograd (Saint Petersburg)', 'Saint Petersburg Russia']],
    brest: [['Brest-Litovsk (Brest), Belarus', 'Brest Belarus']],
    hundred: [['Amiens, France', 'Amiens France']],
    armistice: [['Armistice signing site near Compiègne', 'Armistice Clearing Compiègne France']],
    versailles: [['Palace of Versailles', 'Palace of Versailles France']]
  },
  wwii: {
    china: [['Marco Polo Bridge, Beijing', 'Marco Polo Bridge Beijing China']],
    munich: [['Munich, Germany', 'Munich Germany']],
    pact: [['Moscow, Russia', 'Moscow Russia']],
    poland: [['Poland (present-day map)', 'Poland']],
    'soviet-poland': [['Former eastern Poland: Lviv (example in present-day Ukraine)', 'Lviv Ukraine', true], ['Former eastern Poland: Brest (example in present-day Belarus)', 'Brest Belarus', true]],
    france: [['Netherlands', 'Netherlands'], ['Belgium', 'Belgium'], ['Luxembourg', 'Luxembourg']],
    dunkirk: [['Dunkirk, France', 'Dunkirk France']],
    britain: [['Britain (general reference)', 'Great Britain']],
    'babyn-yar': [['Babyn Yar, Kyiv', 'Babyn Yar Kyiv Ukraine']],
    pearl: [['Pearl Harbor, Hawaiʻi', 'Pearl Harbor Hawaii USA']],
    wannsee: [['Wannsee Conference site', 'House of the Wannsee Conference Berlin Germany']],
    singapore: [['Singapore', 'Singapore']],
    midway: [['Midway Atoll', 'Midway Atoll']],
    kokoda: [['Buna, Papua New Guinea', 'Buna Papua New Guinea'], ['Gona, Papua New Guinea', 'Gona Papua New Guinea'], ['Kokoda Track', 'Kokoda Track Papua New Guinea']],
    guadalcanal: [['Guadalcanal', 'Guadalcanal Solomon Islands']],
    alamein: [['El Alamein, Egypt', 'El Alamein Egypt']],
    stalingrad: [['Stalingrad (Volgograd)', 'Volgograd Russia']],
    ghetto: [['Warsaw Ghetto memorial area', 'Warsaw Ghetto Heroes Monument Poland']],
    dday: [['Normandy, France', 'Normandy France']],
    warsaw: [['Warsaw, Poland', 'Warsaw Poland']],
    auschwitz: [['Auschwitz-Birkenau memorial', 'Auschwitz Birkenau Memorial and Museum Oświęcim Poland']],
    hiroshima: [['Hiroshima, Japan', 'Hiroshima Japan']],
    nagasaki: [['Nagasaki, Japan', 'Nagasaki Japan']],
    surrender: [['Tokyo Bay (surrender ceremony)', 'Tokyo Bay Japan']],
    nuremberg: [['Nuremberg Palace of Justice', 'Nuremberg Palace of Justice Germany']]
  }
};

const worldWarQuestionLocations = {
  wwi: {
    July_Crisis: worldWarEventLocations.wwi.sarajevo,
    'German_invasion_of_Belgium_(1914)': worldWarEventLocations.wwi.belgium,
    Gallipoli_campaign: [worldWarEventLocations.wwi.gallipoli[0], ['Dardanelles Strait', 'Dardanelles Strait Türkiye']],
    Battle_of_Verdun: worldWarEventLocations.wwi.verdun,
    Battle_of_the_Somme: worldWarEventLocations.wwi.somme,
    Battle_of_Jutland: worldWarEventLocations.wwi.jutland,
    'Treaty_of_Brest-Litovsk': worldWarEventLocations.wwi.brest,
    Armistice_of_11_November_1918: worldWarEventLocations.wwi.armistice,
    Treaty_of_Versailles: worldWarEventLocations.wwi.versailles
  },
  wwii: {
    Invasion_of_Poland: worldWarEventLocations.wwii.poland,
    Dunkirk_evacuation: worldWarEventLocations.wwii.dunkirk,
    Babyn_Yar: worldWarEventLocations.wwii['babyn-yar'],
    Wannsee_Conference: worldWarEventLocations.wwii.wannsee,
    Attack_on_Pearl_Harbor: worldWarEventLocations.wwii.pearl,
    Fall_of_Singapore: worldWarEventLocations.wwii.singapore,
    Battle_of_Midway: worldWarEventLocations.wwii.midway,
    Kokoda_Track_campaign: worldWarEventLocations.wwii.kokoda,
    Battle_of_Stalingrad: worldWarEventLocations.wwii.stalingrad,
    North_African_campaign: worldWarEventLocations.wwii.alamein,
    Warsaw_Ghetto_Uprising: worldWarEventLocations.wwii.ghetto,
    Normandy_landings: worldWarEventLocations.wwii.dday,
    Warsaw_Uprising: worldWarEventLocations.wwii.warsaw,
    Auschwitz_concentration_camp: worldWarEventLocations.wwii.auschwitz,
    Atomic_bombings_of_Hiroshima_and_Nagasaki: [worldWarEventLocations.wwii.hiroshima[0], worldWarEventLocations.wwii.nagasaki[0]],
    Surrender_of_Japan: worldWarEventLocations.wwii.surrender,
    Nuremberg_trials: worldWarEventLocations.wwii.nuremberg
  }
};

// Historic states use clearly labelled reference points, never modern borders
// presented as if they were the boundaries of the former state.
const worldWarPlaceMentions = [
  [/\b(?:Austria-Hungary|Austro-Hungarian)\b/i, [['Austria-Hungary: Vienna (former capital)', 'Vienna Austria', true], ['Austria-Hungary: Budapest (former capital)', 'Budapest Hungary', true]]],
  [/\b(?:Ottoman Empire|Ottoman territories|Ottoman)\b/i, [['Ottoman Empire: Constantinople (now Istanbul; former capital)', 'Istanbul Türkiye', true]]],
  [/\b(?:British Empire)\b/i, [['British Empire: London (former capital)', 'London United Kingdom', true]]],
  [/\b(?:Russian Empire)\b/i, [['Russian Empire: Saint Petersburg (former capital)', 'Saint Petersburg Russia', true]]],
  [/\b(?:Soviet Union|Soviet)\b/i, [['Soviet Union: Moscow (former capital)', 'Moscow Russia', true]]],
  [/\b(?:Czechoslovakia|Czechoslovak)\b/i, [['Czechoslovakia: Prague (former capital)', 'Prague Czechia', true]]],
  [/\bSudetenland\b/i, [['Sudetenland: Karlovy Vary (example location)', 'Karlovy Vary Czechia', true]]],
  [/\b(?:Manchuria|Manchurian)\b/i, [['Manchuria: Harbin (example location)', 'Harbin China', true]]],
  [/\b(?:Palestine|Palestinian)\b/i, [['Palestine (region; present-day map)', 'Palestine', true]]],
  [/\b(?:Mesopotamia)\b/i, [['Mesopotamia: Baghdad (example location)', 'Baghdad Iraq', true]]],
  [/\b(?:Anatolia)\b/i, [['Anatolia (region; present-day map)', 'Anatolia Türkiye', true]]],
  [/\b(?:Papua|Papuan)\b/i, [['Papua: Port Moresby (historical administrative centre)', 'Port Moresby Papua New Guinea', true]]],
  [/\b(?:Petrograd|Saint Petersburg)\b/i, [['Petrograd (now Saint Petersburg)', 'Saint Petersburg Russia', true]]],
  [/\b(?:Stalingrad|Volgograd)\b/i, [['Stalingrad (now Volgograd)', 'Volgograd Russia', true]]],
  [/\b(?:Brest-Litovsk|Brest)\b/i, [['Brest-Litovsk (now Brest, Belarus)', 'Brest Belarus', true]]],
  [/\b(?:Tsingtao|Qingdao)\b/i, [['Tsingtao (now Qingdao)', 'Qingdao Shandong China', true]]],
  [/\b(?:Constantinople|Istanbul)\b/i, [['Constantinople (now Istanbul)', 'Istanbul Türkiye', true]]],
  [/\b(?:Britain|British|United Kingdom)\b/i, [['Britain', 'Great Britain']]],
  [/\b(?:United States|U\.S|American|Americans)\b/i, [['United States', 'United States']]],
  [/\b(?:Germany|German|Germans)\b/i, [['Germany (present-day map)', 'Germany']]],
  [/\b(?:France|French)\b/i, [['France', 'France']]],
  [/\b(?:Russia|Russian)\b/i, [['Russia (present-day map)', 'Russia']]],
  [/\b(?:Japan|Japanese)\b/i, [['Japan', 'Japan']]],
  [/\b(?:China|Chinese)\b/i, [['China', 'China']]],
  [/\b(?:Italy|Italian)\b/i, [['Italy', 'Italy']]],
  [/\b(?:Belgium|Belgian)\b/i, [['Belgium', 'Belgium']]],
  [/\b(?:Bosnia|Bosnian)\b/i, [['Bosnia and Herzegovina (present-day map)', 'Bosnia and Herzegovina', true]]],
  [/\b(?:Serbia|Serbian)\b/i, [['Serbia', 'Serbia']]],
  [/\b(?:Poland|Polish)\b/i, [['Poland (present-day map)', 'Poland']]],
  [/\b(?:Australia|Australian)\b/i, [['Australia', 'Australia']]],
  [/\b(?:Canada|Canadian)\b/i, [['Canada', 'Canada']]],
  [/\bNew Zealand\b/i, [['New Zealand', 'New Zealand']]],
  [/\b(?:India|Indian)\b/i, [['India (present-day map)', 'India']]],
  [/\b(?:Egypt|Egyptian)\b/i, [['Egypt', 'Egypt']]],
  [/\b(?:Bulgaria|Bulgarian)\b/i, [['Bulgaria', 'Bulgaria']]],
  [/\b(?:Netherlands|Dutch)\b/i, [['Netherlands', 'Netherlands']]],
  [/\bLuxembourg\b/i, [['Luxembourg', 'Luxembourg']]],
  [/\b(?:Ireland|Irish)\b/i, [['Ireland', 'Ireland']]],
  [/\b(?:Mexico|Mexican)\b/i, [['Mexico', 'Mexico']]],
  [/\b(?:Senegal|Senegalese)\b/i, [['Senegal', 'Senegal']]],
  [/\b(?:Denmark|Danish)\b/i, [['Denmark', 'Denmark']]],
  [/\b(?:Ukraine|Ukrainian)\b/i, [['Ukraine (present-day map)', 'Ukraine']]],
  [/\b(?:Belarus|Belarusian)\b/i, [['Belarus (present-day map)', 'Belarus']]],
  [/\b(?:Turkey|Türkiye)\b/i, [['Türkiye', 'Türkiye']]],
  [/\b(?:Malaya|Malay Peninsula)\b/i, [['Malaya: Kuala Lumpur (example location)', 'Kuala Lumpur Malaysia', true]]],
  [/\b(?:Beijing)\b/i, [['Beijing', 'Beijing China']]],
  [/\bSarajevo\b/i, [['Sarajevo', 'Sarajevo Bosnia and Herzegovina']]],
  [/\bParis\b/i, [['Paris', 'Paris France']]],
  [/\b(?:Kyiv|Kiev)\b/i, [['Kyiv', 'Kyiv Ukraine']]],
  [/\bMunich\b/i, [['Munich', 'Munich Germany']]],
  [/\bWarsaw\b/i, [['Warsaw', 'Warsaw Poland']]],
  [/\b(?:Verdun)\b/i, [['Verdun', 'Verdun France']]],
  [/\b(?:Somme)\b/i, [['Somme battlefield area', 'Somme battlefields France']]],
  [/\b(?:Marne)\b/i, [['Marne area', 'Marne River France']]],
  [/\b(?:Amiens)\b/i, [['Amiens', 'Amiens France']]],
  [/\b(?:Versailles)\b/i, [['Palace of Versailles', 'Palace of Versailles France']]],
  [/\b(?:Jutland)\b/i, [['Jutland coast (approximate)', 'Jutland west coast Denmark']]],
  [/\bTreblinka\b/i, [['Treblinka memorial', 'Treblinka Memorial Poland']]],
  [/\bAuschwitz\b/i, [['Auschwitz-Birkenau memorial', 'Auschwitz Birkenau Memorial and Museum Oświęcim Poland']]],
  [/\b(?:Dardanelles)\b/i, [['Dardanelles Strait', 'Dardanelles Strait Türkiye']]],
  [/\bGallipoli\b/i, [['Gallipoli peninsula', 'Gallipoli Peninsula Historical National Park Türkiye']]],
  [/\b(?:Port Moresby)\b/i, [['Port Moresby', 'Port Moresby Papua New Guinea']]],
  [/\b(?:Kokoda)\b/i, [['Kokoda Track', 'Kokoda Track Papua New Guinea']]],
  [/\b(?:Buna)\b/i, [['Buna', 'Buna Papua New Guinea']]],
  [/\b(?:Gona)\b/i, [['Gona', 'Gona Papua New Guinea']]],
  [/\b(?:Owen Stanley Range)\b/i, [['Owen Stanley Range', 'Owen Stanley Range Papua New Guinea']]],
  [/\b(?:Guadalcanal)\b/i, [['Guadalcanal', 'Guadalcanal Solomon Islands']]],
  [/\b(?:Singapore)\b/i, [['Singapore', 'Singapore']]],
  [/\b(?:Midway)\b/i, [['Midway Atoll', 'Midway Atoll']]],
  [/\b(?:Pearl Harbor)\b/i, [['Pearl Harbor', 'Pearl Harbor Hawaii USA']]],
  [/\b(?:Hawaii|Hawaiʻi)\b/i, [['Hawaiʻi', 'Hawaii USA']]],
  [/\b(?:El Alamein)\b/i, [['El Alamein', 'El Alamein Egypt']]],
  [/\b(?:Babyn Yar)\b/i, [['Babyn Yar', 'Babyn Yar Kyiv Ukraine']]],
  [/\b(?:Wannsee)\b/i, [['Wannsee Conference site', 'House of the Wannsee Conference Berlin Germany']]],
  [/\b(?:Nuremberg)\b/i, [['Nuremberg Palace of Justice', 'Nuremberg Palace of Justice Germany']]],
  [/\b(?:Tokyo Bay)\b/i, [['Tokyo Bay', 'Tokyo Bay Japan']]],
  [/\bHiroshima\b/i, [['Hiroshima', 'Hiroshima Japan']]],
  [/\bNagasaki\b/i, [['Nagasaki', 'Nagasaki Japan']]],
  [/\b(?:Normandy)\b/i, [['Normandy', 'Normandy France']]],
  [/\b(?:Dunkirk)\b/i, [['Dunkirk', 'Dunkirk France']]],
  [/\b(?:Mecca)\b/i, [['Mecca', 'Mecca Saudi Arabia']]],
  [/\b(?:Black Sea)\b/i, [['Black Sea', 'Black Sea']]],
  [/\b(?:North Sea)\b/i, [['North Sea', 'North Sea']]],
  [/\b(?:English Channel)\b/i, [['English Channel', 'English Channel']]],
  [/\b(?:Solomon Islands)\b/i, [['Solomon Islands', 'Solomon Islands']]],
  [/\b(?:Caucasus)\b/i, [['Caucasus region', 'Caucasus region']]],
  [/\b(?:Middle East)\b/i, [['Middle East', 'Middle East']]],
  [/\b(?:North Africa)\b/i, [['North Africa', 'North Africa']]],
  [/\b(?:Southeast Asia)\b/i, [['Southeast Asia', 'Southeast Asia']]],
  [/\b(?:Europe|European)\b/i, [['Europe', 'Europe']]],
  [/\b(?:Asia|Asian)\b/i, [['Asia', 'Asia']]],
  [/\b(?:Pacific)\b/i, [['Pacific Ocean', 'Pacific Ocean']]]
];

function worldWarLocationsForText(text, specificLocations = []) {
  const locations = [];
  const byQuery = new Map();
  const add = place => {
    const key = place[1].trim().toLocaleLowerCase();
    if (byQuery.has(key)) {
      const index = byQuery.get(key);
      // Preserve the historical name when the same point also has a modern label.
      if (place[2] && !locations[index][2]) locations[index] = place;
      return;
    }
    byQuery.set(key, locations.length);
    locations.push(place);
  };
  specificLocations.forEach(add);
  const passage = String(text || '');
  worldWarPlaceMentions.forEach(([pattern, places]) => {
    if (pattern.test(passage)) places.forEach(add);
  });
  return locations;
}

function createWorldWarMapLinks(locations) {
  if (!locations?.length) return null;
  const container = document.createElement('div');
  container.className = 'fact-resource-links world-war-map-links';
  const heading = document.createElement('h3');
  heading.className = 'world-war-places-heading';
  heading.textContent = 'Places';
  const links = document.createElement('p');
  links.className = 'world-war-places-list';
  locations.forEach(([label, query], index) => {
    if (index) links.append(document.createTextNode(' · '));
    const link = document.createElement('a');
    link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.setAttribute('aria-label', `${label} — open in Google Maps in a new tab`);
    links.append(link);
  });
  container.append(heading, links);
  if (locations.some(place => place[2])) {
    const note = document.createElement('p');
    note.className = 'world-war-places-note';
    note.textContent = 'Historical places use present-day reference points; historical borders are not shown.';
    container.append(note);
  }
  return container;
}
