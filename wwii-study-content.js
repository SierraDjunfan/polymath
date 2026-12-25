// Each question is [question, hint, answer]. The existing event records supply dates, sources and map links.
const wwiiStudyContent = {
  china: {
    overview: 'On 7 July 1937, fighting near the Marco Polo Bridge outside Beijing escalated into full-scale war between China and Japan.',
    context: 'Japan had already seized Manchuria in 1931, and fighting between the two countries had occurred before 1937. The wider war in China later became part of World War II in Asia.',
    points: ['Chinese forces fought against Japanese invasion and occupation.', 'The war caused immense civilian suffering, including massacres, bombing and displacement.', 'Fighting in Asia began before Germany invaded Poland in 1939.'],
    bigPicture: 'There is no single starting date that captures the experiences of every region involved in World War II.',
    questions: [['Which two countries fought the wider war after the bridge incident?', 'The bridge was near Beijing.', 'China and Japan.'], ['When did the Marco Polo Bridge fighting occur?', 'It was two years before Germany invaded Poland.', 'July 1937.'], ['Which region had Japan seized in 1931?', 'It lies in northeastern China.', 'Manchuria.'], ['What does this event show about the war’s starting dates?', 'Compare Asia and Europe.', 'Major fighting in Asia began before the 1939 invasion of Poland.']]
  },
  munich: {
    overview: 'At Munich in September 1938, Britain, France, Germany and Italy agreed to the German annexation of the Sudetenland, a border region of Czechoslovakia.',
    context: 'Czechoslovakia was not a signatory to the agreement. Britain and France hoped concessions would avoid a wider war, but Germany later occupied the remaining Czech lands in March 1939.',
    points: ['The agreement was part of the policy often called appeasement.', 'Czechoslovakia lost important territory and defences.', 'The agreement did not secure lasting peace.'],
    bigPicture: 'Munich illustrates the difficult and contested choices governments made when confronting territorial aggression before the war.',
    questions: [['Which region was handed to Germany?', 'It was a border region of Czechoslovakia.', 'The Sudetenland.'], ['Was Czechoslovakia a signatory to the agreement?', 'Consider who negotiated it.', 'No. Britain, France, Germany and Italy were the signatories.'], ['What policy is the agreement associated with?', 'It involved concessions in the hope of avoiding war.', 'Appeasement.'], ['Did the agreement secure lasting peace?', 'Consider what happened in 1939.', 'No. Germany later occupied the remaining Czech lands and war began in Europe.']]
  },
  pact: {
    overview: 'On 23 August 1939, Nazi Germany and the Soviet Union signed a non-aggression pact, agreeing not to attack each other.',
    context: 'A secret protocol assigned parts of eastern Europe to German and Soviet spheres of influence. The two powers subsequently invaded Poland from opposite directions.',
    points: ['The pact is also known as the Molotov–Ribbentrop Pact.', 'Its secret protocol concerned territories between the two powers.', 'Germany broke the pact by invading the Soviet Union in June 1941.'],
    bigPicture: 'The agreement shows how governments with hostile ideologies could make a temporary strategic arrangement.',
    questions: [['Which two governments signed the pact?', 'One was led by Hitler and the other by Stalin.', 'Nazi Germany and the Soviet Union.'], ['What did the secret protocol concern?', 'Think about control in eastern Europe.', 'It divided parts of eastern Europe into German and Soviet spheres of influence.'], ['What is another name for the pact?', 'It is named after the two foreign ministers.', 'The Molotov–Ribbentrop Pact.'], ['How did Germany break the pact?', 'Consider its eastern invasion in 1941.', 'Germany invaded the Soviet Union in June 1941.']]
  },
  poland: {
    overview: 'Nazi Germany invaded Poland on 1 September 1939. Britain and France declared war on Germany two days later.',
    context: 'German forces attacked from several directions. On 17 September, the Soviet Union invaded eastern Poland, and the country was divided under the terms of the German–Soviet pact’s secret protocol.',
    points: ['The German invasion marked the beginning of World War II in Europe.', 'Polish troops and civilians faced occupation and violence.', 'Britain and France had pledged support to Poland.'],
    bigPicture: 'The invasion turned a European diplomatic crisis into a wider war, while major fighting was already underway in Asia.',
    questions: [['Which country did Germany invade on 1 September 1939?', 'It lay east of Germany.', 'Poland.'], ['Which two powers declared war on Germany two days later?', 'They were major western European powers.', 'Britain and France.'], ['Which power invaded Poland from the east?', 'It had signed a pact with Germany in August.', 'The Soviet Union.'], ['Why is 1 September 1939 a significant date?', 'Think specifically about the European war.', 'It marked the beginning of World War II in Europe.']]
  },
  'soviet-poland': {
    overview: 'On 17 September 1939, the Soviet Union invaded eastern Poland while Poland was already fighting Nazi Germany.',
    context: 'The German–Soviet non-aggression pact contained a secret protocol concerning spheres of influence in eastern Europe. German and Soviet authorities divided and occupied Polish territory.',
    points: ['The invasion came more than two weeks after Germany attacked Poland.', 'Polish people experienced repression under both occupations.', 'Germany and the Soviet Union later became enemies when Germany invaded in 1941.'],
    bigPicture: 'Poland’s experience in 1939 cannot be understood through the German invasion alone.',
    questions: [['Who invaded eastern Poland in September 1939?', 'This power had signed a pact with Germany.', 'The Soviet Union.'], ['Which other country had invaded Poland earlier that month?', 'It invaded from the west.', 'Nazi Germany.'], ['What agreement helped shape the division of Poland?', 'Its public part promised non-aggression.', 'The German–Soviet pact and its secret protocol.'], ['Did Germany and the Soviet Union remain partners throughout the war?', 'Consider the invasion of 1941.', 'No. Germany invaded the Soviet Union in June 1941.']]
  },
  france: {
    overview: 'On 10 May 1940, Germany attacked the Netherlands, Belgium, Luxembourg and France in a major western offensive.',
    context: 'German forces advanced rapidly through the Low Countries and into France. France signed an armistice with Germany in June 1940; occupation and collaboration followed in different forms.',
    points: ['The offensive involved multiple countries, not France alone.', 'Large numbers of Allied troops retreated towards the coast.', 'Some French people continued fighting or resisted occupation.'],
    bigPicture: 'The rapid defeat of France reshaped the European war and placed Britain under increasing pressure.',
    questions: [['Which three Low Countries did Germany attack?', 'They are the Netherlands and its two southern neighbours.', 'The Netherlands, Belgium and Luxembourg.'], ['Which other major country did Germany attack?', 'It signed an armistice in June.', 'France.'], ['What happened to France in June 1940?', 'It agreed to stop fighting Germany.', 'France signed an armistice with Germany.'], ['Did all French opposition end with the armistice?', 'Consider people who fought on or resisted occupation.', 'No. Some French people continued fighting or resisted occupation.']]
  },
  dunkirk: {
    overview: 'In late May and early June 1940, hundreds of thousands of British and Allied troops were evacuated from Dunkirk in northern France.',
    context: 'German forces had advanced through western Europe and trapped Allied forces near the coast. Military vessels and civilian boats helped take troops across the English Channel.',
    points: ['The evacuation was called Operation Dynamo.', 'Many troops escaped, but large amounts of equipment were left behind.', 'France later signed an armistice with Germany.'],
    bigPicture: 'Dunkirk preserved forces that could fight again, while also reflecting a major Allied defeat in France.',
    questions: [['From which French port were troops evacuated?', 'Its name is also used for the evacuation.', 'Dunkirk.'], ['What was the operation called?', 'Its second word is a device that generates electricity.', 'Operation Dynamo.'], ['What did many troops leave behind?', 'Consider heavy military material.', 'Large amounts of equipment.'], ['Was the evacuation itself a defeat of Germany in France?', 'Think about why troops needed to escape.', 'No. It rescued troops during a major Allied defeat and retreat.']]
  },
  britain: {
    overview: 'The Battle of Britain was a major air campaign in 1940 between Germany’s air force, the Luftwaffe, and Britain’s Royal Air Force.',
    context: 'Germany attacked targets including airfields and later cities. British air defences drew on radar, ground observers, aircraft and people from Britain and other countries.',
    points: ['Germany sought air superiority over Britain.', 'The RAF prevented Germany from achieving its air objectives.', 'Air raids killed civilians as well as military personnel.'],
    bigPicture: 'The campaign shows how control of the air and civilian vulnerability became central to modern warfare.',
    questions: [['Which two air forces fought in the battle?', 'One was the RAF; the other was Germany’s air force.', 'Britain’s Royal Air Force and Germany’s Luftwaffe.'], ['What advantage did Germany seek?', 'It concerned control of the skies.', 'Air superiority over Britain.'], ['Name one part of Britain’s air defence besides fighter aircraft.', 'It helped detect approaching aircraft.', 'Radar or ground observers.'], ['Who was affected by attacks on cities?', 'Think beyond the armed forces.', 'Civilians as well as military personnel.']]
  },
  barbarossa: {
    overview: 'On 22 June 1941, Nazi Germany and its allies invaded the Soviet Union in Operation Barbarossa.',
    context: 'The attack broke the 1939 German–Soviet pact and opened a vast eastern front. Nazi leaders framed the invasion as a racial and ideological war, accompanied by mass atrocities.',
    points: ['German forces initially advanced deep into Soviet territory.', 'German units and collaborators carried out mass shootings of Jews and others.', 'The Soviet Union continued fighting and became a major Allied power.'],
    bigPicture: 'The eastern war involved enormous military losses and systematic violence against civilians and prisoners.',
    questions: [['What was Operation Barbarossa?', 'It began in June 1941.', 'Germany and its allies’ invasion of the Soviet Union.'], ['Which earlier agreement did the invasion break?', 'It promised that the two powers would not attack each other.', 'The German–Soviet non-aggression pact.'], ['What accompanied the military invasion?', 'Consider Nazi racial policy and civilians.', 'Mass atrocities, including shootings of Jews and others.'], ['Did the Soviet Union cease fighting after the invasion?', 'Consider its later role in the war.', 'No. It continued fighting and became a major Allied power.']]
  },
  'babyn-yar': {
    overview: 'On 29 and 30 September 1941, German SS and police units and their auxiliaries murdered nearly 34,000 Jews at Babyn Yar, a ravine near Kyiv.',
    context: 'The massacre followed Germany’s occupation of Kyiv. It was part of the Holocaust’s mass shootings in territories invaded by German forces; other groups were also murdered at the site later.',
    points: ['The victims included Jewish men, women and children.', 'German forces and collaborating auxiliaries carried out the murders.', 'The Holocaust included mass shootings as well as killing centres.'],
    bigPicture: 'Babyn Yar shows that genocide occurred in many places and by several methods, not only in concentration or killing camps.',
    questions: [['Where did the September 1941 mass shooting take place?', 'It was a ravine near Kyiv.', 'Babyn Yar.'], ['Who were the victims of the mass shooting on 29–30 September?', 'They were targeted under Nazi antisemitic policy.', 'Nearly 34,000 Jewish men, women and children.'], ['Who carried out the massacre?', 'Consider German security forces and their helpers.', 'German SS and police units, assisted by auxiliaries.'], ['What does Babyn Yar show about the Holocaust?', 'Think about methods beyond killing centres.', 'It included mass shootings at many sites, not only killings in camps.']]
  },
  pearl: {
    overview: 'On 7 December 1941, Japan attacked the United States naval base at Pearl Harbor in Hawaii.',
    context: 'Japan also launched attacks across the Asia-Pacific region. The United States declared war on Japan the next day; Germany and Italy declared war on the United States on 11 December.',
    points: ['The attack targeted the U.S. Pacific Fleet.', 'Military personnel and civilians were killed.', 'The United States entered the global conflict as a combatant.'],
    bigPicture: 'The attack connected the United States’ entry into the war with campaigns already expanding across the Pacific and Asia.',
    questions: [['Who attacked Pearl Harbor?', 'It was a major Axis power in Asia.', 'Japan.'], ['Where was the U.S. base?', 'It was in a Pacific island group.', 'Hawaii.'], ['What did the United States do the next day?', 'It responded formally to Japan.', 'It declared war on Japan.'], ['Which European Axis powers then declared war on the United States?', 'They were led by Hitler and Mussolini.', 'Germany and Italy.']]
  },
  wannsee: {
    overview: 'On 20 January 1942, senior Nazi officials met at Wannsee near Berlin to coordinate government involvement in the planned murder of European Jews.',
    context: 'The Holocaust and mass killing were already underway before the meeting. Officials discussed how various German agencies would participate in what the Nazis called the “Final Solution.”',
    points: ['The meeting did not begin the persecution or murder of Jews.', 'It coordinated administrative participation in genocide.', 'The Nazi term concealed the reality of mass murder.'],
    bigPicture: 'The conference illustrates how bureaucracies and institutions participated in organising genocide.',
    questions: [['What was coordinated at the Wannsee Conference?', 'Think about government agencies and Nazi plans.', 'Administrative participation in the planned murder of European Jews.'], ['Had the Holocaust already begun before the conference?', 'Consider mass shootings in 1941.', 'Yes. Persecution and mass killing were already underway.'], ['Where did the meeting take place?', 'It was near Berlin.', 'Wannsee.'], ['Why should the Nazi term “Final Solution” be treated critically?', 'Consider what the words concealed.', 'It was a euphemism for the planned mass murder of European Jews.']]
  },
  singapore: {
    overview: 'On 15 February 1942, British-led forces surrendered Singapore to Japan after a rapid Japanese advance through Malaya.',
    context: 'British, Australian, Indian and other personnel were captured. Many prisoners faced harsh captivity and forced labour; civilians also suffered under Japanese occupation.',
    points: ['Singapore had been a major British base in Southeast Asia.', 'The surrender was a major defeat for Britain and its allies.', 'Many captured troops became prisoners of war.'],
    bigPicture: 'The fall of Singapore changed the strategic situation in Southeast Asia and had lasting consequences for prisoners and civilians.',
    questions: [['Who captured Singapore in February 1942?', 'It had advanced through Malaya.', 'Japan.'], ['Which side surrendered the base?', 'The force was led by a European imperial power.', 'British-led Allied forces.'], ['What happened to many captured soldiers?', 'They were held by the victorious force.', 'They became prisoners of war.'], ['Why was the fall significant?', 'Think about the base and the wider region.', 'It was a major Allied defeat that changed the strategic situation in Southeast Asia.']]
  },
  midway: {
    overview: 'In June 1942, U.S. forces defeated a Japanese carrier force at the Battle of Midway in the central Pacific.',
    context: 'U.S. codebreaking helped commanders anticipate the Japanese operation. Japan lost four aircraft carriers, but fighting across the Pacific continued for years.',
    points: ['Aircraft operating from carriers were central to the battle.', 'Japan suffered major losses to its carrier force.', 'Midway was a turning point, not the end of the Pacific war.'],
    bigPicture: 'The battle weakened Japanese naval striking power and influenced the balance of forces in the Pacific.',
    questions: [['Which two countries fought at Midway?', 'They had been at war since December 1941.', 'The United States and Japan.'], ['What type of warship did Japan lose four of?', 'Aircraft could take off from them.', 'Aircraft carriers.'], ['How did U.S. commanders anticipate the operation?', 'Consider intelligence about Japanese communications.', 'U.S. codebreaking helped reveal Japanese plans.'], ['Did Midway immediately end the Pacific war?', 'Think about the years after 1942.', 'No. The Pacific war continued for years.']]
  },
  kokoda: {
    overview: 'In July 1942, Japanese forces landed on the north coast of Papua and advanced inland towards Port Moresby along the Kokoda Track.',
    context: 'Australian and Papuan forces fought in difficult mountain and jungle conditions. Papuan carriers and other local people played essential roles moving supplies and caring for wounded soldiers.',
    points: ['The route crossed the Owen Stanley Range.', 'Disease, weather, terrain and supply shortages affected both sides.', 'Japanese forces were eventually pushed back towards their northern beachheads.'],
    bigPicture: 'Kokoda illustrates how geography, logistics and the contributions of local people shaped the Pacific war.',
    questions: [['What destination did Japanese forces seek by advancing inland?', 'It was on Papua’s south coast.', 'Port Moresby.'], ['Which mountain range did the track cross?', 'Its name includes Owen Stanley.', 'The Owen Stanley Range.'], ['How did Papuan people contribute?', 'Think about supplies and wounded soldiers.', 'Many carried supplies and helped care for and transport wounded soldiers.'], ['What made the campaign difficult besides enemy fire?', 'Consider the environment and supplies.', 'Disease, weather, rugged terrain and supply shortages.']]
  },
  guadalcanal: {
    overview: 'Allied troops landed on Guadalcanal in the Solomon Islands in August 1942, beginning a prolonged campaign against Japanese forces.',
    context: 'The fighting involved land battles and repeated naval and air engagements. Control of an airfield was important, and both sides struggled with supply and disease.',
    points: ['The campaign involved fighting on land, at sea and in the air.', 'Allied forces sought to hold the island and its airfield.', 'Japanese forces withdrew in early 1943.'],
    bigPicture: 'Guadalcanal demonstrates the combined and costly nature of island campaigns in the Pacific.',
    questions: [['In which island group is Guadalcanal?', 'It is in the southwestern Pacific.', 'The Solomon Islands.'], ['What important facility did Allied forces seek to hold?', 'It allowed aircraft to operate.', 'An airfield.'], ['Where was the campaign fought?', 'Consider more than the land.', 'On land, at sea and in the air.'], ['When did Japanese forces withdraw?', 'It was the year after the Allied landings.', 'Early 1943.']]
  },
  alamein: {
    overview: 'The Second Battle of El Alamein began in Egypt on 23 October 1942, when British-led Allied forces attacked German and Italian positions.',
    context: 'The armies fought in the North African campaign, where supply lines, desert terrain and access to Egypt were major strategic concerns. Allied forces included personnel from many countries.',
    points: ['The defending Axis force included German and Italian troops.', 'British-led forces eventually broke through and the Axis retreated.', 'The battle was a major Allied victory in North Africa.'],
    bigPicture: 'El Alamein highlights the global scale of the war and the importance of resources and logistics.',
    questions: [['In which country was the battle fought?', 'It lies in northeastern Africa.', 'Egypt.'], ['Which two countries supplied the Axis troops?', 'They were European Axis powers.', 'Germany and Italy.'], ['Which side attacked the Axis positions?', 'The force was led by Britain.', 'British-led Allied forces.'], ['What was the result?', 'Consider the direction of the Axis forces afterwards.', 'The Allies won and the Axis forces retreated.']]
  },
  stalingrad: {
    overview: 'The Battle of Stalingrad ended in February 1943 with the surrender of the remaining German forces surrounded in the Soviet city.',
    context: 'The battle involved prolonged urban fighting, bombardment, starvation and severe cold. A Soviet counteroffensive surrounded the German Sixth Army and other Axis forces.',
    points: ['Stalingrad is now called Volgograd.', 'Both military personnel and civilians suffered enormous losses.', 'The Soviet victory marked a major shift on the Eastern Front.'],
    bigPicture: 'The battle illustrates the immense human cost of the eastern war and the reversal of German advances.',
    questions: [['Which army surrounded German forces at Stalingrad?', 'It fought for the Soviet Union.', 'The Soviet Red Army.'], ['What was the main surrounded German army called?', 'It was numbered sixth.', 'The German Sixth Army.'], ['What is Stalingrad called today?', 'The modern name ends in -grad.', 'Volgograd.'], ['Why was the battle significant?', 'Consider both its cost and the Eastern Front.', 'It caused enormous losses and marked a major shift against Germany on the Eastern Front.']]
  },
  ghetto: {
    overview: 'In April 1943, Jewish resistance fighters rose against German forces in the Warsaw Ghetto as the Nazis sought to deport the remaining inhabitants.',
    context: 'Many Jews had already been deported from the ghetto, especially to the Treblinka killing centre. German forces crushed the uprising after weeks of fighting.',
    points: ['The uprising was an act of Jewish resistance during the Holocaust.', 'The Nazis had confined Jews in the ghetto under deadly conditions.', 'It was distinct from the wider Warsaw Uprising in 1944.'],
    bigPicture: 'The uprising demonstrates resistance to persecution while preserving the distinction between two different events in Warsaw.',
    questions: [['Who rose against German forces in April 1943?', 'They fought from within the ghetto.', 'Jewish resistance fighters in the Warsaw Ghetto.'], ['What were German forces attempting when the uprising began?', 'Think about the people still in the ghetto.', 'To deport the remaining inhabitants.'], ['Where had many people already been deported?', 'It was a Nazi killing centre.', 'Treblinka.'], ['Was this the same event as the 1944 Warsaw Uprising?', 'Compare the dates and participants.', 'No. The Warsaw Ghetto Uprising occurred in 1943 and was distinct from the 1944 uprising.']]
  },
  dday: {
    overview: 'On 6 June 1944, Allied forces landed in Normandy, France, in an invasion commonly known as D-Day.',
    context: 'The landings formed the opening stage of Operation Overlord. Troops arrived by sea and air while Soviet forces continued fighting German armies on the Eastern Front.',
    points: ['The invasion established a major western front in occupied France.', 'The landings involved forces from many Allied countries.', 'The campaign continued after the first day and cost many military and civilian lives.'],
    bigPicture: 'D-Day was a major step in liberating western Europe, alongside other Allied campaigns in Europe and elsewhere.',
    questions: [['Where did the D-Day landings take place?', 'It is a region of northern France.', 'Normandy.'], ['When did the landings begin?', 'It was in June 1944.', '6 June 1944.'], ['What was the wider operation called?', 'Its name begins with Over-.', 'Operation Overlord.'], ['Did the war in Europe end on D-Day?', 'Think about the fighting after the landings.', 'No. The campaign and war continued after the landings.']]
  },
  warsaw: {
    overview: 'On 1 August 1944, the Polish Home Army launched an uprising against German occupation in Warsaw.',
    context: 'Fighting lasted 63 days before German forces crushed the uprising. Civilians were massacred or displaced, and much of the city was destroyed.',
    points: ['The Home Army was linked to the Polish government-in-exile.', 'The uprising was distinct from the 1943 Warsaw Ghetto Uprising.', 'Soviet forces reached the eastern side of the city but did not cross to intervene during the uprising.'],
    bigPicture: 'The uprising shows both resistance to occupation and the devastating consequences for Warsaw’s civilians.',
    questions: [['Who launched the 1944 uprising?', 'It was Poland’s underground Home Army.', 'The Polish Home Army.'], ['Against whose occupation did they rise?', 'This country had invaded Poland in 1939.', 'German occupation.'], ['How long did the uprising last?', 'It continued for just over two months.', '63 days.'], ['How was it different from the Warsaw Ghetto Uprising?', 'Compare 1943 and 1944.', 'The ghetto uprising was a distinct Jewish resistance uprising in 1943; the wider Warsaw Uprising began in 1944.']]
  },
  auschwitz: {
    overview: 'On 27 January 1945, Soviet troops liberated the Auschwitz camp complex in German-occupied Poland.',
    context: 'Auschwitz was a complex of concentration and forced-labour camps and a killing centre. Most of the people murdered there were Jews, alongside many other victims of Nazi persecution.',
    points: ['Thousands of surviving prisoners remained when Soviet troops arrived.', 'Many others had been forced west on death marches before liberation.', 'Liberation exposed evidence of Nazi crimes but could not undo the harm done.'],
    bigPicture: 'Auschwitz is central to understanding the Holocaust and the wider system of Nazi persecution and murder.',
    questions: [['Which troops liberated Auschwitz?', 'They came from the Soviet Union.', 'Soviet troops.'], ['When was Auschwitz liberated?', 'It was in January 1945.', '27 January 1945.'], ['What had happened to many prisoners before liberation?', 'Think about forced movement away from approaching troops.', 'They were forced west on death marches.'], ['Who made up most of the people murdered at Auschwitz?', 'They were the main targets of the Holocaust.', 'Jews, alongside many other victims of Nazi persecution.']]
  },
  ve: {
    overview: 'Germany’s unconditional surrender took effect on 8 May 1945 in Europe, celebrated in many countries as Victory in Europe or V-E Day.',
    context: 'Because of time-zone differences, the end of the European war is commemorated on 9 May in some countries. Fighting against Japan continued in Asia and the Pacific.',
    points: ['Germany signed unconditional surrender documents.', 'The end of fighting in Europe did not end the Pacific war.', 'Millions of people faced displacement, loss and rebuilding after the fighting.'],
    bigPicture: 'The end of the war came at different times in different regions, and peace did not instantly end suffering.',
    questions: [['What does V-E Day commemorate?', 'Its initials refer to a region.', 'Victory in Europe and the end of the European war.'], ['On what date did the surrender take effect in Europe?', 'It was in May 1945.', '8 May 1945; some countries commemorate it on 9 May because of time zones.'], ['Did fighting against Japan end on V-E Day?', 'Consider the Pacific.', 'No. The war against Japan continued.'], ['What challenges continued after combat ended?', 'Think about people without homes and damaged communities.', 'Displacement, loss and rebuilding.']]
  },
  hiroshima: {
    overview: 'On 6 August 1945, the United States dropped an atomic bomb on Hiroshima, Japan.',
    context: 'The blast and fires destroyed much of the city. Many people died immediately or later from burns, injuries and radiation; civilians made up much of the population affected.',
    points: ['It was the first atomic bomb used in war.', 'A second atomic bomb was dropped on Nagasaki three days later.', 'Japan’s surrender followed the bombings and Soviet entry into the war against Japan.'],
    bigPicture: 'Hiroshima reveals the destructive power of nuclear weapons and remains central to debates about the end of the war.',
    questions: [['Which city was bombed on 6 August 1945?', 'It was the first city attacked with an atomic bomb in war.', 'Hiroshima.'], ['Which country dropped the bomb?', 'It was fighting Japan in the Pacific.', 'The United States.'], ['What kinds of harm did survivors face?', 'Consider both the blast and radiation.', 'Burns, injuries, radiation exposure and later illness.'], ['Which other city was bombed three days later?', 'Its name begins with N.', 'Nagasaki.']]
  },
  'soviet-japan': {
    overview: 'On 8 August 1945, the Soviet Union declared war on Japan; Soviet forces invaded Japanese-occupied Manchuria the following day.',
    context: 'This occurred between the atomic bombings of Hiroshima and Nagasaki. Japan was facing mounting pressure from several developments as its leaders considered surrender.',
    points: ['Manchuria lies in northeastern China.', 'Soviet entry opened another major campaign against Japanese forces.', 'Japan announced its acceptance of surrender terms later in August.'],
    bigPicture: 'The end of the Pacific war involved several simultaneous military and political developments rather than one isolated event.',
    questions: [['Who declared war on Japan on 8 August 1945?', 'It was already fighting Germany in Europe.', 'The Soviet Union.'], ['Which Japanese-occupied region did Soviet forces invade?', 'It lies in northeastern China.', 'Manchuria.'], ['When did the invasion begin?', 'It followed the declaration by one day.', '9 August 1945.'], ['Why should this event be considered alongside the atomic bombings?', 'Think about pressures on Japanese leaders.', 'Both formed part of the circumstances in which Japan considered surrender.']]
  },
  nagasaki: {
    overview: 'On 9 August 1945, the United States dropped a second atomic bomb on the Japanese city of Nagasaki.',
    context: 'The attack followed the bombing of Hiroshima three days earlier. The blast, fires and radiation killed and injured many people, including large numbers of civilians.',
    points: ['The bombing occurred on the same date that Soviet forces invaded Japanese-occupied Manchuria.', 'Japan announced its acceptance of surrender terms later in August.', 'The long-term effects included illness and suffering among survivors.'],
    bigPicture: 'Nagasaki demonstrates the continuing human cost of nuclear weapons and the complex circumstances of Japan’s surrender.',
    questions: [['Which city was struck by the second atomic bomb?', 'Its name begins with N.', 'Nagasaki.'], ['Which city had been bombed three days earlier?', 'It was the first city attacked with an atomic bomb in war.', 'Hiroshima.'], ['What other major campaign began on 9 August?', 'It involved the Soviet Union in northeastern China.', 'The Soviet invasion of Japanese-occupied Manchuria.'], ['Did the bomb’s effects end with the initial blast?', 'Consider survivors and radiation.', 'No. Survivors faced later illness and continuing suffering.']]
  },
  surrender: {
    overview: 'On 2 September 1945, Japan signed formal surrender documents aboard the USS Missouri in Tokyo Bay.',
    context: 'Japan had announced its acceptance of surrender terms in August, after the atomic bombings and Soviet entry into the war. The signing formally ended World War II.',
    points: ['The ceremony took place aboard a U.S. battleship.', 'Japan’s announcement and formal signing happened on different dates.', 'The end of fighting was followed by occupation, trials and rebuilding.'],
    bigPicture: 'The surrender ended a global war but began a difficult period of recovery and political change.',
    questions: [['Where were the formal surrender documents signed?', 'Think of a U.S. battleship in Tokyo Bay.', 'Aboard USS Missouri in Tokyo Bay.'], ['When was the formal signing?', 'It was in September 1945.', '2 September 1945.'], ['Had Japan announced acceptance before the ceremony?', 'Compare August and September.', 'Yes. It announced acceptance in August.'], ['What followed the end of fighting?', 'Consider the political and human aftermath.', 'Occupation, trials and rebuilding.']]
  },
  nuremberg: {
    overview: 'In November 1945, an international tribunal began trying major Nazi leaders at Nuremberg, Germany.',
    context: 'The United States, Britain, France and the Soviet Union established the tribunal. Charges included crimes against peace, war crimes and crimes against humanity.',
    points: ['The trial examined individual responsibility for serious crimes.', 'Documentary evidence and witness testimony were presented.', 'Additional trials concerning wartime crimes took place elsewhere.'],
    bigPicture: 'The trials became an important precedent for international criminal justice, while accountability remained incomplete.',
    questions: [['Where did the trial of major Nazi leaders begin?', 'It was a city in Germany.', 'Nuremberg.'], ['Which four powers established the tribunal?', 'They were the major Allied powers conducting the trial.', 'The United States, Britain, France and the Soviet Union.'], ['Name one category of crime charged.', 'One category concerned crimes against humanity.', 'Crimes against peace, war crimes or crimes against humanity.'], ['What kind of responsibility did the tribunal examine?', 'Think about people rather than whole nations.', 'The individual responsibility of defendants for serious crimes.']]
  }
};

