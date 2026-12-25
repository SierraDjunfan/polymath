// Additional context follows the overview on each event card.
const wwiEventContext = {
  sarajevo: 'Sarajevo was in Bosnia, which Austria-Hungary had annexed in 1908. The assassination set off weeks of diplomatic manoeuvring before the first declaration of war.',
  serbia: 'Serbia accepted many, but not all, of the demands in the ultimatum. Austria-Hungary proceeded to war, while other governments considered their own interests and military commitments.',
  belgium: 'Belgium refused Germany’s demand for passage. The invasion brought devastation to Belgian communities and placed Britain’s treaty obligations and security concerns at the centre of its decision.',
  marne: 'German armies had advanced deep into France after invading Belgium. The Allied counterattack helped push them back, but neither side achieved a decisive breakthrough in the manoeuvring that followed.',
  ottoman: 'The empire controlled territory across Anatolia and the Middle East. Its entry opened or intensified campaigns in several regions, including the Caucasus and Mesopotamia.',
  qingdao: 'Germany had leased the port and surrounding territory from China. Its capture involved forces from Asia and Europe, showing how imperial rivalries carried the war overseas.',
  armenians: 'The arrests targeted intellectuals and community leaders. The wider genocide included deportations from many Ottoman provinces and the destruction of families and communities.',
  gallipoli: 'The campaign followed an unsuccessful Allied naval attempt to force the strait. Difficult terrain, determined defence, disease and supply problems contributed to the suffering.',
  lusitania: 'The liner was travelling from New York to Liverpool. Its sinking became an international controversy, while disputes over the treatment of merchant shipping continued.',
  verdun: 'The battle was fought around a fortified French region. Attacks and counterattacks continued for months, with artillery central to the fighting and to the destruction of the landscape.',
  jutland: 'The fleets met off Denmark’s Jutland peninsula. Although Germany inflicted greater ship losses, it did not break British naval dominance or end Britain’s ability to restrict German trade.',
  'arab-revolt': 'The revolt developed amid negotiations about the future of Ottoman Arab lands. The resulting postwar settlement did not fulfil all the expectations held by Arab supporters of independence.',
  somme: 'The offensive was intended in part to relieve pressure on French forces at Verdun. The battle brought limited territorial gains at a very high human cost for the forces involved.',
  submarines: 'Unrestricted warfare increased the danger to ships linked to neutral countries as well as to Germany’s enemies. Britain and its partners later used convoy systems to help protect merchant shipping.',
  us: 'The Zimmermann Telegram was intercepted and made public before the declaration. Although the United States entered in April 1917, building and transporting a large army took time.',
  balfour: 'The declaration was a letter from British foreign secretary Arthur Balfour to Lord Rothschild. It emerged during the war, before Britain’s later administration of Palestine under a League of Nations mandate.',
  bolsheviks: 'Russia had already experienced a revolution earlier in 1917, when Tsar Nicholas II abdicated. The Bolshevik seizure of power replaced the Provisional Government after months of continued fighting and instability.',
  brest: 'The treaty was signed at Brest-Litovsk, now Brest in Belarus. Its terms were later overtaken by Germany’s defeat and the armistice in November 1918.',
  spring: 'Germany transferred troops west after Russia left the war. Its attacks gained ground, but losses, supply difficulties and Allied resistance helped prevent a decisive breakthrough.',
  hundred: 'The Allied operations combined different forces and methods across a series of battles. The advances placed increasing pressure on German troops during the final months of the war.',
  armistice: 'The agreement was signed in a railway carriage near Compiègne, France, and took effect later that morning. Other fighting and political upheaval continued in parts of Europe after this date.',
  versailles: 'The treaty followed negotiations at the Paris Peace Conference. Germany’s representatives signed the settlement, but the resulting peace was widely disputed and formed only part of the wider postwar settlement.'
};

