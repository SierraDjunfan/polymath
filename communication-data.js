// Pronunciations are approximate UK-style guides; capital letters indicate stress.
const communicationSentences = [
  { name: 'Epitome and hyperbole', sentences: ['The quiet garden was the epitome of calm.', 'Calling it the best garden in the universe might be hyperbole.'], words: [['epitome', 'ih-PIT-uh-mee'], ['hyperbole', 'hy-PER-buh-lee']] },
  { name: 'Mischievous and segue', sentences: ['The mischievous puppy hid a shoe behind the sofa.', 'That story was a playful segue into a discussion about pets.'], words: [['mischievous', 'MIS-chih-vuhs'], ['segue', 'SEG-way']] },
  { name: 'Genre and niche', sentences: ['The library has a section for every genre of fiction.', 'One small shelf fills a niche for stories about space travel.'], words: [['genre', 'ZHON-ruh'], ['niche', 'NEESH']] },
  { name: 'Poignant and subtle', sentences: ['The final scene was poignant without being dramatic.', 'A subtle change in the music made the farewell feel more personal.'], words: [['poignant', 'POYN-yuhnt'], ['subtle', 'SUT-uhl']] },
  { name: 'Anemone and phenomenon', sentences: ['A sea anemone waved in the water.', 'Its movement was a fascinating phenomenon to observe.'], words: [['anemone', 'uh-NEM-uh-nee'], ['phenomenon', 'fuh-NOM-ih-nuhn']] },
  { name: 'Hierarchy and rhetoric', sentences: ['The team discussed how its hierarchy affected decisions.', 'They wanted clear proposals rather than impressive rhetoric.'], words: [['hierarchy', 'HY-uh-rah-kee'], ['rhetoric', 'RET-uh-rik']] },
  { name: 'Entrepreneur and camouflage', sentences: ['The entrepreneur designed a jacket inspired by animal camouflage.', 'The pattern helped the wearer blend into a woodland background.'], words: [['entrepreneur', 'on-truh-pruh-NER'], ['camouflage', 'KAM-uh-flahzh']] },
  { name: 'Awkward and rural', sentences: ['The narrow road made the turn feel awkward.', 'We slowed down as we drove through the rural village.'], words: [['awkward', 'AWK-wuhd'], ['rural', 'ROOR-uhl']] },
  { name: 'February and library', sentences: ['The library is holding a reading event in February.', 'Anyone can bring a favourite book and join the discussion.'], words: [['February', 'FEB-roo-uh-ree'], ['library', 'LY-bruh-ree']] },
  { name: 'Comfortable and vegetable', sentences: ['The café has a comfortable corner by the window.', 'I ordered a vegetable soup and sat down to read.'], words: [['comfortable', 'KUMF-tuh-buhl'], ['vegetable', 'VEJ-tuh-buhl']] },
  { name: 'Pronunciation and articulate', sentences: ['Practising pronunciation can make an unfamiliar word feel easier.', 'Take your time and articulate each part of the sentence.'], words: [['pronunciation', 'pruh-nun-see-AY-shuhn'], ['articulate', 'ah-TIK-yuh-layt']] },
  { name: 'Specific and statistics', sentences: ['The statistics describe a specific group of people.', 'Before drawing a conclusion, check how the information was collected.'], words: [['specific', 'spuh-SIF-ik'], ['statistics', 'stuh-TIS-tiks']] }
];

const communicationConcepts = [
  ['Opportunity cost', 'Choosing one option can mean giving up the benefits of the best alternative.', 'How might opportunity cost help someone decide between studying and taking a part-time job?'],
  ['A budget', 'A budget is a plan for how money will be received and spent over a period.', 'How would you explain the purpose of a budget to someone making their first one?'],
  ['Supply and demand', 'Prices can be influenced by how much of something is available and how much people want it.', 'How might a poor harvest affect the price of a popular fruit? Explain your reasoning.'],
  ['Correlation', 'Two things are correlated when they tend to change together. This alone does not show that one causes the other.', 'Why does seeing ice-cream sales and sunburn rise together not prove that ice cream causes sunburn?'],
  ['A sample', 'A sample is a smaller group used to learn something about a larger population.', 'What might make a survey of people at one gym a poor sample of an entire city?'],
  ['The water cycle', 'Water moves through processes such as evaporation, condensation and precipitation.', 'How would you explain the journey of water from a puddle to a rain cloud?'],
  ['An ecosystem', 'An ecosystem includes living things and their physical surroundings, interacting with one another.', 'How might a decline in pollinators affect other parts of an ecosystem?'],
  ['Renewable energy', 'Renewable energy comes from sources that are naturally replenished, such as sunlight and wind.', 'What is one benefit and one practical challenge of using solar energy?'],
  ['Friction', 'Friction is a force that resists motion or attempted motion between surfaces in contact.', 'How does friction help when you walk, and when might it be inconvenient?'],
  ['An algorithm', 'An algorithm is a set of steps for carrying out a task or solving a problem.', 'How would you describe a simple algorithm for making a cup of tea?'],
  ['A feedback loop', 'A feedback loop occurs when the result of a process influences that process in turn.', 'Can you describe a feedback loop involving a thermostat and a room?'],
  ['A trade-off', 'A trade-off involves accepting less of one benefit in exchange for more of another.', 'What trade-offs might a town consider when deciding whether to build a new road?']
];

const communicationQuestions = [
  'What are your top three breakfast foods, and why?',
  'What is a small habit that makes your day easier, and how does it help?',
  'Which place would you like to visit, and what would you do there?',
  'What is a book, film or show you enjoyed, and what made it memorable?',
  'What skill would you like to learn, and what would your first step be?',
  'What is one meal you enjoy making or eating, and what do you like about it?',
  'Which season do you prefer, and what are two reasons for your choice?',
  'What is a useful object you use often, and how does it help you?',
  'What is a kind thing someone can do for a new neighbour?',
  'What is one way you like to relax after a busy day, and why?',
  'If you had a free afternoon, how would you spend it?',
  'What is something you learned recently, and why did it interest you?',
  'What qualities make someone a good listener?',
  'How would you explain your favourite game or activity to a beginner?',
  'What is one improvement you would make to a public space you know?',
  'How would you recommend a song, book or film to a friend without spoiling it?'
];

const communicationDeck = [
  ...communicationSentences.map(card => ({ ...card, communication: 'enunciation', cardKicker: 'Read aloud' })),
  ...communicationConcepts.map(([name, explanation, question]) => ({ name, explanation, question, communication: 'concept', cardKicker: 'Explain a concept' })),
  ...communicationQuestions.map(question => ({ name: question, question, communication: 'conversation', cardKicker: 'Speak from experience' }))
].map(card => ({ ...card, deckName: 'Enunciation and Communication' }));