const wwiiConcepts = [
  {
    name: 'Allied Powers',
    overview: 'The Allied Powers were the countries that fought against the Axis powers in World War II. The coalition grew as the war expanded.',
    context: 'Britain and France declared war on Germany in 1939. China fought Japan, while the Soviet Union and the United States became major Allied powers in 1941.',
    points: ['The Allies included governments and forces from many regions.', 'Allied governments cooperated despite differences in ideology and interests.', 'Countries entered the war at different times.'],
    bigPicture: 'The Allies were a changing global coalition, rather than a single country or an unchanging group.',
    questions: [['Who did the Allies fight?', 'Think of the opposing coalition.', 'The Axis powers.'], ['Which two countries declared war on Germany in 1939?', 'They were western European powers.', 'Britain and France.'], ['Which two powers became major Allies in 1941?', 'One was invaded by Germany; the other was attacked at Pearl Harbor.', 'The Soviet Union and the United States.'], ['Did all Allied countries enter the war at the same time?', 'Compare 1939 and 1941.', 'No. They entered at different times.']],
    source: 'https://www.nationalww2museum.org/war/articles/allies-world-war-ii'
  },
  {
    name: 'Axis Powers',
    overview: 'The Axis powers were the coalition led by Nazi Germany, Fascist Italy and Imperial Japan during World War II.',
    context: 'They cooperated while pursuing their own territorial and political ambitions. Other governments joined or supported the Axis, and the coalition changed during the war.',
    points: ['Germany and Italy fought in Europe and North Africa.', 'Japan fought in China, Southeast Asia and the Pacific.', 'The Axis powers did not all surrender at the same time.'],
    bigPicture: 'The Axis was a multinational coalition whose wars and occupations affected people across several continents.',
    questions: [['Which three countries led the Axis?', 'Two were European powers and one was in Asia.', 'Germany, Italy and Japan.'], ['Where did Japan fight?', 'Think about Asia and the ocean to its east.', 'In China, Southeast Asia and the Pacific.'], ['Did the Axis powers pursue identical interests?', 'Think about their separate governments.', 'No. They cooperated while pursuing their own ambitions.'], ['Did the Axis powers all surrender simultaneously?', 'Consider Italy, Germany and Japan.', 'No. They left the war at different times.']],
    source: 'https://www.nationalww2museum.org/war/articles/allies-world-war-ii'
  },
  {
    name: 'Appeasement',
    overview: 'Appeasement is a policy of making concessions to another state in the hope of avoiding conflict.',
    context: 'Before World War II, Britain and France agreed at Munich in 1938 to Germany’s annexation of Czechoslovakia’s Sudetenland. Their leaders hoped to avoid a wider war.',
    points: ['Czechoslovakia was not a signatory to the Munich Agreement.', 'Germany later occupied the remaining Czech lands.', 'People continue to debate the choices and constraints facing the governments involved.'],
    bigPicture: 'Appeasement helps explain prewar diplomacy and raises difficult questions about responding to aggression.',
    questions: [['What is appeasement?', 'It involves concessions intended to avoid conflict.', 'Making concessions to another state in the hope of avoiding conflict.'], ['Which 1938 agreement is associated with the policy?', 'It was negotiated in a German city.', 'The Munich Agreement.'], ['Which region was ceded to Germany?', 'It was part of Czechoslovakia.', 'The Sudetenland.'], ['Did Munich secure lasting peace?', 'Think about Germany’s later actions.', 'No. Germany later occupied the remaining Czech lands and war followed.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-ii-key-dates'
  },
  {
    name: 'Fascism',
    overview: 'Fascism is an authoritarian political ideology that places extreme emphasis on national unity, a powerful state and the suppression of opposition.',
    context: 'Fascist movements differed across countries. Mussolini’s Italy and Nazi Germany were distinct regimes; Nazi ideology also made antisemitism and racial hierarchy central.',
    points: ['Fascist regimes rejected pluralist democracy and restricted political freedom.', 'They used propaganda and coercion to mobilise support.', 'Not every authoritarian government is identical or necessarily fascist.'],
    bigPicture: 'Understanding fascism helps explain the political context of the war without treating every dictatorship as the same.',
    questions: [['What type of political power does fascism favour?', 'Consider how it treats opposition.', 'Authoritarian power that suppresses opposition.'], ['Name two regimes associated with fascism.', 'One was led by Mussolini, the other by Hitler.', 'Fascist Italy and Nazi Germany.'], ['Were the Italian and German regimes identical?', 'Consider differences in ideology.', 'No. They differed; Nazi ideology made antisemitism and racial hierarchy central.'], ['Is every authoritarian government automatically identical to fascism?', 'Consider distinctions between ideologies.', 'No. Authoritarian regimes differ and are not all necessarily fascist.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/fascism-1'
  },
  {
    name: 'Nazism',
    overview: 'Nazism was the ideology of Adolf Hitler’s National Socialist German Workers’ Party, which ruled Germany from 1933 to 1945.',
    context: 'It combined dictatorship, extreme nationalism, territorial expansion and racist ideas. Antisemitism was central, and Nazi policies led to the Holocaust.',
    points: ['The Nazi state suppressed opposition and democratic freedoms.', 'It promoted false ideas of racial hierarchy.', 'Its expansion and persecution had devastating consequences across Europe.'],
    bigPicture: 'Nazi ideology helps explain why the regime pursued both aggressive war and systematic persecution.',
    questions: [['Who led the Nazi Party?', 'He became German chancellor in 1933.', 'Adolf Hitler.'], ['What political system did the Nazis establish?', 'Consider the treatment of opposition.', 'A dictatorship that suppressed opposition and democratic freedoms.'], ['What prejudice was central to Nazi ideology?', 'It targeted Jewish people.', 'Antisemitism.'], ['How did Nazi ideas affect its actions?', 'Consider both territory and persecution.', 'They supported aggressive expansion and systematic persecution, including the Holocaust.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/nazi-racism'
  },
  {
    name: 'Antisemitism',
    overview: 'Antisemitism is prejudice, hostility or discrimination against Jews because they are Jewish.',
    context: 'It existed long before the Nazis. The Nazi regime made antisemitism central to state policy, using discriminatory laws, propaganda, violence and ultimately genocide.',
    points: ['Antisemitism can appear in stereotypes, exclusion, threats or violence.', 'Nazi claims about Jews were false and dehumanising.', 'Jews were the principal targets of the Holocaust.'],
    bigPicture: 'Recognising antisemitism is essential to understanding both the Holocaust and the dangers of dehumanising prejudice.',
    questions: [['Who is targeted by antisemitism?', 'The prejudice is directed at a religious and ethnic people.', 'Jewish people.'], ['Did antisemitism begin with the Nazis?', 'Think about earlier history.', 'No. It existed long before the Nazi regime.'], ['How did Nazi antisemitism become state policy?', 'Consider laws, propaganda and violence.', 'Through discrimination, propaganda, violence and ultimately genocide.'], ['Were Nazi claims about Jews true?', 'Consider the nature of racial stereotypes.', 'No. They were false and dehumanising.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/antisemitism-abridged-article'
  },
  {
    name: 'The Holocaust',
    overview: 'The Holocaust was the systematic, state-sponsored persecution and murder of six million European Jews by Nazi Germany and its collaborators.',
    context: 'Persecution began after the Nazis took power in 1933 and escalated during World War II. Mass murder occurred through shootings, killing centres, starvation and other violence.',
    points: ['Jews were targeted because of Nazi antisemitism.', 'The Nazis also persecuted and murdered millions of other people, including Roma and disabled people.', 'Jewish people resisted in many ways, including armed resistance and efforts to preserve community life.'],
    bigPicture: 'The Holocaust must be understood as a specific genocide within a wider system of Nazi persecution and wartime violence.',
    questions: [['Who were the principal targets of the Holocaust?', 'They were targeted by Nazi antisemitism.', 'European Jews.'], ['Approximately how many Jews were murdered?', 'The commonly cited figure is in millions.', 'Six million.'], ['Where did mass murder take place?', 'Consider locations and methods beyond camps.', 'At killing centres, mass shooting sites and elsewhere through starvation and violence.'], ['Did Jewish people resist?', 'Think beyond armed fighting alone.', 'Yes. Resistance included armed action and efforts to preserve community life.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust'
  },
  {
    name: 'Genocide',
    overview: 'Genocide is a crime involving specified acts committed with intent to destroy, in whole or in part, a national, ethnic, racial or religious group as such.',
    context: 'The word was coined during World War II and became part of international law in the 1948 Genocide Convention. Not every atrocity or mass killing automatically meets this specific legal definition.',
    points: ['Intent to destroy a protected group is central to the legal definition.', 'Genocide can involve acts beyond direct killing.', 'The Holocaust is an example of genocide against Jews.'],
    bigPicture: 'The term gives a precise way to discuss a particular crime while recognising that other atrocities are also grave crimes.',
    questions: [['What intent is central to genocide?', 'Consider the intended destruction of a group.', 'Intent to destroy, in whole or in part, a protected group as such.'], ['Which kinds of groups are protected by the convention?', 'There are four categories.', 'National, ethnic, racial and religious groups.'], ['Does every mass killing automatically meet the legal definition?', 'Consider the required intent.', 'No. The specific legal elements, including intent, must be met.'], ['When did genocide become part of international law through a convention?', 'It was after World War II.', '1948.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/what-is-genocide'
  },
  {
    name: 'Nazi ghettos',
    overview: 'Nazi ghettos were areas where German authorities forcibly confined Jewish people, especially in occupied eastern Europe.',
    context: 'Overcrowding, inadequate food and disease caused many deaths. Authorities also deported people from ghettos to killing centres and other camps.',
    points: ['The Warsaw Ghetto was established in occupied Poland.', 'People resisted in many ways, including documenting events and armed revolt.', 'Ghettos were part of a wider system of persecution and genocide.'],
    bigPicture: 'Ghettos reveal how segregation and deprivation were used alongside deportation and mass murder.',
    questions: [['Who was primarily confined in Nazi ghettos?', 'They were targeted by Nazi antisemitism.', 'Jewish people.'], ['What made conditions deadly?', 'Consider food, space and illness.', 'Overcrowding, inadequate food and disease.'], ['What happened to many people deported from ghettos?', 'Think about Nazi killing centres.', 'Many were sent to killing centres and other camps.'], ['Did people resist inside ghettos?', 'Consider documentation as well as armed action.', 'Yes. They resisted in many ways, including documentation and armed revolt.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/ghettos'
  },
  {
    name: 'Concentration camps and killing centres',
    overview: 'Nazi concentration camps imprisoned people under brutal conditions; killing centres were sites designed primarily for mass murder.',
    context: 'The Nazi camp system included different kinds of facilities with different functions. Auschwitz was a complex that included concentration camps, forced-labour camps and a killing centre.',
    points: ['Prisoners faced hunger, disease, forced labour and violence.', 'Millions of Jews were murdered at killing centres and other sites.', 'The terms should not be treated as interchangeable without explaining the site.'],
    bigPicture: 'Distinguishing the roles of camps and killing centres helps explain the organisation of Nazi persecution and genocide.',
    questions: [['What was a killing centre primarily designed for?', 'Consider its main purpose.', 'Mass murder.'], ['Did all Nazi camps have identical functions?', 'Think about detention, labour and killing.', 'No. Different sites had different functions.'], ['Which complex included both concentration camps and a killing centre?', 'It was liberated by Soviet troops in January 1945.', 'Auschwitz.'], ['What dangers did prisoners face?', 'Consider conditions and forced work.', 'Hunger, disease, forced labour and violence.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/nazi-camps'
  },
  {
    name: 'Occupation',
    overview: 'Military occupation occurs when a foreign power controls territory through its armed forces.',
    context: 'During World War II, Axis and other forces occupied territories in Europe and Asia. Policies and experiences differed by place, but many civilians faced repression, exploitation and violence.',
    points: ['Occupation restricted the political freedom of the population.', 'Some people collaborated, some resisted and many tried to survive under coercion.', 'Occupied societies were not all treated in the same way.'],
    bigPicture: 'Looking at occupation helps explain how the war affected civilians far beyond the battlefield.',
    questions: [['What is military occupation?', 'Think about control by foreign armed forces.', 'Control of territory by a foreign power’s armed forces.'], ['How might occupation affect civilians?', 'Consider freedom and access to resources.', 'They could face repression, exploitation and violence.'], ['Did all people respond to occupation in the same way?', 'Consider resistance, collaboration and survival.', 'No. Responses varied, often under coercive conditions.'], ['Were occupied territories all governed identically?', 'Consider differences between places.', 'No. Policies and experiences varied.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe'
  },
  {
    name: 'Resistance',
    overview: 'Resistance refers to actions taken to oppose persecution or occupation, sometimes at great personal risk.',
    context: 'It could include armed fighting, gathering intelligence, hiding people, preserving cultural life or documenting crimes. People’s opportunities to resist varied greatly.',
    points: ['Jewish resistance included the 1943 Warsaw Ghetto Uprising.', 'Resistance movements existed in many occupied countries.', 'Surviving under persecution was not evidence that a person had failed to resist.'],
    bigPicture: 'Understanding the range of resistance avoids reducing people’s experiences to a simple choice between fighting and doing nothing.',
    questions: [['What is resistance in this context?', 'Think about opposition to occupation or persecution.', 'Actions taken to oppose occupation or persecution.'], ['Name one form of resistance besides fighting.', 'Consider information, hiding or cultural life.', 'Examples include gathering intelligence, hiding people or documenting crimes.'], ['Which Jewish uprising took place in 1943?', 'It happened in a ghetto in Poland.', 'The Warsaw Ghetto Uprising.'], ['Did everyone have the same opportunity to resist?', 'Consider risks and different circumstances.', 'No. Opportunities and risks varied greatly.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/jewish-resistance'
  },
  {
    name: 'Prisoner of war',
    overview: 'A prisoner of war is a member of the armed forces captured and held by an enemy during a conflict.',
    context: 'International rules protected prisoners, but treatment varied and many captors violated those rules. Prisoners held by Japanese forces included Australians captured at Singapore.',
    points: ['Captivity could involve hunger, disease, forced labour and abuse.', 'Large numbers of Soviet prisoners died in German custody.', 'Civilian internees were also detained during the war, though they were not the same category as prisoners of war.'],
    bigPicture: 'Captivity is an important part of wartime experience, and the treatment of prisoners raises questions of law and responsibility.',
    questions: [['What is a prisoner of war?', 'Think about a captured member of the armed forces.', 'A member of the armed forces captured and held by an enemy.'], ['What happened to many Allied personnel after Singapore surrendered?', 'Consider their status under Japanese control.', 'They became prisoners of war.'], ['Were prisoners always treated according to international rules?', 'Consider abuse and forced labour.', 'No. Many captors violated those rules.'], ['Are civilian internees the same category as prisoners of war?', 'Consider whether they were members of the armed forces.', 'No. Civilians could also be detained, but they were a different category.']],
    source: 'https://www.awm.gov.au/articles/encyclopedia/pow/general_info'
  },
  {
    name: 'Blitzkrieg',
    overview: 'Blitzkrieg, often translated as “lightning war,” describes fast, coordinated attacks using mobile ground forces and air power.',
    context: 'The term is commonly used to describe early German campaigns such as the invasions of Poland and France. Historians debate how far it represented a single formal German doctrine.',
    points: ['Speed and coordination could disrupt an opponent’s defences.', 'Tanks, infantry and aircraft could work together.', 'Fast advances did not guarantee victory in every campaign.'],
    bigPicture: 'The term helps describe a pattern of mobile warfare, while its precise meaning should not be oversimplified.',
    questions: [['What does blitzkrieg roughly mean?', 'Think of very fast warfare.', 'Lightning war.'], ['Which types of forces could be combined?', 'Consider ground and air forces.', 'Mobile ground forces, including tanks and infantry, and aircraft.'], ['Which early German campaigns are commonly associated with the term?', 'Think of 1939 and 1940.', 'The invasions of Poland and France.'], ['Do historians all agree it was a single formal German doctrine?', 'Consider debate over the term.', 'No. Historians debate how far it was one formal doctrine.']],
    source: 'https://www.nationalww2museum.org/sites/default/files/2017-07/2016-17-school-previsit-packet.pdf'
  },
  {
    name: 'The home front',
    overview: 'The home front refers to civilian life and work in societies affected by war, away from or outside the main military fronts.',
    context: 'Civilians worked in factories, agriculture, transport and care. They also faced shortages, separation, bombing, occupation or displacement, depending on where they lived.',
    points: ['Women contributed in many paid and unpaid roles.', 'Governments organised labour and production for war.', 'Civilian experiences varied greatly between countries and communities.'],
    bigPicture: 'War depended on civilian work, while civilians themselves often bore immense costs.',
    questions: [['What does home front refer to?', 'Think about civilian life during war.', 'Civilian life and work in societies affected by war.'], ['Name two kinds of civilian work.', 'Consider making supplies or growing food.', 'Examples include factory work, agriculture, transport and care.'], ['How could civilians be harmed?', 'Consider shortages or attacks.', 'They could face shortages, bombing, occupation, separation or displacement.'], ['Were experiences the same everywhere?', 'Compare countries and communities.', 'No. They varied greatly by location and circumstance.']],
    source: 'https://www.nationalww2museum.org/sites/default/files/2017-07/mv-education-package.pdf'
  },
  {
    name: 'Rationing',
    overview: 'Rationing is a system for limiting how much of a scarce product each person may obtain.',
    context: 'During World War II, governments rationed goods such as food, fuel or clothing in different ways. The aim was to manage shortages and distribute limited supplies.',
    points: ['A ration could limit the amount available to an individual.', 'Restrictions differed between countries and over time.', 'Rationing affected ordinary daily choices as well as military supply.'],
    bigPicture: 'Rationing connects the global demands of war with everyday life at home.',
    questions: [['What is rationing?', 'It limits the amount of a scarce product people can obtain.', 'A system for limiting access to scarce goods.'], ['Name one product that might be rationed.', 'Think about food, fuel or clothing.', 'Food, fuel or clothing are examples.'], ['Why did governments ration goods?', 'Consider limited supplies.', 'To manage shortages and distribute limited supplies.'], ['Was rationing identical everywhere?', 'Think about different countries and times.', 'No. The rules and goods varied.']],
    source: 'https://www.nationalww2museum.org/sites/default/files/2017-07/mv-education-package.pdf'
  },
  {
    name: 'Island hopping',
    overview: 'Island hopping was an Allied strategy in the Pacific that captured selected islands while bypassing some strongly defended Japanese positions.',
    context: 'Captured islands could provide airfields and bases for later operations. Bypassed forces could be isolated from supplies, but each campaign depended on geography and circumstances.',
    points: ['The Allies did not have to capture every island.', 'Air and naval power supported the advances.', 'Island fighting caused heavy military and civilian losses.'],
    bigPicture: 'The strategy shows how control of selected bases and supply routes shaped the Pacific war.',
    questions: [['What was the basic idea of island hopping?', 'Think about selecting some islands and bypassing others.', 'Capture selected islands while bypassing some strongly defended positions.'], ['Why were captured islands useful?', 'Think about aircraft and future operations.', 'They could provide airfields and bases.'], ['Did the Allies capture every Japanese-held island?', 'Consider the word bypass.', 'No. Some strongly defended positions were bypassed and isolated.'], ['What forces supported the advances?', 'Think about control of air and sea.', 'Air and naval forces.']],
    source: 'https://www.nationalww2museum.org/war/articles/pacific-strategy-1941-1944'
  },
  {
    name: 'Codebreaking',
    overview: 'Codebreaking is the effort to understand secret or encoded communications without being the intended recipient.',
    context: 'During World War II, intelligence from intercepted communications supported military decisions. At Midway, U.S. codebreaking helped commanders anticipate a Japanese operation.',
    points: ['Intelligence could help identify an opponent’s intentions.', 'It worked alongside other information and military action.', 'Possessing intelligence did not guarantee victory.'],
    bigPicture: 'Codebreaking illustrates how information and analysis affected decisions as well as fighting on the battlefield.',
    questions: [['What is codebreaking?', 'Think about reading communications not intended for you.', 'Understanding secret or encoded communications without being the intended recipient.'], ['Which Pacific battle benefited from U.S. codebreaking?', 'It was fought near a small Pacific atoll in 1942.', 'The Battle of Midway.'], ['What could intelligence help commanders understand?', 'Consider an opponent’s plans.', 'An opponent’s intentions or planned operations.'], ['Did intelligence alone guarantee victory?', 'Consider the need to act on information.', 'No. It worked alongside other information and military action.']],
    source: 'https://www.nationalww2museum.org/war/articles/pacific-strategy-1941-1944'
  },
  {
    name: 'Unconditional surrender',
    overview: 'Unconditional surrender means accepting surrender without negotiating conditions to protect the surrendering side’s own interests.',
    context: 'Germany surrendered in May 1945. Japan announced acceptance of surrender terms in August and signed formal documents in September 1945.',
    points: ['The European and Pacific wars ended on different dates.', 'Surrender ended organised fighting but did not by itself resolve every postwar issue.', 'Occupation, trials and rebuilding followed.'],
    bigPicture: 'The concept helps distinguish the military end of the war from the long political and human aftermath.',
    questions: [['What does unconditional surrender mean?', 'Consider whether the surrendering side negotiates protective conditions.', 'Surrender without negotiating conditions to protect the surrendering side’s own interests.'], ['When did Germany surrender?', 'It was in May of the final year.', 'May 1945.'], ['When did Japan formally sign surrender documents?', 'The ceremony was in September.', '2 September 1945.'], ['Did surrender settle every postwar issue?', 'Think about occupation and rebuilding.', 'No. Occupation, trials and rebuilding followed.']],
    source: 'https://www.nationalww2museum.org/war/topics/end-world-war-ii-1945'
  },
  {
    name: 'War crimes and crimes against humanity',
    overview: 'War crimes are serious violations of the laws of war. Crimes against humanity are certain widespread or systematic attacks against civilians.',
    context: 'After World War II, the Nuremberg tribunal prosecuted major Nazi leaders for several categories of crime. Other tribunals and trials addressed crimes in Europe and Asia.',
    points: ['Individuals can be held responsible for serious international crimes.', 'Crimes against humanity and war crimes are related but distinct legal categories.', 'Trials could not prosecute every perpetrator or repair every harm.'],
    bigPicture: 'These legal concepts helped establish accountability for individuals while leaving difficult questions about justice and its limits.',
    questions: [['What is a war crime?', 'Think of serious breaches of rules governing war.', 'A serious violation of the laws of war.'], ['What do crimes against humanity concern?', 'Think about widespread or systematic attacks.', 'Certain widespread or systematic attacks against civilians.'], ['Where were major Nazi leaders tried after the war?', 'It was a city in Germany.', 'Nuremberg.'], ['Did postwar trials prosecute every perpetrator?', 'Consider the limits of legal proceedings.', 'No. Accountability remained incomplete.']],
    source: 'https://history.state.gov/milestones/1945-1952/nuremberg'
  }
];
