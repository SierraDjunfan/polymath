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

function worldWarPronunciationText(text) {
  const source = String(text || '');
  return worldWarTerms.map(term => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = new RegExp(`\\b${escaped}\\b`, 'i').exec(source);
    const guide = pronunciationForPlace(term) || worldGeographyFeaturePronunciations[term] || worldWarOtherPronunciations[term];
    return match && guide ? { index: match.index, text: `${term}: ${guide}` } : null;
  }).filter(Boolean).sort((a, b) => a.index - b.index).map(entry => entry.text).join(' · ');
}

function createWorldWarPronunciation(text) {
  const guide = worldWarPronunciationText(text);
  if (!guide) return null;
  const element = document.createElement('p');
  element.className = 'world-war-pronunciation';
  element.textContent = `Pronunciation: ${guide}`;
  return element;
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
    gallipoli: [['Gallipoli peninsula', 'Gallipoli Peninsula Historical National Park Türkiye']],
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
    poland: [['Poland', 'Poland']],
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

function createWorldWarMapLinks(locations) {
  if (!locations?.length) return null;
  const container = document.createElement('div');
  container.className = 'fact-resource-links world-war-map-links';
  locations.forEach(([label, query]) => {
    const link = document.createElement('a');
    link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = `View ${label} on Google Maps`;
    container.append(link);
  });
  return container;
}