// Each question is [question, hint, answer]; every answer is supported on its card.
const wwiConcepts = [
  {
    name: 'Allied Powers',
    overview: 'The Allied Powers were countries that fought against the Central Powers during World War I. The group changed as countries entered or left the war.',
    context: 'Britain, France and Russia were major powers on this side early in the war. Italy joined in 1915; the United States entered in 1917 as an Associated Power and fought alongside the Allies.',
    points: ['The Allied side included countries and forces from several continents.', 'Russia stopped fighting the Central Powers after the Treaty of Brest-Litovsk in 1918.', 'The Allies did not have identical interests or war aims.'],
    bigPicture: 'Understanding the Allies as a changing coalition helps explain both cooperation during the war and disagreements over the peace.',
    questions: [['Who did the Allied Powers fight?', 'Think of the opposing coalition.', 'The Central Powers.'], ['Name two major Allied powers early in the war.', 'Consider the powers linked by the Triple Entente.', 'Britain, France and Russia are examples.'], ['Did the Allied coalition stay exactly the same throughout the war?', 'Think about Italy and Russia.', 'No. Countries joined or stopped fighting at different times.'], ['How was the United States described when it joined the war?', 'It fought alongside the Allies but used a distinct term.', 'An Associated Power.']],
    source: 'https://history.state.gov/milestones/1914-1920/paris-peace'
  },
  {
    name: 'Central Powers',
    overview: 'The Central Powers were the coalition that fought against the Allies in World War I.',
    context: 'Germany and Austria-Hungary were joined by the Ottoman Empire and Bulgaria during the war. Each government had its own interests and faced different military challenges.',
    points: ['The coalition fought on several fronts, not just in central Europe.', 'Its opponents included Britain, France and Russia early in the war.', 'Its members signed separate armistices as the war drew to a close.'],
    bigPicture: 'The Central Powers were a coalition of empires and states, rather than one country acting alone.',
    questions: [['Name the two principal Central European powers in the coalition.', 'One was Germany’s ally in the July Crisis.', 'Germany and Austria-Hungary.'], ['Which empire based in Constantinople joined the Central Powers?', 'It fought at Gallipoli.', 'The Ottoman Empire.'], ['Which Balkan country joined the coalition?', 'Its name begins with B.', 'Bulgaria.'], ['Did all members stop fighting through one single armistice?', 'Think about the separate governments.', 'No. They signed separate armistices.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i'
  },
  {
    name: 'Triple Entente',
    overview: 'The Triple Entente was the relationship linking Britain, France and Russia before World War I.',
    context: 'It developed through agreements between the powers, including the Entente Cordiale between Britain and France. It was not a single treaty requiring an automatic military response in every situation.',
    points: ['The powers shared concerns about European rivalry.', 'Their agreements helped shape diplomacy before 1914.', 'The later wartime Allies included more than these three powers.'],
    bigPicture: 'Diplomatic relationships influenced decisions in 1914, but individual governments still made choices during the crisis.',
    questions: [['Which three powers formed the Triple Entente?', 'Two were in western Europe and one was a large empire to the east.', 'Britain, France and Russia.'], ['What was the agreement between Britain and France called?', 'The second word sounds like cordial.', 'The Entente Cordiale.'], ['Was the Entente one automatic military treaty for every situation?', 'Consider how it developed.', 'No. It developed through separate agreements and relationships.'], ['Were the wartime Allies limited to the Entente’s three powers?', 'Think about countries that joined later.', 'No. Other countries joined the Allied side during the war.']],
    source: 'https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf'
  },
  {
    name: 'Alliance',
    overview: 'An alliance is an agreement or relationship in which states cooperate for shared purposes, often including security or military support.',
    context: 'Before 1914, European powers formed different agreements. Their obligations varied: an alliance did not mean every country was automatically required to fight in every circumstance.',
    points: ['Alliances could make states feel more secure.', 'They could also affect how governments assessed a crisis.', 'Italy belonged to the prewar Triple Alliance but did not enter the war alongside Germany and Austria-Hungary in 1914.'],
    bigPicture: 'Alliances help explain how a regional crisis could widen, but they do not eliminate the importance of political decisions.',
    questions: [['What is an alliance?', 'Think about cooperation between states.', 'An agreement or relationship in which states cooperate for shared purposes.'], ['Did every alliance impose the same military obligations?', 'Consider the different agreements.', 'No. Their obligations varied.'], ['Which prewar Triple Alliance member did not join Germany in war in 1914?', 'It later joined the Allied side.', 'Italy.'], ['Why do alliances matter when studying 1914?', 'Think about governments’ reactions to a regional crisis.', 'They influenced security calculations and could help widen a crisis.']],
    source: 'https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf'
  },
  {
    name: 'Nationalism',
    overview: 'Nationalism is the idea that a people identified as a nation share a political identity and may seek to govern themselves or advance national interests.',
    context: 'Before 1914, nationalist movements existed both within empires and among established states. Their aims varied and sometimes conflicted with the claims of other groups.',
    points: ['National identity could create solidarity within a group.', 'Some nationalist movements challenged rule by multinational empires.', 'Nationalism was one part of the background to the war, not a complete explanation on its own.'],
    bigPicture: 'National aspirations could motivate political change while also contributing to disputes over territory and power.',
    questions: [['What is nationalism concerned with?', 'Think about a shared political identity.', 'The identity, interests or self-government of a nation.'], ['How could nationalism challenge an empire?', 'Think about groups seeking political control.', 'Groups within it might seek greater autonomy or independence.'], ['Did all nationalist movements have identical goals?', 'Consider groups in different places.', 'No. Their aims varied and could conflict.'], ['Was nationalism the sole cause of World War I?', 'Consider diplomacy, empires and military planning too.', 'No. It was one part of a wider set of causes.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates'
  },
  {
    name: 'Imperialism',
    overview: 'Imperialism is the extension of a state’s power over other peoples or territories, through political, economic or military control.',
    context: 'European empires controlled territories across the world before 1914. Imperial competition contributed to tensions, while colonial rule shaped how people experienced the war.',
    points: ['Imperial possessions supplied troops, labour and resources.', 'Colonised people had unequal political rights under imperial rule.', 'Imperial interests were one factor among many in prewar rivalry.'],
    bigPicture: 'The war was global partly because empires drew people and resources from territories far beyond Europe.',
    questions: [['What is imperialism?', 'Think about power extending beyond a state’s own population.', 'The extension of a state’s power over other peoples or territories.'], ['What did imperial territories contribute to the war?', 'Consider people and materials.', 'Troops, labour and resources.'], ['Did colonised people necessarily have equal political rights?', 'Consider the nature of colonial rule.', 'No. They often lived under unequal imperial rule.'], ['How did empires make the war global?', 'Think about where their territories were located.', 'They drew people and resources from territories across the world.']],
    source: 'https://www.iwm.org.uk/sites/default/files/images/gallery/Researching_the_British_Empire_in_the_First_World_War.pdf'
  },
  {
    name: 'Militarism',
    overview: 'Militarism is the emphasis on military strength, preparation and values in a society’s politics and decisions.',
    context: 'In the years before World War I, major powers built up armed forces and prepared plans for mobilisation. Leaders faced pressure to make rapid decisions once a crisis began.',
    points: ['Arms buildups could deepen mistrust between rivals.', 'Mobilisation plans affected the choices available to governments.', 'Military preparation alone did not make war inevitable.'],
    bigPicture: 'Militarism helps explain why leaders placed such importance on armed strength, but diplomatic choices still mattered.',
    questions: [['What is militarism?', 'Think about the importance given to armed strength.', 'An emphasis on military strength, preparation and values in public life and politics.'], ['How could arms buildups affect relations?', 'Consider how rivals might interpret them.', 'They could increase mistrust between rivals.'], ['What plans affected governments during a crisis?', 'They concerned preparing armed forces.', 'Mobilisation plans.'], ['Did military preparations alone make the war inevitable?', 'Remember the role of diplomacy and choices.', 'No. Political and diplomatic decisions still mattered.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates'
  },
  {
    name: 'Western Front',
    overview: 'The Western Front was the main area of fighting between opposing armies in Belgium and northern France during much of World War I.',
    context: 'After the mobile campaigns of 1914, extensive trench systems developed from the North Sea toward the Swiss frontier. The line changed at times, especially during 1918.',
    points: ['British, French, Belgian and other forces fought German forces there.', 'Artillery, machine guns, trenches and barbed wire made attacks costly.', 'The front was not completely motionless for the entire war.'],
    bigPicture: 'The Western Front is central to understanding the war, but fighting also occurred in many other regions.',
    questions: [['Where was the Western Front mainly located?', 'Think of two countries west of Germany.', 'Belgium and northern France.'], ['What defensive system developed after the 1914 campaigns?', 'Soldiers dug interconnected positions.', 'Extensive trench systems.'], ['Why were attacks costly?', 'Consider defensive weapons and obstacles.', 'Artillery, machine guns, trenches and barbed wire made advances dangerous.'], ['Was the front completely motionless throughout the war?', 'Consider the fighting in 1918.', 'No. Its position changed at times, particularly in 1918.']],
    source: 'https://www.nam.ac.uk/explore/weapons-western-front'
  },
  {
    name: 'Trench warfare',
    overview: 'Trench warfare is fighting from dug-in defensive positions, often arranged in networks of front, support and reserve lines.',
    context: 'On the Western Front, soldiers dug in to protect themselves from powerful artillery and machine guns. Communication trenches connected positions and helped move troops and supplies.',
    points: ['Barbed wire and defensive fire made crossing exposed ground dangerous.', 'Trenches could be muddy, flooded and vulnerable to shellfire.', 'Trench systems were used in other conflicts too; they were not unique to World War I.'],
    bigPicture: 'Trench warfare developed from the interaction between defensive technology, terrain and the difficulty of protecting advancing troops.',
    questions: [['Why did troops dig trenches?', 'Think about protection from modern weapons.', 'To gain cover from artillery, machine guns and other fire.'], ['Were trench systems just a single ditch?', 'Think of support and reserve positions.', 'No. They often included networks of front, support, reserve and communication trenches.'], ['Why was moving between opposing lines dangerous?', 'Consider obstacles and defensive fire.', 'Troops were exposed to barbed wire and enemy fire.'], ['Were trenches unique to World War I?', 'Consider other periods of warfare.', 'No. Trench systems have been used in other conflicts too.']],
    source: 'https://www.nam.ac.uk/explore/weapons-western-front'
  },
  {
    name: 'No man’s land',
    overview: 'No man’s land was the exposed area between opposing front-line positions.',
    context: 'On the Western Front, it could contain shell craters, wire and damaged ground. Its width and conditions varied from place to place.',
    points: ['Soldiers crossing it could be observed and fired upon.', 'Artillery and machine guns made an advance particularly hazardous.', 'Patrols and raids could also take place there.'],
    bigPicture: 'The term helps explain why simply ordering soldiers to advance across a short distance could result in severe losses.',
    questions: [['Where was no man’s land?', 'Think of the space between opposing positions.', 'Between the opposing front lines.'], ['Why was crossing it hazardous?', 'Consider exposure to enemy weapons.', 'Soldiers could be observed and fired upon while exposed.'], ['What obstacles might be found there?', 'Think of damage from shells and defences.', 'Shell craters, barbed wire and damaged ground.'], ['Was its width the same everywhere?', 'Consider differences between locations.', 'No. Its width and conditions varied.']],
    source: 'https://www.nam.ac.uk/explore/weapons-western-front'
  },
  {
    name: 'Artillery',
    overview: 'Artillery refers to large weapons, such as field guns and howitzers, that fire shells over a distance.',
    context: 'Artillery dominated much of the fighting on the Western Front. Bombardments could damage defences, but they did not always destroy protected positions or cut wire.',
    points: ['Shellfire caused extensive casualties and transformed the landscape.', 'A barrage could be coordinated with an infantry advance.', 'Later tactics included the creeping barrage, which moved ahead of advancing troops.'],
    bigPicture: 'Artillery shows how industrial firepower changed both the human experience of battle and military tactics.',
    questions: [['What kinds of weapons are artillery?', 'Think of large guns that fire shells.', 'Weapons such as field guns and howitzers.'], ['Did bombardment always destroy defensive positions?', 'Consider protected dugouts and wire.', 'No. Some defences and wire survived bombardments.'], ['What is a creeping barrage?', 'Think about shellfire moving with an advance.', 'A line of shellfire that moves ahead of advancing troops.'], ['How did shellfire affect battlefields?', 'Consider casualties and the ground itself.', 'It caused extensive casualties and transformed the landscape.']],
    source: 'https://www.nam.ac.uk/explore/weapons-western-front'
  },
  {
    name: 'Attrition',
    overview: 'Attrition means wearing down an opponent through continuing losses of people, equipment or resources.',
    context: 'In a war of attrition, a side may hope it can withstand losses better than its opponent. Long battles could exhaust both sides rather than produce a clear or quick victory.',
    points: ['The Battle of Verdun is often discussed in relation to attrition.', 'Losses could include people and material.', 'A force trying to wear down an enemy could also suffer heavily itself.'],
    bigPicture: 'Attrition helps explain why a battle could be strategically important even when territory changed hands only slowly.',
    questions: [['What does attrition mean?', 'Think of gradually wearing an opponent down.', 'Wearing an opponent down through continuing losses.'], ['Which 1916 battle is often associated with attrition?', 'It was fought around French defences.', 'The Battle of Verdun.'], ['Can the attacking side also be worn down?', 'Think about losses on both sides.', 'Yes. Both sides can suffer heavy losses.'], ['What can be lost through attrition besides people?', 'Think about supplies and weapons.', 'Equipment and other resources.']],
    source: 'https://www.nam.ac.uk/explore/1916-year-attrition'
  },
  {
    name: 'Naval blockade',
    overview: 'A naval blockade is an effort to restrict an opponent’s access to goods and shipping by controlling sea routes.',
    context: 'Britain used naval power to restrict goods reaching Germany. Germany attacked shipping with submarines, seeking to disrupt Britain’s supplies.',
    points: ['Sea routes carried food, raw materials and war supplies.', 'Restrictions and attacks affected civilians as well as armed forces.', 'Neutral countries could also be affected by controls or attacks on shipping.'],
    bigPicture: 'The war at sea shows how pressure on trade and supplies could extend the conflict far beyond battlefields.',
    questions: [['What is a naval blockade intended to restrict?', 'Think about transport by sea.', 'An opponent’s access to goods and shipping.'], ['Which power used naval strength to restrict goods reaching Germany?', 'Its Grand Fleet controlled the North Sea.', 'Britain.'], ['How did Germany try to disrupt Britain’s supplies?', 'It used vessels that could travel underwater.', 'By attacking shipping with submarines.'], ['Who could be affected besides soldiers?', 'Consider food and trade.', 'Civilians and people in neutral countries.']],
    source: 'https://history.state.gov/milestones/1914-1920/wwi'
  },
  {
    name: 'Home front',
    overview: 'The home front refers to the lives and activities of people away from the main battlefields who supported or were affected by a war.',
    context: 'Factories, farms, transport and hospitals all played roles in the war effort. Civilians also experienced shortages, bereavement and changes in work and family life.',
    points: ['Women took on or expanded many kinds of paid and unpaid work.', 'Governments organised production and resources for war.', 'Experiences differed by country, class and community.'],
    bigPicture: 'Modern war depends on more than armies: civilian work and civilian suffering are part of its history.',
    questions: [['What does home front mean?', 'Think about people away from the main battlefields.', 'Civilian life and activities that support or are affected by war.'], ['Name two kinds of work involved.', 'Think about producing supplies or caring for the wounded.', 'Examples include factory work, farming, transport and nursing.'], ['How did the war affect civilians?', 'Consider shortages and family life.', 'It could bring shortages, bereavement and changes in work and family life.'], ['Did everyone experience the home front in the same way?', 'Consider differences in country and social position.', 'No. Experiences varied across countries, classes and communities.']],
    source: 'https://www.theworldwar.org/learn/women'
  },
  {
    name: 'Total war',
    overview: 'Total war describes a conflict in which states mobilise a very large share of society and resources for the war effort.',
    context: 'During World War I, governments expanded their influence over production, labour and supplies. The term describes a broad pattern; the degree and form of mobilisation varied between countries.',
    points: ['Factories, farms and transport networks became important to military supply.', 'Civilian lives were deeply affected by shortages, work and loss.', 'The distinction between military and civilian resources became less clear.'],
    bigPicture: 'The idea helps explain why studying the war requires attention to economies and civilians as well as armies.',
    questions: [['What does total war describe?', 'Think about the scale of mobilisation.', 'A conflict involving the mobilisation of a very large share of society and resources.'], ['What did governments organise beyond the armed forces?', 'Think about the economy.', 'Production, labour and supplies.'], ['Did mobilisation look identical in every country?', 'Consider differences between governments and societies.', 'No. Its degree and form varied.'], ['Why are civilians important to this concept?', 'Consider work and shortages.', 'Civilian work supported the war and civilian lives were deeply affected.']],
    source: 'https://www.nam.ac.uk/explore/1915-early-trench-battles'
  },
  {
    name: 'Propaganda',
    overview: 'Propaganda is information presented to influence how people think or act in support of a cause.',
    context: 'Wartime governments used posters, newspapers and other media to encourage support, recruitment and work. Propaganda can use true information selectively, exaggeration or falsehood.',
    points: ['It aims to persuade rather than provide a neutral account.', 'It can appeal to fear, pride or a sense of duty.', 'Examining who produced a message and why helps assess it.'],
    bigPicture: 'Understanding propaganda helps readers evaluate historical sources and recognise persuasion in other settings.',
    questions: [['What is propaganda designed to do?', 'Think about its intended effect on an audience.', 'Influence how people think or act in support of a cause.'], ['Name one way governments spread wartime messages.', 'Think of printed or visual media.', 'Posters and newspapers are examples.'], ['Must propaganda be entirely false?', 'Consider selective use of facts.', 'No. It can use true information selectively as well as exaggeration or falsehood.'], ['What question helps assess a propaganda source?', 'Consider its maker and purpose.', 'Who produced it, and why?']],
    source: 'https://www.iwm.org.uk/sites/default/files/files/2024-04/blavatnik_art_film_and_photography_galleries_large_print_guide.pdf'
  },
  {
    name: 'Armistice',
    overview: 'An armistice is an agreement between opposing sides to stop fighting. It is not necessarily a final peace treaty.',
    context: 'The armistice with Germany took effect on 11 November 1918 and stopped fighting on the Western Front. The peace settlement with Germany was negotiated afterwards.',
    points: ['Different Central Powers agreed to separate armistices.', 'The Treaty of Versailles was signed in 1919.', 'An end to fighting did not immediately resolve every political question.'],
    bigPicture: 'Separating an armistice from a peace treaty helps distinguish the end of combat from the negotiation of its consequences.',
    questions: [['What is an armistice?', 'It is an agreement about fighting.', 'An agreement between opposing sides to stop fighting.'], ['When did the armistice with Germany take effect?', 'It is remembered on the eleventh day of the eleventh month.', '11 November 1918.'], ['Was the armistice itself the Treaty of Versailles?', 'Compare 1918 and 1919.', 'No. Versailles was signed in 1919.'], ['Did stopping fighting settle every political issue?', 'Consider what negotiators still had to decide.', 'No. Political questions and peace terms remained to be settled.']],
    source: 'https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates'
  },
  {
    name: 'Reparations',
    overview: 'Reparations are payments or other compensation required from a defeated country for damage associated with a conflict.',
    context: 'After World War I, Germany was required to make reparations under the peace settlement. The amount and payment arrangements became subjects of prolonged international dispute.',
    points: ['Reparations were distinct from ordinary borrowing and war debts.', 'The final total was set after the 1919 Paris Peace Conference.', 'Debates about payment affected relations and economies after the war.'],
    bigPicture: 'The financial consequences of war continued long after the armistice and shaped relations between former enemies.',
    questions: [['What are reparations?', 'Think about compensation for conflict-related damage.', 'Payments or other compensation required from a defeated country.'], ['Which country was required to make reparations after World War I?', 'It signed the Treaty of Versailles.', 'Germany.'], ['Was the final total set at the 1919 peace conference?', 'Consider what happened after the conference.', 'No. It was set later.'], ['Why do reparations matter beyond the battlefield?', 'Think about the postwar economy and diplomacy.', 'Payment disputes affected economies and international relations after the war.']],
    source: 'https://history.state.gov/milestones/1921-1936/dawes'
  },
  {
    name: 'League of Nations',
    overview: 'The League of Nations was an international organisation created after World War I to encourage cooperation and help prevent future conflict.',
    context: 'Its covenant formed part of the Treaty of Versailles. U.S. President Woodrow Wilson supported the League, but the United States never joined it.',
    points: ['Members could discuss disputes through an international forum.', 'The League was intended to support collective security.', 'It had important limitations and did not prevent another world war.'],
    bigPicture: 'The League was an early attempt to build lasting international institutions after a devastating war.',
    questions: [['What was the League of Nations intended to do?', 'Think about cooperation and future conflict.', 'Encourage international cooperation and help prevent conflict.'], ['Which peace treaty included its covenant?', 'It was signed with Germany in 1919.', 'The Treaty of Versailles.'], ['Did the United States join the League?', 'Consider the outcome despite Wilson’s support.', 'No. The United States never joined.'], ['What was one of the League’s limitations?', 'Consider what happened later in the twentieth century.', 'It did not prevent another world war.']],
    source: 'https://history.state.gov/milestones/1914-1920/league'
  }
];
