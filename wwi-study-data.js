// Questions are [prompt, hint, answer]. All answers are covered by the front of the card.
const wwiStudyContent = {
  sarajevo: {
    overview: 'On 28 June 1914, Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, and his wife Sophie were assassinated in Sarajevo.',
    points: ['The assassin was Gavrilo Princip, a Bosnian Serb nationalist.', 'Austria-Hungary blamed Serbia and issued an ultimatum during the July Crisis.', 'Alliances, military plans and decisions by leaders helped turn the crisis into a wider war.'],
    bigPicture: 'The assassination was a catalyst, not a complete explanation for the war: existing rivalries and subsequent political decisions also mattered.',
    questions: [['Who was the heir assassinated in Sarajevo?', 'He was an archduke of Austria-Hungary.', 'Franz Ferdinand; his wife Sophie was also killed.'], ['Which city was the site of the assassination?', 'It is in present-day Bosnia and Herzegovina.', 'Sarajevo.'], ['What was the name of the crisis that followed?', 'It took place during the month after the assassination.', 'The July Crisis.'], ['Why was the assassination not the sole cause of the war?', 'Think about conditions and decisions beyond the attack itself.', 'Existing rivalries, alliances, military plans and leaders’ decisions also helped widen the crisis.']]
  },
  serbia: {
    overview: 'On 28 July 1914, Austria-Hungary declared war on Serbia, one month after the Sarajevo assassination.',
    points: ['Austria-Hungary had sent Serbia an ultimatum following the assassination.', 'Germany supported Austria-Hungary, while Russia supported Serbia.', 'Mobilisations and further declarations widened the fighting.'],
    bigPicture: 'A regional conflict expanded through choices made by several governments; alliances mattered, but escalation was not simply automatic.',
    questions: [['Which country did Austria-Hungary declare war on?', 'It was the country to which the ultimatum had been sent.', 'Serbia.'], ['Which power supported Austria-Hungary in the crisis?', 'It was a Central European ally.', 'Germany.'], ['Which power supported Serbia?', 'It was a large empire to the east.', 'Russia.'], ['How did the conflict widen beyond Serbia?', 'Consider the military and diplomatic actions that followed.', 'Mobilisations and additional declarations brought more powers into the conflict.']]
  },
  belgium: {
    overview: 'On 4 August 1914, Germany invaded neutral Belgium as its forces advanced toward France. Britain declared war on Germany that day.',
    points: ['Germany moved through Belgium as part of its western offensive.', 'Britain had guaranteed Belgian neutrality under an earlier treaty.', 'Belgian neutrality was a major immediate issue, alongside British strategic concerns about the balance of power.'],
    bigPicture: 'The invasion shows how military planning could affect neutral countries and shape the decisions of other powers.',
    questions: [['Which neutral country did Germany invade?', 'It lies between Germany and France.', 'Belgium.'], ['Which country was the objective of Germany’s western advance?', 'It lies immediately west of Germany.', 'France.'], ['Why did the invasion matter to Britain?', 'Think about Britain’s earlier treaty commitment.', 'Britain had guaranteed Belgian neutrality, making its violation a major immediate issue.'], ['Was Belgian neutrality Britain’s only concern?', 'Consider the wider European balance of power.', 'No. British leaders also had strategic concerns, including the possibility of German domination in Europe.']]
  },
  marne: {
    overview: 'In September 1914, French and British forces stopped the German advance toward Paris at the First Battle of the Marne.',
    points: ['The battle began on 6 September near the River Marne in France.', 'German forces withdrew after the Allied counterattack.', 'Later manoeuvres and defensive positions helped produce the Western Front’s trench lines.'],
    bigPicture: 'The battle frustrated hopes of a quick German victory in the west; the war became a prolonged struggle rather than a brief campaign.',
    questions: [['Which city was threatened by the German advance?', 'It is the capital of France.', 'Paris.'], ['Which forces halted the advance at the Marne?', 'One force came from France and the other across the Channel.', 'French and British forces.'], ['What happened after the Allied counterattack?', 'Consider the direction of the German forces.', 'German forces withdrew.'], ['How did the fighting develop afterwards?', 'Think about defensive lines across the Western Front.', 'Further manoeuvres and defensive positions helped establish prolonged trench warfare.']]
  },
  ottoman: {
    overview: 'On 29 October 1914, Ottoman warships attacked Russian ports on the Black Sea, bringing the Ottoman Empire into active conflict with Russia.',
    points: ['The Ottoman Empire fought alongside the Central Powers.', 'The attack widened fighting beyond the main European fronts.', 'The war in Ottoman territories affected diverse communities across the Middle East.'],
    bigPicture: 'World War I was fought across empires and regions, not only in the trenches of Western Europe.',
    questions: [['Which empire’s warships attacked Russian ports?', 'It was centred on Constantinople.', 'The Ottoman Empire.'], ['On which sea were the ports attacked?', 'It lies north of present-day Turkey.', 'The Black Sea.'], ['Which side did the Ottoman Empire join?', 'Germany and Austria-Hungary were also part of this group.', 'The Central Powers.'], ['What does this event show about the war’s geography?', 'Think beyond the Western Front.', 'The conflict extended beyond Western Europe and affected the Middle East and other regions.']]
  },
  qingdao: {
    overview: 'In November 1914, Japanese and British forces captured Tsingtao, now called Qingdao, a German-held port in China.',
    points: ['Japan entered the war against Germany in August 1914.', 'The German garrison surrendered on 7 November after a siege.', 'The campaign took place in East Asia, far from the Western Front.'],
    bigPicture: 'Colonial possessions and alliances made the conflict global, including in places where Europeans exercised control outside Europe.',
    questions: [['What is Tsingtao commonly called today?', 'It is a port in China.', 'Qingdao.'], ['Which two countries’ forces captured the port?', 'One was an East Asian power and the other was Britain.', 'Japan and Britain.'], ['Which country held the port before the surrender?', 'It was a Central Power.', 'Germany.'], ['What does the siege illustrate about World War I?', 'Think about its reach outside Europe.', 'The war extended into East Asia and involved overseas colonial possessions.']]
  },
  armenians: {
    overview: 'On 24 April 1915, Ottoman authorities arrested Armenian leaders in Constantinople. This date is commemorated as a key early moment in the Armenian genocide.',
    points: ['Ottoman authorities carried out mass deportations and killings of Armenians during the war.', 'Victims died in massacres and from starvation, exposure and disease during deportations.', 'Armenian communities across Ottoman territories were devastated.'],
    bigPicture: 'Wartime violence included atrocities against civilians as well as fighting between armies. The genocide’s causes and consequences must be understood in their own right.',
    questions: [['Which community was targeted in the genocide?', 'Its leaders were arrested on 24 April 1915.', 'Armenians in the Ottoman Empire.'], ['Where were Armenian leaders arrested?', 'The city is now called Istanbul.', 'Constantinople.'], ['What happened to many Armenian civilians?', 'Consider forced movement as well as direct killing.', 'They were subjected to mass deportations and killings; many died during deportation.'], ['Why is this event important to understanding the war?', 'Consider people who were not soldiers.', 'It shows how wartime violence included genocide and mass suffering of civilians.']]
  },
  gallipoli: {
    overview: 'On 25 April 1915, Allied forces landed on the Gallipoli peninsula, beginning a major land campaign against Ottoman defenders.',
    points: ['The Allies sought control of the Dardanelles strait and a sea route toward Russia.', 'The attacking forces included British, French, Australian and New Zealand troops.', 'The Allies withdrew after a costly campaign; Ottoman defenders also suffered heavy losses.'],
    bigPicture: 'Gallipoli illustrates the global forces involved in the war and the human cost of an unsuccessful Allied campaign.',
    questions: [['Which strait did the Allies seek to control?', 'It connects the Aegean Sea to the Sea of Marmara.', 'The Dardanelles.'], ['Who defended the peninsula?', 'They fought for the empire based in Constantinople.', 'Ottoman forces.'], ['What was the outcome for the Allied troops?', 'They did not achieve their aims.', 'They withdrew after heavy losses.'], ['Which forces from the Pacific region took part?', 'Their participation is commemorated on Anzac Day.', 'Australian and New Zealand forces.']]
  },
  lusitania: {
    overview: 'On 7 May 1915, a German submarine sank the passenger liner Lusitania off Ireland, killing civilians including U.S. citizens.',
    points: ['Germany used submarines, known as U-boats, against shipping.', 'The loss intensified international opposition to submarine attacks.', 'The United States did not enter the war until 1917.'],
    bigPicture: 'The sinking shows how naval warfare endangered civilians and influenced opinion in countries that were not yet fighting.',
    questions: [['What type of vessel sank the Lusitania?', 'Germany called these vessels U-boats.', 'A German submarine.'], ['Near which island was the ship sunk?', 'It lies west of Great Britain.', 'Ireland.'], ['Why did the sinking cause international anger?', 'Think about who was aboard.', 'Civilians were killed, including U.S. citizens.'], ['Did the United States enter the war immediately after the sinking?', 'Compare 1915 with the date of U.S. entry.', 'No. The United States entered in 1917.']]
  },
  verdun: {
    overview: 'The Battle of Verdun began in February 1916 when German forces attacked French defences near Verdun.',
    points: ['The fighting continued for much of 1916 and caused heavy losses on both sides.', 'The battle became a symbol of attrition: wearing an opponent down through sustained losses.', 'French forces held Verdun despite the prolonged attack.'],
    bigPicture: 'Verdun illustrates the enormous human cost of industrial warfare and a strategy focused on exhausting an opponent.',
    questions: [['Which army defended Verdun against the German attack?', 'The battlefield was in this country.', 'The French army.'], ['What does attrition mean in this context?', 'Think of gradually exhausting an opponent.', 'Wearing an opponent down through sustained losses.'], ['Was Verdun a brief battle?', 'Consider the length of fighting during 1916.', 'No. It continued for much of 1916.'], ['Why is Verdun remembered as a symbol of industrial war?', 'Consider the human cost of prolonged fighting.', 'It caused heavy losses on both sides during a long battle of attrition.']]
  },
  jutland: {
    overview: 'The Battle of Jutland began on 31 May 1916 in the North Sea, bringing Britain’s Grand Fleet and Germany’s High Seas Fleet into battle.',
    points: ['It was the largest naval battle of the war.', 'Both sides lost ships and sailors and claimed success.', 'The British Grand Fleet retained control of the North Sea afterwards.'],
    bigPicture: 'Control of sea routes mattered because maritime trade and supplies supported war efforts and civilian populations.',
    questions: [['Which two fleets fought at Jutland?', 'One belonged to Britain and the other to Germany.', 'Britain’s Grand Fleet and Germany’s High Seas Fleet.'], ['In which sea was the battle fought?', 'It lies east of Britain.', 'The North Sea.'], ['Who retained control of the North Sea afterwards?', 'Consider which fleet remained dominant.', 'The British Grand Fleet.'], ['Why did control of the sea matter?', 'Consider trade and supplies.', 'Sea routes carried supplies important to both civilians and the war effort.']]
  },
  'arab-revolt': {
    overview: 'In June 1916, Sharif Hussein launched the Arab Revolt against Ottoman rule, beginning with fighting in Mecca.',
    points: ['Arab forces fought the Ottoman Empire with British support.', 'Arab aspirations included independence from Ottoman rule.', 'Britain and France had also made plans for influence in Ottoman territories, creating conflicting expectations.'],
    bigPicture: 'The revolt connects World War I to the later political reshaping of the Middle East and to contested promises about its future.',
    questions: [['Who launched the Arab Revolt?', 'He was the Sharif of Mecca.', 'Sharif Hussein.'], ['Against which empire was the revolt directed?', 'It ruled large parts of the Middle East.', 'The Ottoman Empire.'], ['Which power supported the Arab forces?', 'It was a major Allied power.', 'Britain.'], ['Why were expectations about the region’s future in conflict?', 'Compare independence aspirations with European plans.', 'Arab independence aspirations conflicted with British and French plans for influence in Ottoman territories.']]
  },
  somme: {
    overview: 'The Battle of the Somme began on 1 July 1916, when British and French forces attacked German positions in northern France.',
    points: ['British forces suffered exceptionally heavy casualties on the first day.', 'The battle continued until November 1916.', 'Tanks appeared in combat for the first time during the offensive.'],
    bigPicture: 'The Somme illustrates both the human cost of breaking fortified lines and attempts to use new technology to overcome them.',
    questions: [['Which forces attacked German positions at the Somme?', 'Both were Allied powers fighting in France.', 'British and French forces.'], ['What happened to British forces on the first day?', 'Think about the scale of their losses.', 'They suffered exceptionally heavy casualties.'], ['Which new armoured vehicle appeared in combat during the offensive?', 'It travels on tracks.', 'The tank.'], ['How long did the battle continue?', 'It began in July and ended later in the year.', 'From July until November 1916.']]
  },
  submarines: {
    overview: 'On 1 February 1917, Germany resumed unrestricted submarine warfare, attacking shipping in designated waters without the usual warning and safety precautions.',
    points: ['German leaders hoped to cut supplies reaching Britain.', 'Attacks threatened neutral as well as Allied shipping.', 'The policy was one of several factors that contributed to U.S. entry into the war.'],
    bigPicture: 'Attempts to weaken an opponent’s supply routes could also draw neutral countries closer to war.',
    questions: [['Which country resumed unrestricted submarine warfare?', 'It used U-boats.', 'Germany.'], ['What was Germany trying to disrupt?', 'Think about what an island country needed from overseas.', 'The flow of supplies to Britain.'], ['Besides Allied ships, whose shipping was threatened?', 'These countries had not joined either side.', 'Neutral shipping.'], ['Which country’s later entry was partly influenced by the policy?', 'It entered the war in April 1917.', 'The United States.']]
  },
  us: {
    overview: 'The United States declared war on Germany on 6 April 1917, after remaining neutral for much of the conflict.',
    points: ['Germany’s unrestricted submarine warfare threatened U.S. ships and interests.', 'The intercepted Zimmermann Telegram proposed a German alliance with Mexico if the United States entered the war.', 'U.S. troops and resources later strengthened the Allied war effort.'],
    bigPicture: 'U.S. entry was driven by several developments and shifted the resources available to the Allies.',
    questions: [['In which year did the United States enter the war?', 'Germany had resumed unrestricted submarine warfare that year.', '1917.'], ['Which German naval policy helped push the United States toward war?', 'It involved attacks by U-boats.', 'Unrestricted submarine warfare.'], ['What did the Zimmermann Telegram propose?', 'It involved a country south of the United States.', 'A German alliance with Mexico if the United States entered the war.'], ['How did U.S. entry affect the Allies?', 'Consider people and material.', 'U.S. troops and resources strengthened the Allied war effort.']]
  },
  balfour: {
    overview: 'In November 1917, Britain issued the Balfour Declaration, supporting a Jewish national home in Palestine.',
    points: ['The declaration also referred to protecting the civil and religious rights of existing non-Jewish communities.', 'It did not resolve competing political aspirations in Palestine.', 'Its interpretation and consequences remain contested.'],
    bigPicture: 'A wartime declaration became an important part of the complex history of Palestine and the later Arab–Israeli conflict.',
    questions: [['Which government issued the Balfour Declaration?', 'It was a major Allied power.', 'Britain.'], ['What national home did the declaration support?', 'It concerned a people with historic ties to Palestine.', 'A Jewish national home in Palestine.'], ['Whose civil and religious rights did the declaration also mention?', 'Consider the people already living there.', 'The existing non-Jewish communities in Palestine.'], ['Did the declaration settle competing political aspirations?', 'Consider its contested legacy.', 'No. Its meaning and consequences remain contested.']]
  },
  bolsheviks: {
    overview: 'In November 1917, the Bolsheviks seized power in Petrograd during the Russian Revolution.',
    points: ['The new government sought to end Russia’s participation in World War I.', 'The event is called the October Revolution because Russia then used a different calendar.', 'Russia later signed the Treaty of Brest-Litovsk with the Central Powers.'],
    bigPicture: 'War and revolution influenced each other: upheaval in Russia changed the balance of the conflict on the Eastern Front.',
    questions: [['Which political group seized power in Petrograd?', 'Its name begins with B.', 'The Bolsheviks.'], ['Why is a November event called the October Revolution?', 'Think about how dates were recorded.', 'Russia was then using a different calendar.'], ['What did the new government seek to do about the war?', 'Consider Russia’s participation.', 'End Russia’s participation in World War I.'], ['Which later treaty ended Russia’s war with the Central Powers?', 'Its name contains two place names joined by a hyphen.', 'The Treaty of Brest-Litovsk.']]
  },
  brest: {
    overview: 'On 3 March 1918, Russia’s Bolshevik government signed the Treaty of Brest-Litovsk with the Central Powers.',
    points: ['The treaty ended Russia’s participation in the war against the Central Powers.', 'Its terms imposed substantial territorial losses on Russia.', 'The end of fighting in the east allowed Germany to move forces west.'],
    bigPicture: 'A separate peace transformed the Eastern Front and affected the forces available on the Western Front.',
    questions: [['Which government signed the treaty for Russia?', 'The group had seized power in 1917.', 'The Bolshevik government.'], ['What did the treaty end?', 'Think about Russia and the Central Powers.', 'Russia’s war with the Central Powers.'], ['What did Russia lose under the treaty?', 'The losses involved land.', 'Substantial territory.'], ['How did the treaty affect Germany’s forces?', 'Consider the movement between fronts.', 'Germany could transfer forces from the east to the west.']]
  },
  spring: {
    overview: 'In March 1918, Germany launched a series of offensives on the Western Front, seeking victory before the Allies’ position grew stronger.',
    points: ['German forces initially made substantial advances.', 'The offensives failed to secure a decisive victory.', 'The Allies later counterattacked and pushed German forces back.'],
    bigPicture: 'Early gains did not guarantee success: the German offensives exhausted resources without ending the war.',
    questions: [['Which country launched the spring offensives?', 'It fought on the Central Powers’ side.', 'Germany.'], ['On which front did the offensives take place?', 'It ran through France and Belgium.', 'The Western Front.'], ['Did the initial advances achieve a decisive victory?', 'Consider the later Allied counterattacks.', 'No. The offensives gained ground but failed to secure victory.'], ['What happened after the German advances?', 'The other side regained the initiative.', 'The Allies counterattacked and pushed German forces back.']]
  },
  hundred: {
    overview: 'The Battle of Amiens began on 8 August 1918 and opened a series of Allied offensives known as the Hundred Days Offensive.',
    points: ['Allied forces used coordinated infantry, artillery, tanks and aircraft at Amiens.', 'The offensives pushed German forces back on the Western Front.', 'Fighting continued until the armistice with Germany took effect in November.'],
    bigPicture: 'The Allied advance was a series of operations, not one battle, and helped bring the fighting on the Western Front to an end.',
    questions: [['Which battle opened the Hundred Days Offensive?', 'Its name is a city in northern France.', 'The Battle of Amiens.'], ['Which side launched the Hundred Days Offensive?', 'It included British and French forces.', 'The Allies.'], ['What happened to German forces during these offensives?', 'Consider the direction of the front.', 'They were pushed back on the Western Front.'], ['Was the Hundred Days Offensive a single battle?', 'Think about the name for the wider campaign.', 'No. It was a series of Allied offensives, beginning with Amiens.']]
  },
  armistice: {
    overview: 'On 11 November 1918, the armistice with Germany took effect and fighting on the Western Front ceased.',
    points: ['An armistice is an agreement to stop fighting.', 'It was not itself the final peace treaty with Germany.', 'The Treaty of Versailles was signed the following year.'],
    bigPicture: 'Stopping combat and negotiating the political terms of peace are separate steps; the war’s consequences continued after the guns fell silent.',
    questions: [['On what date did the armistice with Germany take effect?', 'It is remembered on the eleventh day of the eleventh month.', '11 November 1918.'], ['What is an armistice?', 'It concerns the stopping of combat.', 'An agreement to stop fighting.'], ['Was the armistice the final peace treaty?', 'Compare it with the agreement signed in 1919.', 'No. It stopped fighting; the peace treaty came later.'], ['Which treaty with Germany followed in 1919?', 'It is named after a place near Paris.', 'The Treaty of Versailles.']]
  },
  versailles: {
    overview: 'The Treaty of Versailles, signed on 28 June 1919, set peace terms between Germany and the Allied and Associated Powers.',
    points: ['The treaty imposed territorial, military and financial terms on Germany.', 'It included the covenant establishing the League of Nations.', 'The United States did not join the League.'],
    bigPicture: 'The treaty addressed the settlement after the armistice, but its terms and wider consequences were contested.',
    questions: [['When was the Treaty of Versailles signed?', 'It was the year after the armistice.', '28 June 1919.'], ['What kinds of terms did the treaty impose on Germany?', 'Consider land, armed forces and money.', 'Territorial, military and financial terms.'], ['Which international organisation’s covenant was included?', 'It was created to promote international cooperation.', 'The League of Nations.'], ['Did the United States join the League?', 'Consider what happened after the Paris peace negotiations.', 'No. The United States never joined the League of Nations.']]
  }
};
