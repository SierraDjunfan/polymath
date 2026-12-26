const fallbackDeck = [
  ['Australia','Canberra',27196853,2024],['Brazil','Brasília',212812405,2024],['Canada','Ottawa',41288599,2024],['China','Beijing',1408975000,2024],['Egypt','Cairo',116538258,2024],['France','Paris',66548530,2024],['Germany','Berlin',83517441,2024],['India','New Delhi',1450935791,2024],['Indonesia','Jakarta',283487931,2024],['Japan','Tokyo',124516650,2024],['Kenya','Nairobi',56432944,2024],['Mexico','Mexico City',130861007,2024],['New Zealand','Wellington',5213944,2024],['Nigeria','Abuja',232679478,2024],['Norway','Oslo',5577823,2024],['South Africa','Pretoria',64007187,2024],['South Korea','Seoul',51717590,2024],['Spain','Madrid',48373336,2024],['Thailand','Bangkok',71668011,2024],['United Kingdom','London',69138192,2024],['United States','Washington, D.C.',340110988,2024]
].map(([name, capital, population, year]) => ({ name, capital, population, year }));

const fallbackRegions = {
  'Australia':'East Asia & Pacific','Brazil':'Latin America & Caribbean','Canada':'North America','China':'East Asia & Pacific','Egypt':'Middle East, North Africa, Afghanistan & Pakistan','France':'Europe & Central Asia','Germany':'Europe & Central Asia','India':'South Asia','Indonesia':'East Asia & Pacific','Japan':'East Asia & Pacific','Kenya':'Sub-Saharan Africa','Mexico':'Latin America & Caribbean','New Zealand':'East Asia & Pacific','Nigeria':'Sub-Saharan Africa','Norway':'Europe & Central Asia','South Africa':'Sub-Saharan Africa','South Korea':'East Asia & Pacific','Spain':'Europe & Central Asia','Thailand':'East Asia & Pacific','United Kingdom':'Europe & Central Asia','United States':'North America'
};

const fallbackContinents = {
  'Australia':'Oceania','Brazil':'South America','Canada':'North America','China':'Asia','Egypt':'Africa','France':'Europe','Germany':'Europe','India':'Asia','Indonesia':'Asia','Japan':'Asia','Kenya':'Africa','Mexico':'North America','New Zealand':'Oceania','Nigeria':'Africa','Norway':'Europe','South Africa':'Africa','South Korea':'Asia','Spain':'Europe','Thailand':'Asia','United Kingdom':'Europe','United States':'North America'
};

// Border relationships are geographic data, not proximity.  Version this cache
// separately so an older browser cache can never keep serving obsolete borders.
const countryDeckCacheKey = 'polymath-country-deck-v3';
const countryBorderCacheVersion = 'mledoze-reciprocal-land-borders-2026-12';
const countryGeographyDataUrl = 'https://raw.githubusercontent.com/mledoze/countries/master/countries.json';
const continentCodes = {
  Africa: new Set('AGO BDI BEN BFA BWA CAF CIV CMR COD COG COM CPV DJI DZA EGY ERI ESH ETH GAB GHA GIN GMB GNB GNQ KEN LBR LBY LSO MAR MDG MLI MOZ MRT MUS MWI NAM NER NGA REU RWA SDN SEN SHN SLE SOM SSD STP SWZ SYC TCD TGO TUN TZA UGA ZAF ZMB ZWE'.split(' ')),
  Asia: new Set('AFG ARE ARM AZE BGD BHR BRN BTN CHN CYP GEO HKG IDN IND IRN IRQ ISR JOR JPN KAZ KGZ KHM KOR KWT LAO LBN LKA MAC MDV MMR MNG MYS NPL OMN PAK PHL PRK PSE QAT SAU SGP SYR THA TJK TKM TLS TUR TWN UZB VNM YEM'.split(' ')),
  Europe: new Set('ALB AND AUT BEL BGR BIH BLR CHE CZE DEU DNK ESP EST FIN FRA FRO GBR GGY GIB GRC GRL HRV HUN IMN IRL ISL ITA JEY LIE LTU LUX LVA MCO MDA MKD MLT MNE NLD NOR POL PRT ROU RUS SMR SRB SVK SVN SWE UKR VAT XKX'.split(' ')),
  'North America': new Set('ABW AIA ATG BHS BLM BLZ BMU BRB BES CAN CRI CUB CUW CYM DMA DOM GLP GRD GTM HND HTI JAM KNA LCA MAF MEX MSR MTQ NIC PAN PRI SPM SLV SXM TCA TTO USA VCT VGB VIR'.split(' ')),
  'South America': new Set('ARG BOL BRA CHL COL ECU FLK GUF GUY PER PRY SUR URY VEN'.split(' ')),
  Oceania: new Set('ASM AUS CCK COK FJI FSM GUM KIR MHL MNP NCL NFK NIU NRU NZL PCN PLW PNG PYF SLB TKL TON TUV UMI VUT WLF WSM'.split(' '))
};

const largestUrbanAreas = {"Mali":"BAMAKO","Mozambique":"Matola","Saint Lucia":"CASTRIES","Isle of Man":"DOUGLAS","China":"Shanghai","Kyrgyzstan":"BISHKEK","Solomon Islands":"HONIARA","Guernsey":"SAINT PETER PORT","Italy":"ROME","Iraq":"BAGHDAD","Cayman Islands":"GEORGE TOWN","New Zealand":"Auckland","Maldives":"MALE","Mauritius":"PORT LOUIS","Liberia":"MONROVIA","Somalia":"MOGADISHU","Nigeria":"Lagos","Latvia":"RIGA","Holy See (Vatican City)":"VATICAN CITY","Lebanon":"BEIRUT","Malawi":"LILONGWE","Liechtenstein":"VADUZ","Bahrain":"MANAMA","Portugal":"LISBON","Samoa":"APIA","Ethiopia":"ADDIS ABABA","Brazil":"So Paulo","Germany":"BERLIN","Tunisia":"TUNIS","Hong Kong":"Hong Kong","Bhutan":"THIMPHU","Nicaragua":"MANAGUA","Serbia":"BELGRADE","Fiji":"SUVA","Saint Kitts and Nevis":"BASSETERRE","Israel":"Tel Aviv-Yafo","Mauritania":"NOUAKCHOTT","Egypt":"CAIRO","Guinea":"CONAKRY","Qatar":"Ar-Rayyan","India":"NEW DELHI","Curacao":"WILLEMSTAD","Uganda":"KAMPALA","Armenia":"YEREVAN","Uzbekistan":"TASHKENT","Kenya":"NAIROBI","Japan":"TOKYO","El Salvador":"SAN SALVADOR","Guam":"HAGATNA","South Korea":"SEOUL","Canada":"Toronto","Brunei":"BANDAR SERI BEGAWAN","Netherlands":"AMSTERDAM","Albania":"TIRANA","Turkmenistan":"ASHGABAT","Monaco":"MONACO","Angola":"LUANDA","Turkey":"Istanbul","Moldova":"CHISINAU","Malta":"VALLETTA","Slovakia":"BRATISLAVA","Croatia":"ZAGREB","Niger":"NIAMEY","Gaza, Gaza Strip":"Gaza","Burundi":"BUJUMBURA","Cuba":"HAVANA","The Dominican":"SANTO DOMINGO","Peru":"LIMA","Switzerland":"Zurich","Argentina":"BUENOS AIRES","Eritrea":"ASMARA","Austria":"VIENNA","Jamaica":"KINGSTON","Indonesia":"JAKARTA","Namibia":"WINDHOEK","Grenada":"SAINT GEORGE'S","New Caledonia":"NOUMEA","Mexico":"MEXICO CITY","Sierra Leone":"FREETOWN","Oman":"MUSCAT","Finland":"HELSINKI","Kazakhstan":"Almaty","Macau":"Macau","Iceland":"REYKJAVIK","British Virgin Islands":"ROAD TOWN","Bulgaria":"SOFIA","Belgium":"BRUSSELS","Montenegro":"PODGORICA","Wallis and Futuna":"MATA-UTU","French Polynesia":"PAPEETE","Colombia":"BOGOTA","Anguilla":"THE VALLEY","Gibraltar":"GIBRALTAR","Romania":"BUCHAREST","Djibouti":"DJIBOUTI","North Macedonia":"SKOPJE","South Africa":"Johannesburg","Botswana":"GABORONE","Chad":"N'DJAMENA","Suriname":"PARAMARIBO","Seychelles":"VICTORIA","Algeria":"ALGIERS","Bangladesh":"DHAKA","Norway":"OSLO","Mongolia":"ULAANBAATAR","Puerto Rico":"SAN JUAN","Philippines":"MANILA","American Samoa":"PAGO PAGO","Malaysia":"KUALA LUMPUR","Burma":"RANGOON","United Kingdom":"LONDON","France":"PARIS","Guatemala":"GUATEMALA CITY","Kiribati":"TARAWA","Russia":"MOSCOW","South Sudan":"JUBA","Zambia":"LUSAKA","Antigua and Barbuda":"SAINT JOHN'S","Cambodia":"PHNOM PENH","Australia":"Melbourne","C&ocirc;te d'Ivoire":"YAMOUSSOUKRO","Sint Maarten":"PHILIPSBURG","Costa Rica":"SAN JOSE","Rwanda":"KIGALI","United States":"New York-Newark","Saint Pierre and Miquelon":"SAINT-PIERRE","Taiwan":"New Taipei City","Togo":"LOME","Honduras":"TEGUCIGALPA","Faroe Islands":"TORSHAVN","Iran":"TEHRAN","Bosnia and Herzegovina":"SARAJEVO","Guinea-Bissau":"BISSAU","Greece":"ATHENS","Lithuania":"VILNIUS","Sao Tome and Principe":"SAO TOME","Tuvalu":"FUNAFUTI","Venezuela":"CARACAS","Yemen":"SANAA","Hungary":"BUDAPEST","Afghanistan":"KABUL","Saint Vincent and the Grenadines":"KINGSTOWN","Paraguay":"ASUNCION","Panama":"PANAMA CITY","Libya":"TRIPOLI","Trinidad and Tobago":"PORT-OF-SPAIN","Gabon":"LIBREVILLE","Turks and Caicos Islands":"GRAND TURK","Vietnam":"Ho Chi Minh City","Chile":"SANTIAGO","Estonia":"TALLINN","Belize":"BELMOPAN","Jersey":"SAINT HELIER","Benin":"PORTO-NOVO","Zimbabwe":"HARARE","North Korea":"PYONGYANG","Sri Lanka":"Sri Jayewardenepura Kotte","The Gambia":"BANJUL","Pakistan":"Karachi","Comoros":"MORONI","Timor-Leste":"DILI","Cabo Verde":"PRAIA","Lesotho":"MASERU","Western Sahara":"Laayoune","Singapore":"SINGAPORE","Vanuatu":"PORT-VILA","Czechia":"PRAGUE","Georgia":"TBILISI","Haiti":"PORT-AU-PRINCE","Burkina Faso":"OUAGADOUGOU","Greenland":"NUUK","Thailand":"BANGKOK","San Marino":"SAN MARINO","Kosovo":"PRISTINA","Cameroon":"YAOUNDE","The Bahamas":"NASSAU","Congo (Brazzaville)":"BRAZZAVILLE","Uruguay":"MONTEVIDEO","Cyprus":"NICOSIA","Madagascar":"ANTANANARIVO","Bolivia":"LA PAZ","Syria":"DAMASCUS","Bermuda":"HAMILTON","Jordan":"AMMAN","Belarus":"MINSK","Morocco":"Casablanca","Sweden":"STOCKHOLM","Luxembourg":"LUXEMBOURG","Papua New Guinea":"PORT MORESBY","Aruba":"ORANJESTAD","Marshall Islands":"MAJURO","Tonga":"NUKU'ALOFA","Ghana":"Kumasi","Guyana":"GEORGETOWN","Saudi Arabia":"RIYADH","Dominica":"ROSEAU","Nepal":"KATHMANDU","Andorra":"ANDORRA LA VELLA","Ecuador":"Guayaquil","Virgin Islands":"CHARLOTTE AMALIE","Poland":"WARSAW","Denmark":"COPENHAGEN","Slovenia":"LJUBLJANA","Eswatini":"MBABANE","Niue":"ALOFI","Spain":"MADRID","Azerbaijan":"BAKU","Palau":"NGERULMUD","Sudan":"KHARTOUM","Ukraine":"KYIV","Tajikistan":"DUSHANBE","Equatorial Guinea":"MALABO","Tanzania":"Dodoma","Kuwait":"KUWAIT","Laos":"VIENTIANE","Barbados":"BRIDGETOWN","Ireland":"DUBLIN","Northern Mariana Islands":"SAIPAN","DRC":"KINSHASA","Falkland Islands (Islas Malvinas)":"STANLEY","Senegal":"DAKAR"};

const urbanAreaAliases = {
  'Bahamas, The':'The Bahamas','Brunei Darussalam':'Brunei','Congo, Dem. Rep.':'DRC','Congo, Rep.':'Congo (Brazzaville)','Cote d\'Ivoire':"Côte d'Ivoire",'Dominican Republic':'The Dominican','Egypt, Arab Rep.':'Egypt','Gambia, The':'The Gambia','Iran, Islamic Rep.':'Iran',"Korea, Dem. People's Rep.":'North Korea','Korea, Rep.':'South Korea','Kyrgyz Republic':'Kyrgyzstan','Lao PDR':'Laos','Macao SAR, China':'Macau','Myanmar':'Burma','Russian Federation':'Russia','Slovak Republic':'Slovakia','Syrian Arab Republic':'Syria','Taiwan, China':'Taiwan','Turkiye':'Turkey','Türkiye':'Turkey','Venezuela, RB':'Venezuela','Viet Nam':'Vietnam','Yemen, Rep.':'Yemen'
};

const fallbackLandAreas = {
  'Australia':7682300,'Brazil':8358140,'Canada':9093510,'China':9388211,'Egypt':995450,'France':547557,'Germany':348560,'India':2973190,'Indonesia':1811570,'Japan':364555,'Kenya':569140,'Mexico':1943950,'New Zealand':263310,'Nigeria':910770,'Norway':365268,'South Africa':1213090,'South Korea':100210,'Spain':498800,'Thailand':510890,'United Kingdom':241930,'United States':9147420
};

fallbackDeck.forEach(card => { card.region = fallbackRegions[card.name]; });
fallbackDeck.forEach(card => { card.continent = fallbackContinents[card.name]; });
fallbackDeck.forEach(card => { card.area = fallbackLandAreas[card.name]; card.density = card.area ? card.population / card.area : null; });

let deck = fallbackDeck;
let politicalDecks = { world: [], sovereign: [], territories: [], constituent: [], limited: [] };
let activePoliticalDeckKey = 'world';
let flagsDeck = [];
let worldCapitalsDeck = [];
let capitalStudyDataByCountry = new Map();
const capitalFactsByCountry = Object.freeze({
  ABW: ["Oranjestad expanded during Aruba's nineteenth-century gold rush.", "Fort Zoutman, completed in 1798, is the city's oldest building."],
  AFG: ["Kabul was an important crossroads long before it became Afghanistan's modern capital.", "Babur made Kabul the base of his early empire and is buried there."],
  AGO: ["Portuguese colonists founded Luanda in 1575 as Sao Paulo da Assuncao de Loanda.", "For centuries it was a major Atlantic port, including in the slave trade."],
  ALB: ["Tirana became Albania's capital in 1920, soon after independence was secured.", "Its central square is named for national hero Skanderbeg."],
  AND: ["Andorra la Vella has been the political centre of the Andorran valleys since medieval times.", "It is Europe's highest capital city by elevation."],
  ARE: ["Abu Dhabi became the capital of the United Arab Emirates when the federation formed in 1971.", "The city grew from a Bani Yas settlement on an island in the Gulf."],
  ARG: ["Buenos Aires was founded twice: first in 1536 and permanently in 1580.", "Its name means good airs or fair winds in Spanish."],
  ARM: ["Yerevan grew beside the Erebuni fortress, founded in 782 BCE.", "That makes it older than Rome by several decades."],
  ASM: ["Pago Pago's deep natural harbour made it strategically important to the United States Navy.", "The territorial government is centred in nearby Fagatogo, within the Pago Pago area."],
  ATG: ["Saint John's developed around the Anglican cathedral and the island's colonial administration.", "Its market and harbour long connected Antigua to the wider Caribbean."],
  AUS: ["Canberra was selected in 1908 as a compromise between Sydney and Melbourne.", "Walter Burley Griffin's winning plan organised the city around a lake and geometric axes."],
  AUT: ["Vienna was the Habsburg Empire's political centre for centuries.", "The city began as the Roman frontier settlement of Vindobona."],
  AZE: ["Baku's oil boom made it one of the world's leading petroleum cities around 1900.", "Its walled Old City contains the Maiden Tower and the Palace of the Shirvanshahs."],
  BDI: ["Bujumbura was Burundi's capital until the government moved the political capital to Gitega in 2019.", "It remains the country's largest city and principal economic centre on Lake Tanganyika."],
  BEL: ["Brussels became Belgium's capital after the country's 1830 revolution and independence.", "It hosts major institutions of both the European Union and NATO."],
  BEN: ["Porto-Novo has been Benin's official capital since the nineteenth century.", "Most national government offices are instead in Cotonou, the larger commercial city."],
  BFA: ["Ouagadougou was a historic capital of the Mossi kingdoms before French rule.", "It hosts FESPACO, one of Africa's leading film festivals."],
  BGD: ["Dhaka served as a Mughal provincial capital from 1610 and was famous for fine muslin.", "It stands on the Buriganga River in the heart of the Bengal delta."],
  BGR: ["Sofia grew from the Roman city of Serdica, valued for its mineral springs.", "It became Bulgaria's capital in 1879 after liberation from Ottoman rule."],
  BHR: ["Manama was long a centre of Gulf pearling and regional trade.", "Today it is Bahrain's financial and administrative hub."],
  BHS: ["Nassau was once a notorious base for pirates in the early eighteenth century.", "The city was originally called Charles Town before being renamed for the House of Nassau."],
  BIH: ["The assassination of Archduke Franz Ferdinand in Sarajevo in 1914 helped trigger World War I.", "The city hosted the 1984 Winter Olympics."],
  BLR: ["Minsk was heavily destroyed during World War II and extensively rebuilt in the Soviet period.", "Its broad avenues and monumental buildings reflect that reconstruction."],
  BLZ: ["Belmopan was purpose-built after Hurricane Hattie devastated Belize City in 1961.", "It became the capital in 1970, well inland from the vulnerable coast."],
  BMU: ["Hamilton became Bermuda's capital in 1815, replacing St George's.", "It is named after Governor Henry Hamilton, not the American city."],
  BOL: ["La Paz has been Bolivia's seat of government since 1898.", "Sucre remains the constitutional capital, while La Paz houses the executive and legislature."],
  BRA: ["Brasilia was inaugurated in 1960 to encourage development of Brazil's interior.", "Its planned layout by Lucio Costa and Oscar Niemeyer is a UNESCO World Heritage Site."],
  BRB: ["Bridgetown was a major British colonial port in the eastern Caribbean.", "Its historic garrison and old town are recognised by UNESCO."],
  BRN: ["Bandar Seri Begawan grew beside the water village of Kampong Ayer.", "Kampong Ayer's stilted settlements have been inhabited for centuries."],
  BTN: ["Thimphu became Bhutan's permanent capital in 1955.", "It is well known for having no conventional traffic lights at its main junction."],
  BWA: ["Gaborone became Botswana's capital at independence in 1966.", "It was chosen because it had a railway, water supply, and room to grow."],
  CAF: ["Bangui was founded by the French in 1889 on the Ubangi River.", "Its river location links the city to trade routes into the Congo Basin."],
  CAN: ["Queen Victoria selected Ottawa as Canada's capital in 1857.", "Its position between English- and French-speaking regions made it a political compromise."],
  CHE: ["Bern became the seat of Switzerland's federal government in 1848.", "Switzerland calls it the federal city rather than a constitutionally designated capital."],
  CHL: ["Pedro de Valdivia founded Santiago in 1541 near the Mapocho River.", "The Andes rise directly east of the city and shape its skyline."],
  CHN: ["Beijing served as the capital for the Yuan, Ming, and Qing dynasties.", "The Forbidden City was the imperial palace complex for nearly five centuries."],
  CIV: ["Yamoussoukro became Cote d'Ivoire's official capital in 1983.", "It was the birthplace of President Felix Houphouet-Boigny, who promoted the move from Abidjan."],
  CMR: ["Yaounde began as a German colonial station in 1888.", "It is built across a series of hills in Cameroon's south-central plateau."],
  COD: ["Kinshasa was called Leopoldville until 1966.", "It faces Brazzaville across the Congo River, one of the world's closest capital pairs."],
  COG: ["Brazzaville was founded in 1880 by the French explorer Pierre Savorgnan de Brazza.", "It served as the capital of Free France in Africa during World War II."],
  COL: ["Bogota was founded by the Spanish in 1538 on the high Andean plateau.", "It stands near the former heartland of the Muisca civilisation."],
  COM: ["Moroni developed as a port on Grande Comore, beneath the active Karthala volcano.", "Its old medina reflects long Indian Ocean trading connections."],
  CPV: ["Praia became Cape Verde's capital in 1858 as the older settlement of Ribeira Grande declined.", "It occupies a plateau overlooking a sheltered Atlantic bay."],
  CRI: ["San Jose became Costa Rica's capital in 1823 after a short civil conflict.", "Coffee wealth helped transform it into the country's political and cultural centre."],
  CUB: ["Havana was founded by the Spanish in 1519 and became the key port for fleets returning to Europe.", "Its old fortifications guarded one of the Caribbean's most valuable harbours."],
  CUW: ["Willemstad was established after the Dutch captured Curacao in 1634.", "Its colourful waterfront and historic centre are a UNESCO World Heritage Site."],
  CYM: ["George Town grew as the Cayman Islands' main harbour and administrative centre.", "It is named after King George III."],
  CYP: ["Nicosia has been Cyprus's capital since the medieval Lusignan period.", "It is Europe's last divided capital, separated by a United Nations buffer zone."],
  CZE: ["Prague was the seat of Charles IV's Holy Roman Empire in the fourteenth century.", "Its Old Town astronomical clock has operated in some form since 1410."],
  DEU: ["Berlin became the capital of a unified Germany in 1871.", "After German reunification, parliament voted in 1991 to move the federal government back from Bonn."],
  DJI: ["Djibouti City was founded by the French in the late nineteenth century as a railway port for Ethiopia.", "Its location near the Bab el-Mandeb strait gives it major strategic importance."],
  DMA: ["Roseau developed as the French colonial capital on Dominica's west coast.", "Its name comes from the French word for reed, once common along the river."],
  DNK: ["Copenhagen began as a fishing and trading settlement and became Denmark's capital in the fifteenth century.", "Its harbour has shaped the city from the Viking era to the present."],
  DOM: ["Santo Domingo was founded in 1496 and is the oldest continuously inhabited European-founded city in the Americas.", "Its Colonial City preserves the first cathedral and university of the Spanish Americas."],
  DZA: ["Algiers became an Ottoman corsair stronghold before France captured it in 1830.", "Its Casbah climbs the hillside above the Mediterranean."],
  ECU: ["Quito was built on the site of an Inca centre and was founded by the Spanish in 1534.", "Its historic centre was among UNESCO's first World Heritage listings in 1978."],
  EGY: ["The Fatimids founded Cairo in 969 beside the older city of Fustat.", "For centuries it has been a major intellectual centre of the Arabic-speaking world."],
  ERI: ["Asmara expanded under Italian colonial rule in the early twentieth century.", "Its modernist buildings earned it UNESCO World Heritage status."],
  ESP: ["Philip II made Madrid the permanent seat of Spain's court in 1561.", "Its central location helped a relatively small town become the national capital."],
  EST: ["Tallinn was an important Hanseatic trading port in the Middle Ages.", "Its remarkably preserved walled Old Town is a UNESCO World Heritage Site."],
  ETH: ["Menelik II founded Addis Ababa in the 1880s as the Ethiopian imperial capital.", "It hosts the headquarters of the African Union."],
  FIN: ["Helsinki was founded in 1550 but became Finland's capital only in 1812 under Russian rule.", "Its neoclassical centre was designed to give the new capital an imperial character."],
  FJI: ["Suva replaced Levuka as Fiji's capital in 1882 because it offered more room to expand.", "It is one of the South Pacific's important regional administrative centres."],
  FRA: ["Paris grew from the Roman settlement of Lutetia on the Seine.", "It became a durable French royal capital in the late medieval period."],
  FRO: ["Torshavn grew around Tinganes, the rocky peninsula where Faroese assemblies met from Viking times.", "Its name means Thor's harbour."],
  FSM: ["Palikir was developed as the capital of the Federated States of Micronesia in the 1980s.", "It replaced nearby Kolonia as the national administrative centre."],
  GAB: ["Libreville was founded in 1849 by formerly enslaved people freed from a captured ship.", "Its name means free town in French."],
  GBR: ["London began as the Roman settlement of Londinium.", "It became the centre of English government and later the capital of a global empire."],
  GEO: ["Tbilisi's name is linked to the warm sulphur springs in the city.", "Legend credits King Vakhtang I with choosing the site after discovering its hot springs."],
  GHA: ["Accra became the capital of the British Gold Coast in 1877.", "It developed around coastal forts and Ga communities before colonial rule."],
  GIN: ["Conakry was founded by the French in the 1880s on Tombo Island.", "Its peninsula location gave the colonial port access to deep Atlantic water."],
  GMB: ["Banjul was founded by the British in 1816 as Bathurst.", "It was renamed Banjul in 1973 and sits on an island at the mouth of the Gambia River."],
  GNB: ["Bissau grew from a Portuguese trading post and fort established in the late seventeenth century.", "It became the capital when Guinea-Bissau achieved independence in 1974."],
  GNQ: ["Malabo was known as Santa Isabel during Spanish colonial rule.", "It was renamed in 1973 after the country's first post-independence president."],
  GRC: ["Athens was a leading city-state of the classical Greek world and a birthplace of democratic institutions.", "It became the capital of modern Greece in 1834."],
  GRD: ["Saint George's was founded by the French in 1650 around a natural horseshoe-shaped harbour.", "Its original French name was Fort Royal."],
  GRL: ["Nuuk was founded as a Danish-Norwegian colonial settlement in 1728.", "Its Greenlandic name means cape or headland."],
  GTM: ["Guatemala City was founded in 1776 after earthquakes devastated the former capital, Antigua.", "It has remained the country's political centre since independence."],
  GUM: ["Hagatna was the centre of Spanish administration on Guam for centuries.", "Although small today, it contains many of the island's oldest colonial sites."],
  GUY: ["Georgetown began as a Dutch settlement before becoming the capital of British Guiana.", "Its sea walls protect low-lying neighbourhoods from the Atlantic."],
  HND: ["Tegucigalpa grew as a Spanish colonial mining town.", "It became Honduras's capital in 1880, replacing the older city of Comayagua."],
  HRV: ["Zagreb developed from two medieval settlements, Gradec and Kaptol.", "It became Croatia's capital in the sixteenth century."],
  HTI: ["Port-au-Prince was founded by the French in 1749.", "It became the capital of independent Haiti in 1804 after the Haitian Revolution."],
  HUN: ["Budapest was created in 1873 by uniting Buda, Pest, and Obuda.", "The Danube divides its historic hills and plains."],
  IDN: ["Jakarta was the Dutch colonial capital of Batavia before being renamed during Japanese occupation.", "Indonesia is developing Nusantara as a new national capital, while Jakarta remains its major urban centre."],
  IMN: ["Douglas grew from a fishing settlement into the Isle of Man's main port and capital.", "The island's parliament, Tynwald, is one of the world's oldest continuous legislatures."],
  IND: ["New Delhi was built by the British after the 1911 decision to move the imperial capital from Calcutta.", "Edwin Lutyens and Herbert Baker designed its grand government district."],
  IRL: ["Dublin began as a Viking settlement on the River Liffey.", "It was central to the 1916 Easter Rising that helped lead to Irish independence."],
  IRN: ["Tehran became Iran's capital under the Qajar dynasty in 1786.", "The Golestan Palace preserves the Qajar court's political and artistic legacy."],
  IRQ: ["Baghdad was founded in 762 as the Abbasid caliphate's planned Round City.", "It became a great centre of learning during the Islamic Golden Age."],
  ISL: ["Reykjavik traces its beginnings to Norse settlement in the ninth century.", "It became Iceland's capital as the country moved toward independence in the twentieth century."],
  ITA: ["Rome was the centre of the Roman Republic and Empire.", "It became the capital of a unified Italy in 1871."],
  JAM: ["Kingston was founded after the 1692 earthquake destroyed much of nearby Port Royal.", "It became Jamaica's capital in 1872."],
  JOR: ["Amman occupies the site of ancient Rabbath Ammon and the Roman city of Philadelphia.", "It became the capital of Transjordan in 1921."],
  JPN: ["Tokyo was called Edo until the emperor moved there in 1868.", "Its name means eastern capital."],
  KAZ: ["Astana became Kazakhstan's capital in 1997, replacing Almaty.", "It was renamed Nur-Sultan in 2019 before returning to Astana in 2022."],
  KEN: ["Nairobi began as a railway camp on the line from Mombasa to Lake Victoria.", "It became the colonial capital in 1907 and Kenya's capital at independence."],
  KGZ: ["Bishkek grew around the Russian fortress of Pishpek, built in the nineteenth century.", "Its name refers to a traditional tool used to stir fermented mare's milk."],
  KHM: ["Phnom Penh became Cambodia's capital in the fifteenth century after Angkor's decline.", "Its name refers to a hill associated with the legendary woman Penh."],
  KIR: ["South Tarawa was the site of a major World War II battle in 1943.", "It now contains Kiribati's national government across a chain of small islets."],
  KNA: ["Basseterre was founded by the French in 1627 and later became a British colonial capital.", "It sits on the sheltered southwest coast of Saint Kitts."],
  KOR: ["Seoul became the Joseon dynasty's capital in 1394.", "It hosted the 1988 Summer Olympics, which showcased South Korea's rapid development."],
  KWT: ["Kuwait City grew from a fishing, pearling, and maritime trading settlement.", "Iraqi forces occupied the city in 1990 before an international coalition expelled them in 1991."],
  LAO: ["Vientiane became the capital of the Lao kingdom of Lan Xang in the sixteenth century.", "It lies on the Mekong opposite Thailand."],
  LBN: ["Beirut has been a Mediterranean port for more than two millennia.", "It was rebuilt repeatedly after civil war and the 2020 port explosion."],
  LBR: ["Monrovia was founded in 1822 for freed Black Americans resettling in West Africa.", "It was named for U.S. President James Monroe."],
  LBY: ["Tripoli developed from a Phoenician settlement and later a Roman city.", "Its old medina records centuries of Mediterranean and Saharan trade."],
  LCA: ["Castries developed around one of the Caribbean's best natural harbours.", "It is named after a French naval minister, the Marquis de Castries."],
  LIE: ["Vaduz became the seat of the princes of Liechtenstein after the principality was formed in 1719.", "Vaduz Castle still overlooks the small capital."],
  LKA: ["Colombo was a Portuguese, Dutch, and British colonial port.", "Sri Jayawardenepura Kotte is Sri Lanka's official legislative capital, while Colombo remains the main commercial centre."],
  LSO: ["Maseru was founded in 1869 as a British administrative post.", "It lies on the Caledon River beside South Africa's border."],
  LTU: ["Vilnius was a capital of the Grand Duchy of Lithuania.", "Its baroque old town is one of the largest surviving in northern Europe."],
  LUX: ["Luxembourg City grew around a fortress founded in 963.", "Its strategic fortifications once earned it the nickname Gibraltar of the North."],
  LVA: ["Riga was an important Hanseatic League port on the Baltic.", "It is particularly known for its large collection of Art Nouveau buildings."],
  MAF: ["Marigot developed around Fort Louis, built by the French in the eighteenth century.", "It is the administrative centre of the French part of Saint Martin."],
  MAR: ["Rabat was founded by the Almohads in the twelfth century as a fortified base.", "The French protectorate made it Morocco's administrative capital in 1912."],
  MCO: ["Monaco's old town grew around a Genoese fortress captured by the Grimaldi family in 1297.", "The Prince's Palace still stands on the Rock of Monaco."],
  MDA: ["Chisinau was first mentioned in the fifteenth century and grew under Russian imperial rule.", "It became Moldova's capital when the country declared independence in 1991."],
  MDG: ["Antananarivo was the royal capital of the Merina kingdom in Madagascar's central highlands.", "Its name means city of a thousand, recalling a royal guard tradition."],
  MDV: ["Male has been the seat of Maldivian sultans and governments for centuries.", "Much of the national population and government is concentrated on its very small island."],
  MEX: ["Mexico City was built on the site of the Aztec capital Tenochtitlan after 1521.", "Its historic centre still reveals the city's former lakebed setting."],
  MHL: ["Majuro became the capital when the Marshall Islands gained self-government and later independence.", "The city stretches along a narrow atoll surrounding a vast lagoon."],
  MKD: ["Skopje lies near the Roman city of Scupi and became Macedonia's capital after World War II.", "Mother Teresa was born there in 1910."],
  MLI: ["Bamako grew beside the Niger River and became the French colonial capital in the late nineteenth century.", "It became the capital of independent Mali in 1960."],
  MLT: ["Valletta was founded in 1566 after the Knights of St John survived the Great Siege of Malta.", "Its streets and bastions were planned as a fortified Renaissance city."],
  MMR: ["Naypyidaw was constructed in the 2000s and became Myanmar's administrative capital in 2005.", "It was built inland from Yangon with unusually wide boulevards and government zones."],
  MNE: ["Podgorica became Montenegro's capital after World War II and was called Titograd until 1992.", "The city stands where the Moraca and Ribnica rivers meet."],
  MNG: ["Ulaanbaatar was once a mobile monastic capital that moved several times before settling in 1778.", "Its name means red hero, adopted in 1924."],
  MNP: ["Saipan was the site of a decisive World War II battle in 1944.", "It later became the capital of the U.S. Commonwealth of the Northern Mariana Islands."],
  MOZ: ["Maputo grew from the Portuguese settlement of Lourenco Marques.", "It became Mozambique's capital at independence in 1975."],
  MRT: ["Nouakchott was a small village before it was chosen as Mauritania's new capital in 1958.", "It has expanded rapidly at the edge of the Sahara and Atlantic coast."],
  MUS: ["Port Louis was founded by the French in 1735 and named for King Louis XV.", "Its harbour made it an important stop on Indian Ocean trade routes."],
  MWI: ["Lilongwe was developed as a planned capital and replaced Zomba in 1975.", "It grew from a long-established agricultural market town."],
  MYS: ["Kuala Lumpur began as a tin-mining settlement in the 1850s.", "Putrajaya is Malaysia's administrative centre, while Kuala Lumpur remains the national capital."],
  NAM: ["Windhoek developed around mineral springs and became a German colonial administrative centre in 1890.", "It became the capital of independent Namibia in 1990."],
  NCL: ["Noumea was founded by the French in 1854 and was initially called Port-de-France.", "It is the main port and administrative centre of New Caledonia."],
  NER: ["Niamey grew from a Niger River village into the French colonial capital in 1926.", "It remains Niger's main political and commercial centre."],
  NGA: ["Abuja was planned as a centrally located capital and officially replaced Lagos in 1991.", "Its location was chosen partly to avoid favouring one of Nigeria's major regions."],
  NIC: ["Managua became Nicaragua's capital in 1852 as a compromise between rival Leon and Granada.", "A series of earthquakes has repeatedly reshaped the city."],
  NLD: ["Amsterdam has been the constitutional capital of the Netherlands since the nineteenth century.", "The Dutch government, parliament, and royal court are based in The Hague instead."],
  NOR: ["Oslo became Norway's capital in the thirteenth century.", "It was renamed Christiania in 1624 and did not regain the name Oslo until 1925."],
  NPL: ["Kathmandu was a centre of Newar civilisation and the Malla kingdoms.", "The 2015 earthquake damaged many of its historic temples and squares."],
  NRU: ["Nauru has no official capital; Yaren District hosts most government offices.", "The district lies beside the island's former phosphate-mining landscape."],
  NZL: ["Wellington became New Zealand's capital in 1865 because of its central location.", "Its harbour and frequent winds have shaped both its identity and nickname, Windy Wellington."],
  OMN: ["Muscat was an important Indian Ocean port and was held by Portugal in the sixteenth century.", "Its old harbour is framed by Portuguese-era forts."],
  PAK: ["Islamabad was purpose-built in the 1960s to replace Karachi as Pakistan's capital.", "It was planned beside the Margalla Hills, with Rawalpindi serving as an interim capital."],
  PAN: ["Panama City, founded in 1519, was the first permanent Spanish city on the Pacific coast of the Americas.", "The original settlement was destroyed after Henry Morgan's raid in 1671."],
  PER: ["Francisco Pizarro founded Lima in 1535 as the capital of Spanish Peru.", "It became the administrative centre of the powerful Viceroyalty of Peru."],
  PHL: ["Manila became the Spanish colonial capital in 1571 on the site of the earlier settlement of Maynila.", "Intramuros preserves the walled core of the Spanish city."],
  PLW: ["Koror was Palau's capital until the purpose-built capital of Ngerulmud opened in 2006.", "Koror remains the country's largest population and commercial centre."],
  PNG: ["Port Moresby was named after Royal Navy captain John Moresby in 1873.", "It became an important Allied base during World War II."],
  POL: ["Warsaw was almost destroyed during World War II and painstakingly rebuilt afterward.", "Its reconstructed Old Town is recognised as a UNESCO World Heritage Site."],
  PRI: ["San Juan was founded by the Spanish in 1521 and became a key Caribbean fortress port.", "El Morro guarded the entrance to its strategic harbour."],
  PRK: ["Pyongyang became the capital of North Korea in 1948.", "It was extensively rebuilt after the Korean War with monumental socialist architecture."],
  PRT: ["Lisbon was a major Atlantic port during Portugal's age of exploration.", "The 1755 earthquake and tsunami transformed the city and influenced European thinking about disaster."],
  PRY: ["Asuncion was founded in 1537 and is often called the Mother of Cities.", "Many Spanish expeditions to the interior of South America set out from there."],
  PYF: ["Papeete grew around a royal and trading port on Tahiti.", "It became the administrative centre of French Polynesia under French colonial rule."],
  QAT: ["Doha grew from a fishing and pearling settlement on the Gulf coast.", "Oil and gas wealth transformed it rapidly in the twentieth and twenty-first centuries."],
  ROU: ["Bucharest became the capital of Romania in 1862.", "Its nineteenth-century French-influenced architecture earned it the nickname Little Paris."],
  RUS: ["Moscow rose from a medieval principality to become the centre of Russian power.", "The Soviet government moved the capital back from Petrograd to Moscow in 1918."],
  RWA: ["Kigali developed as a German colonial outpost and became Rwanda's capital at independence in 1962.", "Its central location among Rwanda's hills made it a practical national centre."],
  SAU: ["Riyadh became the base of the Saudi royal family's return to power in the early twentieth century.", "It was a walled oasis town before oil wealth drove its rapid expansion."],
  SDN: ["Khartoum was founded in 1821 at the meeting of the Blue and White Nile rivers.", "Its location made it a key administrative centre under Ottoman-Egyptian and British rule."],
  SEN: ["Dakar became the capital of French West Africa in 1902.", "Its Atlantic peninsula provided a strategically useful deep-water harbour."],
  SGP: ["Modern Singapore was established as a British trading port in 1819.", "The city-state's port sits beside one of the world's busiest shipping routes."],
  SLB: ["Honiara replaced Tulagi as the Solomon Islands' capital in 1952.", "It grew near the World War II battlefields of Guadalcanal."],
  SLE: ["Freetown was founded in 1792 as a settlement for formerly enslaved people.", "Its name reflects that emancipatory purpose."],
  SLV: ["San Salvador was founded by Spanish colonists in the sixteenth century.", "Frequent earthquakes have led to repeated rebuilding of the capital."],
  SMR: ["San Marino tradition dates the republic's founding to 301 CE.", "Its capital is the centre of one of the world's oldest surviving republics."],
  SOM: ["Mogadishu was a major medieval Indian Ocean port linked to trade with Arabia, Persia, and India.", "It became Somalia's capital at independence in 1960."],
  SRB: ["Belgrade's position at the confluence of the Danube and Sava made it a repeatedly contested frontier city.", "The Kalemegdan fortress records its strategic history."],
  SSD: ["Juba became the capital when South Sudan gained independence in 2011.", "It developed earlier as a river port and administrative post on the White Nile."],
  STP: ["Sao Tome was founded by the Portuguese in 1493 and became an early sugar-producing colony.", "Its port later played a central role in the Atlantic slave trade."],
  SUR: ["Paramaribo grew from a Dutch colonial settlement on the Suriname River.", "Its wooden historic inner city is a UNESCO World Heritage Site."],
  SVK: ["Bratislava was the coronation city of Hungarian monarchs from 1536 to 1830.", "It sits close to both the Austrian and Hungarian borders."],
  SVN: ["Ljubljana grew from the Roman settlement of Emona.", "Architect Joze Plecnik gave much of the modern city centre its distinctive design."],
  SWE: ["Stockholm was founded in the thirteenth century on islands between Lake Malaren and the Baltic.", "Its position helped control trade into Sweden's interior."],
  SWZ: ["Mbabane is Eswatini's administrative capital.", "Lobamba is the royal and legislative capital, showing that national functions are divided."],
  SXM: ["Philipsburg was founded in 1763 by John Philips, a Scottish naval officer in Dutch service.", "Salt ponds behind the town were historically important to its economy."],
  SYC: ["Victoria was founded by the British in 1778 and named after Queen Victoria.", "It is one of the smallest national capitals in the world."],
  SYR: ["Damascus was the capital of the Umayyad Caliphate from 661.", "It is widely regarded as one of the world's oldest continuously inhabited cities."],
  TCA: ["Cockburn Town developed on Grand Turk around the salt trade.", "Grand Turk's historic salt ponds were central to the islands' early economy."],
  TCD: ["N'Djamena was founded by the French as Fort-Lamy in 1900.", "It was renamed in 1973 and lies across the Chari River from Cameroon."],
  TGO: ["Lome grew around a coastal trading settlement and became the capital under German colonial rule.", "Its port is one of Togo's main links to international trade."],
  THA: ["Bangkok became Siam's capital in 1782 under King Rama I.", "Its ceremonial name is one of the longest place names in common use."],
  TJK: ["Dushanbe grew from a Monday market; its name means Monday in Tajik.", "It became the capital of Soviet Tajikistan in 1924."],
  TKM: ["Ashgabat began as a Russian military post in 1881.", "A devastating 1948 earthquake led to much of the city being rebuilt."],
  TLS: ["Dili developed as a Portuguese colonial town and became Timor-Leste's capital at independence in 2002.", "The city was heavily damaged during the 1999 independence crisis."],
  TON: ["Nuku'alofa is the royal capital of Tonga on the island of Tongatapu.", "It remains the political centre of Polynesia's only continuing monarchy."],
  TTO: ["Port of Spain became Trinidad's capital in 1757, replacing St Joseph.", "It is famous as a centre of Carnival and calypso culture."],
  TUN: ["Tunis became a major political centre in the medieval period after the decline of Carthage.", "Its medina is a UNESCO World Heritage Site."],
  TUR: ["Ankara became Turkey's capital in 1923 under Mustafa Kemal Ataturk.", "The move signalled a break from the Ottoman imperial capital of Istanbul."],
  TUV: ["Funafuti is an atoll rather than a single compact city.", "Its airfield was built during World War II and now serves as a key national connection."],
  TZA: ["Dodoma was designated Tanzania's capital in 1974 to create a more central administrative centre.", "Most national government functions moved from Dar es Salaam in the twenty-first century."],
  UGA: ["Kampala grew around the hills of the Buganda kingdom.", "It became Uganda's capital at independence in 1962."],
  UKR: ["Kyiv was the centre of the medieval state of Kyivan Rus.", "It became the capital of independent Ukraine in 1991."],
  URY: ["Montevideo was founded by the Spanish in the 1720s to counter Portuguese influence in the region.", "Its port helped make it Uruguay's economic and political centre."],
  USA: ["Washington was planned as a federal capital after the 1790 Residence Act.", "It was named for George Washington and built within a new federal district."],
  UZB: ["Tashkent is an ancient Silk Road city and became Uzbekistan's capital in 1930.", "A major 1966 earthquake led to a large Soviet-era reconstruction."],
  VCT: ["Kingstown was founded by the British in 1722.", "Its botanical gardens, established in 1765, are among the oldest in the Western Hemisphere."],
  VEN: ["Caracas was founded by the Spanish in 1567 in a high valley near the Caribbean coast.", "It was the birthplace of Simon Bolivar."],
  VGB: ["Road Town developed around Tortola's protected harbour under British rule.", "It remains the administrative centre of the British Virgin Islands."],
  VIR: ["Charlotte Amalie was named for a Danish queen when the islands were a Danish colony.", "Its deep harbour made it a busy Caribbean trading and naval port."],
  VNM: ["Hanoi was founded as Thang Long in 1010 and served as an imperial capital for centuries.", "It became the capital of reunified Vietnam in 1976."],
  VUT: ["Port Vila developed under the unusual Anglo-French condominium that governed Vanuatu before 1980.", "It became the capital when Vanuatu gained independence."],
  WSM: ["Apia grew as Samoa's principal port and administrative centre in the nineteenth century.", "Writer Robert Louis Stevenson lived nearby and is buried on Mount Vaea."],
  XKX: ["Pristina developed as an Ottoman-era town and became Kosovo's capital after the 2008 declaration of independence.", "It is Kosovo's largest city and main administrative centre."],
  YEM: ["Sana'a has a walled old city with distinctive multi-storey houses and mosques.", "It has been an important highland centre for more than a millennium."],
  ZAF: ["Pretoria was founded in 1855 and became the executive capital of South Africa.", "Cape Town is the legislative capital and Bloemfontein the judicial capital."],
  ZMB: ["Lusaka was planned as Northern Rhodesia's capital in the 1930s, replacing Livingstone.", "It became the capital of independent Zambia in 1964."],
  ZWE: ["Harare was founded as Salisbury in 1890 and renamed after Zimbabwean independence in 1982.", "It is the country's principal political and commercial centre."],
  VAT: ["Vatican City became an independent state under the 1929 Lateran Treaty.", "It is the seat of the Holy See and the Pope's principal residence."],
  PSE: ["Ramallah functions as the main administrative centre of the Palestinian Authority.", "The status of Jerusalem is contested, so the deck describes the capital claim carefully."],
  ENG: ["London has been the centre of English government since the medieval period.", "The Palace of Westminster is the meeting place of the UK Parliament."],
  SCT: ["Edinburgh became Scotland's capital in the fifteenth century.", "Its Old and New Towns together form a UNESCO World Heritage Site."],
  WLS: ["Cardiff became Wales's capital in 1955.", "Its nineteenth-century growth was driven by the coal-exporting docks."],
  NIR: ["Belfast became Northern Ireland's capital when the region was created in 1921.", "The RMS Titanic was built in the city's Harland and Wolff shipyard."],
  ALA: ["Mariehamn was founded in 1861 by Tsar Alexander II.", "It is the capital of the autonomous, Swedish-speaking Aland Islands."],
  COK: ["Avarua is the main settlement and government centre on Rarotonga.", "It sits beside a lagoon on the island's northern coast."],
  NIU: ["Alofi is the government centre of self-governing Niue.", "Cyclone Heta caused major damage there in 2004."],
  TWN: ["Taipei became the seat of the Republic of China government in 1949.", "Taipei 101 was the world's tallest building when it opened in 2004."],
  ESH: ["El Aaiun is administered by Morocco, while Western Sahara's sovereignty remains disputed.", "The deck presents this status as contested rather than settled."],
  CYP_N: ["North Nicosia is the administrative centre of Northern Cyprus.", "Northern Cyprus declared independence in 1983 and is recognised only by Turkey."],
  ABK: ["Sukhumi is a Black Sea port and the administrative centre claimed by Abkhazia.", "Abkhazia's status remains disputed internationally."],
  SOS: ["Tskhinvali is the administrative centre claimed by South Ossetia.", "The city was heavily affected during the 2008 Russia-Georgia war."],
  TNS: ["Tiraspol was founded as a Russian frontier fortress town in 1792.", "It is the administrative centre of the unrecognised territory of Transnistria."],
  SML: ["Hargeisa was the colonial capital of British Somaliland.", "It became the capital of Somaliland after its 1991 declaration of restored independence."]
});
let countryBordersDeck = [];
let visualArtDeck = [];
let visualArtDeckPromise = null;
let activeWorldWar = 'wwi';
let flagDetailsByName = {};
let flagDetailsPromise = null;
let dinosaurImagesByName = {};
let dinosaurImagesPromise = null;
let flagPromptMode = 'country-first';
let dinosaurPromptMode = 'name-first';
let presidentPromptMode = 'name-first';
let womenHistoryPromptMode = 'name-first';
let primeMinisterPromptMode = 'name-first';
let bodyPartPromptMode = 'part-first';
let usStatePromptMode = 'state-first';
let countryBordersPromptMode = 'country-first';
let countryPromptMode = 'country-first';
let capitalPromptMode = 'capital-first';
let activeCultureDeck = 'quotes';
let selectedQuoteEras = new Set();
let selectedLiteratureEras = new Set();
let activeDeckFolder = null;
let countryBordersPronunciationEnabled = true;
let countryPronunciationEnabled = true;
let capitalPronunciationEnabled = true;
let worldGeographyFeaturePronunciationEnabled = true;
let worldGeographyFeatureMapEnabled = false;
let islandsPronunciationEnabled = true;
let islandsMapEnabled = false;
let islandsWikipediaEnabled = false;
let capitalPoliticalStatusUrlEnabled = false;
let capitalWikipediaEnabled = false;
let flagPoliticalStatusUrlEnabled = false;
let flagWikipediaEnabled = false;
let borderPoliticalStatusUrlEnabled = false;
let borderWikipediaEnabled = false;
let countryBorderDataReady = false;
let countryBordersResolved = false;
let resolveCountryBordersLoaded;
const countryBordersLoaded = new Promise(resolve => { resolveCountryBordersLoaded = resolve; });
let borderInputRemaining = [];
let borderInputCurrentCard = null;
let borderInputAnswers = [];
let borderInputCorrectTotal = 0;
let borderInputPossibleTotal = 0;
let borderInputSessionTotal = 0;
let borderInputLocked = false;
let borderInputCountryChoices = new Map();
let borderInputTypedValue = '';
let remaining = [];
let knownCards = [];
let needsWork = [];
let currentCard = null;
let heldDeckCard = null;
let reviewingPile = false;
let selectedFacts = ['capital', 'population'];
let selectedCountryScopes = new Set();
let selectedFlagScopes = new Set();
let selectedCapitalScopes = new Set();
let selectedCountryGroups = new Set(['sovereign', 'territories', 'constituent', 'limited']);
let selectedCapitalGroups = new Set(['sovereign', 'territories', 'constituent', 'limited']);
let sessionTotal = 0;
let sessionDeck = deck;
let revisionMode = false;
let isFlipped = false;
let isAnimating = false;
let medianPopulation = 11_000_000;
const governmentDeck = [
  ['Absolute monarchy',['A monarch holds most governing authority.','Political power is not primarily derived from elections.','Royal decree can be a major source of law.']],
  ['Constitutional monarchy',['A monarch is head of state within constitutional limits.','Elected institutions exercise most day-to-day political power.','The monarch’s role is usually ceremonial or reserve-based.']],
  ['Parliamentary republic',['A president is head of state and a prime minister leads government.','The government depends on parliament’s confidence.','Executive and legislature are closely connected.']],
  ['Presidential republic',['A separately elected president is head of state and government.','The executive has a fixed electoral mandate.','Legislative and executive branches are institutionally separate.']],
  ['Semi-presidential republic',['A president and prime minister share executive responsibilities.','The prime minister normally needs parliamentary support.','The balance of power varies with election results.']],
  ['Federal republic',['Power is shared between national and regional governments.','Regional units have protected authority.','A constitution defines the division of powers.']],
  ['Parliamentary constitutional monarchy',['A monarch is head of state under a constitution.','A prime minister governs with parliamentary confidence.','Parliament is the central elected law-making body.']],
  ['Single-party state',['One party has a legally dominant role.','Political competition is restricted or tightly managed.','State institutions and the ruling party are closely linked.']],
  ['Theocratic republic',['Religious principles strongly shape state law.','Religious authorities may hold formal political powers.','Elected institutions can operate alongside religious oversight.']],
  ['Military regime',['Military leaders exercise decisive political authority.','Civilian institutions are suspended or subordinated.','Power may be described as temporary, though duration varies.']],
  ['Federal parliamentary republic',['Power is shared between national and regional governments.','A prime minister leads a government responsible to parliament.','A president is usually a separate head of state.']],
  ['Direct democracy',['Citizens vote directly on some laws or constitutional questions.','Referendums and initiatives supplement representation.','Elected representatives still commonly handle daily governance.']]
].map(([name, characteristics]) => ({
  name,
  characteristics: characteristics.map((fact, index) => ['Who is in charge: ', 'How it works: ', 'What this means: '][index] + fact),
  deckName: 'Systems of Government'
}));

// These terms deliberately distinguish everyday language from formal political
// status. They are a companion to the four political-geography place decks.
const politicalGeographyTermsDeck = [
  ['Country and state', ['In everyday speech, country often means a place, people, and political community.', 'In international relations, state usually means a sovereign political entity; in some countries it can also mean a subnational unit.', 'The terms overlap, but they are not perfect legal synonyms in every context.']],
  ['Sovereign state', ['A political entity that claims ultimate authority over its territory and domestic affairs.', 'It can enter international relations in its own name rather than as a subdivision of another state.', 'Sovereignty can be contested, limited by agreements, or exercised unevenly in practice.']],
  ['Recognition by other states', ['Recognition is an act by individual states, not a single worldwide certificate issued by the UN.', 'Broad recognition can strengthen a claim to statehood, but it does not erase every territorial or political dispute.', 'UN membership, diplomatic recognition, and effective control are related but distinct ideas.']],
  ['UN Member State', ['A state admitted to the United Nations; there are 193 Member States.', 'Admission requires a Security Council recommendation and a General Assembly decision.', 'Membership says nothing by itself about a state’s size, government, or level of democracy.'], 'https://www.un.org/en/model-united-nations/un-glance'],
  ['UN non-member observer State', ['An observer State may participate in much UN work without being a full voting Member State.', 'The Holy See and the State of Palestine hold this status at the UN.', 'Observer-State status is distinct from UN membership and from recognition by every other state.'], 'https://www.un.org/en/about-us/non-member-states'],
  ['Territory', ['A geographic area under a state’s jurisdiction, administration, or claim.', 'A territory is not automatically a sovereign country; it may be an integral part, dependency, or disputed area.', 'The word describes a relationship to authority, not a single fixed constitutional status.']],
  ['Dependency', ['A non-sovereign territory with a constitutional relationship to another state.', 'The degree of local self-government varies widely between dependencies.', 'Defence and international representation are often handled by the associated sovereign state.']],
  ['British Overseas Territory', ['A territory under United Kingdom sovereignty that is constitutionally separate from the UK itself.', 'Most have local governments with varying powers of self-government.', 'The UK remains responsible for sovereignty and generally for international relations and defence.']],
  ['Crown Dependency', ['A self-governing dependency of the Crown: Jersey, Guernsey, or the Isle of Man.', 'It is not part of the United Kingdom and is not a British Overseas Territory.', 'The UK is the sovereign state and handles defence and international relations.'], 'https://www.gov.uk/government/publications/the-central-government-s-concept-of-operations/the-amber-book-appendices-html'],
  ['Constituent country', ['A constitutionally recognised country within a larger sovereign state or kingdom.', 'It may have its own institutions, identity, or internal powers while sharing a single sovereign state.', 'Being called a country does not automatically mean it is an independent sovereign state.']],
  ['Devolved government', ['A central legislature transfers defined domestic powers to a regional legislature or government.', 'The scope of those powers is set by the constitutional or legal arrangements of the state.', 'Devolution is different from independence: the region remains within the sovereign state.']],
  ['Autonomous region', ['A part of a sovereign state with specially protected powers of self-government.', 'Autonomy may cover language, education, culture, law-making, or other domestic matters.', 'The sovereign state normally retains responsibility for areas such as defence and foreign policy.']],
  ['Special Administrative Region', ['A territory within China with a distinct constitutional system under its Basic Law.', 'Hong Kong and Macao have separate legal and economic systems from mainland China in defined areas.', 'A Special Administrative Region is not a separate sovereign state.']],
  ['Overseas department and region', ['A part of France that is constitutionally within the French Republic, rather than a separate sovereign country.', 'It participates in French national institutions while having local government.', 'This status differs from an overseas collectivity, whose autonomy arrangements are different.']],
  ['Overseas collectivity', ['A French territorial status with its own constitutional arrangements and varying degrees of local autonomy.', 'The exact distribution of powers differs by collectivity.', 'An overseas collectivity remains part of the French Republic, not an independent state.']],
  ['Free association', ['A relationship in which a self-governing state freely associates with another state by agreement.', 'The Cook Islands and Niue are examples in free association with New Zealand.', 'The agreement defines shared responsibilities while the associated state governs its own affairs.'], 'https://www.mfat.govt.nz/en/countries-and-regions/australia-and-pacific/cook-islands'],
  ['Unincorporated territory', ['In United States constitutional practice, a territory that is not fully incorporated into the United States.', 'Congress has broad authority over it, while local self-government and rights arrangements vary by territory.', 'It is not a separate sovereign country.']],
  ['Commonwealth in political union', ['A self-governing political community linked to the United States by a constitutional agreement.', 'The Northern Mariana Islands are a commonwealth in political union with the United States.', 'This is a territorial status, not a separate UN Member State or sovereign country.']],
  ['Non-Self-Governing Territory', ['A UN Charter term for a territory whose people have not attained a full measure of self-government.', 'The UN maintains a list of such territories and identifies an administering Power for each.', 'The label concerns decolonisation and self-government; it should not be treated as a catch-all for every territorial dispute.'], 'https://www.un.org/en/observances/non-self-governing-week'],
  ['Administering Power', ['A UN term for the state that administers a Non-Self-Governing Territory.', 'Under the UN Charter, the administering Power has responsibilities toward the territory’s inhabitants.', 'The term describes a specific UN relationship, not a general claim of ownership.'], 'https://www.un.org/en/observances/non-self-governing-week'],
  ['De facto state', ['An entity that operates like a state in practice, with institutions and effective control over some territory.', 'De facto means in fact: it describes how authority is exercised on the ground.', 'It does not by itself establish broad diplomatic recognition or legal sovereignty.']],
  ['Limited-recognition state', ['An entity recognised as a state by some governments but not by many others or by the UN as a Member State.', 'Recognition patterns can change, so its status needs careful, current wording.', 'This category often overlaps with territorial disputes and competing claims of sovereignty.']],
  ['Disputed territory', ['An area over which two or more parties assert incompatible claims of sovereignty or administration.', 'Control on the ground, international recognition, and legal claims may point in different directions.', 'A disputed territory can have residents and institutions without having universally accepted status.']],
  ['Self-determination', ['A principle that peoples should be able to determine their political status and pursue their economic, social, and cultural development.', 'It is central to decolonisation and many autonomy or independence movements.', 'It does not by itself settle every question about borders, statehood, or recognition.']],
  ['Sovereignty', ['The highest authority claimed by a state over its territory and external relations.', 'In practice, sovereignty coexists with treaties, international law, and shared institutions.', 'A sovereignty dispute asks who has the valid authority to govern a place.']]
].map(([name, traits, sourceUrl]) => ({
  name,
  traits,
  sourceUrl,
  stateTerminology: true,
  knowledgeDeck: true,
  cardKicker: 'Political geography term',
  deckName: 'Political Geography Terms'
}));

const symbologyDeck = [
  ['Peace symbol', '☮', 'A circle containing a vertical line that splits into two downward-slanting lines.', 'Designed for the British nuclear-disarmament movement in 1958, it is now widely used to represent peace, anti-war action, and non-violence.'],
  ['Yin-yang', '☯', 'A circle divided into a dark and light teardrop shape, each containing a small dot of the opposite colour.', 'In Chinese philosophy, it represents complementary forces that are interdependent and continually changing; it is not simply a symbol of good versus evil.'],
  ['Dharma wheel', '☸', 'A wheel with eight spokes.', 'In Buddhism, the wheel represents the Buddha’s teaching. Its eight spokes commonly refer to the Noble Eightfold Path, though details vary across traditions.'],
  ['Om', 'ॐ', 'A flowing Devanagari character often shown as a single sacred sign.', 'Om is a sacred sound and symbol in Hindu traditions, and is also important in Buddhism and Jainism. It can represent ultimate reality, sacred sound, or meditative focus.'],
  ['Christian cross', '✝', 'A vertical line crossed by a shorter horizontal line near the top.', 'The cross is the central symbol of Christianity, referring to Jesus’ crucifixion and, for Christians, his resurrection and saving significance.'],
  ['Star of David', '✡', 'A six-pointed star made from two overlapping triangles.', 'The Star of David is a widely recognised symbol of Jewish identity and community. It has religious, cultural, historical, and national meanings in different settings.'],
  ['Crescent and star', '☪', 'A crescent moon accompanied by a five-pointed star.', 'Often associated with Muslim communities and used on many flags, it has a long history that includes Ottoman use. It is not a universal or required symbol of Islam.'],
  ['Khanda', '☬', 'A double-edged central sword within a circular chakkar, flanked by two curved swords.', 'The Khanda is an important Sikh emblem. Its parts are commonly understood to express divine unity, spiritual and temporal responsibility, and the pursuit of justice.'],
  ['Ankh', '☥', 'A cross-like form with a loop at the top.', 'In ancient Egyptian art and religion, the ankh represents life and is often shown being offered by deities. It can also suggest enduring or eternal life.'],
  ['Hamsa', '🪬', 'A stylised open palm, often with a central eye motif.', 'The hamsa is a protective amulet used across parts of the Middle East and North Africa, including Jewish, Muslim, and other cultural traditions. Its meanings vary by community.'],
  ['Lotus', '🪷', 'A many-petalled flower opening from a central base.', 'The lotus is associated with purity, awakening, rebirth, and spiritual development in several South and East Asian traditions, especially Hinduism and Buddhism.'],
  ['Swastika', '卍', 'An upright cross with four arms bent at right angles.', 'This ancient symbol is auspicious in Hindu, Buddhist, Jain, and other traditions. A rotated version was appropriated by the Nazi regime, so it carries profoundly different and painful associations in many contexts.'],
  ['Rod of Asclepius', '⚕', 'A single serpent winding around a staff.', 'Named for the Greek figure associated with healing, this is the traditional symbol of medicine and health care. It is distinct from the two-serpent caduceus.'],
  ['Caduceus', '☤', 'Two serpents winding around a staff, often shown with wings.', 'In Greek and Roman tradition, the caduceus is linked to Hermes or Mercury and to trade, travel, and messengers. It is sometimes used for medicine in the United States, but that is historically distinct from the Rod of Asclepius.'],
  ['Scales of justice', '⚖', 'A balanced beam holding two equal pans.', 'The scales represent weighing evidence, fairness, balance, and impartial judgement. They are widely used in legal and civic contexts.'],
  ['Raised fist', '✊', 'A clenched fist held upright.', 'The raised fist is used to signal solidarity, resistance, labour organising, collective power, or protest. Its exact meaning depends strongly on movement and context.'],
  ['Hammer and sickle', '☭', 'A crossed hammer and sickle.', 'The hammer and sickle represents an alliance of industrial workers and peasants. It became closely associated with communism and the Soviet Union, and remains politically charged.'],
  ['Recycling symbol', '♻', 'Three chasing arrows arranged in a triangular loop.', 'The symbol represents recycling and the circulation of materials. On a product, it may indicate recyclability or recycled content, depending on the accompanying label and local system.'],
  ['Biohazard', '☣', 'Three curved, interlocking shapes around a central circle.', 'This warning symbol identifies materials that may pose a biological risk, such as infectious waste or laboratory specimens. It signals that special safety procedures may be needed.'],
  ['Radiation warning', '☢', 'Three dark wedge shapes around a central dot.', 'The trefoil warns of ionising radiation or radioactive material. It refers to hazards from radiation sources, not ordinary radio waves or wireless signals.'],
  ['Skull and crossbones', '☠', 'A skull above two crossed bones.', 'Traditionally associated with death and piracy, it is now widely used to warn of poison, toxic substances, or severe danger.'],
  ['Warning sign', '⚠', 'An exclamation mark inside a triangle.', 'This general warning symbol calls attention to a hazard or risk. The surrounding text or context is needed to know the specific danger.'],
  ['Accessibility symbol', '♿', 'A person using a wheelchair within a circular form.', 'This symbol marks accessible facilities, services, or parking. It is a wayfinding sign, not a complete representation of all disabilities or access needs.'],
  ['Male symbol', '♂', 'A circle with an arrow rising diagonally to the upper right.', 'Used in biology to denote male sex and in other contexts to refer to masculinity or men. Its meaning depends on whether the context is biological, social, or cultural.'],
  ['Female symbol', '♀', 'A circle with a small cross extending below it.', 'Used in biology to denote female sex and in other contexts to refer to femininity or women. Its meaning depends on whether the context is biological, social, or cultural.'],
  ['Transgender symbol', '⚧', 'A combined form incorporating elements of the male and female symbols.', 'Often used to represent transgender people and gender diversity. Communities and individuals may prefer different language and symbols for their identities.'],
  ['Infinity symbol', '∞', 'A sideways figure eight drawn as one continuous loop.', 'In mathematics, it represents an unbounded quantity or process. In everyday design, it often suggests continuity, permanence, or something without end.'],
  ['Heart symbol', '♥', 'A symmetric shape with two rounded lobes and a pointed base.', 'The heart symbol usually represents love, affection, care, or emotional connection. Its meaning is symbolic rather than anatomical.'],
  ['At sign', '@', 'A lowercase a enclosed by a looping line.', 'Originally used in commercial notation, the at sign became central to email addresses, where it separates a user name from a domain. It can also tag people online.'],
  ['Copyright', '©', 'The letter C enclosed in a circle.', 'This marks a work as protected by copyright. It identifies a claim of rights, but the exact legal status and permitted uses depend on jurisdiction and circumstances.'],
  ['Registered trademark', '®', 'The letter R enclosed in a circle.', 'This symbol indicates that a trademark has been formally registered in a relevant jurisdiction. Registration rules and protection vary between countries.'],
  ['Trademark', '™', 'The letters T and M shown together.', 'This is commonly used to claim a trademark for a brand, product, or service. Unlike the registered symbol, it does not necessarily mean formal registration has been granted.'],
  ['Paragraph mark', '¶', 'A stylised P-like mark with a curved double stem.', 'The paragraph mark identifies a paragraph, especially in legal writing, publishing, and citations. It helps readers point to a specific section of text.'],
  ['Section sign', '§', 'Two overlapping S-shaped curves.', 'The section sign identifies a numbered or labelled section of a document, especially in laws, regulations, academic writing, and citations.'],
  ['Power symbol', '⏻', 'A broken circle with a vertical line entering from the top.', 'This international symbol marks a power or standby control on electronic devices. Its exact behaviour depends on the device, so it does not always mean complete disconnection from power.'],
  ['Play symbol', '▶', 'A triangle pointing to the right.', 'In audio and video controls, this symbol means start or resume playback. It is a conventional interface sign rather than a statement about direction or approval.'],
  ['Wireless signal', '📶', 'A stack of radiating bars that grows outward or upward.', 'This icon usually indicates wireless signal strength or network availability. It does not by itself guarantee internet access, speed, or security.'],
  ['Padlock', '🔒', 'A closed shackle attached to a rectangular lock body.', 'A padlock indicates that something is locked, secured, or restricted. In browsers, it often signals an encrypted connection, but it does not by itself prove that a site is trustworthy.'],
  ['Magnifying glass', '🔍', 'A circular lens attached to a short handle.', 'The magnifying glass represents searching, examining closely, or zooming in. It is commonly used for search controls in interfaces.'],
  ['Question mark', '?', 'A curved hook above a dot.', 'The question mark indicates a question, uncertainty, or a prompt for help. Its meaning is shaped by the surrounding words and context.'],
  ['Information symbol', 'ℹ', 'A lowercase i enclosed in a circle.', 'This interface symbol signals additional information, instructions, or context. It does not necessarily indicate a warning or an action is required.'],
  ['Globe with meridians', '🌐', 'A globe marked with curved latitude and longitude lines.', 'This icon commonly represents the world, international content, language or region settings, or the web. It can carry different meanings in different interfaces.'],
  ['Hourglass', '⌛', 'Two narrow triangles joined at their tips, with sand appearing to pass between them.', 'The hourglass represents time passing, waiting, or a limited amount of time. In interfaces it can also signal that a process is loading.'],
  ['Check mark', '✓', 'A short downward stroke followed by a longer upward stroke.', 'The check mark commonly means correct, selected, completed, or approved. Its exact meaning can differ by form, culture, and interface design.']
].map(([name, symbol, description, meaning]) => ({ name, symbol, description, meaning, symbology: true, cardKicker: 'Symbol', deckName: 'Symbology' }));

const visualArtSeeds = [
  [24645, 'The Great Wave off Kanagawa', 'Hokusai', 'c. 1830–1833', 'A woodblock print from Hokusais Thirty-six Views of Mount Fuji; its dramatic wave became one of the best-known images in Japanese art.'],
  [27992, 'A Sunday on La Grande Jatte', 'Georges Seurat', '1884–1886', 'A landmark of Pointillism, built from small dots of colour that visually blend at a distance.'],
  [28560, 'The Bedroom', 'Vincent van Gogh', '1889', 'Van Gogh painted this room in Arles using expressive colour and deliberately flattened perspective.'],
  [20684, 'Paris Street; Rainy Day', 'Gustave Caillebotte', '1877', 'Caillebottes broad boulevard scene captures the modernising city of Paris and an unusually photographic sense of perspective.'],
  [64818, 'Stacks of Wheat (End of Summer)', 'Claude Monet', '1890–1891', 'One of Monets serial studies of the same motif under shifting light and seasonal conditions.'],
  [21023, 'Buddha Shakyamuni Seated in Meditation', 'Chola period artist', 'about 12th century', 'A South Indian bronze that represents the Buddha in meditation, an important example of Chola-period metalwork.'],
  [75644, 'Coronation Stone of Moctezuma Xocoyotzin', 'Mexica (Aztec) artist', 'c. 1503', 'A carved imperial monument associated with the Mexica ruler Moctezuma II and pre-Columbian ceremonial power.'],
  [102611, 'Veranda Post (Òpó Ògògá)', 'Olowe of Ise', '1910–1914', 'A celebrated Yoruba carving; its dynamic figures demonstrate Olowes influential sculptural style.'],
  [87479, 'The Assumption of the Virgin', 'El Greco', '1577–1579', 'A major early Spanish work by El Greco, combining elongated figures with dramatic spiritual movement.'],
  [16568, 'Water Lilies', 'Claude Monet', '1906', 'Part of Monets long-running water-lily series, painted from the garden he created at Giverny.'],
  [14655, 'Two Sisters (On the Terrace)', 'Pierre-Auguste Renoir', '1881', 'An Impressionist portrait that contrasts two young figures with a bright riverside setting.'],
  [80607, 'Self-Portrait', 'Vincent van Gogh', '1887', 'One of Van Goghs many self-portraits, painted during his intensely productive Paris period.'],
  [111442, 'The Childs Bath', 'Mary Cassatt', '1893', 'Cassatt uses a high viewpoint and flattened patterning influenced by Japanese prints.'],
  [61128, 'At the Moulin Rouge', 'Henri de Toulouse-Lautrec', '1892–1895', 'A striking portrayal of Paris nightlife, using unusual cropping and acidic artificial colour.'],
  [16571, 'Arrival of the Normandy Train, Gare Saint-Lazare', 'Claude Monet', '1877', 'Part of Monets series on the modern railway station, where steam and light become the subject.'],
  [111436, 'The Basket of Apples', 'Paul Cezanne', 'c. 1893', 'Cezannes deliberately unstable table and tilted objects challenge conventional perspective.'],
  [11723, 'Woman at Her Toilette', 'Berthe Morisot', '1875–1880', 'Morisots loose, luminous brushwork is central to the Impressionist treatment of domestic life.'],
  [15468, 'Saint George and the Dragon', 'Bernat Martorell', '1434–1435', 'A Gothic panel painting that depicts the legendary saints combat with elaborate detail.'],
  [90048, 'Distant View of Niagara Falls', 'Thomas Cole', '1830', 'A landscape by a founder of the Hudson River School, linking awe of nature with American identity.'],
  [14598, 'The Beach at Sainte-Adresse', 'Claude Monet', '1867', 'An early Monet that combines leisure, sea air, and sharply observed modern fashion.'],
  [80084, 'The Crucifixion', 'Francisco de Zurbarán', '1627', 'Zurbaráns spare religious image is renowned for its stark lighting and physical realism.'],
  [8991, 'Improvisation No. 30 (Cannons)', 'Vasily Kandinsky', '1913', 'An early abstract work in which colour and form carry emotional and spiritual meaning.'],
  [25865, 'The Herring Net', 'Winslow Homer', '1885', 'Homers painting honours the physical skill and danger of commercial fishing.'],
  [154235, 'The Girl by the Window', 'Edvard Munch', '1893', 'Munch uses colour and isolation to evoke psychological mood, anticipating Expressionism.'],
  [16487, 'The Bay of Marseille, Seen from LEstaque', 'Paul Cezanne', 'c. 1885', 'Cezannes structured landscape helped open the way toward twentieth-century modernism.']
];

async function loadVisualArtDeck() {
  if (visualArtDeckPromise) return visualArtDeckPromise;
  visualArtDeckPromise = Promise.all(visualArtSeeds.map(async ([id, fallbackTitle, fallbackArtist, fallbackDate, fact]) => {
    try {
      const response = await fetchWithTimeout(`https://api.artic.edu/api/v1/artworks/${id}?fields=id,title,artist_title,date_display,image_id,is_public_domain`, 8000);
      const { data } = await response.json();
      if (!data?.image_id || data.is_public_domain === false) throw new Error('Public-domain image unavailable');
      return { name: data.title || fallbackTitle, artist: data.artist_title || fallbackArtist, date: data.date_display || fallbackDate, fact, imageUrl: `https://www.artic.edu/iiif/2/${data.image_id}/full/843,/0/default.jpg`, sourceUrl: `https://www.artic.edu/artworks/${id}`, visualArt: true, cardKicker: 'Identify this artwork', deckName: 'Visual Art' };
    } catch (_) {
      return { name: fallbackTitle, artist: fallbackArtist, date: fallbackDate, fact, imageUrl: '', sourceUrl: `https://www.artic.edu/artworks/${id}`, visualArt: true, cardKicker: 'Identify this artwork', deckName: 'Visual Art' };
    }
  })).then(cards => {
    visualArtDeck = cards;
    return cards;
  });
  return visualArtDeckPromise;
}

const famousQuoteEntries = [
  ['The unexamined life is not worth living.', 'The unexamined _____ is not worth living.', 'Socrates', 'Reported in Platos Apology, during Socrates defence at his trial in Athens.'],
  ['Veni, vidi, vici.', 'Veni, vidi, _____.', 'Julius Caesar', 'Latin for “I came, I saw, I conquered”; Caesar used it after a swift victory in 47 BCE.'],
  ['To be, or not to be: that is the question.', 'To be, or not to be: that is the _____.', 'William Shakespeare', 'Hamlets famous soliloquy considers existence, suffering, and death.'],
  ['All the worlds a stage, and all the men and women merely players.', 'All the worlds a stage, and all the men and women merely _____.', 'William Shakespeare', 'From As You Like It; Jacques compares the stages of life to a performance.'],
  ['Brevity is the soul of wit.', 'Brevity is the soul of _____.', 'William Shakespeare', 'From Hamlet; Polonius says this while delivering a notably long speech.'],
  ['The lady doth protest too much, methinks.', 'The lady doth protest too much, _____.', 'William Shakespeare', 'From Hamlet; Queen Gertrude doubts the sincerity of a players exaggerated vow.'],
  ['I think, therefore I am.', 'I think, therefore I _____.', 'René Descartes', 'A foundational statement of Descartes method of doubt and his search for certain knowledge.'],
  ['Knowledge is power.', 'Knowledge is _____.', 'Francis Bacon', 'A maxim associated with Bacons argument that understanding nature expands human capability.'],
  ['If I have seen further it is by standing on the shoulders of giants.', 'If I have seen further it is by standing on the shoulders of _____.', 'Isaac Newton', 'From a 1675 letter; Newton acknowledged the work of earlier thinkers.'],
  ['Give me liberty, or give me death!', 'Give me liberty, or give me _____!', 'Patrick Henry', 'Attributed to Henrys 1775 speech urging resistance to British rule in Virginia.'],
  ['These are the times that try mens souls.', 'These are the times that try mens _____.', 'Thomas Paine', 'Opening line of The American Crisis, published during the American Revolutionary War.'],
  ['We hold these truths to be self-evident, that all men are created equal.', 'We hold these truths to be self-evident, that all men are created _____.', 'Thomas Jefferson', 'From the U.S. Declaration of Independence, drafted principally by Jefferson.'],
  ['A house divided against itself cannot stand.', 'A house divided against itself cannot _____.', 'Abraham Lincoln', 'From Lincolns 1858 speech on sectional division and slavery.'],
  ['Government of the people, by the people, for the people, shall not perish from the earth.', 'Government of the people, by the people, for the people, shall not _____ from the earth.', 'Abraham Lincoln', 'From the Gettysburg Address, delivered during the U.S. Civil War.'],
  ['Power concedes nothing without a demand.', 'Power concedes nothing without a _____.', 'Frederick Douglass', 'From Douglasss 1857 speech on the necessity of sustained struggle for reform.'],
  ['The only thing we have to fear is fear itself.', 'The only thing we have to fear is fear _____.', 'Franklin D. Roosevelt', 'From FDRs first inaugural address in 1933, during the Great Depression.'],
  ['The journey of a thousand miles begins with one step.', 'The journey of a thousand miles begins with one _____.', 'Laozi', 'A line from the Tao Te Ching, traditionally attributed to Laozi.'],
  ['In the middle of difficulty lies opportunity.', 'In the middle of difficulty lies _____.', 'Often attributed to Albert Einstein', 'A widely circulated aphorism; a reliable primary source for this exact wording has not been established.'],
  ['Not all those who wander are lost.', 'Not all those who wander are _____.', 'J. R. R. Tolkien', 'From Tolkiens poem “All that is gold does not glitter” in The Fellowship of the Ring.'],
  ['The truth is rarely pure and never simple.', 'The truth is rarely pure and never _____.', 'Oscar Wilde', 'From The Importance of Being Earnest, a comedy satirising Victorian social conventions.']
  ,['Et tu, Brute?', 'Et tu, _____?', 'William Shakespeare', 'From Julius Caesar, spoken by Caesar when he sees Brutus among his attackers.'],
  ['Cowards die many times before their deaths; the valiant never taste of death but once.', 'Cowards die many times before their deaths; the valiant never taste of death but _____.', 'William Shakespeare', 'From Julius Caesar; Caesar contrasts fearful anticipation with courage.'],
  ['Some are born great, some achieve greatness, and some have greatness thrust upon them.', 'Some are born great, some achieve greatness, and some have greatness thrust upon _____.', 'William Shakespeare', 'From Twelfth Night, in a letter meant as a practical joke.'],
  ['There is nothing either good or bad, but thinking makes it so.', 'There is nothing either good or bad, but thinking makes it _____.', 'William Shakespeare', 'From Hamlet; the prince reflects on how interpretation shapes experience.'],
  ['The plays the thing wherein Ill catch the conscience of the king.', 'The plays the thing wherein Ill catch the conscience of the _____.', 'William Shakespeare', 'From Hamlet; he plans a performance to test Claudiuss guilt.'],
  ['Whats in a name? That which we call a rose by any other name would smell as sweet.', 'Whats in a name? That which we call a rose by any other name would smell as _____.', 'William Shakespeare', 'From Romeo and Juliet; Juliet questions the importance of family names.'],
  ['O brave new world, that has such people in it!', 'O brave new world, that has such people in ____!', 'William Shakespeare', 'From The Tempest; Miranda marvels at unfamiliar people, with dramatic irony.'],
  ['Now is the winter of our discontent.', 'Now is the winter of our _____.', 'William Shakespeare', 'Opening of Richard III, describing the end of a difficult period.'],
  ['Man is born free, and everywhere he is in chains.', 'Man is born free, and everywhere he is in _____.', 'Jean-Jacques Rousseau', 'Opening line of The Social Contract, introducing Rousseaus political philosophy.'],
  ['Sapere aude! Have courage to use your own understanding!', 'Sapere aude! Have courage to use your own ____!', 'Immanuel Kant', 'Kants 1784 motto of Enlightenment: think for oneself.'],
  ['Nothing great was ever achieved without enthusiasm.', 'Nothing great was ever achieved without _____.', 'Ralph Waldo Emerson', 'From Emersons essay “Circles,” celebrating energy and aspiration.'],
  ['The price of anything is the amount of life you exchange for it.', 'The price of anything is the amount of life you _____ for it.', 'Henry David Thoreau', 'From Walden; Thoreau measures cost in time and life rather than money.'],
  ['Do I contradict myself? Very well then I contradict myself.', 'Do I contradict myself? Very well then I _____ myself.', 'Walt Whitman', 'From “Song of Myself”; Whitman embraces multiplicity rather than consistency.'],
  ['Hope is the thing with feathers.', 'Hope is the thing with _____.', 'Emily Dickinson', 'Opening of Dickinsons poem that compares hope to a singing bird.'],
  ['It was the best of times, it was the worst of times.', 'It was the best of times, it was the _____ of times.', 'Charles Dickens', 'Opening of A Tale of Two Cities, contrasting upheaval in France and England.'],
  ['It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.', 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a _____.', 'Jane Austen', 'Opening of Pride and Prejudice, satirising marriage and class expectations.'],
  ['The mind is its own place, and in itself can make a heaven of hell, a hell of heaven.', 'The mind is its own place, and in itself can make a heaven of hell, a hell of _____.', 'John Milton', 'From Paradise Lost; Satan reflects on the power of the mind.'],
  ['He who has a why to live can bear almost any how.', 'He who has a why to live can bear almost any _____.', 'Friedrich Nietzsche', 'From Twilight of the Idols; the line emphasises the sustaining force of purpose.'],
  ['The only way to get rid of a temptation is to yield to it.', 'The only way to get rid of a temptation is to yield to _____.', 'Oscar Wilde', 'From The Picture of Dorian Gray, a novel about beauty, influence, and corruption.'],
  ['Experience is merely the name men gave to their mistakes.', 'Experience is merely the name men gave to their _____.', 'Oscar Wilde', 'From The Picture of Dorian Gray, in Wildes characteristically witty style.'],
  ['If there is no struggle, there is no progress.', 'If there is no struggle, there is no _____.', 'Frederick Douglass', 'From Douglasss 1857 speech on reform and resistance.'],
  ['With malice toward none; with charity for all.', 'With malice toward none; with charity for _____.', 'Abraham Lincoln', 'From Lincolns second inaugural address near the end of the Civil War.'],
  ['The ballot is stronger than the bullet.', 'The ballot is stronger than the _____.', 'Abraham Lincoln', 'From a speech Lincoln gave in 1856, stressing political participation over violence.'],
  ['I know not what course others may take; but as for me, give me liberty or give me death!', 'I know not what course others may take; but as for me, give me liberty or give me ____!', 'Patrick Henry', 'Closing appeal of Henrys 1775 address to the Virginia Convention.'],
  ['The past is never dead. Its not even past.', 'The past is never dead. Its not even _____.', 'William Faulkner', 'From Requiem for a Nun; it captures how history remains present in life.'],
  ['We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'We are what we repeatedly do. Excellence, then, is not an act, but a _____.', 'Often attributed to Aristotle', 'This wording comes from Will Durants summary of Aristotles ethics, not a direct Aristotelian quotation.'],
  ['All animals are equal, but some animals are more equal than others.', 'All animals are equal, but some animals are more equal than _____.', 'George Orwell', 'From Animal Farm, satirising how revolutionary ideals can be corrupted by power.'],
  ['Big Brother is watching you.', 'Big Brother is watching _____.', 'George Orwell', 'From Nineteen Eighty-Four, where the phrase represents pervasive state surveillance.'],
  ['War is peace. Freedom is slavery. Ignorance is strength.', 'War is peace. Freedom is slavery. Ignorance is _____.', 'George Orwell', 'From Nineteen Eighty-Four; the Partys slogans illustrate totalitarian doublethink.'],
  ['The secret of getting ahead is getting started.', 'The secret of getting ahead is getting _____.', 'Often attributed to Mark Twain', 'A widely circulated saying often attributed to Twain, though its original source is uncertain.']
];

const quoteEraBySpeaker = {
  'Socrates': 'pre-1600s', 'Julius Caesar': 'pre-1600s', 'William Shakespeare': 'pre-1600s', 'Laozi': 'pre-1600s', 'Often attributed to Aristotle': 'pre-1600s',
  'René Descartes': '1600s', 'Francis Bacon': '1600s', 'Isaac Newton': '1600s', 'John Milton': '1600s',
  'Patrick Henry': '1700s', 'Thomas Paine': '1700s', 'Thomas Jefferson': '1700s', 'Jean-Jacques Rousseau': '1700s', 'Immanuel Kant': '1700s',
  'Abraham Lincoln': '1800s', 'Frederick Douglass': '1800s', 'Oscar Wilde': '1800s', 'Ralph Waldo Emerson': '1800s', 'Henry David Thoreau': '1800s', 'Walt Whitman': '1800s', 'Emily Dickinson': '1800s', 'Charles Dickens': '1800s', 'Friedrich Nietzsche': '1800s', 'Often attributed to Mark Twain': '1800s',
  'Franklin D. Roosevelt': '1900s', 'Albert Einstein': '1900s', 'J. R. R. Tolkien': '1900s', 'William Faulkner': '1900s', 'George Orwell': '1900s'
};

const contemporaryQuoteEntries = [
  ['2000s', 'Stay hungry. Stay foolish.', 'Steve Jobs', 'Closing advice from Jobs’s 2005 Stanford commencement address.'],
  ['2000s', 'The single story creates stereotypes.', 'Chimamanda Ngozi Adichie', 'From Adichie’s 2009 TED Talk about the danger of reducing people and places to one narrative.'],
  ['2000s', 'It is impossible to live without failing at something.', 'J. K. Rowling', 'From Rowling’s 2008 Harvard commencement address about failure and imagination.'],
  ['2000s', 'One child, one teacher, one book, one pen can change the world.', 'Malala Yousafzai', 'From Yousafzai’s 2013 address to the United Nations on education.'],
  ['2000s', 'I want you to act as if the house was on fire, because it is.', 'Greta Thunberg', 'From Thunberg’s 2019 World Economic Forum address about the climate crisis.', 'act as if'],
  ['2000s', 'There is always light, if only we are brave enough to see it.', 'Amanda Gorman', 'From Gorman’s 2021 inaugural poem, The Hill We Climb.'],
  ['2000s', 'Another world is not only possible, she is on her way.', 'Arundhati Roy', 'From Roy’s 2003 World Social Forum address about political possibility.'],
  ['2000s', 'The most obvious, important realities are often the ones that are hardest to see and talk about.', 'David Foster Wallace', 'From Wallace’s 2005 Kenyon College commencement address.'],
  ['2000s', 'When they go low, we go high.', 'Michelle Obama', 'From Obama’s 2016 Democratic National Convention speech.'],
  ['2000s', 'Each of us is more than the worst thing we have ever done.', 'Bryan Stevenson', 'A central idea in Stevenson’s 2014 memoir and advocacy for humane justice.'],
  ['2000s', 'Women belong in all places where decisions are being made.', 'Ruth Bader Ginsburg', 'A statement Ginsburg made in 2009 about women’s participation in public decision-making.'],
  ['2000s', 'We live in capitalism. Its power seems inescapable. So did the divine right of kings.', 'Ursula K. Le Guin', 'From Le Guin’s 2014 National Book Awards speech.'],
  ['2000s', 'The moment we choose to love we begin to move against domination.', 'bell hooks', 'From hooks’s 2000 book All About Love.'],
  ['2000s', 'If there is a book that you want to read, but it has not been written yet, then you must write it.', 'Toni Morrison', 'A 2004 statement about reading, writing, and making the work one needs.'],
  ['2000s', 'A word after a word after a word is power.', 'Margaret Atwood', 'From Atwood’s 2018 poem Spelling.'],
  ['2000s', 'What you do makes a difference, and you have to decide what kind of difference you want to make.', 'Jane Goodall', 'From Goodall’s early-2000s environmental advocacy.'],
  ['2000s', 'Climate change is the defining issue of our time.', 'António Guterres', 'From Guterres’s 2018 climate-address language at the United Nations.'],
  ['2000s', 'No one is saved alone.', 'Pope Francis', 'From Pope Francis’s 2020 Urbi et Orbi address during the COVID-19 pandemic.'],
  ['2000s', 'They are us.', 'Jacinda Ardern', 'Ardern’s 2019 response to the Christchurch mosque attacks, stressing solidarity with Muslim communities.'],
  ['2000s', 'I need ammunition, not a ride.', 'Volodymyr Zelenskyy', 'A widely reported 2022 response attributed to Ukraine’s president after Russia’s full-scale invasion.']
];

const quoteClozeStopWords = new Set(['about', 'after', 'again', 'almost', 'among', 'another', 'because', 'before', 'being', 'between', 'could', 'every', 'first', 'from', 'have', 'into', 'itself', 'little', 'more', 'never', 'only', 'other', 'rather', 'should', 'their', 'there', 'these', 'those', 'through', 'under', 'until', 'very', 'what', 'when', 'which', 'while', 'with', 'would']);

function quotePrompt(quote, preferredAnswer = '') {
  const terms = quote.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ’'-]*/g) || [];
  const candidates = terms.filter(term => term.length >= 6 && !quoteClozeStopWords.has(term.toLowerCase()));
  const answer = (preferredAnswer && quote.includes(preferredAnswer) ? preferredAnswer : '') || candidates.sort((first, second) => second.length - first.length)[0] || terms.at(-1) || '';
  return answer ? quote.replace(answer, '_____') : quote;
}

const supplementalQuoteEntries = [
  ['pre-1600s', 'No man ever steps in the same river twice.', 'Heraclitus', 'A fragment associated with Heraclitus’s philosophy of constant change.', 'same river'],
  ['pre-1600s', 'Man is the measure of all things.', 'Protagoras', 'From Protagoras’s relativist account of human judgment.', 'measure'],
  ['pre-1600s', 'No act of kindness, no matter how small, is ever wasted.', 'Aesop', 'A moral from Aesop’s fable The Lion and the Mouse.', 'wasted'],
  ['pre-1600s', 'The superior man is modest in speech, but exceeds in his actions.', 'Confucius', 'From the Analects on character and conduct.', 'exceeds'],
  ['pre-1600s', 'Knowing others is intelligence; knowing yourself is true wisdom.', 'Laozi', 'From the Tao Te Ching, contrasting outward knowledge with self-knowledge.', 'true wisdom'],
  ['pre-1600s', 'No one is free who is not master of himself.', 'Epictetus', 'From Epictetus’s Stoic teaching on self-command.', 'master'],
  ['pre-1600s', 'We suffer more often in imagination than in reality.', 'Seneca', 'From Seneca’s Letters, on anticipatory anxiety.', 'imagination'],
  ['pre-1600s', 'Fortune favours the bold.', 'Virgil', 'A concise translation of a line in Virgil’s Aeneid.', 'bold'],
  ['pre-1600s', 'Carpe diem, quam minimum credula postero.', 'Horace', 'Horace’s Latin counsel to seize today and trust tomorrow as little as possible.', 'postero'],
  ['pre-1600s', 'There is nothing new under the sun.', 'Ecclesiastes', 'From Ecclesiastes, reflecting on repetition in human affairs.', 'under the sun'],
  ['pre-1600s', 'The die is cast.', 'Julius Caesar', 'A traditional English rendering of Caesar’s words when crossing the Rubicon.', 'cast'],
  ['pre-1600s', 'He who has a why to live can bear almost any how.', 'Friedrich Nietzsche', 'Often rendered from Nietzsche’s Twilight of the Idols; it links purpose to endurance.', 'why'],
  ['pre-1600s', 'The wound is the place where the Light enters you.', 'Rumi', 'A modern English rendering associated with Rumi’s poetry about suffering and transformation.', 'Light'],
  ['pre-1600s', 'Travel and change of place impart new vigour to the mind.', 'Seneca', 'From Seneca’s Letters on restlessness and the mind.', 'vigour'],
  ['pre-1600s', 'The journey is the reward.', 'Taoist proverb', 'A compact proverb used to stress the value of the process itself.', 'reward'],
  ['pre-1600s', 'The beginning is the most important part of the work.', 'Plato', 'From Plato’s Republic, on the importance of formation and education.', 'beginning'],
  ['pre-1600s', 'The unexamined life is not worth living.', 'Socrates', 'Reported in Plato’s Apology during Socrates’s defence at his trial.', 'unexamined'],
  ['pre-1600s', 'It is better to be feared than loved, if you cannot be both.', 'Niccolò Machiavelli', 'From The Prince, on political security and affection.', 'feared'],
  ['pre-1600s', 'The hottest places in hell are reserved for those who remain neutral in times of moral crisis.', 'Often attributed to Dante', 'A popular saying often linked to Dante, though not found in this exact form in The Divine Comedy.', 'neutral'],
  ['pre-1600s', 'All that is gold does not glitter.', 'J. R. R. Tolkien', 'From Tolkien’s 1954 poem about Aragorn; included here because it evokes an older proverb.', 'glitter'],
  ['pre-1600s', 'The pen is the tongue of the mind.', 'Horace', 'A maxim associated with Horace on writing and thought.', 'tongue'],
  ['pre-1600s', 'To know what you know and what you do not know, that is true knowledge.', 'Confucius', 'A teaching from the Analects about intellectual humility.', 'true knowledge'],
  ['pre-1600s', 'The smallest feline is a masterpiece.', 'Leonardo da Vinci', 'A short observation attributed to Leonardo about the elegance of cats.', 'masterpiece'],
  ['pre-1600s', 'No legacy is so rich as honesty.', 'William Shakespeare', 'From All’s Well That Ends Well, on integrity and inheritance.', 'legacy'],

  ['1600s', 'The life of man, solitary, poor, nasty, brutish, and short.', 'Thomas Hobbes', 'From Leviathan (1651), describing life without a common political authority.', 'brutish'],
  ['1600s', 'All mankind’s troubles are caused by one single thing: inability to sit quietly in a room.', 'Blaise Pascal', 'From Pascal’s Pensées, on distraction and restlessness.', 'sit quietly'],
  ['1600s', 'Liberty consists in doing what one desires.', 'Baruch Spinoza', 'A formulation associated with Spinoza’s political philosophy and human freedom.', 'consists'],
  ['1600s', 'Truth is the daughter of time, not of authority.', 'Francis Bacon', 'A maxim associated with Bacon’s challenge to received authority.', 'authority'],
  ['1600s', 'A man is but the product of his thoughts. What he thinks, he becomes.', 'Often attributed to the Buddha', 'A widely circulated modern wording inspired by Buddhist thought; not a reliable literal translation.', 'product'],
  ['1600s', 'Better to reign in Hell than serve in Heaven.', 'John Milton', 'From Paradise Lost (1667), spoken by Satan after his defeat.', 'reign'],
  ['1600s', 'Nature to be commanded must be obeyed.', 'Francis Bacon', 'From Bacon’s scientific writings on learning from nature rather than imposing wishes upon it.', 'commanded'],
  ['1600s', 'Leisure is the mother of philosophy.', 'Thomas Hobbes', 'A maxim associated with Hobbes’s account of curiosity and reflection.', 'Leisure'],
  ['1600s', 'We are more concerned about the return of misery than the remembrance of happiness.', 'François de La Rochefoucauld', 'From La Rochefoucauld’s Maxims on self-interest and human psychology.', 'remembrance'],
  ['1600s', 'The heart has its reasons which reason knows nothing of.', 'Blaise Pascal', 'From Pascal’s Pensées, distinguishing forms of understanding.', 'reasons'],
  ['1900s', 'I am because we are; and since we are, therefore I am.', 'John S. Mbiti', 'From Mbiti’s African Religions and Philosophy (1969), often cited in discussions of ubuntu.', 'because we are'],
  ['1600s', 'No man is an island, entire of itself.', 'John Donne', 'From Donne’s Meditation XVII (1624), on shared humanity.', 'island'],
  ['1600s', 'The mind is its own place, and in itself can make a heaven of hell.', 'John Milton', 'From Paradise Lost, on the mind’s power to shape experience.', 'heaven of hell'],
  ['1600s', 'I have not failed. I have found ten thousand ways that will not work.', 'Often attributed to Thomas Edison', 'A popular saying associated with Edison, though the exact wording is not reliably sourced.', 'ten thousand'],
  ['1600s', 'The remedy for ignorance is inquiry.', 'Thomas Browne', 'A maxim associated with Browne’s learned curiosity and skepticism.', 'inquiry'],
  ['1600s', 'A little learning is a dangerous thing.', 'Alexander Pope', 'Pope’s warning, first published in 1709, against shallow knowledge.', 'dangerous'],
  ['1600s', 'To be great is to be misunderstood.', 'Ralph Waldo Emerson', 'From Emerson’s 1841 essay Self-Reliance; included as a later echo of individualist thought.', 'misunderstood'],
  ['1600s', 'Words are the shadows of actions.', 'Demosthenes', 'An ancient maxim, preserved in later collections, contrasting speech and deeds.', 'shadows'],
  ['1600s', 'The cure for boredom is curiosity. There is no cure for curiosity.', 'Dorothy Parker', 'A twentieth-century aphorism about persistent curiosity.', 'curiosity'],
  ['1600s', 'If you would be loved, love, and be loveable.', 'Benjamin Franklin', 'From Poor Richard’s Almanack; published in the eighteenth century.', 'loveable'],
  ['1600s', 'We are all apprentices in a craft where no one ever becomes a master.', 'Ernest Hemingway', 'A twentieth-century observation about lifelong artistic learning.', 'apprentices'],
  ['1600s', 'The map is not the territory.', 'Alfred Korzybski', 'A twentieth-century maxim warning that descriptions are not the things described.', 'territory'],
  ['1600s', 'The only way to get rid of a temptation is to yield to it.', 'Oscar Wilde', 'From The Picture of Dorian Gray (1890), a paradoxical epigram about indulgence.', 'temptation'],
  ['1600s', 'A thing of beauty is a joy for ever.', 'John Keats', 'From Endymion (1818), on enduring aesthetic pleasure.', 'for ever'],
  ['1600s', 'A fool thinks himself to be wise, but a wise man knows himself to be a fool.', 'William Shakespeare', 'From As You Like It; included for comparison with later seventeenth-century thought.', 'fool'],
  ['1600s', 'All our knowledge begins with the senses, proceeds then to the understanding, and ends with reason.', 'Immanuel Kant', 'From Critique of Pure Reason (1781), on the sources of knowledge.', 'proceeds'],

  ['1700s', 'To err is human; to forgive, divine.', 'Alexander Pope', 'From Pope’s An Essay on Criticism (1711).', 'divine'],
  ['1700s', 'No man but a blockhead ever wrote, except for money.', 'Samuel Johnson', 'Johnson’s candid remark to Boswell about writing for payment.', 'blockhead'],
  ['1700s', 'The price of liberty is eternal vigilance.', 'Often attributed to Thomas Jefferson', 'A maxim often attributed to Jefferson, though the exact provenance is disputed.', 'eternal vigilance'],
  ['1700s', 'I do not wish women to have power over men; but over themselves.', 'Mary Wollstonecraft', 'From A Vindication of the Rights of Woman (1792).', 'themselves'],
  ['1700s', 'Man is born free, and everywhere he is in chains.', 'Jean-Jacques Rousseau', 'The opening of The Social Contract (1762).', 'chains'],
  ['1700s', 'Dare to know. Have courage to use your own understanding.', 'Immanuel Kant', 'Kant’s 1784 definition of Enlightenment, translating Sapere aude.', 'understanding'],
  ['1700s', 'The most certain test by which we judge whether a country is really free is the amount of security enjoyed by minorities.', 'Lord Acton', 'A nineteenth-century principle of liberty and minority protection.', 'minorities'],
  ['1700s', 'The road to hell is paved with good intentions.', 'Samuel Johnson', 'A later familiar form of Johnson’s moral warning.', 'intentions'],
  ['1700s', 'A little rebellion now and then is a good thing.', 'Thomas Jefferson', 'From Jefferson’s 1787 letter to James Madison about political unrest.', 'rebellion'],
  ['1700s', 'The mind is furnished with ideas by experience alone.', 'John Locke', 'From Locke’s An Essay Concerning Human Understanding (1690).', 'experience'],
  ['1700s', 'Reason is, and ought only to be, the slave of the passions.', 'David Hume', 'From Hume’s A Treatise of Human Nature (1739–40).', 'slave'],
  ['1700s', 'No society can surely be flourishing and happy, of which the far greater part are poor and miserable.', 'Adam Smith', 'From The Wealth of Nations (1776), on prosperity and poverty.', 'flourishing'],
  ['1700s', 'The beginning of wisdom is the definition of terms.', 'Often attributed to Socrates', 'A common maxim on conceptual clarity, often linked to Socratic method but not securely sourced.', 'definition'],
  ['1700s', 'I have always imagined that Paradise will be a kind of library.', 'Jorge Luis Borges', 'A twentieth-century remark about reading and imagined paradise.', 'library'],
  ['1700s', 'The best government is a benevolent tyranny tempered by an occasional assassination.', 'Voltaire', 'Voltaire’s provocative satire of political power.', 'benevolent tyranny'],
  ['1700s', 'The more laws, the less justice.', 'Cicero', 'An ancient maxim frequently invoked in Enlightenment criticism of overregulation.', 'less justice'],
  ['1700s', 'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner.', 'Adam Smith', 'From The Wealth of Nations on self-interest and exchange.', 'benevolence'],
  ['1700s', 'Whatever is, is right.', 'Alexander Pope', 'From An Essay on Man (1733–34), a line often debated for its apparent optimism.', 'Whatever'],
  ['1700s', 'The people never give up their liberties but under some delusion.', 'Edmund Burke', 'From Burke’s political writings on public fear and liberty.', 'delusion'],
  ['1700s', 'A woman must not accept; she must challenge.', 'Margaret Fuller', 'A nineteenth-century statement about women’s agency.', 'challenge'],
  ['1700s', 'He who opens a school door closes a prison.', 'Victor Hugo', 'A nineteenth-century maxim about education and social life.', 'prison'],
  ['1700s', 'Judge a man by his questions rather than by his answers.', 'Voltaire', 'A maxim associated with Voltaire’s advocacy of inquiry.', 'questions'],
  ['1700s', 'Common sense is not so common.', 'Voltaire', 'A short aphorism associated with Voltaire’s skeptical wit.', 'common sense'],
  ['1700s', 'The larger the island of knowledge, the longer the shoreline of wonder.', 'Ralph W. Sockman', 'A twentieth-century metaphor about learning and uncertainty.', 'shoreline'],

  ['1800s', 'Beauty is truth, truth beauty.', 'John Keats', 'The closing claim of Keats’s Ode on a Grecian Urn (1819).', 'truth beauty'],
  ['1800s', 'The child is father of the man.', 'William Wordsworth', 'From Wordsworth’s poem My Heart Leaps Up (1802).', 'father'],
  ['1800s', 'Poets are the unacknowledged legislators of the world.', 'Percy Bysshe Shelley', 'From Shelley’s A Defence of Poetry (1821).', 'unacknowledged'],
  ['1800s', 'How do I love thee? Let me count the ways.', 'Elizabeth Barrett Browning', 'Opening of Browning’s Sonnet 43, published in 1850.', 'count the ways'],
  ['1800s', 'Nothing is so painful to the human mind as a great and sudden change.', 'Mary Shelley', 'From Frankenstein (1818), on emotional shock.', 'sudden change'],
  ['1800s', 'The great object of life is sensation—to feel that we exist.', 'Lord Byron', 'From Byron’s letters on intensity and experience.', 'sensation'],
  ['1800s', 'Life can only be understood backwards; but it must be lived forwards.', 'Søren Kierkegaard', 'From Kierkegaard’s journals, on reflection and action.', 'backwards'],
  ['1800s', 'The philosophers have only interpreted the world; the point, however, is to change it.', 'Karl Marx', 'From Marx’s Theses on Feuerbach (1845).', 'change it'],
  ['1800s', 'The mystery of human existence lies not in just staying alive, but in finding something to live for.', 'Fyodor Dostoevsky', 'A line associated with Dostoevsky’s reflections on purpose and endurance.', 'mystery'],
  ['1800s', 'Everyone thinks of changing the world, but no one thinks of changing himself.', 'Leo Tolstoy', 'A maxim associated with Tolstoy’s moral thought.', 'himself'],
  ['1800s', 'A bird does not sing because it has an answer; it sings because it has a song.', 'Maya Angelou', 'A twentieth-century image of expression and purpose.', 'song'],
  ['1800s', 'The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt', 'A twentieth-century statement on imagination and aspiration.', 'beauty'],
  ['1800s', 'The only person you are destined to become is the person you decide to be.', 'Ralph Waldo Emerson', 'From Emerson’s Self-Reliance (1841), on agency and character.', 'destined'],
  ['1800s', 'The soul becomes dyed with the colour of its thoughts.', 'Marcus Aurelius', 'A classical Stoic observation preserved in Meditations.', 'dyed'],
  ['1800s', 'The best way to find yourself is to lose yourself in the service of others.', 'Mahatma Gandhi', 'A twentieth-century maxim associated with Gandhi’s ethic of service.', 'service'],
  ['1800s', 'The world breaks everyone, and afterward many are strong at the broken places.', 'Ernest Hemingway', 'From A Farewell to Arms (1929), on injury and endurance.', 'broken places'],
  ['1800s', 'There is no greater agony than bearing an untold story inside you.', 'Maya Angelou', 'From Angelou’s I Know Why the Caged Bird Sings (1969).', 'untold story']
];

const quoteEraCorrections = new Map([
  ['He who has a why to live can bear almost any how.', '1800s'], ['All that is gold does not glitter.', '1900s'],
  ['A man is but the product of his thoughts. What he thinks, he becomes.', 'pre-1600s'], ['I have not failed. I have found ten thousand ways that will not work.', '1800s'],
  ['A little learning is a dangerous thing.', '1700s'], ['To be great is to be misunderstood.', '1800s'], ['Words are the shadows of actions.', 'pre-1600s'],
  ['The cure for boredom is curiosity. There is no cure for curiosity.', '1900s'], ['If you would be loved, love, and be loveable.', '1700s'],
  ['We are all apprentices in a craft where no one ever becomes a master.', '1900s'], ['The map is not the territory.', '1900s'],
  ['The only way to get rid of a temptation is to yield to it.', '1800s'], ['A thing of beauty is a joy for ever.', '1800s'],
  ['The longer we contemplate our misfortunes, the greater is their power to harm us.', '1700s'], ['A man is never more truthful than when he acknowledges himself a liar.', '1800s'],
  ['The secret of being a bore is to tell everything.', '1700s'], ['God is a circle whose centre is everywhere and circumference nowhere.', 'pre-1600s'],
  ['A person is a person through other persons.', '1900s'],
  ['All our knowledge begins with the senses, proceeds then to the understanding, and ends with reason.', '1700s'], ['The most certain test by which we judge whether a country is really free is the amount of security enjoyed by minorities.', '1800s'],
  ['I have always imagined that Paradise will be a kind of library.', '1900s'], ['The more laws, the less justice.', 'pre-1600s'],
  ['A woman must not accept; she must challenge.', '1800s'], ['He who opens a school door closes a prison.', '1800s'],
  ['The larger the island of knowledge, the longer the shoreline of wonder.', '1900s'], ['A bird does not sing because it has an answer; it sings because it has a song.', '1900s'],
  ['The future belongs to those who believe in the beauty of their dreams.', '1900s'], ['The soul becomes dyed with the colour of its thoughts.', 'pre-1600s'],
  ['The best way to find yourself is to lose yourself in the service of others.', '1900s'], ['The world breaks everyone, and afterward many are strong at the broken places.', '1900s'],
  ['There is no greater agony than bearing an untold story inside you.', '1900s'], ['I know of no method to secure the repeal of bad or obnoxious laws so effective as their stringent execution.', '1800s']
]);

const eraCompletionQuoteEntries = [
  ['pre-1600s', 'The mind is not a vessel to be filled but a fire to be kindled.', 'Plutarch', 'A translation of Plutarch’s teaching on education and intellectual awakening.', 'fire'],
  ['pre-1600s', 'Do not spoil what you have by desiring what you have not.', 'Epicurus', 'From Epicurean teaching on contentment and desire.', 'spoil'],
  ['pre-1600s', 'The past resembles the future more than one drop of water resembles another.', 'Ibn Khaldun', 'From Ibn Khaldun’s Muqaddimah on recurring historical patterns.', 'resembles'],
  ['pre-1600s', 'The world is divided into men who have wit and no religion and men who have religion and no wit.', 'Avicenna', 'A saying attributed to the medieval philosopher Avicenna; its provenance is uncertain.', 'religion'],
  ['pre-1600s', 'Teach thy tongue to say, I do not know, and thou shalt progress.', 'Maimonides', 'A maxim associated with Maimonides on intellectual humility.', 'progress'],

  ['1600s', 'Where there is no law, there is no freedom.', 'John Locke', 'From Locke’s Two Treatises of Government (1690).', 'freedom'],
  ['1600s', 'If I have seen further it is by standing on the shoulders of giants.', 'Isaac Newton', 'From Newton’s 1675 letter to Robert Hooke.', 'shoulders of giants'],
  ['1600s', 'All things excellent are as difficult as they are rare.', 'Baruch Spinoza', 'The closing line of Spinoza’s Ethics (1677).', 'rare'],
  ['1600s', 'We all have strength enough to bear the misfortunes of others.', 'François de La Rochefoucauld', 'From La Rochefoucauld’s Maxims (1665).', 'misfortunes'],
  ['1600s', 'Living well is the best revenge.', 'George Herbert', 'From Herbert’s Jacula Prudentum (1651).', 'revenge'],
  ['1600s', 'The best of men are but men at best.', 'John Aubrey', 'A seventeenth-century observation recorded by Aubrey.', 'at best'],
  ['1600s', 'A wise man gets more use from his enemies than a fool from his friends.', 'Baltasar Gracián', 'From Gracián’s The Art of Worldly Wisdom (1647).', 'enemies'],
  ['1600s', 'The longer we contemplate our misfortunes, the greater is their power to harm us.', 'Voltaire', 'A later maxim of Voltaire; this wording should be read as a paraphrase.', 'contemplate'],
  ['1600s', 'One is not born, but rather becomes, a woman.', 'Simone de Beauvoir', 'From The Second Sex (1949), on gender and social formation.', 'becomes'],
  ['1600s', 'A man is never more truthful than when he acknowledges himself a liar.', 'Mark Twain', 'A nineteenth-century aphorism on self-knowledge.', 'truthful'],
  ['1600s', 'The secret of being a bore is to tell everything.', 'Voltaire', 'A maxim attributed to Voltaire; its exact wording is uncertain.', 'bore'],
  ['1600s', 'God is a circle whose centre is everywhere and circumference nowhere.', 'Nicolas of Cusa', 'A fifteenth-century theological metaphor, later repeated by other writers.', 'circumference'],
  ['1600s', 'The reading of all good books is like a conversation with the finest minds of past centuries.', 'René Descartes', 'From Descartes’s Discourse on the Method (1637).', 'finest minds'],
  ['1600s', 'To conquer without peril is to triumph without glory.', 'Pierre Corneille', 'From Corneille’s play Le Cid (1637).', 'without glory'],
  ['1600s', 'Foolish men you accuse women without reason, not seeing you are the cause of the very thing you blame.', 'Sor Juana Inés de la Cruz', 'From Sor Juana’s 1689 poem Hombres necios que acusáis.', 'without reason'],
  ['1600s', 'Each moment of a happy lover’s hour is worth an age of dull and common life.', 'Aphra Behn', 'From Behn’s play The Rover (1677).', 'dull and common'],
  ['1600s', 'A good conscience is a continual Christmas.', 'Robert Burton', 'From Burton’s The Anatomy of Melancholy (1621).', 'continual Christmas'],
  ['1600s', 'Beware the fury of a patient man.', 'John Dryden', 'From Dryden’s Absalom and Achitophel (1681).', 'patient man'],
  ['1600s', 'They that love beyond the world cannot be separated by it.', 'William Penn', 'From Penn’s Fruits of Solitude (1693).', 'beyond the world'],
  ['1600s', 'The more we know, the more we discover our ignorance.', 'Pierre Bayle', 'A maxim associated with Bayle’s skeptical Enlightenment precursor writing.', 'our ignorance'],

  ['1700s', 'If the doors of perception were cleansed every thing would appear to man as it is, infinite.', 'William Blake', 'From Blake’s The Marriage of Heaven and Hell (c. 1790).', 'cleansed'],
  ['1700s', 'The best laid schemes of mice and men go oft awry.', 'Robert Burns', 'From Burns’s poem To a Mouse (1785).', 'awry'],
  ['1700s', 'Woman is born free and remains equal to man in rights.', 'Olympe de Gouges', 'From the Declaration of the Rights of Woman and of the Female Citizen (1791).', 'equal'],
  ['1700s', 'I know of no method to secure the repeal of bad or obnoxious laws so effective as their stringent execution.', 'Ulysses S. Grant', 'A nineteenth-century observation about enforcement and reform.', 'stringent'],
  ['1700s', 'Well done is better than well said.', 'Benjamin Franklin', 'From Franklin’s Poor Richard’s Almanack (1737).', 'Well done'],
  ['1700s', 'Useless laws weaken the necessary laws.', 'Montesquieu', 'From Montesquieu’s The Spirit of Laws (1748).', 'weaken'],
  ['1700s', 'Clear your mind of cant.', 'Samuel Johnson', 'Johnson’s terse advice against empty conventional language.', 'cant'],
  ['1700s', 'The world is my country, all mankind are my brethren, and to do good is my religion.', 'Thomas Paine', 'From Paine’s The Rights of Man (1791–92).', 'my brethren'],

  ['1900s', 'Not everything that is faced can be changed, but nothing can be changed until it is faced.', 'James Baldwin', 'From Baldwin’s 1962 essay collection Nobody Knows My Name.', 'faced'],
  ['1900s', 'The time is always right to do what is right.', 'Martin Luther King Jr.', 'A maxim from King’s civil-rights speeches.', 'always right'],
  ['1900s', 'Your silence will not protect you.', 'Audre Lorde', 'From Lorde’s 1977 speech The Transformation of Silence into Language and Action.', 'silence'],
  ['1900s', 'A woman must have money and a room of her own if she is to write fiction.', 'Virginia Woolf', 'From Woolf’s A Room of One’s Own (1929).', 'room of her own'],
  ['1900s', 'In the midst of winter, I found there was, within me, an invincible summer.', 'Albert Camus', 'A line from Camus’s 1954 essay Return to Tipasa.', 'invincible'],
  ['1900s', 'We are what we pretend to be, so we must be careful about what we pretend to be.', 'Kurt Vonnegut', 'From Vonnegut’s Mother Night (1961).', 'pretend'],
  ['1900s', 'The future is already here — it is just not very evenly distributed.', 'William Gibson', 'Gibson’s 1993 observation about technological change.', 'evenly distributed'],
  ['1900s', 'Somewhere, something incredible is waiting to be known.', 'Carl Sagan', 'A widely circulated line associated with Sagan’s writing on discovery.', 'incredible'],
  ['1900s', 'The first principle is that you must not fool yourself — and you are the easiest person to fool.', 'Richard Feynman', 'From Feynman’s 1974 Caltech commencement address.', 'easiest person'],
  ['1900s', 'The function of freedom is to free someone else.', 'Toni Morrison', 'From Morrison’s 1993 Nobel lecture.', 'function'],
  ['1900s', 'In spite of everything, I still believe that people are really good at heart.', 'Anne Frank', 'From Anne Frank’s diary, written in 1944.', 'in spite of'],
  ['1900s', 'The personal is political.', 'Carol Hanisch', 'The title of Hanisch’s 1969 essay on feminist politics.', 'personal'],
  ['1900s', 'Never doubt that a small group of thoughtful, committed citizens can change the world.', 'Margaret Mead', 'A widely cited maxim associated with Mead’s civic outlook.', 'committed'],
  ['1900s', 'The medium is the message.', 'Marshall McLuhan', 'The central proposition of McLuhan’s 1964 book Understanding Media.', 'medium'],
  ['1900s', 'Power is not an institution, and not a structure; neither is it a certain strength we are endowed with.', 'Michel Foucault', 'From Foucault’s The History of Sexuality, Volume 1 (1976).', 'institution'],

  ['2000s', 'Change will not come if we wait for some other person or some other time.', 'Barack Obama', 'From Obama’s 2008 speech after the New Hampshire primary.', 'some other person'],
  ['2000s', 'Privacy is a fundamental human right.', 'Tim Cook', 'Cook’s 2014 statement on privacy and technology.', 'fundamental'],
  ['2000s', 'The web does not just connect machines, it connects people.', 'Tim Berners-Lee', 'A widely cited early-2000s statement of the Web’s social purpose.', 'connects people'],
  ['2000s', 'The climate crisis is both the greatest threat and the greatest opportunity facing our generation.', 'Al Gore', 'A 2000s formulation from Gore’s climate advocacy.', 'opportunity'],
  ['2000s', 'If you are neutral in situations of injustice, you have chosen the side of the oppressor.', 'Desmond Tutu', 'A statement Tutu used in 2000s human-rights advocacy.', 'neutral'],
  ['2000s', 'The Internet is the first thing humanity has built that humanity does not understand.', 'Eric Schmidt', 'A 2011 reflection on the scale and unpredictability of the Internet.', 'does not understand'],
  ['2000s', 'The Internet is becoming the town square for the global village of tomorrow.', 'Bill Gates', 'A 2013 observation on the Internet’s civic role.', 'town square'],
  ['2000s', 'The biggest risk is not taking any risk.', 'Mark Zuckerberg', 'A 2011 statement about innovation and change.', 'not taking any risk'],
  ['2000s', 'Education is the most powerful weapon which you can use to change the world.', 'Nelson Mandela', 'From Mandela’s 2003 address at the launch of Mindset Network.', 'powerful weapon'],
  ['2000s', 'The future is not something we enter. The future is something we create.', 'Leonard I. Sweet', 'A maxim used in early twenty-first-century discussions of agency and change.', 'create']
];

function capCardsPerSpeaker(cards, maximum = 2) {
  const counts = new Map();
  return cards.filter(card => {
    const count = counts.get(card.speaker) || 0;
    if (count >= maximum) return false;
    counts.set(card.speaker, count + 1);
    return true;
  });
}

function quoteCard(era, quote, speaker, context, cloze = '') {
  return { name: quotePrompt(quote, cloze), quote, speaker, context, era: quoteEraCorrections.get(quote) || era, famousQuote: true, cardKicker: 'Complete the quote', deckName: 'Famous Quotes' };
}

function limitQuoteCardsPerEra(cards, maximum = 30) {
  const counts = new Map();
  return cards.filter(card => {
    const count = counts.get(card.era) || 0;
    if (count >= maximum) return false;
    counts.set(card.era, count + 1);
    return true;
  });
}

const famousQuotesDeck = limitQuoteCardsPerEra(capCardsPerSpeaker([
  ...famousQuoteEntries.map(([quote, prompt, speaker, context]) => quoteCard(quoteEraBySpeaker[speaker] || '1900s', quote, speaker, context)),
  ...contemporaryQuoteEntries.map(([era, quote, speaker, context, cloze]) => quoteCard(era, quote, speaker, context, cloze)),
  ...supplementalQuoteEntries.map(([era, quote, speaker, context, cloze]) => quoteCard(era, quote, speaker, context, cloze)),
  ...eraCompletionQuoteEntries.map(([era, quote, speaker, context, cloze]) => quoteCard(era, quote, speaker, context, cloze))
]));

const classicLiteratureCoverIds = {
  'Epic of Gilgamesh': 107543,
  'The Odyssey': 12474938,
  'The Iliad': 12621988,
  'The Aeneid': 6715695,
  'The Tale of Genji': 313084,
  'The Shahnameh': 7716410,
  'The Divine Comedy': 120732,
  'The Decameron': 2980638,
  'The Canterbury Tales': 5767180,
  'The Prince': 12726168,
  'Don Quixote': 11510587,
  'Paradise Lost': 5992814,
  'Robinson Crusoe': 368541,
  'Gulliver’s Travels': 12717083,
  'Candide': 12736044,
  'The Sorrows of Young Werther': 9197454,
  'Pride and Prejudice': 14348537,
  'Frankenstein': 12356249,
  'The Last of the Mohicans': 8236937,
  'The Hunchback of Notre-Dame': 8015311,
  'Jane Eyre': 8235363,
  'Wuthering Heights': 12818862,
  'The Count of Monte Cristo': 8851690,
  'Moby-Dick': 10544254,
  'The Scarlet Letter': 5654516,
  'Madame Bovary': 12993424,
  'A Tale of Two Cities': 13301713,
  'Great Expectations': 13322313,
  'Crime and Punishment': 15183762,
  'War and Peace': 12621906,
  'Anna Karenina': 15310602,
  'Middlemarch': 252882,
  'The Adventures of Huckleberry Finn': 1237481,
  'The Strange Case of Dr Jekyll and Mr Hyde': 295773,
  'The Picture of Dorian Gray': 14314858,
  'Dracula': 12216503,
  'Heart of Darkness': 12307847,
  'The Awakening': 8750241,
  'The Metamorphosis': 6889547,
  'The Trial': 14910748,
  'Ulysses': 13136548,
  'Mrs Dalloway': 6397580,
  'The Great Gatsby': 10590366,
  'Brave New World': 8231823,
  'Their Eyes Were Watching God': 12752055,
  'The Master and Margarita': 15013644,
  'Things Fall Apart': 12816943,
  'One Hundred Years of Solitude': 15332241,
  'Beloved': 8261367,
  'The Handmaid’s Tale': 8231851
};

function literatureEraFromDate(date) {
  const text = String(date || '');
  if (/BCE|BC/i.test(text)) return 'pre-1600s';
  const match = text.match(/\b(1[0-9]{3}|20[0-9]{2})\b/);
  const year = match ? Number(match[1]) : 0;
  if (year >= 2000) return '2000s';
  if (year >= 1900) return '1900s';
  if (year >= 1800) return '1800s';
  if (year >= 1700) return '1700s';
  if (year >= 1600) return '1600s';
  return 'pre-1600s';
}

function capCardsPerAuthor(cards, maximum = 3) {
  const counts = new Map();
  return cards.filter(card => {
    const count = counts.get(card.author) || 0;
    if (count >= maximum) return false;
    counts.set(card.author, count + 1);
    return true;
  });
}

function limitLiteratureCardsPerEra(cards, maximum = 30) {
  const counts = new Map();
  return cards.filter(card => {
    const count = counts.get(card.era) || 0;
    if (count >= maximum) return false;
    counts.set(card.era, count + 1);
    return true;
  });
}

const classicLiteratureDeck = limitLiteratureCardsPerEra(capCardsPerAuthor([
  ['Epic of Gilgamesh', 'Anonymous; compiled from ancient Mesopotamian traditions', 'Epic poetry', 'c. 2100–1200 BCE', 'A powerful king is shaken by the death of his closest friend and sets out to seek an answer to mortality.'],
  ['The Odyssey', 'Homer', 'Epic poetry / adventure', 'c. 8th century BCE', 'After the Trojan War, a resourceful hero faces monsters, gods, and temptations on a long journey home to his family.'],
  ['The Iliad', 'Homer', 'Epic poetry / war', 'c. 8th century BCE', 'In the final year of the Trojan War, a warrior’s wounded pride unleashes grief, vengeance, and disaster among the Greeks.'],
  ['The Aeneid', 'Virgil', 'Epic poetry', '29–19 BCE', 'A Trojan survivor flees his fallen city and endures divine obstacles while pursuing a destiny linked to the founding of Rome.'],
  ['The Tale of Genji', 'Murasaki Shikibu', 'Courtly novel / psychological fiction', 'c. 1008', 'A gifted courtier navigates love, status, beauty, and loss in the refined but fragile world of Heian-era Japan.'],
  ['The Shahnameh', 'Ferdowsi', 'Epic poetry / mythic history', 'c. 1010', 'Kings, heroes, and tragic families shape a sweeping Persian story of power, loyalty, identity, and fate.'],
  ['The Divine Comedy', 'Dante Alighieri', 'Allegorical epic poem', 'c. 1308–1321', 'Guided through Hell, Purgatory, and Paradise, a lost traveller confronts sin, justice, love, and salvation.'],
  ['The Decameron', 'Giovanni Boccaccio', 'Frame narrative / short fiction', 'c. 1353', 'Ten young Florentines shelter from the plague and pass the time telling stories of love, luck, wit, and folly.'],
  ['The Canterbury Tales', 'Geoffrey Chaucer', 'Frame narrative / poetry', 'c. 1387–1400', 'Pilgrims travelling to Canterbury entertain one another with stories that reveal medieval life, rivalry, desire, and hypocrisy.'],
  ['The Prince', 'Niccolò Machiavelli', 'Political philosophy', '1532', 'A practical guide asks how rulers gain, keep, and lose power in a dangerous world where ideal conduct may not be enough.'],
  ['Don Quixote', 'Miguel de Cervantes', 'Satirical novel', '1605 and 1615', 'A country gentleman reads so many romances that he sets out as a knight, seeing heroic adventures where others see ordinary life.'],
  ['Paradise Lost', 'John Milton', 'Epic poem', '1667', 'A vast retelling of humankind’s fall explores rebellion, temptation, free will, and the cost of disobedience.'],
  ['Robinson Crusoe', 'Daniel Defoe', 'Adventure novel', '1719', 'A shipwrecked sailor survives alone on an island, building a life while confronting isolation, colonialism, and faith.'],
  ['Gulliver’s Travels', 'Jonathan Swift', 'Satirical adventure novel', '1726', 'A ship’s surgeon visits lands of tiny people, giants, philosophers, and horses, exposing human vanity and political absurdity.'],
  ['Candide', 'Voltaire', 'Satirical novella', '1759', 'An optimistic young man is battered by war, disaster, and cruelty while testing whether this can truly be the best of all worlds.'],
  ['The Sorrows of Young Werther', 'Johann Wolfgang von Goethe', 'Epistolary / Romantic novel', '1774', 'An intense young artist’s unreturned love leads him to question social convention, feeling, and the limits of self-control.'],
  ['Pride and Prejudice', 'Jane Austen', 'Comedy of manners / romance', '1813', 'A sharp-witted young woman and a reserved wealthy man must overcome first impressions, family pressure, and pride.'],
  ['Frankenstein', 'Mary Shelley', 'Gothic science fiction', '1818', 'A driven scientist creates life, then abandons his intelligent creation, with devastating consequences for both.'],
  ['The Last of the Mohicans', 'James Fenimore Cooper', 'Historical adventure', '1826', 'During the French and Indian War, travellers caught between rival armies rely on frontier guides to survive.'],
  ['The Hunchback of Notre-Dame', 'Victor Hugo', 'Gothic historical novel', '1831', 'In medieval Paris, the lives of an outcast bell-ringer, a dancer, and a conflicted archdeacon collide around Notre-Dame.'],
  ['Jane Eyre', 'Charlotte Brontë', 'Gothic Bildungsroman', '1847', 'An orphaned governess seeks independence and love while uncovering a dangerous secret at a remote country house.'],
  ['Wuthering Heights', 'Emily Brontë', 'Gothic tragedy', '1847', 'A destructive bond between two childhood companions scars two generations on a bleak Yorkshire moor.'],
  ['The Count of Monte Cristo', 'Alexandre Dumas', 'Adventure / revenge novel', '1844–1846', 'Wrongly imprisoned, a man escapes, finds a fortune, and patiently engineers revenge against those who betrayed him.'],
  ['Moby-Dick', 'Herman Melville', 'Adventure / philosophical novel', '1851', 'A sailor joins a whaling voyage commanded by a captain whose obsession with a white whale endangers everyone aboard.'],
  ['The Scarlet Letter', 'Nathaniel Hawthorne', 'Historical romance', '1850', 'In Puritan New England, a woman publicly punished for adultery refuses to name the father of her child.'],
  ['Madame Bovary', 'Gustave Flaubert', 'Realist novel', '1857', 'Dissatisfied with provincial marriage, a woman pursues romance and luxury, with ruinous consequences.'],
  ['A Tale of Two Cities', 'Charles Dickens', 'Historical novel', '1859', 'Lives in London and revolutionary Paris become intertwined through sacrifice, imprisonment, and the violence of social upheaval.'],
  ['Great Expectations', 'Charles Dickens', 'Bildungsroman', '1861', 'An orphan unexpectedly gains money and education, only to learn that status and gentility are not what he imagined.'],
  ['Crime and Punishment', 'Fyodor Dostoevsky', 'Psychological crime novel', '1866', 'A poor former student commits murder to test an idea, then faces guilt, fear, and a battle for redemption.'],
  ['War and Peace', 'Leo Tolstoy', 'Historical epic novel', '1865–1869', 'Russian families live through love, loss, and Napoleon’s invasion in a vast meditation on history and ordinary lives.'],
  ['Anna Karenina', 'Leo Tolstoy', 'Realist novel', '1878', 'An aristocratic woman’s affair unfolds alongside a landowner’s search for meaningful work, family life, and faith.'],
  ['Middlemarch', 'George Eliot', 'Realist social novel', '1871–1872', 'Ambitious people in an English provincial town discover how ideals, marriage, money, and social expectations limit one another.'],
  ['The Adventures of Huckleberry Finn', 'Mark Twain', 'Picaresque / coming-of-age novel', '1884', 'A boy travels down the Mississippi with an escaped enslaved man, confronting the moral failures of the society around them.'],
  ['The Strange Case of Dr Jekyll and Mr Hyde', 'Robert Louis Stevenson', 'Gothic novella', '1886', 'A doctor’s experiment separates his respectable self from a violent alter ego that grows harder to control.'],
  ['The Picture of Dorian Gray', 'Oscar Wilde', 'Gothic philosophical novel', '1890', 'A beautiful young man remains outwardly unchanged while a portrait bears the hidden cost of his corruption.'],
  ['Dracula', 'Bram Stoker', 'Gothic horror', '1897', 'A group of friends confronts an ancient vampire who brings terror from Transylvania to Victorian England.'],
  ['Heart of Darkness', 'Joseph Conrad', 'Novella / colonial fiction', '1899', 'A river journey into the Congo becomes a confrontation with exploitation, violence, and the fragility of civilisation.'],
  ['The Awakening', 'Kate Chopin', 'Literary realism', '1899', 'A married woman begins to question the roles that family and society have assigned to her.'],
  ['The Metamorphosis', 'Franz Kafka', 'Modernist novella', '1915', 'A travelling salesman wakes to find he has become an insect, exposing isolation and conditional family affection.'],
  ['The Trial', 'Franz Kafka', 'Modernist novel', '1925', 'A bank clerk is arrested by an opaque authority and struggles to understand a charge that is never explained.'],
  ['Ulysses', 'James Joyce', 'Modernist novel', '1922', 'Over one day in Dublin, an ordinary man’s wanderings echo an ancient journey through a richly experimental stream of thought.'],
  ['Mrs Dalloway', 'Virginia Woolf', 'Modernist novel', '1925', 'As she prepares for a party in London, a woman reflects on the paths her life took and the lives around her.'],
  ['The Great Gatsby', 'F. Scott Fitzgerald', 'Tragedy / Jazz Age novel', '1925', 'A mysterious millionaire pursues a lost love amid wealth, ambition, and disillusionment on Long Island.'],
  ['Brave New World', 'Aldous Huxley', 'Dystopian science fiction', '1932', 'In a tightly controlled future, comfort, conditioning, and pleasure are used to keep people from seeking freedom or depth.'],
  ['Their Eyes Were Watching God', 'Zora Neale Hurston', 'Coming-of-age novel', '1937', 'A woman’s three marriages become part of her search for love, voice, independence, and a life on her own terms.'],
  ['The Master and Margarita', 'Mikhail Bulgakov', 'Satirical fantasy', '1967', 'The Devil visits Soviet Moscow while a separate story of a writer and Pontius Pilate explores truth, art, and power.'],
  ['Things Fall Apart', 'Chinua Achebe', 'Historical / postcolonial novel', '1958', 'A respected Igbo man struggles as British colonialism and Christian missions transform his community.'],
  ['One Hundred Years of Solitude', 'Gabriel García Márquez', 'Magical realism', '1967', 'Generations of one family live through love, war, invention, and repetition in the imagined town of Macondo.'],
  ['Beloved', 'Toni Morrison', 'Historical / literary fiction', '1987', 'After escaping slavery, a mother is forced to confront memory, grief, and a past that refuses to stay buried.'],
  ['The Handmaid’s Tale', 'Margaret Atwood', 'Dystopian fiction', '1985', 'In a theocratic future state, a woman tells of life under a regime that controls reproduction, identity, and speech.'],
  ['The Blind Assassin', 'Margaret Atwood', 'Literary historical fiction', '2000', 'A woman looks back on family secrets, a troubled sister, and a nested science-fiction romance.'],
  ['Austerlitz', 'W. G. Sebald', 'Historical literary fiction', '2001', 'A man gradually reconstructs his childhood after learning he arrived in Britain on a Kindertransport.'],
  ['The Corrections', 'Jonathan Franzen', 'Literary family novel', '2001', 'An aging Midwestern couple and their adult children collide over family duty, ambition, and change.'],
  ['Kafka on the Shore', 'Haruki Murakami', 'Magical realism', '2002', 'A teenage runaway and an older man with an unusual gift follow parallel, dreamlike journeys in Japan.'],
  ['The Kite Runner', 'Khaled Hosseini', 'Historical coming-of-age fiction', '2003', 'A man returns to Afghanistan to confront childhood betrayal and seek redemption.'],
  ['2666', 'Roberto Bolaño', 'Postmodern literary fiction', '2004', 'Several interwoven stories converge on a Mexican border city haunted by violence and unsolved murders.'],
  ['The Line of Beauty', 'Alan Hollinghurst', 'Literary social novel', '2004', 'A young gay man enters a wealthy Conservative household in 1980s Britain.'],
  ['Never Let Me Go', 'Kazuo Ishiguro', 'Dystopian literary fiction', '2005', 'Former boarding-school students slowly understand the purpose for which they were raised.'],
  ['The Road', 'Cormac McCarthy', 'Post-apocalyptic fiction', '2006', 'A father and son travel through a devastated landscape while trying to preserve care and moral purpose.'],
  ['The Brief Wondrous Life of Oscar Wao', 'Junot Díaz', 'Diasporic family saga', '2007', 'A Dominican American family’s history links dictatorship, migration, romance, and a young man’s dreams.'],
  ['The White Tiger', 'Aravind Adiga', 'Social satire', '2008', 'An Indian driver tells how he escaped poverty and servitude in a sharply unequal economy.'],
  ['Wolf Hall', 'Hilary Mantel', 'Historical fiction', '2009', 'Thomas Cromwell rises through Tudor politics as Henry VIII seeks to end his first marriage.'],
  ['A Visit from the Goon Squad', 'Jennifer Egan', 'Experimental literary fiction', '2010', 'Linked stories follow musicians, friends, and family as time reshapes ambition and identity.'],
  ['The Sense of an Ending', 'Julian Barnes', 'Psychological literary fiction', '2011', 'A retired man receives a legacy that forces him to question his memory of youth and responsibility.'],
  ['Bring Up the Bodies', 'Hilary Mantel', 'Historical fiction', '2012', 'Cromwell manages the political destruction of Anne Boleyn as the Tudor court shifts again.'],
  ['Americanah', 'Chimamanda Ngozi Adichie', 'Contemporary literary fiction', '2013', 'A Nigerian woman’s life between Nigeria and the United States explores love, race, migration, and belonging.'],
  ['The Goldfinch', 'Donna Tartt', 'Coming-of-age literary fiction', '2013', 'A boy survives a museum bombing and becomes bound to a stolen painting and its consequences.'],
  ['Station Eleven', 'Emily St. John Mandel', 'Post-apocalyptic fiction', '2014', 'After a pandemic, an itinerant theatre troupe keeps art alive among scattered survivors.'],
  ['A Little Life', 'Hanya Yanagihara', 'Literary friendship novel', '2015', 'Four friends in New York navigate ambition, loyalty, trauma, and the limits of care.'],
  ['The Sympathizer', 'Viet Thanh Nguyen', 'Political historical fiction', '2015', 'A divided Vietnamese narrator recounts exile, espionage, war, and competing loyalties.'],
  ['Homegoing', 'Yaa Gyasi', 'Historical family saga', '2016', 'Two half-sisters in eighteenth-century Ghana begin family lines shaped by slavery and its aftermath.'],
  ['Pachinko', 'Min Jin Lee', 'Historical family saga', '2017', 'A Korean family’s generations in Japan confront migration, prejudice, work, and resilience.'],
  ['The Overstory', 'Richard Powers', 'Environmental literary fiction', '2018', 'Lives connected to trees lead a disparate group toward ecological awareness and activism.'],
  ['The Testaments', 'Margaret Atwood', 'Dystopian fiction', '2019', 'Three women’s testimonies reveal cracks inside the regime of Gilead.'],
  ['Shuggie Bain', 'Douglas Stuart', 'Coming-of-age literary fiction', '2020', 'A boy in 1980s Glasgow tries to care for his mother as addiction and poverty strain the family.'],
  ['Klara and the Sun', 'Kazuo Ishiguro', 'Speculative literary fiction', '2021', 'An artificial friend observes human love, illness, status, and the cost of hope.'],
  ['The Seven Moons of Maali Almeida', 'Shehan Karunatilaka', 'Political fantasy', '2022', 'A dead war photographer has seven moons to solve his murder amid Sri Lanka’s civil conflict.'],
  ['Demon Copperhead', 'Barbara Kingsolver', 'Social realist coming-of-age fiction', '2022', 'A boy grows up in Appalachia amid poverty, foster care, and the opioid crisis.'],
  ['Prophet Song', 'Paul Lynch', 'Dystopian political fiction', '2023', 'A mother tries to protect her family as Ireland descends into authoritarian rule.'],
  ['James', 'Percival Everett', 'Historical reimagining', '2024', 'Mark Twain’s enslaved character Jim becomes the narrator of a new account of escape and survival.'],

  ['The Analects', 'Confucius', 'Philosophy / sayings', 'c. 5th–3rd century BCE', 'Short teachings and conversations explore ethical character, learning, ritual, and humane government.'],
  ['Tao Te Ching', 'Laozi', 'Philosophy / poetry', 'c. 4th century BCE', 'Brief, paradoxical chapters reflect on the Dao, humility, non-forcing, and good rule.'],
  ['The Art of War', 'Sun Tzu', 'Strategy / philosophy', 'c. 5th century BCE', 'A compact study of conflict, leadership, intelligence, and the value of winning without needless fighting.'],
  ['The Republic', 'Plato', 'Political philosophy', 'c. 380 BCE', 'Socrates and his companions debate justice, education, political order, and the nature of knowledge.'],
  ['The Symposium', 'Plato', 'Philosophical dialogue', 'c. 385–370 BCE', 'A sequence of speeches on love culminates in Socrates’s account of desire, beauty, and truth.'],
  ['The Mahabharata', 'Anonymous; Sanskrit tradition', 'Epic poetry', 'c. 400 BCE–400 CE', 'A vast Indian epic follows a dynastic conflict while exploring duty, kinship, war, and moral uncertainty.'],
  ['The Ramayana', 'Valmiki; Sanskrit tradition', 'Epic poetry', 'c. 3rd century BCE–3rd century CE', 'Prince Rama’s exile, Sita’s abduction, and their struggle to restore justice form a foundational South Asian epic.'],
  ['Bhagavad Gita', 'Anonymous; within the Mahabharata', 'Philosophical scripture', 'c. 2nd century BCE', 'On the eve of battle, Krishna counsels Arjuna on duty, action, devotion, and spiritual knowledge.'],
  ['Metamorphoses', 'Ovid', 'Mythological narrative poetry', '8 CE', 'Roman and Greek myths of transformation unfold from creation to the deification of Julius Caesar.'],
  ['Meditations', 'Marcus Aurelius', 'Stoic philosophy', 'c. 170–180 CE', 'Private reflections by a Roman emperor examine self-discipline, mortality, duty, and the common good.'],
  ['Confessions', 'Augustine of Hippo', 'Autobiography / theology', 'c. 397–400', 'Augustine recounts restless youth, conversion, memory, desire, and his search for God.'],
  ['Beowulf', 'Anonymous', 'Old English epic poetry', 'c. 700–1000', 'A warrior fights a monster, the monster’s mother, and finally a dragon in a meditation on heroism and mortality.'],
  ['One Thousand and One Nights', 'Anonymous; Arabic and Persian story traditions', 'Frame narrative / folk tales', 'c. 8th–14th centuries', 'Scheherazade tells stories night after night to postpone execution and transform a king’s imagination.'],
  ['The Song of Roland', 'Anonymous', 'Medieval epic poetry', 'c. 1100', 'A rear guard’s doomed stand becomes a tale of loyalty, warfare, honour, and medieval Christian kingship.'],
  ['The Tale of the Heike', 'Anonymous; Japanese tradition', 'War chronicle / epic', 'c. 13th century', 'The rise and fall of the Taira clan conveys the Buddhist sense that worldly glory is impermanent.'],
  ['Popol Vuh', 'K’iche’ Maya tradition', 'Mythology / sacred narrative', 'c. 1550', 'Creation stories, heroic twins, and ancestral history preserve a central text of K’iche’ Maya culture.'],
  ['The Book of the City of Ladies', 'Christine de Pizan', 'Allegory / feminist philosophy', '1405', 'A writer builds an imagined city filled with women’s achievements to answer misogynistic claims.'],
  ['Utopia', 'Thomas More', 'Political satire / fiction', '1516', 'A traveller describes an island society whose institutions invite comparison with European injustice and inequality.'],
  ['Gargantua and Pantagruel', 'François Rabelais', 'Satirical comic novel', '1532–1564', 'Giant protagonists roam through exuberant, learned, and irreverent attacks on dogma and bad authority.'],
  ['Essays', 'Michel de Montaigne', 'Essays / philosophy', '1580', 'Personal, skeptical essays explore friendship, education, habit, fear, and the limits of certainty.'],
  ['The Faerie Queene', 'Edmund Spenser', 'Allegorical epic poetry', '1590–1596', 'Knightly adventures turn moral virtues and Tudor politics into a sprawling English epic.'],

  ['Othello', 'William Shakespeare', 'Tragedy', 'c. 1603–1604', 'A respected general is manipulated into jealousy and violence by Iago’s calculated lies.'],
  ['King Lear', 'William Shakespeare', 'Tragedy', 'c. 1605–1606', 'An aging king divides his realm and discovers too late the cost of vanity, cruelty, and misplaced trust.'],
  ['Macbeth', 'William Shakespeare', 'Tragedy', 'c. 1606', 'Prophecy and ambition lead a Scottish nobleman and his wife into murder, tyranny, and guilt.'],
  ['The Duchess of Malfi', 'John Webster', 'Revenge tragedy', 'c. 1613–1614', 'A widowed duchess secretly remarries, provoking her brothers’ obsession with rank, control, and revenge.'],
  ['The Alchemist', 'Ben Jonson', 'Satirical comedy', '1610', 'Con artists exploit greed and credulity while a London householder is away during plague time.'],
  ['The Rover', 'Aphra Behn', 'Restoration comedy', '1677', 'English exiles pursue love and liberty amid carnival confusion in Naples.'],
  ['Oroonoko', 'Aphra Behn', 'Novella / anti-slavery fiction', '1688', 'An African prince is enslaved in Suriname, exposing colonial violence and European hypocrisy.'],
  ['The Pilgrim’s Progress', 'John Bunyan', 'Religious allegory', '1678', 'Christian leaves the City of Destruction for the Celestial City, meeting temptation, despair, and companionship.'],
  ['The Blazing World', 'Margaret Cavendish', 'Utopian science fiction', '1666', 'A woman enters a fantastical world and becomes its empress in an early work of speculative fiction.'],
  ['The Princess of Clèves', 'Madame de Lafayette', 'Psychological historical novel', '1678', 'At the French court, a young noblewoman wrestles with love, honour, and self-command.'],
  ['Urania', 'Lady Mary Wroth', 'Romance', '1621', 'Interwoven tales of courtly love, politics, and women’s experience challenge the conventions of romance.'],
  ['The Country Wife', 'William Wycherley', 'Restoration comedy', '1675', 'A notorious rake exploits social hypocrisy while marriages and reputations become objects of farce.'],
  ['Tartuffe', 'Molière', 'Satirical comedy', '1664', 'A religious hypocrite manipulates a wealthy household, exposing gullibility and false piety.'],
  ['The Misanthrope', 'Molière', 'Comedy of manners', '1666', 'An uncompromising critic of society struggles to live honestly in a world of flattery and performance.'],
  ['Phèdre', 'Jean Racine', 'Tragedy', '1677', 'Forbidden desire, inherited curse, and accusation destroy a royal household in Racine’s reworking of Greek myth.'],
  ['Andromaque', 'Jean Racine', 'Tragedy', '1667', 'After Troy’s fall, captive women and victorious rulers are trapped by love, duty, and revenge.'],
  ['Maxims', 'François de La Rochefoucauld', 'Moral aphorisms', '1665', 'Sharp aphorisms probe vanity, self-interest, friendship, and the motives hidden beneath virtue.'],
  ['Pensées', 'Blaise Pascal', 'Philosophy / theology', '1670', 'Fragments on reason, faith, diversion, human misery, and the wager for belief.'],
  ['Leviathan', 'Thomas Hobbes', 'Political philosophy', '1651', 'A theory of social contract argues that peace requires a powerful common authority.'],
  ['Two Treatises of Government', 'John Locke', 'Political philosophy', '1689', 'Locke argues for natural rights, consent of the governed, and limits on political power.'],
  ['Discourse on the Method', 'René Descartes', 'Philosophy', '1637', 'Descartes sets out a method of doubt and reasoning in search of secure knowledge.'],
  ['Ethics', 'Baruch Spinoza', 'Philosophy', '1677', 'A geometric argument connects God, nature, emotion, freedom, and human flourishing.'],
  ['Micrographia', 'Robert Hooke', 'Scientific observation', '1665', 'Detailed engravings from microscopes make a hidden natural world vividly visible.'],
  ['Philosophiæ Naturalis Principia Mathematica', 'Isaac Newton', 'Physics / mathematics', '1687', 'Newton sets out laws of motion and universal gravitation that transformed classical science.'],
  ['The Anatomy of Melancholy', 'Robert Burton', 'Prose / medicine / philosophy', '1621', 'An encyclopedic study of sadness ranges across medicine, literature, love, religion, and humour.'],
  ['Religio Medici', 'Thomas Browne', 'Prose / religion', '1643', 'A physician reflects on faith, doubt, learning, and the relation between religion and nature.'],
  ['Hudibras', 'Samuel Butler', 'Satirical poem', '1663–1678', 'A mock-heroic poem satirises Puritan zeal, political conflict, and literary pretension.'],
  ['The Man in the Moone', 'Francis Godwin', 'Proto-science fiction', '1638', 'A traveller reaches the Moon using birds in an early imaginative voyage beyond Earth.'],
  ['The Sceptical Chymist', 'Robert Boyle', 'Science / philosophy', '1661', 'Boyle challenges inherited ideas about matter and helps define a more experimental chemistry.'],

  ['A Tale of a Tub', 'Jonathan Swift', 'Satire', '1704', 'A wild allegory mocks religious dispute, intellectual fashions, and the pretensions of commentators.'],
  ['Moll Flanders', 'Daniel Defoe', 'Picaresque novel', '1722', 'A resourceful woman narrates crime, poverty, marriage, transportation, and survival in eighteenth-century England.'],
  ['Pamela', 'Samuel Richardson', 'Epistolary novel', '1740', 'A young servant resists her employer’s sexual coercion and records her struggle in letters.'],
  ['Clarissa', 'Samuel Richardson', 'Epistolary novel', '1748', 'A young woman’s conflict with family and a predatory suitor becomes a vast study of consent and power.'],
  ['Joseph Andrews', 'Henry Fielding', 'Comic novel', '1742', 'A virtuous footman travels through a comic England that satirises class and hypocrisy.'],
  ['Tom Jones', 'Henry Fielding', 'Comic novel', '1749', 'A foundling’s adventurous progress tests desire, generosity, social rank, and moral judgment.'],
  ['Tristram Shandy', 'Laurence Sterne', 'Experimental comic novel', '1759–1767', 'A narrator repeatedly fails to tell his own life story, turning digression into the book’s subject.'],
  ['The Vicar of Wakefield', 'Oliver Goldsmith', 'Comic novel', '1766', 'A clergyman’s family endures misfortune and humiliation while holding onto affection and moral resilience.'],
  ['The Female Quixote', 'Charlotte Lennox', 'Satirical novel', '1752', 'A young woman mistakes romance conventions for real life, exposing the power of reading and gender expectations.'],
  ['Evelina', 'Frances Burney', 'Epistolary novel', '1778', 'A sheltered young woman enters London society and learns to navigate class, courtship, and ridicule.'],
  ['The Mysteries of Udolpho', 'Ann Radcliffe', 'Gothic novel', '1794', 'A young woman faces imprisonment, secrets, and threatening landscapes in a defining Gothic romance.'],
  ['The Castle of Otranto', 'Horace Walpole', 'Gothic novel', '1764', 'A tyrant’s family is overwhelmed by prophecy, supernatural events, and ancestral guilt.'],
  ['The Monk', 'Matthew Lewis', 'Gothic horror', '1796', 'A revered monk falls into temptation, violence, and supernatural terror in a scandalous Gothic tale.'],
  ['Rasselas', 'Samuel Johnson', 'Philosophical tale', '1759', 'A prince leaves a protected valley to search for a life that can truly satisfy human desire.'],
  ['A Dictionary of the English Language', 'Samuel Johnson', 'Reference work / prose', '1755', 'A landmark English dictionary combines definitions with literary quotations and Johnson’s distinctive judgment.'],
  ['The Wealth of Nations', 'Adam Smith', 'Economics / philosophy', '1776', 'Smith examines labour, markets, trade, and institutions in a foundational work of political economy.'],
  ['The History of the Decline and Fall of the Roman Empire', 'Edward Gibbon', 'History', '1776–1789', 'Gibbon traces Rome’s transformation and fall in a work famed for scale, irony, and controversial argument.'],
  ['Rights of Man', 'Thomas Paine', 'Political philosophy', '1791–1792', 'Paine defends popular sovereignty and revolution against hereditary privilege.'],
  ['A Vindication of the Rights of Woman', 'Mary Wollstonecraft', 'Feminist philosophy', '1792', 'Wollstonecraft argues that women deserve serious education and equal moral citizenship.'],
  ['The Social Contract', 'Jean-Jacques Rousseau', 'Political philosophy', '1762', 'Rousseau asks how political authority can be legitimate while preserving freedom.'],
  ['Zadig', 'Voltaire', 'Philosophical tale', '1747', 'A thoughtful young man suffers reversals that satirise providence, power, and human judgment.'],
  ['Émile, or On Education', 'Jean-Jacques Rousseau', 'Educational philosophy', '1762', 'A fictional pupil’s education becomes Rousseau’s argument for development guided by nature and experience.'],
  ['Critique of Pure Reason', 'Immanuel Kant', 'Philosophy', '1781', 'Kant investigates what the mind can know and how experience is structured.'],
  ['Songs of Innocence', 'William Blake', 'Poetry', '1789', 'Illuminated poems present childhood, joy, labour, religion, and social injustice in deceptively simple voices.'],
  ['Lyrical Ballads', 'William Wordsworth and Samuel Taylor Coleridge', 'Poetry', '1798', 'A collaborative collection helps launch English Romanticism by valuing ordinary life and imaginative perception.'],
  ['The Marriage of Heaven and Hell', 'William Blake', 'Illuminated poetry / prophecy', 'c. 1790', 'Blake’s visionary satire overturns conventional ideas about good, evil, energy, and authority.'],

  ['Sense and Sensibility', 'Jane Austen', 'Comedy of manners', '1811', 'Two sisters face love, money, disappointment, and the tension between feeling and prudent judgment.'],
  ['The Red and the Black', 'Stendhal', 'Psychological social novel', '1830', 'An ambitious young man tries to rise through church and society in Restoration France.'],
  ['Dead Souls', 'Nikolai Gogol', 'Satirical novel', '1842', 'A con man travels through provincial Russia buying the legal identities of dead serfs.'],
  ['The Three Musketeers', 'Alexandre Dumas', 'Historical adventure', '1844', 'A young Gascon joins three royal musketeers amid court intrigue, duels, and political conspiracy.'],
  ['Les Misérables', 'Victor Hugo', 'Historical social novel', '1862', 'Former convict Jean Valjean seeks redemption amid poverty, law, revolution, and moral duty.'],
  ['The Brothers Karamazov', 'Fyodor Dostoevsky', 'Philosophical family novel', '1880', 'Three brothers confront faith, freedom, patricide, and moral responsibility.'],
  ['Tess of the d’Urbervilles', 'Thomas Hardy', 'Tragic social novel', '1891', 'A young rural woman is harmed by class prejudice, sexual double standards, and fate.'],
  ['The Importance of Being Earnest', 'Oscar Wilde', 'Comedy of manners', '1895', 'Double identities and invented obligations fuel a sharp comedy about class, romance, and sincerity.'],

  ['The Sun Also Rises', 'Ernest Hemingway', 'Modernist novel', '1926', 'American and British expatriates travel from Paris to Spain, carrying disillusionment after World War I.'],
  ['The Sound and the Fury', 'William Faulkner', 'Modernist family novel', '1929', 'Fragmented voices reveal the decline of a once-prominent Mississippi family.'],
  ['The Grapes of Wrath', 'John Steinbeck', 'Social realist novel', '1939', 'An Oklahoma family migrates to California during the Dust Bowl and encounters exploitation and solidarity.'],
  ['Native Son', 'Richard Wright', 'Social realist novel', '1940', 'A young Black man in Chicago is driven into catastrophe by racism, poverty, and fear.'],
  ['The Heart Is a Lonely Hunter', 'Carson McCullers', 'Southern Gothic novel', '1940', 'Lonely people in a mill town seek understanding from a deaf-mute man and from one another.'],
  ['Invisible Man', 'Ralph Ellison', 'Modernist social novel', '1952', 'An unnamed Black narrator recounts a search for identity in a society determined not to see him.'],
  ['Lolita', 'Vladimir Nabokov', 'Psychological literary novel', '1955', 'An unreliable narrator’s ornate voice exposes obsession, manipulation, and self-deception.'],
  ['Catch-22', 'Joseph Heller', 'Satirical war novel', '1961', 'Airmen confront a military bureaucracy whose circular logic makes escape from danger impossible.'],
  ['A Clockwork Orange', 'Anthony Burgess', 'Dystopian novel', '1962', 'A violent teenage narrator faces state attempts to remove his capacity for moral choice.'],
  ['The Bell Jar', 'Sylvia Plath', 'Semi-autobiographical novel', '1963', 'A talented young woman’s breakdown reveals pressures surrounding gender, ambition, and mental health.'],
  ['The Left Hand of Darkness', 'Ursula K. Le Guin', 'Science fiction', '1969', 'An envoy on a world without fixed sex confronts loyalty, exile, and the limits of his assumptions.'],
  ['Kindred', 'Octavia E. Butler', 'Speculative historical fiction', '1979', 'A Black woman from 1970s California is repeatedly pulled back to an antebellum Maryland plantation.'],
  ['The Name of the Rose', 'Umberto Eco', 'Historical mystery', '1980', 'A medieval monastery’s deaths draw a friar into a labyrinth of books, doctrine, and power.'],
  ['Midnight’s Children', 'Salman Rushdie', 'Magical realism', '1981', 'Children born at India’s independence are linked to one another and to the nation’s turbulent history.'],
  ['The House of the Spirits', 'Isabel Allende', 'Magical realism / family saga', '1982', 'A family’s private dramas unfold alongside class conflict and political violence in an unnamed Latin American country.'],
  ['The Color Purple', 'Alice Walker', 'Epistolary literary fiction', '1982', 'Letters trace a Black woman’s survival, friendships, faith, and self-possession in the American South.'],
  ['The Remains of the Day', 'Kazuo Ishiguro', 'Historical literary fiction', '1989', 'An English butler reflects on service, dignity, and missed emotional life during a road trip.'],
  ['The Dispossessed', 'Ursula K. Le Guin', 'Science fiction / political novel', '1974', 'A physicist travels between contrasting worlds, testing ideas about freedom, property, and solidarity.']
].map(([name, author, genre, date, blurb]) => ({ name, author, genre, date, blurb, era: literatureEraFromDate(date), coverId: classicLiteratureCoverIds[name] || null, classicLiterature: true, cardKicker: 'Identify this book', deckName: 'Classic Literature' }))));

// Approximate values for the listed portions, curated from generic food-composition
// records. Brand, recipe, and cooking method can materially change the result.
const nutritionDeck = [
  ['Apple — 1 medium (182 g)', 95, 'Carbs', 'Fibre (about 4.4 g)'],
  ['Banana — 1 medium (118 g)', 105, 'Carbs', 'Potassium (about 420 mg)'],
  ['Orange — 1 medium (131 g)', 62, 'Carbs', 'Vitamin C (about 70 mg)'],
  ['Pear — 1 medium (178 g)', 101, 'Carbs', 'Fibre (about 5.5 g)'],
  ['Peach — 1 medium (150 g)', 59, 'Carbs', 'Vitamin C (about 10 mg)'],
  ['Kiwifruit — 1 medium (69 g)', 42, 'Carbs', 'Vitamin C (about 64 mg)'],
  ['Mango — 1 cup sliced (165 g)', 99, 'Carbs', 'Vitamin C (about 60 mg)'],
  ['Pineapple — 1 cup chunks (165 g)', 82, 'Carbs', 'Vitamin C (about 79 mg)'],
  ['Watermelon — 1 cup diced (152 g)', 46, 'Carbs', 'Lycopene'],
  ['Cantaloupe — 1 cup diced (160 g)', 54, 'Carbs', 'Vitamin A (about 270 µg RAE)'],
  ['Strawberries — 1 cup halves (152 g)', 49, 'Carbs', 'Vitamin C (about 85 mg)'],
  ['Blueberries — 1 cup (148 g)', 84, 'Carbs', 'Vitamin K (about 29 µg)'],
  ['Raspberries — 1 cup (123 g)', 64, 'Carbs', 'Fibre (about 8 g)'],
  ['Blackberries — 1 cup (144 g)', 62, 'Carbs', 'Fibre (about 8 g)'],
  ['Grapes — 1 cup (151 g)', 104, 'Carbs', 'Vitamin K (about 23 µg)'],
  ['Cherries — 1 cup (154 g)', 97, 'Carbs', 'Potassium (about 340 mg)'],
  ['Dried apricots — 1/4 cup (33 g)', 78, 'Carbs', 'Potassium (about 380 mg)'],
  ['Raisins — 1/4 cup (40 g)', 108, 'Carbs', 'Carbohydrate (about 29 g)'],
  ['Medjool dates — 2 dates (48 g)', 133, 'Carbs', 'Potassium (about 330 mg)'],
  ['Avocado — 1/2 medium (100 g)', 160, 'Fat', 'Monounsaturated fat (about 10 g)'],
  ['Broccoli, cooked — 1 cup chopped (156 g)', 55, 'Carbs', 'Vitamin C (about 100 mg)'],
  ['Spinach, cooked — 1 cup (180 g)', 41, 'Carbs', 'Vitamin K (about 890 µg)'],
  ['Kale, cooked — 1 cup (130 g)', 36, 'Carbs', 'Vitamin K (about 1,060 µg)'],
  ['Carrots, raw — 1 cup chopped (128 g)', 50, 'Carbs', 'Vitamin A (about 1,070 µg RAE)'],
  ['Sweet potato, baked — 1 medium (114 g)', 112, 'Carbs', 'Vitamin A (about 1,100 µg RAE)'],
  ['Potato, baked with skin — 1 medium (173 g)', 161, 'Carbs', 'Potassium (about 900 mg)'],
  ['Tomato — 1 large (182 g)', 33, 'Carbs', 'Vitamin C (about 25 mg)'],
  ['Red capsicum — 1 medium (119 g)', 37, 'Carbs', 'Vitamin C (about 150 mg)'],
  ['Mushrooms, raw — 1 cup sliced (70 g)', 15, 'Carbs', 'Selenium (about 9 µg)'],
  ['Zucchini, cooked — 1 cup sliced (180 g)', 27, 'Carbs', 'Vitamin C (about 18 mg)'],
  ['Cauliflower, cooked — 1 cup (125 g)', 27, 'Carbs', 'Vitamin C (about 52 mg)'],
  ['Green beans, cooked — 1 cup (125 g)', 44, 'Carbs', 'Vitamin K (about 20 µg)'],
  ['Green peas, cooked — 1 cup (160 g)', 134, 'Carbs', 'Fibre (about 9 g)'],
  ['Sweet corn, cooked — 1 cup kernels (166 g)', 143, 'Carbs', 'Fibre (about 4 g)'],
  ['Cucumber — 1 cup sliced (104 g)', 16, 'Carbs', 'Vitamin K (about 17 µg)'],
  ['Romaine lettuce — 2 cups shredded (94 g)', 16, 'Carbs', 'Vitamin A (about 410 µg RAE)'],
  ['Beetroot, cooked — 1 cup (170 g)', 58, 'Carbs', 'Folate (about 150 µg)'],
  ['Onion — 1 medium (110 g)', 44, 'Carbs', 'Vitamin C (about 12 mg)'],
  ['Asparagus, cooked — 1 cup (180 g)', 40, 'Carbs', 'Folate (about 270 µg)'],
  ['Brussels sprouts, cooked — 1 cup (156 g)', 56, 'Carbs', 'Vitamin C (about 97 mg)'],
  ['Cabbage, raw — 1 cup shredded (89 g)', 22, 'Carbs', 'Vitamin C (about 33 mg)'],
  ['Eggplant, cooked — 1 cup cubes (99 g)', 35, 'Carbs', 'Fibre (about 2.5 g)'],
  ['Pumpkin, cooked — 1 cup mashed (245 g)', 49, 'Carbs', 'Vitamin A (about 510 µg RAE)'],
  ['Celery — 1 cup chopped (101 g)', 16, 'Carbs', 'Vitamin K (about 29 µg)'],
  ['Rolled oats, dry — 1/2 cup (40 g)', 150, 'Carbs', 'Fibre (about 4 g)'],
  ['Brown rice, cooked — 1 cup (195 g)', 216, 'Carbs', 'Manganese (about 1.8 mg)'],
  ['White rice, cooked — 1 cup (158 g)', 205, 'Carbs', 'Carbohydrate (about 45 g)'],
  ['Quinoa, cooked — 1 cup (185 g)', 222, 'Carbs', 'Magnesium (about 118 mg)'],
  ['Wholegrain bread — 1 slice (32 g)', 81, 'Carbs', 'Fibre (about 2 g)'],
  ['White bread — 1 slice (30 g)', 79, 'Carbs', 'Carbohydrate (about 15 g)'],
  ['Wholewheat pasta, cooked — 1 cup (140 g)', 174, 'Carbs', 'Carbohydrate (about 37 g)'],
  ['White pasta, cooked — 1 cup (140 g)', 221, 'Carbs', 'Carbohydrate (about 43 g)'],
  ['Couscous, cooked — 1 cup (157 g)', 176, 'Carbs', 'Selenium (about 43 µg)'],
  ['Pearled barley, cooked — 1 cup (157 g)', 193, 'Carbs', 'Fibre (about 6 g)'],
  ['Corn tortilla — 1 medium (26 g)', 52, 'Carbs', 'Carbohydrate (about 11 g)'],
  ['Flour tortilla — 1 medium (49 g)', 140, 'Carbs', 'Carbohydrate (about 24 g)'],
  ['Black beans, cooked — 1 cup (172 g)', 227, 'Carbs', 'Fibre (about 15 g)'],
  ['Kidney beans, cooked — 1 cup (177 g)', 225, 'Carbs', 'Fibre (about 13 g)'],
  ['Lentils, cooked — 1 cup (198 g)', 230, 'Carbs', 'Fibre (about 16 g)'],
  ['Chickpeas, cooked — 1 cup (164 g)', 269, 'Carbs', 'Fibre (about 12.5 g)'],
  ['Edamame, cooked — 1 cup (155 g)', 188, 'Protein', 'Protein (about 17 g)'],
  ['Firm tofu — 1/2 cup (126 g)', 94, 'Protein', 'Protein (about 10 g)'],
  ['Tempeh — 100 g', 193, 'Protein', 'Protein (about 20 g)'],
  ['Buckwheat, cooked — 1 cup (168 g)', 155, 'Carbs', 'Magnesium (about 86 mg)'],
  ['Hummus — 2 tablespoons (30 g)', 70, 'Fat', 'Unsaturated fat (about 5 g)'],
  ['Chicken breast, roasted — 100 g', 165, 'Protein', 'Protein (about 31 g)'],
  ['Chicken thigh, roasted, skinless — 100 g', 209, 'Protein', 'Protein (about 26 g)'],
  ['Turkey breast, roasted — 100 g', 135, 'Protein', 'Protein (about 29 g)'],
  ['Lean ground beef, cooked — 100 g', 173, 'Protein', 'Protein (about 26 g)'],
  ['Lean sirloin steak, grilled — 100 g', 186, 'Protein', 'Protein (about 29 g)'],
  ['Pork loin, roasted — 100 g', 196, 'Protein', 'Protein (about 29 g)'],
  ['Salmon, cooked — 100 g', 206, 'Fat', 'Omega-3 fats (about 2 g)'],
  ['Tuna, canned in water — 100 g drained', 116, 'Protein', 'Protein (about 26 g)'],
  ['Sardines, canned in oil — 92 g', 191, 'Fat', 'Omega-3 fats (about 1.5 g)'],
  ['Shrimp, cooked — 100 g', 99, 'Protein', 'Protein (about 24 g)'],
  ['Egg — 1 large (50 g)', 72, 'Fat', 'Choline (about 150 mg)'],
  ['Greek yogurt, plain non-fat — 170 g', 100, 'Protein', 'Protein (about 17 g)'],
  ['Cottage cheese, low-fat — 1/2 cup (113 g)', 90, 'Protein', 'Protein (about 12 g)'],
  ['Milk, 1% fat — 1 cup (245 ml)', 102, 'Carbs', 'Calcium (about 300 mg)'],
  ['Whole milk — 1 cup (245 ml)', 149, 'Fat', 'Calcium (about 275 mg)'],
  ['Cheddar cheese — 1 ounce (28 g)', 114, 'Fat', 'Calcium (about 200 mg)'],
  ['Fresh mozzarella — 1 ounce (28 g)', 85, 'Fat', 'Calcium (about 140 mg)'],
  ['Part-skim ricotta — 1/2 cup (124 g)', 171, 'Fat', 'Calcium (about 255 mg)'],
  ['Parmesan — 2 tablespoons (10 g)', 44, 'Fat', 'Calcium (about 335 mg)'],
  ['Kefir, plain low-fat — 1 cup (245 ml)', 110, 'Carbs', 'Calcium (about 300 mg)'],
  ['Almonds — 1 ounce (28 g)', 164, 'Fat', 'Vitamin E (about 7 mg)'],
  ['Walnuts — 1 ounce (28 g)', 185, 'Fat', 'Omega-3 fats (about 2.5 g)'],
  ['Cashews — 1 ounce (28 g)', 157, 'Fat', 'Copper (about 0.6 mg)'],
  ['Peanuts — 1 ounce (28 g)', 161, 'Fat', 'Unsaturated fat (about 12 g)'],
  ['Peanut butter — 2 tablespoons (32 g)', 188, 'Fat', 'Monounsaturated fat (about 8 g)'],
  ['Chia seeds — 2 tablespoons (28 g)', 138, 'Fat', 'Fibre (about 10 g)'],
  ['Pumpkin seeds — 1 ounce (28 g)', 163, 'Fat', 'Magnesium (about 156 mg)'],
  ['Sunflower seeds — 1 ounce (28 g)', 165, 'Fat', 'Vitamin E (about 7 mg)'],
  ['Olive oil — 1 tablespoon (14 g)', 119, 'Fat', 'Monounsaturated fat (about 10 g)'],
  ['Butter — 1 tablespoon (14 g)', 102, 'Fat', 'Saturated fat (about 7 g)'],
  ['Dark chocolate, 70–85% cocoa — 30 g', 180, 'Fat', 'Iron (about 3 mg)'],
  ['Potato chips — 1 ounce (28 g)', 152, 'Fat', 'Fat (about 10 g)'],
  ['Air-popped popcorn — 3 cups (24 g)', 93, 'Carbs', 'Fibre (about 3.5 g)'],
  ['Regular soft drink — 1 can (355 ml)', 140, 'Carbs', 'Added sugar (about 39 g)'],
  ['Orange juice — 1 cup (248 ml)', 112, 'Carbs', 'Vitamin C (about 124 mg)']
].map(([name, calories, primaryMacro, richIn]) => ({ name, calories, primaryMacro, richIn, nutrition: true, cardKicker: 'Common food · listed portion', deckName: 'Nutrition' }));

const humanBodyDeck = [
  ['Brain', ['Integrates sensory information and coordinates voluntary movement.', 'Supports thought, memory, emotion, language, and conscious awareness.', 'Works with the rest of the nervous system to regulate vital automatic functions.']],
  ['Brainstem', ['Links the brain with the spinal cord.', 'Helps control automatic functions such as breathing, heart rate, and blood pressure.', 'Contributes to alertness, sleep, swallowing, and eye movements.']],
  ['Spinal cord', ['Carries signals between the brain and much of the body.', 'Coordinates rapid reflexes without waiting for conscious brain processing.', 'Helps organise movement and sensory information below the head.']],
  ['Heart', ['Pumps blood through the lungs and the rest of the body.', 'Delivers oxygen and nutrients to tissues through circulation.', 'Uses valves and an electrical system to keep blood moving in the right direction.']],
  ['Arteries', ['Carry blood away from the heart.', 'Distribute blood under relatively high pressure to body tissues.', 'Change their diameter to help regulate blood flow and pressure.']],
  ['Veins', ['Return blood from tissues toward the heart.', 'Act as a blood reservoir because their walls can expand.', 'Use valves in many limbs to help blood return against gravity.']],
  ['Capillaries', ['Connect the smallest arteries and veins.', 'Provide the main site where oxygen, nutrients, and wastes move between blood and tissues.', 'Slow blood flow enough for this exchange to occur efficiently.']],
  ['Lungs', ['Bring oxygen into the body and remove carbon dioxide.', 'Contain air sacs where gases exchange between air and blood.', 'Help maintain the body’s acid-base balance by regulating carbon dioxide.']],
  ['Diaphragm', ['Contracts to draw air into the lungs during inhalation.', 'Relaxes to help air move out during quiet exhalation.', 'Separates the chest cavity from the abdominal cavity.']],
  ['Trachea', ['Provides the main airway between the larynx and the bronchi.', 'Uses cartilage rings to keep the airway open.', 'Uses mucus and tiny moving hairs to help clear particles from inhaled air.']],
  ['Larynx', ['Keeps the airway open between the throat and trachea.', 'Contains the vocal cords used to produce sound.', 'Closes during swallowing to help keep food and drink out of the airway.']],
  ['Pharynx', ['Serves as a shared passage for air and food at the back of the nose and mouth.', 'Helps coordinate swallowing.', 'Connects the nasal and oral cavities to the larynx and oesophagus.']],
  ['Nasal cavity', ['Filters, warms, and moistens incoming air.', 'Contains receptors for the sense of smell.', 'Helps shape the sound of the voice.']],
  ['Mouth', ['Takes in food and begins mechanical breakdown through chewing.', 'Mixes food with saliva to start digestion and make swallowing easier.', 'Contributes to speech and facial expression.']],
  ['Tongue', ['Moves food during chewing and swallowing.', 'Contains taste receptors that help detect flavours.', 'Helps shape speech sounds.']],
  ['Teeth', ['Cut, tear, and grind food into smaller pieces.', 'Make digestion easier by increasing food’s surface area.', 'Help support clear speech and facial structure.']],
  ['Salivary glands', ['Produce saliva to moisten food and protect the mouth.', 'Release enzymes that begin carbohydrate digestion.', 'Help rinse food particles and microbes from the mouth.']],
  ['Oesophagus', ['Moves swallowed food and liquid from the throat to the stomach.', 'Uses coordinated muscle contractions called peristalsis.', 'Its lower sphincter helps limit backflow of stomach contents.']],
  ['Stomach', ['Temporarily stores food and mixes it into a semi-liquid mixture.', 'Releases acid and enzymes that begin protein digestion.', 'Controls the gradual release of food into the small intestine.']],
  ['Liver', ['Processes and stores nutrients absorbed from the digestive tract.', 'Produces bile, which helps digest fats.', 'Breaks down toxins and makes important proteins for blood and metabolism.']],
  ['Gallbladder', ['Stores and concentrates bile made by the liver.', 'Releases bile into the small intestine after fatty meals.', 'Helps make dietary fats easier to digest and absorb.']],
  ['Pancreas', ['Releases digestive enzymes and bicarbonate into the small intestine.', 'Produces insulin and glucagon to help regulate blood glucose.', 'Connects digestion and metabolism through its exocrine and endocrine roles.']],
  ['Small intestine', ['Completes most chemical digestion of food.', 'Absorbs most nutrients into the blood or lymph.', 'Uses a folded lining with villi to create a very large surface area.']],
  ['Large intestine', ['Absorbs water and electrolytes from undigested material.', 'Compacts and stores waste as stool before elimination.', 'Houses a large community of microorganisms that interact with digestion and immunity.']],
  ['Rectum', ['Temporarily stores stool before a bowel movement.', 'Senses stretching as it fills.', 'Works with the anal sphincters during controlled elimination.']],
  ['Anus', ['Provides the final opening of the digestive tract.', 'Uses internal and external sphincters to control the release of stool.', 'Supports continence until a bowel movement is appropriate.']],
  ['Kidneys', ['Filter blood to remove wastes and form urine.', 'Regulate fluid, electrolytes, and acid-base balance.', 'Help control blood pressure and produce hormones involved in red blood cell production and bone health.']],
  ['Ureters', ['Carry urine from each kidney to the urinary bladder.', 'Use smooth-muscle contractions to move urine downward.', 'Enter the bladder in a way that helps limit backward flow.']],
  ['Urinary bladder', ['Stores urine until it is released.', 'Stretches as it fills and signals the urge to urinate.', 'Contracts to empty through the urethra.']],
  ['Urethra', ['Carries urine from the bladder to outside the body.', 'Passes through voluntary and involuntary sphincters that help control urination.', 'In people with a penis, it also carries semen during ejaculation.']],
  ['Spleen', ['Filters blood and removes old or damaged red blood cells.', 'Helps detect blood-borne microbes and support immune responses.', 'Stores some blood cells and platelets.']],
  ['Lymph nodes', ['Filter lymph fluid as it travels through the lymphatic system.', 'Provide meeting places where immune cells can recognise threats.', 'Often enlarge when immune activity increases nearby.']],
  ['Bone marrow', ['Produces red blood cells, white blood cells, and platelets.', 'Contains stem cells that give rise to many blood and immune cells.', 'Fills the central spaces of many bones.']],
  ['Skin', ['Forms a protective barrier against injury, microbes, and water loss.', 'Contains receptors for touch, temperature, pressure, and pain.', 'Helps regulate temperature and begins vitamin D production with sunlight exposure.']],
  ['Bones', ['Support the body and protect organs such as the brain, heart, and lungs.', 'Act as levers that muscles pull on to create movement.', 'Store minerals and contain marrow that makes blood cells.']],
  ['Skeletal muscles', ['Contract to move bones and body parts.', 'Maintain posture and stabilise joints.', 'Generate heat as they use energy.']],
  ['Joints', ['Connect bones and allow controlled movement.', 'Provide stability while permitting different ranges of motion.', 'Use structures such as cartilage, ligaments, and joint fluid to reduce wear.']],
  ['Cartilage', ['Provides smooth, low-friction surfaces in many joints.', 'Cushions and distributes load between bones.', 'Gives flexible support to structures such as the nose, ears, and airways.']],
  ['Tendons', ['Connect muscles to bones.', 'Transmit the pull of a contracting muscle to create movement.', 'Help stabilise joints during movement.']],
  ['Ligaments', ['Connect bone to bone at joints.', 'Limit excessive movement and help keep joints stable.', 'Provide sensory feedback about joint position and movement.']],
  ['Eyes', ['Focus light onto the retina.', 'Provide visual information about shape, colour, movement, and depth.', 'Adjust the amount of light entering through the pupil.']],
  ['Retina', ['Contains light-sensitive cells that detect light and colour.', 'Converts light into electrical signals.', 'Sends those signals to the brain through the optic nerve.']],
  ['Ears', ['Detect sound and help locate where it comes from.', 'Use the inner ear to sense head movement and balance.', 'Transform sound vibrations into nerve signals for the brain.']],
  ['Cochlea', ['Is the spiral-shaped inner-ear structure for hearing.', 'Uses fluid movement and tiny hair cells to detect sound frequencies.', 'Converts sound vibrations into electrical signals for the auditory nerve.']],
  ['Pituitary gland', ['Releases hormones that influence growth, reproduction, water balance, and other glands.', 'Works closely with the hypothalamus.', 'Acts as a major control point in the endocrine system.']],
  ['Thyroid gland', ['Produces hormones that help regulate metabolic rate.', 'Supports normal growth and development.', 'Uses iodine to make its main hormones.']],
  ['Adrenal glands', ['Produce hormones involved in stress responses.', 'Help regulate salt, water balance, and blood pressure.', 'Release hormones that influence metabolism and aspects of sexual development.']],
  ['Hypothalamus', ['Helps maintain internal balance, including temperature, hunger, thirst, and sleep.', 'Links the nervous system with the endocrine system.', 'Controls the pituitary gland through releasing and inhibiting hormones.']],
  ['Ovaries', ['Produce eggs (ova).', 'Release hormones including oestrogen and progesterone.', 'Support the menstrual cycle and reproductive function.']],
  ['Uterus', ['Provides the site where a fertilised egg can implant and develop during pregnancy.', 'Builds and sheds its lining during menstrual cycles when pregnancy does not occur.', 'Contracts during childbirth.']],
  ['Testes', ['Produce sperm cells.', 'Produce testosterone and other sex hormones.', 'Keep sperm production at a temperature slightly below core body temperature.']],
  ['Prostate gland', ['Adds fluid to semen.', 'Its secretions help support and protect sperm.', 'Surrounds part of the urethra below the bladder.']]
].map(([name, functions]) => ({ name, functions, bodyPart: true, cardKicker: 'Human body part', deckName: 'Human Body' }));

const usPresidentsDeck = [
  ['1st','George Washington','Unaffiliated','30 Apr 1789 – 4 Mar 1797','22 Feb 1732 – 14 Dec 1799','Commanded the Continental Army during the American Revolution and set the two-term precedent by leaving office voluntarily.'],
  ['2nd','John Adams','Federalist','4 Mar 1797 – 4 Mar 1801','30 Oct 1735 – 4 Jul 1826','The first president to live in the White House; he died on the same day as Thomas Jefferson, the 50th anniversary of independence.'],
  ['3rd','Thomas Jefferson','Democratic-Republican','4 Mar 1801 – 4 Mar 1809','13 Apr 1743 – 4 Jul 1826','Principal author of the Declaration of Independence; his administration completed the Louisiana Purchase.'],
  ['4th','James Madison','Democratic-Republican','4 Mar 1809 – 4 Mar 1817','16 Mar 1751 – 28 Jun 1836','Often called the Father of the Constitution; he led the United States during the War of 1812.'],
  ['5th','James Monroe','Democratic-Republican','4 Mar 1817 – 4 Mar 1825','28 Apr 1758 – 4 Jul 1831','His Monroe Doctrine opposed further European colonisation in the Americas.'],
  ['6th','John Quincy Adams','Democratic-Republican','4 Mar 1825 – 4 Mar 1829','11 Jul 1767 – 23 Feb 1848','Chosen by the House of Representatives after the disputed 1824 election; later served in the House and opposed slavery.'],
  ['7th','Andrew Jackson','Democratic','4 Mar 1829 – 4 Mar 1837','15 Mar 1767 – 8 Jun 1845','Expanded the political power of the presidency and signed the Indian Removal Act, with devastating consequences for Indigenous peoples.'],
  ['8th','Martin Van Buren','Democratic','4 Mar 1837 – 4 Mar 1841','5 Dec 1782 – 24 Jul 1862','The first president born after U.S. independence; his term began with the Panic of 1837.'],
  ['9th','William Henry Harrison','Whig','4 Mar 1841 – 4 Apr 1841','9 Feb 1773 – 4 Apr 1841','Died 31 days after inauguration, the shortest presidential term in U.S. history.'],
  ['10th','John Tyler','Whig','4 Apr 1841 – 4 Mar 1845','29 Mar 1790 – 18 Jan 1862','The first vice president to assume the presidency after a president died, establishing an important succession precedent.'],
  ['11th','James K. Polk','Democratic','4 Mar 1845 – 4 Mar 1849','2 Nov 1795 – 15 Jun 1849','Oversaw major territorial expansion after the annexation of Texas and the Mexican-American War.'],
  ['12th','Zachary Taylor','Whig','4 Mar 1849 – 9 Jul 1850','24 Nov 1784 – 9 Jul 1850','A celebrated general in the Mexican-American War who died while in office.'],
  ['13th','Millard Fillmore','Whig','9 Jul 1850 – 4 Mar 1853','7 Jan 1800 – 8 Mar 1874','Supported the Compromise of 1850, including the strengthened Fugitive Slave Act.'],
  ['14th','Franklin Pierce','Democratic','4 Mar 1853 – 4 Mar 1857','23 Nov 1804 – 8 Oct 1869','Signed the Kansas-Nebraska Act, which intensified conflict over slavery in U.S. territories.'],
  ['15th','James Buchanan','Democratic','4 Mar 1857 – 4 Mar 1861','23 Apr 1791 – 1 Jun 1868','His final months were dominated by the secession crisis that preceded the Civil War.'],
  ['16th','Abraham Lincoln','Republican','4 Mar 1861 – 15 Apr 1865','12 Feb 1809 – 15 Apr 1865','Led the Union through the Civil War, issued the Emancipation Proclamation, and was assassinated days after Confederate surrender.'],
  ['17th','Andrew Johnson','Democratic','15 Apr 1865 – 4 Mar 1869','29 Dec 1808 – 31 Jul 1875','Impeached by the House during Reconstruction and acquitted in the Senate by one vote.'],
  ['18th','Ulysses S. Grant','Republican','4 Mar 1869 – 4 Mar 1877','27 Apr 1822 – 23 Jul 1885','A Union commanding general during the Civil War; his presidency supported Reconstruction but was marked by major scandals among officials.'],
  ['19th','Rutherford B. Hayes','Republican','4 Mar 1877 – 4 Mar 1881','4 Oct 1822 – 17 Jan 1893','His disputed election was resolved by the Compromise of 1877, after which federal Reconstruction ended.'],
  ['20th','James A. Garfield','Republican','4 Mar 1881 – 19 Sep 1881','19 Nov 1831 – 19 Sep 1881','Was shot four months into office and died after prolonged medical treatment.'],
  ['21st','Chester A. Arthur','Republican','19 Sep 1881 – 4 Mar 1885','5 Oct 1829 – 18 Nov 1886','Despite ties to patronage politics, he signed the Pendleton Civil Service Reform Act.'],
  ['22nd & 24th','Grover Cleveland','Democratic','4 Mar 1885 – 4 Mar 1889; 4 Mar 1893 – 4 Mar 1897','18 Mar 1837 – 24 Jun 1908','The only president to serve non-consecutive terms, creating two separate presidential numbers.'],
  ['23rd','Benjamin Harrison','Republican','4 Mar 1889 – 4 Mar 1893','20 Aug 1833 – 13 Mar 1901','Signed the Sherman Antitrust Act, an early federal law aimed at curbing monopolies.'],
  ['25th','William McKinley','Republican','4 Mar 1897 – 14 Sep 1901','29 Jan 1843 – 14 Sep 1901','Led the country during the Spanish-American War and was assassinated in 1901.'],
  ['26th','Theodore Roosevelt','Republican','14 Sep 1901 – 4 Mar 1909','27 Oct 1858 – 6 Jan 1919','Advanced conservation, trust-busting, and the Panama Canal; he became president at age 42.'],
  ['27th','William Howard Taft','Republican','4 Mar 1909 – 4 Mar 1913','15 Sep 1857 – 8 Mar 1930','Later became Chief Justice of the United States, the only person to hold both offices.'],
  ['28th','Woodrow Wilson','Democratic','4 Mar 1913 – 4 Mar 1921','28 Dec 1856 – 3 Feb 1924','Led the United States through World War I and promoted the League of Nations.'],
  ['29th','Warren G. Harding','Republican','4 Mar 1921 – 2 Aug 1923','2 Nov 1865 – 2 Aug 1923','Died in office; scandals in his administration, including Teapot Dome, emerged soon afterward.'],
  ['30th','Calvin Coolidge','Republican','2 Aug 1923 – 4 Mar 1929','4 Jul 1872 – 5 Jan 1933','Known for limited-government views and for succeeding Harding after his death.'],
  ['31st','Herbert Hoover','Republican','4 Mar 1929 – 4 Mar 1933','10 Aug 1874 – 20 Oct 1964','His administration was overwhelmed by the onset of the Great Depression.'],
  ['32nd','Franklin D. Roosevelt','Democratic','4 Mar 1933 – 12 Apr 1945','30 Jan 1882 – 12 Apr 1945','Led the New Deal and most of World War II; he was elected to four terms.'],
  ['33rd','Harry S. Truman','Democratic','12 Apr 1945 – 20 Jan 1953','8 May 1884 – 26 Dec 1972','Authorized the use of atomic bombs against Hiroshima and Nagasaki and supported the Marshall Plan.'],
  ['34th','Dwight D. Eisenhower','Republican','20 Jan 1953 – 20 Jan 1961','14 Oct 1890 – 28 Mar 1969','Supreme Allied Commander in Europe during World War II; signed the Federal-Aid Highway Act.'],
  ['35th','John F. Kennedy','Democratic','20 Jan 1961 – 22 Nov 1963','29 May 1917 – 22 Nov 1963','Managed the Cuban Missile Crisis and set the goal of landing a person on the Moon; assassinated in Dallas.'],
  ['36th','Lyndon B. Johnson','Democratic','22 Nov 1963 – 20 Jan 1969','27 Aug 1908 – 22 Jan 1973','Signed landmark civil-rights legislation and pursued Great Society social programs while escalating the Vietnam War.'],
  ['37th','Richard Nixon','Republican','20 Jan 1969 – 9 Aug 1974','9 Jan 1913 – 22 Apr 1994','Opened diplomatic relations with the Peoples Republic of China and resigned amid the Watergate scandal.'],
  ['38th','Gerald Ford','Republican','9 Aug 1974 – 20 Jan 1977','14 Jul 1913 – 26 Dec 2006','The only president never elected president or vice president; he pardoned Nixon.'],
  ['39th','Jimmy Carter','Democratic','20 Jan 1977 – 20 Jan 1981','1 Oct 1924 – 29 Dec 2024','Brokered the Camp David Accords between Egypt and Israel and later received the Nobel Peace Prize.'],
  ['40th','Ronald Reagan','Republican','20 Jan 1981 – 20 Jan 1989','6 Feb 1911 – 5 Jun 2004','A former actor and California governor whose presidency shaped late Cold War politics.'],
  ['41st','George H. W. Bush','Republican','20 Jan 1989 – 20 Jan 1993','12 Jun 1924 – 30 Nov 2018','Led the U.S.-led coalition in the Gulf War as the Soviet Union dissolved.'],
  ['42nd','Bill Clinton','Democratic','20 Jan 1993 – 20 Jan 2001','Born 19 Aug 1946','His administration saw a late-1990s federal budget surplus; he was impeached by the House and acquitted by the Senate.'],
  ['43rd','George W. Bush','Republican','20 Jan 2001 – 20 Jan 2009','Born 6 Jul 1946','His presidency was defined by the September 11 attacks and wars in Afghanistan and Iraq.'],
  ['44th','Barack Obama','Democratic','20 Jan 2009 – 20 Jan 2017','Born 4 Aug 1961','The first African American president; signed the Affordable Care Act.'],
  ['45th & 47th','Donald J. Trump','Republican','20 Jan 2017 – 20 Jan 2021; 20 Jan 2025 – present','Born 14 Jun 1946','The second president to serve non-consecutive terms and the first since Grover Cleveland.'],
  ['46th','Joe Biden','Democratic','20 Jan 2021 – 20 Jan 2025','Born 20 Nov 1942','Previously served as vice president from 2009 to 2017; signed the Bipartisan Infrastructure Law.']
].map(([number, name, affiliation, term, lifespan, fact]) => ({ number, name, affiliation, term, lifespan, facts: [fact], usPresident: true, cardKicker: 'U.S. President', deckName: 'U.S. Presidents' }));

const australianPrimeMinistersDeck = [
  ['1st','Edmund Barton','Protectionist','1 Jan 1901 – 24 Sep 1903','18 Jan 1849 – 7 Jan 1920','Australias first prime minister; later served as a founding justice of the High Court.'],
  ['2nd','Alfred Deakin','Protectionist','24 Sep 1903 – 27 Apr 1904; 5 Jul 1905 – 13 Nov 1908; 2 Jun 1909 – 29 Apr 1910','3 Aug 1856 – 7 Oct 1919','A leading figure in Federation who served three non-consecutive terms.'],
  ['3rd','Chris Watson','Australian Labor Party','27 Apr 1904 – 18 Aug 1904','9 Apr 1867 – 18 Nov 1941','Became prime minister at age 37, making him Australias youngest prime minister.'],
  ['4th','George Reid','Free Trade Party','18 Aug 1904 – 5 Jul 1905','25 Feb 1845 – 12 Sep 1918','A prominent free-trade advocate and later Australian High Commissioner to the United Kingdom.'],
  ['5th','Andrew Fisher','Australian Labor Party','13 Nov 1908 – 2 Jun 1909; 29 Apr 1910 – 24 Jun 1913; 17 Sep 1914 – 27 Oct 1915','29 Aug 1862 – 22 Oct 1928','His government introduced major reforms including the first national bank and Commonwealth notes.'],
  ['6th','Joseph Cook','Commonwealth Liberal Party','24 Jun 1913 – 17 Sep 1914','7 Dec 1860 – 30 Jul 1947','His governments double dissolution election in 1914 was the first under the Australian Constitution.'],
  ['7th','Billy Hughes','Australian Labor Party; Nationalist','27 Oct 1915 – 9 Feb 1923','25 Sep 1862 – 28 Oct 1952','Led Australia through most of World War I and campaigned unsuccessfully for conscription.'],
  ['8th','Stanley Bruce','Nationalist','9 Feb 1923 – 22 Oct 1929','15 Apr 1883 – 25 Aug 1967','Was the first sitting prime minister to lose his own seat at a federal election.'],
  ['9th','James Scullin','Australian Labor Party','22 Oct 1929 – 6 Jan 1932','18 Sep 1876 – 28 Jan 1953','Took office just before the Great Depression and faced its most severe Australian economic effects.'],
  ['10th','Joseph Lyons','United Australia Party','6 Jan 1932 – 7 Apr 1939','15 Sep 1879 – 7 Apr 1939','Died in office, the first Australian prime minister to do so.'],
  ['11th','Earle Page','Country Party','7 Apr 1939 – 26 Apr 1939','8 Aug 1880 – 20 Dec 1961','Served as a caretaker prime minister for 20 days after Lyons died.'],
  ['12th','Robert Menzies','United Australia Party; Liberal Party','26 Apr 1939 – 29 Aug 1941; 19 Dec 1949 – 26 Jan 1966','20 Dec 1894 – 15 May 1978','Australias longest-serving prime minister, serving more than 18 years in total.'],
  ['13th','Arthur Fadden','Country Party','29 Aug 1941 – 7 Oct 1941','13 Apr 1894 – 21 Apr 1973','Held office for 40 days before losing the confidence of the House of Representatives.'],
  ['14th','John Curtin','Australian Labor Party','7 Oct 1941 – 5 Jul 1945','8 Jan 1885 – 5 Jul 1945','Led Australia through much of World War II and died while still prime minister.'],
  ['15th','Frank Forde','Australian Labor Party','6 Jul 1945 – 13 Jul 1945','18 Jul 1890 – 28 Jan 1983','Served for eight days after Curtins death, Australias shortest prime ministerial term.'],
  ['16th','Ben Chifley','Australian Labor Party','13 Jul 1945 – 19 Dec 1949','22 Sep 1885 – 13 Jun 1951','His post-war government established Australian citizenship and the Snowy Mountains Scheme.'],
  ['17th','Harold Holt','Liberal Party','26 Jan 1966 – 19 Dec 1967','5 Aug 1908 – 17 Dec 1967','Disappeared while swimming near Portsea in 1967 and was presumed drowned.'],
  ['18th','John McEwen','Country Party','19 Dec 1967 – 10 Jan 1968','29 Mar 1900 – 20 Nov 1980','Served as caretaker prime minister while the Liberal Party chose a new leader.'],
  ['19th','John Gorton','Liberal Party','10 Jan 1968 – 10 Mar 1971','9 Sep 1911 – 19 May 2002','The only Australian prime minister to have been a senator while holding the office.'],
  ['20th','William McMahon','Liberal Party','10 Mar 1971 – 5 Dec 1972','23 Feb 1908 – 31 Mar 1988','His government was defeated by Labor under Gough Whitlam in the 1972 election.'],
  ['21st','Gough Whitlam','Australian Labor Party','5 Dec 1972 – 11 Nov 1975','11 Jul 1916 – 21 Oct 2014','His government expanded social programs and was dismissed by the Governor-General during the 1975 constitutional crisis.'],
  ['22nd','Malcolm Fraser','Liberal Party','11 Nov 1975 – 11 Mar 1983','21 May 1930 – 20 Mar 2015','His government accepted large numbers of Vietnamese refugees and pursued economic deregulation.'],
  ['23rd','Bob Hawke','Australian Labor Party','11 Mar 1983 – 20 Dec 1991','9 Dec 1929 – 16 May 2019','A former ACTU president whose government introduced Medicare and floated the Australian dollar.'],
  ['24th','Paul Keating','Australian Labor Party','20 Dec 1991 – 11 Mar 1996','Born 18 Jan 1944','His government introduced compulsory superannuation and the Native Title Act 1993.'],
  ['25th','John Howard','Liberal Party','11 Mar 1996 – 3 Dec 2007','Born 26 Jul 1939','His government introduced the Goods and Services Tax and led Australia into the Iraq War.'],
  ['26th','Kevin Rudd','Australian Labor Party','3 Dec 2007 – 24 Jun 2010; 27 Jun 2013 – 18 Sep 2013','Born 21 Sep 1957','Delivered the 2008 National Apology to the Stolen Generations and served two non-consecutive terms.'],
  ['27th','Julia Gillard','Australian Labor Party','24 Jun 2010 – 27 Jun 2013','Born 29 Sep 1961','Australias first woman prime minister; her minority government introduced the National Disability Insurance Scheme.'],
  ['28th','Tony Abbott','Liberal Party','18 Sep 2013 – 15 Sep 2015','Born 4 Nov 1957','His government repealed Australias carbon pricing scheme.'],
  ['29th','Malcolm Turnbull','Liberal Party','15 Sep 2015 – 24 Aug 2018','Born 24 Oct 1954','His government legislated marriage equality following the 2017 postal survey.'],
  ['30th','Scott Morrison','Liberal Party','24 Aug 2018 – 23 May 2022','Born 13 May 1968','Led the federal response to the COVID-19 pandemic and the 2019–20 bushfire season.'],
  ['31st','Anthony Albanese','Australian Labor Party','23 May 2022 – present','Born 2 Mar 1963','Led the successful 2022 federal election campaign and his government passed a national climate-target law.']
].map(([number, name, affiliation, term, lifespan, fact]) => ({ number, name, affiliation, term, lifespan, facts: [fact], australianPrimeMinister: true, cardKicker: 'Australian Prime Minister', deckName: 'Australian Prime Ministers' }));
const affixes = [
  ['pre-', 'Prefix', 'Before; earlier.'], ['re-', 'Prefix', 'Again; back.'], ['un-', 'Prefix', 'Not; the opposite of.'], ['mis-', 'Prefix', 'Wrongly; badly.'], ['anti-', 'Prefix', 'Against; opposed to.'], ['inter-', 'Prefix', 'Between; among.'], ['trans-', 'Prefix', 'Across; beyond; through.'], ['sub-', 'Prefix', 'Under; below.'], ['bio-', 'Prefix', 'Life; living things.'], ['geo-', 'Prefix', 'Earth; land.'],
  ['-able', 'Suffix', 'Capable of; able to be.'], ['-less', 'Suffix', 'Without.'], ['-ment', 'Suffix', 'An action, process, or result.'], ['-tion', 'Suffix', 'An action, process, or state.'], ['-ist', 'Suffix', 'A person connected with a practice or belief.'], ['-ize', 'Suffix', 'To make; to become.'], ['-ology', 'Suffix', 'The study of a subject.'], ['-phobia', 'Suffix', 'Fear of something.'], ['-scope', 'Suffix', 'An instrument for seeing or examining.'], ['-ful', 'Suffix', 'Full of; having.']
  ,['a-', 'Prefix', 'Not; without.'], ['ab-', 'Prefix', 'Away from.'], ['ad-', 'Prefix', 'Toward.'], ['auto-', 'Prefix', 'Self.'], ['bene-', 'Prefix', 'Good; well.'], ['bi-', 'Prefix', 'Two.'], ['circum-', 'Prefix', 'Around.'], ['co-', 'Prefix', 'Together; with.'], ['contra-', 'Prefix', 'Against.'], ['de-', 'Prefix', 'Down; away; remove.'], ['dis-', 'Prefix', 'Apart; not; opposite of.'], ['en-', 'Prefix', 'Put into; make.'], ['ex-', 'Prefix', 'Out of; former.'], ['extra-', 'Prefix', 'Outside; beyond.'], ['fore-', 'Prefix', 'Before; in front.'], ['hetero-', 'Prefix', 'Different.'], ['homo-', 'Prefix', 'Same.'], ['hyper-', 'Prefix', 'Over; excessive.'], ['hypo-', 'Prefix', 'Under; below normal.'], ['il-', 'Prefix', 'Not.'], ['im-', 'Prefix', 'Not; into.'], ['in-', 'Prefix', 'Not; in.'], ['infra-', 'Prefix', 'Below.'], ['macro-', 'Prefix', 'Large.'], ['mal-', 'Prefix', 'Badly; wrong.'], ['micro-', 'Prefix', 'Small.'], ['mid-', 'Prefix', 'Middle.'], ['mono-', 'Prefix', 'One.'], ['multi-', 'Prefix', 'Many.'], ['non-', 'Prefix', 'Not.'], ['over-', 'Prefix', 'Too much; above.'], ['para-', 'Prefix', 'Beside; beyond.'], ['post-', 'Prefix', 'After.'], ['pro-', 'Prefix', 'For; forward.'], ['pseudo-', 'Prefix', 'False.'], ['semi-', 'Prefix', 'Half; partly.'], ['super-', 'Prefix', 'Above; beyond.'], ['tele-', 'Prefix', 'Far; at a distance.'], ['tri-', 'Prefix', 'Three.'], ['ultra-', 'Prefix', 'Beyond; extreme.'], ['under-', 'Prefix', 'Below; too little.'], ['uni-', 'Prefix', 'One.'],
  ['-acy', 'Suffix', 'A state or quality.'], ['-al', 'Suffix', 'Relating to.'], ['-ance', 'Suffix', 'A state or action.'], ['-ant', 'Suffix', 'A person or thing that does.'], ['-ary', 'Suffix', 'Relating to; a place for.'], ['-ate', 'Suffix', 'To make; to become.'], ['-dom', 'Suffix', 'A state, condition, or domain.'], ['-ed', 'Suffix', 'In a completed state.'], ['-eer', 'Suffix', 'A person involved in.'], ['-ence', 'Suffix', 'A state or quality.'], ['-er', 'Suffix', 'A person or thing that does.'], ['-ery', 'Suffix', 'A place or collection.'], ['-esque', 'Suffix', 'In the style of.'], ['-ess', 'Suffix', 'Female person.'], ['-hood', 'Suffix', 'A state or relationship.'], ['-ic', 'Suffix', 'Relating to.'], ['-ify', 'Suffix', 'To make; to cause to become.'], ['-ing', 'Suffix', 'An action or process.'], ['-ion', 'Suffix', 'An action or condition.'], ['-ish', 'Suffix', 'Somewhat like.'], ['-ism', 'Suffix', 'A belief, practice, or system.'], ['-ity', 'Suffix', 'A state or quality.'], ['-ive', 'Suffix', 'Tending to; having the nature of.'], ['-ize', 'Suffix', 'To make or become.'], ['-let', 'Suffix', 'Small.'], ['-ling', 'Suffix', 'Small; young.'], ['-ly', 'Suffix', 'In a manner.'], ['-ness', 'Suffix', 'A state or quality.'], ['-or', 'Suffix', 'A person or thing that does.'], ['-ory', 'Suffix', 'Relating to; a place for.'], ['-ous', 'Suffix', 'Full of; having.'], ['-ship', 'Suffix', 'A condition, skill, or relationship.'], ['-some', 'Suffix', 'Likely to cause; characterised by.'], ['-th', 'Suffix', 'A state or quality.'], ['-ty', 'Suffix', 'A state or quality.'], ['-ward', 'Suffix', 'In a direction.'], ['-wise', 'Suffix', 'In relation to; in a direction.'], ['-y', 'Suffix', 'Characterised by; full of.']
];

const affixExamples = {
  'pre-': 'preview, prehistoric, preheat', 're-': 'rewrite, return, reconsider', 'un-': 'unfair, unhappy, unlock', 'mis-': 'misread, misuse, misunderstand', 'anti-': 'antibiotic, antisocial, anticlimax', 'inter-': 'international, interact, interconnect', 'trans-': 'transport, transform, transatlantic', 'sub-': 'submarine, subset, substandard', 'bio-': 'biology, biography, biodegradable', 'geo-': 'geography, geology, geocentric',
  '-able': 'readable, portable, reliable', '-less': 'fearless, powerless, careless', '-ment': 'development, enjoyment, movement', '-tion': 'action, invention, education', '-ist': 'artist, scientist, pianist', '-ize': 'organize, modernize, realize', '-ology': 'biology, geology, psychology', '-phobia': 'arachnophobia, claustrophobia, xenophobia', '-scope': 'microscope, telescope, periscope', '-ful': 'helpful, beautiful, thoughtful',
  'a-': 'amoral, atypical, atheist', 'ab-': 'absent, abstain, abduct', 'ad-': 'adapt, adhere, advance', 'auto-': 'autobiography, automobile, autopilot', 'bene-': 'benefit, benevolent, benefactor', 'bi-': 'bicycle, bilingual, bipartisan', 'circum-': 'circumnavigate, circumference, circumstance', 'co-': 'cooperate, coauthor, coexist', 'contra-': 'contradict, contrast, contraceptive', 'de-': 'devalue, defrost, decentralize', 'dis-': 'disagree, disconnect, dishonest', 'en-': 'enable, enrich, enlarge', 'ex-': 'export, exclude, ex-president', 'extra-': 'extraordinary, extracurricular, extraterrestrial', 'fore-': 'forecast, foretell, foreground', 'hetero-': 'heterogeneous, heterosexual, heterodox', 'homo-': 'homogeneous, homophone, homonym', 'hyper-': 'hyperactive, hypersensitive, hypertension', 'hypo-': 'hypothermia, hypoglycaemia, hypothesis', 'il-': 'illegal, illogical, illiterate', 'im-': 'impossible, impatient, imperfect', 'in-': 'inactive, invisible, inaccurate', 'infra-': 'infrastructure, infrared, infrasonic', 'macro-': 'macroeconomics, macrocosm, macrostructure', 'mal-': 'malfunction, malpractice, malnutrition', 'micro-': 'microscope, microchip, microorganism', 'mid-': 'midday, midpoint, midterm', 'mono-': 'monologue, monorail, monochrome', 'multi-': 'multicultural, multimedia, multitask', 'non-': 'nonfiction, nonstop, nonverbal', 'over-': 'overcook, overestimate, overconfident', 'para-': 'paralegal, paranormal, parallel', 'post-': 'postwar, postgraduate, postpone', 'pro-': 'promote, progress, pro-democracy', 'pseudo-': 'pseudoscience, pseudonym, pseudo-intellectual', 'semi-': 'semicircle, semicolon, semiannual', 'super-': 'superhuman, supermarket, superpower', 'tele-': 'telephone, television, telecommute', 'tri-': 'triangle, tricycle, trilingual', 'ultra-': 'ultraviolet, ultramodern, ultralight', 'under-': 'underestimate, undercook, underground', 'uni-': 'unicorn, unilateral, uniform',
  '-acy': 'privacy, accuracy, democracy', '-al': 'national, musical, personal', '-ance': 'attendance, resistance, importance', '-ant': 'assistant, participant, inhabitant', '-ary': 'library, vocabulary, planetary', '-ate': 'activate, separate, create', '-dom': 'freedom, kingdom, wisdom', '-ed': 'walked, painted, baked', '-eer': 'engineer, volunteer, mountaineer', '-ence': 'difference, patience, evidence', '-er': 'teacher, runner, builder', '-ery': 'bakery, machinery, jewellery', '-esque': 'picturesque, statuesque, Kafkaesque', '-ess': 'actress, hostess, lioness', '-hood': 'childhood, neighbourhood, brotherhood', '-ic': 'poetic, historic, scientific', '-ify': 'clarify, simplify, beautify', '-ing': 'reading, swimming, building', '-ion': 'decision, expansion, celebration', '-ish': 'greenish, childish, foolish', '-ism': 'realism, capitalism, tourism', '-ity': 'clarity, equality, possibility', '-ive': 'creative, persuasive, defensive', '-let': 'booklet, droplet, piglet', '-ling': 'duckling, seedling, underling', '-ly': 'quickly, carefully, happily', '-ness': 'kindness, darkness, happiness', '-or': 'actor, creator, conductor', '-ory': 'factory, laboratory, advisory', '-ous': 'dangerous, curious, famous', '-ship': 'friendship, leadership, membership', '-some': 'troublesome, wholesome, fearsome', '-th': 'warmth, growth, depth', '-ty': 'safety, loyalty, variety', '-ward': 'forward, homeward, eastward', '-wise': 'clockwise, otherwise, lengthwise', '-y': 'rainy, messy, healthy'
};

const linguisticsDeck = affixes.map(([name, cardKicker, meaning]) => ({ name, cardKicker, meaning, examples: affixExamples[name], deckName: 'Prefixes and Suffixes' }));

const ologyDeck = [
  ['Acarology', 'The study of mites and ticks.'],
  ['Actinology', 'The study of the effects of radiation, especially light, on living things.'],
  ['Adipology', 'The study of adipose tissue (body fat).'],
  ['Aerobiology', 'The study of airborne organisms and biological particles such as pollen and spores.'],
  ['Aerology', 'The study of the atmosphere, especially its upper layers.'],
  ['Aerometeorology', 'The study of weather as it affects aviation.'],
  ['Aeronomy', 'The study of the upper atmosphere and its interaction with space.'],
  ['Agnotology', 'The study of culturally produced ignorance, doubt, or misinformation.'],
  ['Agrobiology', 'The study of plants, animals, and other life in agricultural systems.'],
  ['Agrology', 'The study of soils in relation to crop production.'],
  ['Algology', 'The study of algae.'],
  ['Allergology', 'The study of allergies and allergic disease.'],
  ['Amphibiology', 'The study of amphibians.'],
  ['Andrology', 'The study of male reproductive health.'],
  ['Angelology', 'The theological study of angels.'],
  ['Angiology', 'The study of blood vessels and lymphatic vessels.'],
  ['Anthropology', 'The study of humans, including societies, cultures, biology, and the past.'],
  ['Apiology', 'The study of bees.'],
  ['Arachnology', 'The study of arachnids, including spiders, scorpions, and ticks.'],
  ['Araneology', 'The study of spiders.'],
  ['Archaeobotany', 'The study of plant remains from archaeological sites.'],
  ['Archaeology', 'The study of the human past through material remains.'],
  ['Archaeozoology', 'The study of animal remains from archaeological sites.'],
  ['Areology', 'The study of Mars.'],
  ['Arthrology', 'The study of joints.'],
  ['Arthropodology', 'The study of arthropods such as insects, arachnids, and crustaceans.'],
  ['Assyriology', 'The study of the languages, history, and cultures of ancient Mesopotamia, especially Assyria and Babylonia.'],
  ['Astacology', 'The study of crayfish.'],
  ['Astrobiology', 'The study of life in the universe, including the possibility of life beyond Earth.'],
  ['Astrogeology', 'The study of the geology of planets, moons, and other celestial bodies.'],
  ['Audiology', 'The study of hearing, balance, and related disorders.'],
  ['Autecology', 'The study of an individual species in relation to its environment.'],
  ['Axiology', 'The philosophical study of value, including ethics and aesthetics.'],
  ['Bacteriology', 'The study of bacteria.'],
  ['Balneology', 'The study of therapeutic bathing and mineral waters.'],
  ['Bibliology', 'The study of books and writings; in theology, the study of sacred scripture.'],
  ['Biogeology', 'The study of interactions between life and Earth’s physical processes.'],
  ['Biogerontology', 'The study of the biological processes of ageing.'],
  ['Biology', 'The study of living organisms and life processes.'],
  ['Biometeorology', 'The study of how weather and climate affect living things.'],
  ['Biopsychology', 'The study of how biological processes influence behaviour and mental life.'],
  ['Bryology', 'The study of mosses, liverworts, and hornworts.'],
  ['Campanology', 'The study of bells and bell-ringing.'],
  ['Carcinology', 'The study of crustaceans.'],
  ['Cardiology', 'The study of the heart and circulatory system.'],
  ['Cetology', 'The study of whales, dolphins, and porpoises.'],
  ['Chiropterology', 'The study of bats.'],
  ['Chronobiology', 'The study of biological rhythms, such as sleep–wake cycles.'],
  ['Climatology', 'The study of climate and long-term weather patterns.'],
  ['Coccidology', 'The study of scale insects and mealybugs.'],
  ['Coleopterology', 'The study of beetles.'],
  ['Conchology', 'The study of mollusc shells.'],
  ['Cosmology', 'The study of the origin, structure, and evolution of the universe.'],
  ['Coprology', 'The study of faeces, often for medical or archaeological evidence.'],
  ['Craniology', 'The study of skulls.'],
  ['Criminology', 'The study of crime, criminal behaviour, and the criminal justice system.'],
  ['Cryobiology', 'The study of living things at very low temperatures.'],
  ['Cryology', 'The study of ice, snow, and frozen ground.'],
  ['Cryptology', 'The study of secure communication, including codes and ciphers.'],
  ['Cytology', 'The study of cells.'],
  ['Dactylology', 'The study or use of finger signs, especially manual alphabets.'],
  ['Deipnology', 'The study of dining and meals, especially in historical cultures.'],
  ['Demonology', 'The study of demons in religious and cultural traditions.'],
  ['Dendrochronology', 'The study of tree rings to date wood and reconstruct past environments.'],
  ['Dendrology', 'The study of trees and other woody plants.'],
  ['Deontology', 'The study of duty and obligation in ethics.'],
  ['Dermatology', 'The study of the skin, hair, and nails.'],
  ['Dialectology', 'The study of regional and social varieties of language.'],
  ['Dipterology', 'The study of flies.'],
  ['Ecotoxicology', 'The study of how pollutants affect ecosystems and living things.'],
  ['Edaphology', 'The study of how soils influence living things, especially plants.'],
  ['Egyptology', 'The study of ancient Egyptian language, history, culture, and archaeology.'],
  ['Ecclesiology', 'The study of the nature and structure of the Christian Church.'],
  ['Ecology', 'The study of relationships between organisms and their environments.'],
  ['Electrobiology', 'The study of electrical phenomena in living organisms.'],
  ['Embryology', 'The study of embryos and their development.'],
  ['Endocrinology', 'The study of hormones and the endocrine system.'],
  ['Enology', 'The study of wine and winemaking.'],
  ['Entomology', 'The study of insects.'],
  ['Epidemiology', 'The study of patterns, causes, and effects of health and disease in populations.'],
  ['Epigraphy', 'The study of inscriptions and writing on durable materials.'],
  ['Epistemology', 'The philosophical study of knowledge and justified belief.'],
  ['Eschatology', 'The study of final events or the end of the world in religious belief.'],
  ['Ethnobiology', 'The study of relationships between people, cultures, and living things.'],
  ['Ethnobotany', 'The study of how people and cultures use and understand plants.'],
  ['Ethnoecology', 'The study of how cultural groups understand and interact with ecosystems.'],
  ['Ethnology', 'The comparative study of peoples and cultures.'],
  ['Ethnomusicology', 'The study of music in its social and cultural contexts.'],
  ['Ethnozoology', 'The study of relationships between people, cultures, and animals.'],
  ['Ethology', 'The study of animal behaviour, especially in natural conditions.'],
  ['Etiology', 'The study of causes or origins, especially of diseases.'],
  ['Etymology', 'The study of word origins and how words change over time.'],
  ['Exobiology', 'The study of possible life beyond Earth; another name for astrobiology.'],
  ['Exoplanetology', 'The study of planets orbiting stars other than the Sun.'],
  ['Felinology', 'The study of domestic cats.'],
  ['Fetology', 'The study of fetuses and fetal development.'],
  ['Garbology', 'The study of waste and refuse to learn about people and societies.'],
  ['Gemmology', 'The study of gemstones.'],
  ['Genealogy', 'The study and tracing of family histories and lines of descent.'],
  ['Geobiology', 'The study of interactions between organisms and Earth systems.'],
  ['Geochronology', 'The study of the age of Earth materials and events.'],
  ['Geology', 'The study of Earth’s materials, structure, processes, and history.'],
  ['Geomorphology', 'The study of landforms and the processes that shape them.'],
  ['Gerontology', 'The study of ageing and older adulthood.'],
  ['Glaciology', 'The study of glaciers, ice sheets, and other forms of ice.'],
  ['Glycobiology', 'The study of carbohydrates and sugar-containing molecules in biology.'],
  ['Gnotobiology', 'The study of organisms with known or controlled microorganisms.'],
  ['Graphology', 'The analysis of handwriting, often used as a claimed indicator of personality.'],
  ['Gynecology', 'The study of the female reproductive system and related health.'],
  ['Haematology', 'The study of blood and blood-forming tissues.'],
  ['Heliobiology', 'The study of the effects of solar activity on living organisms.'],
  ['Heliology', 'The study of the Sun.'],
  ['Helminthology', 'The study of parasitic worms.'],
  ['Hepatology', 'The study of the liver, gallbladder, and biliary system.'],
  ['Herpetology', 'The study of reptiles and amphibians.'],
  ['Histology', 'The study of tissues at the microscopic level.'],
  ['Histopathology', 'The study of disease in tissues examined under a microscope.'],
  ['Hippology', 'The study of horses.'],
  ['Horology', 'The study and measurement of time, including clocks and watches.'],
  ['Hydrobiology', 'The study of life in water.'],
  ['Hydrology', 'The study of water on, below, and above Earth’s surface.'],
  ['Hydrometeorology', 'The study of water and energy exchange between Earth’s surface and atmosphere.'],
  ['Hymenopterology', 'The study of ants, bees, wasps, and sawflies.'],
  ['Ichthyology', 'The study of fish.'],
  ['Ichthyopathology', 'The study of diseases of fish.'],
  ['Iconology', 'The study of images, symbols, and their cultural meanings.'],
  ['Immunology', 'The study of the immune system.'],
  ['Immunopathology', 'The study of diseases caused by or involving immune-system dysfunction.'],
  ['Indology', 'The study of the languages, history, religions, and cultures of the Indian subcontinent.'],
  ['Islamology', 'The academic study of Islam, its texts, history, and cultures.'],
  ['Karyology', 'The study of cell nuclei and chromosomes.'],
  ['Kinesiology', 'The study of human movement.'],
  ['Kymatology', 'The study of waves and wave motion.'],
  ['Laryngology', 'The study of the larynx and voice disorders.'],
  ['Lepidopterology', 'The study of butterflies and moths.'],
  ['Lexicology', 'The study of words, vocabulary, and their meanings.'],
  ['Lichenology', 'The study of lichens.'],
  ['Limnology', 'The study of inland waters such as lakes, rivers, and wetlands.'],
  ['Lithology', 'The study of the physical characteristics of rocks.'],
  ['Malacology', 'The study of molluscs.'],
  ['Mammalogy', 'The study of mammals.'],
  ['Mastology', 'The study of the breast and breast diseases.'],
  ['Melittology', 'The study of bees.'],
  ['Meteorology', 'The study of the atmosphere and weather.'],
  ['Methodology', 'The study of methods used in a field of inquiry.'],
  ['Microbiology', 'The study of microscopic organisms.'],
  ['Micropalaeontology', 'The study of microscopic fossils.'],
  ['Mineralogy', 'The study of minerals.'],
  ['Molinology', 'The study of mills and milling technology.'],
  ['Morphology', 'The study of form and structure in organisms or words.'],
  ['Museology', 'The study of museums and how they collect, interpret, and care for objects.'],
  ['Musicology', 'The study of music, including its history, theory, and cultural contexts.'],
  ['Mycology', 'The study of fungi.'],
  ['Myology', 'The study of muscles.'],
  ['Myrmecology', 'The study of ants.'],
  ['Nanobiology', 'The study of biological processes at the nanoscale.'],
  ['Nematology', 'The study of nematodes (roundworms).'],
  ['Nephology', 'The study of clouds.'],
  ['Nephrology', 'The study of the kidneys and kidney disease.'],
  ['Neurobiology', 'The study of the biology of the nervous system.'],
  ['Neuroethology', 'The study of the neural basis of natural animal behaviour.'],
  ['Neurology', 'The study of the nervous system and its disorders.'],
  ['Neuropathology', 'The study of diseases of the nervous system.'],
  ['Neuropsychology', 'The study of how brain function relates to thought, emotion, and behaviour.'],
  ['Nomology', 'The study of laws and law-like principles.'],
  ['Nosology', 'The study and classification of diseases.'],
  ['Numismatology', 'The study of coins, currency, medals, and related objects.'],
  ['Oceanology', 'The study of oceans and their physical, chemical, and biological systems.'],
  ['Odontology', 'The study of teeth and dental health.'],
  ['Oenology', 'The study of wine and winemaking.'],
  ['Olfactology', 'The study of smell and the sense of olfaction.'],
  ['Oncology', 'The study of cancer and tumours.'],
  ['Onomasiology', 'The study of concepts and the names used to express them.'],
  ['Ontology', 'The philosophical study of being, existence, and what kinds of things exist.'],
  ['Oology', 'The study of eggs, especially birds’ eggs.'],
  ['Oomycetology', 'The study of oomycetes, commonly called water molds.'],
  ['Ophidiology', 'The study of snakes.'],
  ['Ophthalmology', 'The study of the eyes and eye diseases.'],
  ['Ornithology', 'The study of birds.'],
  ['Orology', 'The study of mountains and mountain environments.'],
  ['Orthopterology', 'The study of grasshoppers, crickets, katydids, and related insects.'],
  ['Osteoarchaeology', 'The study of human skeletal remains from archaeological sites.'],
  ['Osteology', 'The study of bones.'],
  ['Osteopathology', 'The study of diseases of bone.'],
  ['Otology', 'The study of the ear and its diseases.'],
  ['Palaeobiology', 'The study of ancient life using fossils and biological methods.'],
  ['Palaeobotany', 'The study of fossil plants.'],
  ['Palaeoclimatology', 'The study of ancient climates.'],
  ['Palaeoecology', 'The study of ancient ecosystems and environments.'],
  ['Palaeography', 'The study of old handwriting and historical scripts.'],
  ['Palaeolimnology', 'The study of ancient inland-water environments through lake and sediment records.'],
  ['Palaeontology', 'The study of prehistoric life through fossils.'],
  ['Palaeopathology', 'The study of disease in ancient human and animal remains.'],
  ['Palaeozoology', 'The study of fossil animals.'],
  ['Palynology', 'The study of pollen, spores, and similar microscopic particles.'],
  ['Papyrology', 'The study of ancient papyrus documents.'],
  ['Parapsychology', 'The investigation of claimed paranormal mental phenomena; it is not accepted as mainstream science.'],
  ['Parasitology', 'The study of parasites and their relationships with hosts.'],
  ['Paremiology', 'The study of proverbs.'],
  ['Pathobiology', 'The study of biological processes underlying disease.'],
  ['Pathology', 'The study of disease, its causes, and its effects on the body.'],
  ['Pedology', 'The study of soils and how they form.'],
  ['Penology', 'The study of punishment, prisons, and penal systems.'],
  ['Petrology', 'The study of rocks and how they form.'],
  ['Pharmacology', 'The study of drugs and how they affect living systems.'],
  ['Phenology', 'The study of seasonal timing in nature, such as flowering or migration.'],
  ['Philology', 'The study of language in historical sources, especially texts and literature.'],
  ['Phlebology', 'The study of veins and venous disorders.'],
  ['Phonology', 'The study of how sounds are organised in a language.'],
  ['Phrenology', 'A historical pseudoscience that claimed skull shape revealed mental traits and character.'],
  ['Phycology', 'The study of algae.'],
  ['Phytopathology', 'The study of plant diseases.'],
  ['Phytosociology', 'The study of plant communities and their relationships.'],
  ['Physiology', 'The study of how living organisms and their parts function.'],
  ['Planetology', 'The study of planets and planetary systems.'],
  ['Planktology', 'The study of plankton.'],
  ['Podology', 'The study and care of feet.'],
  ['Polemology', 'The study of war and conflict.'],
  ['Pomology', 'The study and cultivation of fruit.'],
  ['Praxeology', 'The study of human action and purposeful behaviour.'],
  ['Primatology', 'The study of primates.'],
  ['Proctology', 'The study of the rectum, anus, and related disorders.'],
  ['Protozoology', 'The study of protozoans and other single-celled eukaryotes.'],
  ['Psammology', 'The study of sand.'],
  ['Psephology', 'The study of elections, voting, and public opinion.'],
  ['Psychobiology', 'The study of the biological bases of behaviour and mental processes.'],
  ['Psychopathology', 'The study of mental disorders and abnormal behaviour.'],
  ['Psychopharmacology', 'The study of how drugs affect mood, thought, and behaviour.'],
  ['Psychophysiology', 'The study of relationships between mental processes and bodily functions.'],
  ['Psychology', 'The study of mind, behaviour, and mental processes.'],
  ['Pulmonology', 'The study of the lungs and respiratory system.'],
  ['Pyrology', 'The study of fire and combustion.'],
  ['Radiobiology', 'The study of the effects of radiation on living things.'],
  ['Radiology', 'The study and medical use of imaging technologies such as X-rays.'],
  ['Reflexology', 'A complementary practice based on applying pressure to points on the feet or hands; its health claims are not well supported.'],
  ['Rheology', 'The study of how materials flow and deform.'],
  ['Rheumatology', 'The study of musculoskeletal, autoimmune, and inflammatory diseases.'],
  ['Selenology', 'The study of the Moon.'],
  ['Semiology', 'The study of signs and symbols and how they communicate meaning.'],
  ['Serology', 'The study of blood serum and immune responses in it.'],
  ['Sexology', 'The study of human sexuality.'],
  ['Sinology', 'The study of Chinese language, history, and culture.'],
  ['Sociobiology', 'The study of biological influences on social behaviour.'],
  ['Sociology', 'The study of society, social relationships, and social institutions.'],
  ['Somatology', 'The study of the human body.'],
  ['Speleology', 'The study of caves.'],
  ['Stomatology', 'The study of the mouth and its diseases.'],
  ['Synecology', 'The study of ecological communities and how species interact within them.'],
  ['Symbology', 'The study of symbols and their meanings.'],
  ['Technology', 'The study and practical application of tools, techniques, and systems.'],
  ['Teleology', 'The study of purposes or ends in nature and philosophy.'],
  ['Teratology', 'The study of congenital abnormalities and developmental disorders.'],
  ['Thanatology', 'The study of death, dying, grief, and bereavement.'],
  ['Theology', 'The study of religious belief, divine realities, and sacred texts.'],
  ['Toxicology', 'The study of poisons and harmful effects of substances on living things.'],
  ['Traumatology', 'The study of physical injuries and trauma.'],
  ['Tribology', 'The study of friction, wear, and lubrication between surfaces.'],
  ['Trichology', 'The study of hair and scalp health.'],
  ['Typology', 'The study of types or systematic classifications.'],
  ['Urology', 'The study of the urinary system and male reproductive health.'],
  ['Vaccinology', 'The study of vaccines and vaccination.'],
  ['Vexillology', 'The study of flags.'],
  ['Virology', 'The study of viruses.'],
  ['Volcanology', 'The study of volcanoes, magma, lava, and volcanic activity.'],
  ['Xenobiology', 'The study of unfamiliar or hypothetical forms of life.'],
  ['Xenology', 'The study of foreign peoples, cultures, and things.'],
  ['Zoology', 'The study of animals.'],
  ['Zooarchaeology', 'The study of animal remains from archaeological sites.'],
  ['Zoopathology', 'The study of diseases of animals.'],
  ['Zymology', 'The study of fermentation.']
].map(([name, meaning]) => ({ name, meaning, answerLabel: 'What it studies', cardKicker: '-ology word', deckName: 'The -ology Words' }));

// A complete, curated periodic-table deck. Rarity describes how practical it
// is to obtain or make the element on Earth, rather than its abundance in space.
const elementAlternateNames = {
  Aluminium: 'Aluminum (US spelling)', Sodium: 'Natrium', Potassium: 'Kalium',
  Tin: 'Stannum', Gold: 'Aurum', Mercury: 'Quicksilver', Lead: 'Plumbum'
};
const elementPeriods = [1, 2, 3, 4, 5, 6, 7];
let selectedElementPeriods = new Set(elementPeriods);

function periodForAtomicNumber(atomicNumber) {
  if (atomicNumber <= 2) return 1;
  if (atomicNumber <= 10) return 2;
  if (atomicNumber <= 18) return 3;
  if (atomicNumber <= 36) return 4;
  if (atomicNumber <= 54) return 5;
  if (atomicNumber <= 86) return 6;
  return 7;
}

const elementsDeck = [
  ['Hydrogen', 'H', 1, '1.008', 'Nonmetal; hydrogen group', 'Ammonia fertiliser; petroleum refining; fuel cells and rockets', 'Very abundant in compounds; obtained from water or natural gas.'],
  ['Helium', 'He', 2, '4.0026', 'Noble gas', 'Cryogenics; MRI scanners; shielding gas and balloons', 'Scarce on Earth; recovered mainly from some natural-gas fields.'],
  ['Lithium', 'Li', 3, '6.94', 'Alkali metal', 'Rechargeable batteries; lubricants; heat-resistant glass', 'Moderately available; extracted from brines and hard-rock ores.'],
  ['Beryllium', 'Be', 4, '9.0122', 'Alkaline earth metal', 'Aerospace parts; X-ray windows; specialised alloys', 'Scarce; extracted from beryl and bertrandite ores.'],
  ['Boron', 'B', 5, '10.81', 'Metalloid; boron group', 'Borosilicate glass; detergents; fertilisers', 'Moderately available; obtained from borate minerals.'],
  ['Carbon', 'C', 6, '12.011', 'Nonmetal; carbon group', 'Steelmaking; filters; fuels; graphite electrodes', 'Readily available in coal, carbonates, biomass, and air.'],
  ['Nitrogen', 'N', 7, '14.007', 'Nonmetal; nitrogen group', 'Fertilisers; inert packaging; liquid-nitrogen cooling', 'Very abundant; separated from air.'],
  ['Oxygen', 'O', 8, '15.999', 'Nonmetal; chalcogen', 'Medical oxygen; steelmaking; water treatment', 'Very abundant; separated from air or produced from water.'],
  ['Fluorine', 'F', 9, '18.998', 'Halogen', 'Toothpaste fluoride; non-stick materials; uranium processing', 'Available from fluoride minerals, but difficult and hazardous to isolate.'],
  ['Neon', 'Ne', 10, '20.180', 'Noble gas', 'Lighting signs; lasers; cryogenic equipment', 'Rare in air; separated as a by-product of air liquefaction.'],
  ['Sodium', 'Na', 11, '22.990', 'Alkali metal', 'Table salt and chemicals; street lighting; heat-transfer systems', 'Very common in salt and minerals, but the pure metal must be manufactured.'],
  ['Magnesium', 'Mg', 12, '24.305', 'Alkaline earth metal', 'Light alloys; fireworks; antacids', 'Common; extracted from seawater, brines, and minerals.'],
  ['Aluminium', 'Al', 13, '26.982', 'Post-transition metal; boron group', 'Cans and foil; aircraft; construction', 'Very common in ores, especially bauxite; energy-intensive to refine.'],
  ['Silicon', 'Si', 14, '28.085', 'Metalloid; carbon group', 'Computer chips; solar panels; glass and concrete', 'Very abundant in sand and rock; purified for electronics.'],
  ['Phosphorus', 'P', 15, '30.974', 'Nonmetal; nitrogen group', 'Fertilisers; matches; detergents and food additives', 'Moderately available; obtained chiefly from phosphate rock.'],
  ['Sulfur', 'S', 16, '32.06', 'Nonmetal; chalcogen', 'Sulfuric acid; fertilisers; rubber vulcanisation', 'Common; recovered from petroleum and natural-gas processing.'],
  ['Chlorine', 'Cl', 17, '35.45', 'Halogen', 'Water disinfection; PVC plastic; bleach', 'Very common in salts; manufactured from brine by electrolysis.'],
  ['Argon', 'Ar', 18, '39.948', 'Noble gas', 'Welding shield gas; light bulbs; insulated windows', 'Moderately available; separated from air.'],
  ['Potassium', 'K', 19, '39.098', 'Alkali metal', 'Fertilisers; soaps; specialised glass', 'Common in minerals and salts; pure metal is manufactured.'],
  ['Calcium', 'Ca', 20, '40.078', 'Alkaline earth metal', 'Cement and lime; steelmaking; supplements', 'Very common in limestone and other minerals.'],
  ['Iron', 'Fe', 26, '55.845', 'Transition metal', 'Steel; construction; machinery and transport', 'Abundant and widely mined from iron ores.'],
  ['Copper', 'Cu', 29, '63.546', 'Transition metal', 'Electrical wiring; plumbing; electronics', 'Moderately available; mined from ores and extensively recycled.'],
  ['Zinc', 'Zn', 30, '65.38', 'Transition metal', 'Galvanising steel; brass; batteries', 'Moderately available; mined from zinc ores and recycled.'],
  ['Silver', 'Ag', 47, '107.87', 'Transition metal', 'Jewellery; electronics; mirrors; solar cells', 'Scarce; mined and often recovered as a by-product of other metals.'],
  ['Tin', 'Sn', 50, '118.71', 'Post-transition metal; carbon group', 'Solder; protective coatings; bronze', 'Moderately scarce; extracted from cassiterite ore.'],
  ['Iodine', 'I', 53, '126.90', 'Halogen', 'Antiseptics; medical imaging; iodised salt', 'Scarce; recovered from brines and seaweed-related sources.'],
  ['Gold', 'Au', 79, '196.97', 'Transition metal', 'Jewellery; electronics; dentistry and investment', 'Rare; mined from low-concentration ores and recycled.'],
  ['Mercury', 'Hg', 80, '200.59', 'Transition metal', 'Scientific instruments; some industrial processes', 'Scarce and toxic; recovered chiefly from cinnabar ore.'],
  ['Lead', 'Pb', 82, '207.2', 'Post-transition metal; carbon group', 'Lead-acid batteries; radiation shielding; weights', 'Moderately available; mined and heavily recycled, but toxic.'],
  ['Uranium', 'U', 92, '238.03', 'Actinide', 'Nuclear fuel; research; isotope production', 'Naturally occurring but comparatively scarce; mined from specialised ores.'],
  ['Scandium', 'Sc', 21, '44.956', 'Transition metal', 'Aerospace alloys; high-intensity lamps; sporting equipment', 'Scarce; recovered as a by-product of other metal mining.'],
  ['Titanium', 'Ti', 22, '47.867', 'Transition metal', 'Aircraft; medical implants; white pigment', 'Common in minerals, though refining the metal is energy-intensive.'],
  ['Vanadium', 'V', 23, '50.942', 'Transition metal', 'High-strength steel; titanium alloys; redox-flow batteries', 'Moderately scarce; chiefly obtained as a by-product of mining.'],
  ['Chromium', 'Cr', 24, '51.996', 'Transition metal', 'Stainless steel; chrome plating; pigments', 'Moderately available; mined mainly from chromite ore.'],
  ['Manganese', 'Mn', 25, '54.938', 'Transition metal', 'Steelmaking; batteries; pigments', 'Common enough for large-scale mining from manganese ores.'],
  ['Cobalt', 'Co', 27, '58.933', 'Transition metal', 'Rechargeable batteries; superalloys; blue pigments', 'Moderately scarce; usually recovered as a copper or nickel by-product.'],
  ['Nickel', 'Ni', 28, '58.693', 'Transition metal', 'Stainless steel; batteries; coins', 'Moderately available; mined from laterite and sulfide ores.'],
  ['Gallium', 'Ga', 31, '69.723', 'Post-transition metal; boron group', 'Semiconductors; LEDs; solar cells', 'Scarce; recovered mainly as a by-product of aluminium and zinc processing.'],
  ['Germanium', 'Ge', 32, '72.630', 'Metalloid; carbon group', 'Fibre optics; infrared optics; semiconductors', 'Scarce; recovered as a zinc-processing by-product.'],
  ['Arsenic', 'As', 33, '74.922', 'Metalloid; nitrogen group', 'Semiconductors; specialised alloys; wood preservation', 'Moderately available as a by-product, but toxic to handle.'],
  ['Selenium', 'Se', 34, '78.971', 'Nonmetal; chalcogen', 'Glassmaking; electronics; solar cells', 'Scarce; recovered mainly during copper refining.'],
  ['Bromine', 'Br', 35, '79.904', 'Halogen', 'Flame retardants; water treatment; photographic chemicals', 'Moderately available; extracted from brines.'],
  ['Krypton', 'Kr', 36, '83.798', 'Noble gas', 'Specialist lighting; lasers; insulated windows', 'Rare in air; separated in small amounts during air liquefaction.'],
  ['Rubidium', 'Rb', 37, '85.468', 'Alkali metal', 'Research; atomic clocks; specialty glass', 'Relatively scarce; recovered from lithium and cesium minerals.'],
  ['Strontium', 'Sr', 38, '87.62', 'Alkaline earth metal', 'Fireworks; ferrite magnets; specialty glass', 'Moderately available; mined from celestite and strontianite.'],
  ['Yttrium', 'Y', 39, '88.906', 'Transition metal; rare-earth element', 'LED phosphors; lasers; superconductors', 'Moderately scarce; obtained from rare-earth minerals.'],
  ['Zirconium', 'Zr', 40, '91.224', 'Transition metal', 'Nuclear reactor cladding; ceramics; corrosion-resistant equipment', 'Moderately available; mined chiefly from zircon sand.'],
  ['Niobium', 'Nb', 41, '92.906', 'Transition metal', 'High-strength steel; superconducting magnets; jet engines', 'Moderately scarce; mined mainly from pyrochlore and columbite.'],
  ['Molybdenum', 'Mo', 42, '95.95', 'Transition metal', 'Steel alloys; lubricants; chemical catalysts', 'Moderately available; often mined with copper.'],
  ['Technetium', 'Tc', 43, '[98]', 'Transition metal', 'Medical imaging; scientific research', 'Naturally extremely scarce; made mainly in nuclear reactors.'],
  ['Ruthenium', 'Ru', 44, '101.07', 'Transition metal; platinum-group metal', 'Electrical contacts; catalysts; hardening platinum alloys', 'Rare; recovered with other platinum-group metals.'],
  ['Rhodium', 'Rh', 45, '102.91', 'Transition metal; platinum-group metal', 'Vehicle catalytic converters; plating; catalysts', 'Very rare; recovered with platinum and nickel ores.'],
  ['Palladium', 'Pd', 46, '106.42', 'Transition metal; platinum-group metal', 'Catalytic converters; electronics; dental alloys', 'Rare; mined with platinum-group and nickel ores.'],
  ['Cadmium', 'Cd', 48, '112.41', 'Transition metal; zinc group', 'Rechargeable batteries; pigments; solar cells', 'Moderately scarce; recovered mainly during zinc refining.'],
  ['Indium', 'In', 49, '114.82', 'Post-transition metal; boron group', 'Touchscreens; solar panels; semiconductors', 'Scarce; recovered as a zinc-processing by-product.'],
  ['Antimony', 'Sb', 51, '121.76', 'Metalloid; nitrogen group', 'Flame retardants; lead alloys; batteries', 'Moderately scarce; mined chiefly from stibnite ore.'],
  ['Tellurium', 'Te', 52, '127.60', 'Metalloid; chalcogen', 'Solar cells; thermoelectrics; metal alloys', 'Very rare; usually recovered during copper refining.'],
  ['Xenon', 'Xe', 54, '131.29', 'Noble gas', 'Medical imaging; ion thrusters; high-intensity lamps', 'Very rare in air; separated during air liquefaction.'],
  ['Caesium', 'Cs', 55, '132.91', 'Alkali metal', 'Atomic clocks; drilling fluids; research', 'Scarce; extracted from pollucite and brines.'],
  ['Barium', 'Ba', 56, '137.33', 'Alkaline earth metal', 'Medical imaging contrast; drilling fluids; glass', 'Moderately available; mined from barite and witherite.'],
  ['Lanthanum', 'La', 57, '138.91', 'Lanthanide; rare-earth element', 'Camera lenses; catalysts; battery electrodes', 'Moderately available; extracted from rare-earth minerals.'],
  ['Cerium', 'Ce', 58, '140.12', 'Lanthanide; rare-earth element', 'Glass polishing; catalysts; lighter flints', 'One of the more available rare-earth elements.'],
  ['Praseodymium', 'Pr', 59, '140.91', 'Lanthanide; rare-earth element', 'Magnets; glass colourants; aircraft alloys', 'Moderately scarce; separated from rare-earth minerals.'],
  ['Neodymium', 'Nd', 60, '144.24', 'Lanthanide; rare-earth element', 'Permanent magnets; lasers; headphones and motors', 'Moderately available among rare-earth elements, but needs complex separation.'],
  ['Promethium', 'Pm', 61, '[145]', 'Lanthanide; rare-earth element', 'Research; specialist luminous materials', 'Extremely rare; produced in nuclear reactors in tiny quantities.'],
  ['Samarium', 'Sm', 62, '150.36', 'Lanthanide; rare-earth element', 'Permanent magnets; cancer treatment sources; control rods', 'Moderately scarce; separated from rare-earth minerals.'],
  ['Europium', 'Eu', 63, '151.96', 'Lanthanide; rare-earth element', 'Red and blue display phosphors; security inks', 'Scarce; separated from rare-earth minerals.'],
  ['Gadolinium', 'Gd', 64, '157.25', 'Lanthanide; rare-earth element', 'MRI contrast agents; neutron shielding; magnets', 'Moderately scarce; separated from rare-earth minerals.'],
  ['Terbium', 'Tb', 65, '158.93', 'Lanthanide; rare-earth element', 'Green display phosphors; magnets; solid-state devices', 'Scarce; separated from rare-earth minerals.'],
  ['Dysprosium', 'Dy', 66, '162.50', 'Lanthanide; rare-earth element', 'High-temperature magnets; lasers; control rods', 'Scarce; separated from rare-earth minerals.'],
  ['Holmium', 'Ho', 67, '164.93', 'Lanthanide; rare-earth element', 'Lasers; magnets; nuclear control rods', 'Scarce; separated from rare-earth minerals.'],
  ['Erbium', 'Er', 68, '167.26', 'Lanthanide; rare-earth element', 'Fibre-optic amplifiers; lasers; glass colourants', 'Scarce; separated from rare-earth minerals.'],
  ['Thulium', 'Tm', 69, '168.93', 'Lanthanide; rare-earth element', 'Portable X-ray sources; lasers; research', 'Very scarce; separated from rare-earth minerals.'],
  ['Ytterbium', 'Yb', 70, '173.05', 'Lanthanide; rare-earth element', 'Lasers; atomic clocks; steel alloys', 'Scarce; separated from rare-earth minerals.'],
  ['Lutetium', 'Lu', 71, '174.97', 'Lanthanide; rare-earth element', 'PET scanners; catalysts; research', 'Very scarce; separated from rare-earth minerals.'],
  ['Hafnium', 'Hf', 72, '178.49', 'Transition metal', 'Nuclear control rods; superalloys; microelectronics', 'Scarce; recovered during zirconium processing.'],
  ['Tantalum', 'Ta', 73, '180.95', 'Transition metal', 'Capacitors; surgical implants; corrosion-resistant equipment', 'Scarce; mined from tantalum-bearing ores.'],
  ['Tungsten', 'W', 74, '183.84', 'Transition metal', 'Cutting tools; high-temperature alloys; dense weights', 'Moderately scarce; mined from wolframite and scheelite.'],
  ['Rhenium', 'Re', 75, '186.21', 'Transition metal', 'Jet-engine superalloys; catalysts; thermocouples', 'Very rare; recovered as a molybdenum-mining by-product.'],
  ['Osmium', 'Os', 76, '190.23', 'Transition metal; platinum-group metal', 'Specialised alloys; electrical contacts; microscopy stains', 'Extremely rare; recovered with platinum-group metals.'],
  ['Iridium', 'Ir', 77, '192.22', 'Transition metal; platinum-group metal', 'Spark plugs; crucibles; corrosion-resistant equipment', 'Very rare; recovered with platinum-group metals.'],
  ['Platinum', 'Pt', 78, '195.08', 'Transition metal; platinum-group metal', 'Catalytic converters; jewellery; chemical catalysts', 'Rare; mined from specialised deposits and recycled.'],
  ['Thallium', 'Tl', 81, '204.38', 'Post-transition metal; boron group', 'Specialist electronics; optical materials; research', 'Scarce and highly toxic; recovered as a metal-refining by-product.'],
  ['Bismuth', 'Bi', 83, '208.98', 'Post-transition metal; nitrogen group', 'Medicines; low-melting alloys; cosmetics', 'Moderately scarce; mined or recovered during lead and copper refining.'],
  ['Polonium', 'Po', 84, '[209]', 'Post-transition metal; chalcogen', 'Static eliminators; research; specialised heat sources', 'Extremely rare and radioactive; produced in nuclear reactors.'],
  ['Astatine', 'At', 85, '[210]', 'Halogen', 'Cancer-treatment research; scientific research', 'Rarest naturally occurring element; made in minute laboratory quantities.'],
  ['Radon', 'Rn', 86, '[222]', 'Noble gas', 'Scientific research; tracing underground gases', 'Produced naturally by radioactive decay, but short-lived and not collected in bulk.'],
  ['Francium', 'Fr', 87, '[223]', 'Alkali metal', 'Scientific research only', 'Extremely rare and short-lived; exists only fleetingly in decay chains.'],
  ['Radium', 'Ra', 88, '[226]', 'Alkaline earth metal', 'Scientific research; historic medical applications', 'Rare and radioactive; extracted from uranium ores in tiny amounts.'],
  ['Actinium', 'Ac', 89, '[227]', 'Actinide', 'Cancer-treatment research; scientific research', 'Rare and radioactive; obtained from decay products or reactors.'],
  ['Thorium', 'Th', 90, '232.04', 'Actinide', 'Potential nuclear fuel; high-temperature ceramics; research', 'Naturally occurring and more available than uranium, though not widely used.'],
  ['Protactinium', 'Pa', 91, '231.04', 'Actinide', 'Scientific research only', 'Extremely scarce and radioactive; isolated only in very small quantities.'],
  ['Neptunium', 'Np', 93, '[237]', 'Actinide', 'Nuclear research; neutron detectors', 'Mostly produced in nuclear reactors; only traces occur naturally.'],
  ['Plutonium', 'Pu', 94, '[244]', 'Actinide', 'Nuclear fuel; space-probe power sources; research', 'Mostly produced in reactors and tightly controlled.'],
  ['Americium', 'Am', 95, '[243]', 'Actinide', 'Smoke detectors; industrial gauges; research', 'Synthetic; produced in nuclear reactors.'],
  ['Curium', 'Cm', 96, '[247]', 'Actinide', 'Scientific research; specialised power sources', 'Synthetic; produced in nuclear reactors in limited quantities.'],
  ['Berkelium', 'Bk', 97, '[247]', 'Actinide', 'Scientific research; making heavier elements', 'Synthetic; produced only in tiny reactor quantities.'],
  ['Californium', 'Cf', 98, '[251]', 'Actinide', 'Neutron sources; oil-well logging; research', 'Synthetic and extremely scarce; made in specialised reactors.'],
  ['Einsteinium', 'Es', 99, '[252]', 'Actinide', 'Scientific research; making heavier elements', 'Synthetic; produced in minute quantities in reactors.'],
  ['Fermium', 'Fm', 100, '[257]', 'Actinide', 'Scientific research only', 'Synthetic; produced in minute quantities in reactors.'],
  ['Mendelevium', 'Md', 101, '[258]', 'Actinide', 'Scientific research only', 'Synthetic; made atom by atom or in very small reactor quantities.'],
  ['Nobelium', 'No', 102, '[259]', 'Actinide', 'Scientific research only', 'Synthetic; made in particle accelerators in tiny quantities.'],
  ['Lawrencium', 'Lr', 103, '[266]', 'Actinide', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Rutherfordium', 'Rf', 104, '[267]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Dubnium', 'Db', 105, '[268]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Seaborgium', 'Sg', 106, '[269]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Bohrium', 'Bh', 107, '[270]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Hassium', 'Hs', 108, '[269]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Meitnerium', 'Mt', 109, '[278]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Darmstadtium', 'Ds', 110, '[281]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Roentgenium', 'Rg', 111, '[282]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Copernicium', 'Cn', 112, '[285]', 'Transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Nihonium', 'Nh', 113, '[286]', 'Post-transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Flerovium', 'Fl', 114, '[289]', 'Post-transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Moscovium', 'Mc', 115, '[290]', 'Post-transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Livermorium', 'Lv', 116, '[293]', 'Post-transition metal; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Tennessine', 'Ts', 117, '[294]', 'Halogen; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.'],
  ['Oganesson', 'Og', 118, '[294]', 'Noble gas; synthetic superheavy element', 'Scientific research only', 'Synthetic; made in particle accelerators, atom by atom.']
].map(([name, symbol, atomicNumber, atomicWeight, family, uses, rarity]) => ({
  name,
  symbol,
  atomicNumber,
  period: periodForAtomicNumber(atomicNumber),
  atomicWeight,
  family,
  uses,
  rarity,
  element: true,
  cardKicker: 'Element',
  commonNames: `${name}${elementAlternateNames[name] ? ` (${elementAlternateNames[name]})` : ''}`,
  deckName: 'Elements'
}));

const timePeriodsDeck = [
  ['Ancient Egypt', 'c. 3100-30 BCE', ['Unification of Upper and Lower Egypt.', 'Pyramids were built during the Old Kingdom.', 'Egypt became a Roman province after Cleopatra VII.']],
  ['Classical Greece', 'c. 510-323 BCE', ['Athenian democracy developed.', 'The Persian Wars shaped Greek identity.', 'Alexander the Great spread Greek influence.']],
  ['Roman Republic', '509-27 BCE', ['Rome expanded across the Mediterranean.', 'Political conflict led to civil wars.', 'Augustus ended the republic and began imperial rule.']],
  ['Roman Empire', '27 BCE-476 CE', ['Roman law, roads, and cities spread widely.', 'Christianity became central to imperial life.', 'The Western Empire fell in 476 CE.']],
  ['Han Dynasty', '206 BCE-220 CE', ['China was unified under a durable imperial system.', 'The Silk Road expanded long-distance trade.', 'Confucian ideas shaped government and education.']],
  ['Gupta Empire', 'c. 320-550 CE', ['Northern India experienced political and cultural flourishing.', 'Major advances were made in mathematics and astronomy.', 'Classical Sanskrit literature thrived.']],
  ['Middle Ages', 'c. 500-1500', ['Feudal relationships shaped much of European society.', 'The Byzantine Empire preserved and developed Roman traditions.', 'The Black Death transformed populations and economies.']],
  ['Islamic Golden Age', 'c. 750-1258', ['Baghdad became a major centre of learning.', 'Scholars advanced mathematics, medicine, and astronomy.', 'The Mongol capture of Baghdad marked a major turning point.']],
  ['Renaissance', 'c. 1300-1600', ['Humanism renewed interest in classical learning.', 'New artistic techniques changed European art.', 'Printing helped ideas spread more widely.']],
  ['Age of Exploration', 'c. 1400-1700', ['European ocean voyages connected continents more directly.', 'Colonial empires and Atlantic trade expanded.', 'Disease, conquest, and forced migration devastated Indigenous peoples.']],
  ['Reformation', '1517-1648', ['Martin Luther challenged Catholic Church authority.', 'New Protestant churches emerged across Europe.', 'Religious conflict reshaped European politics.']],
  ['Enlightenment', 'c. 1685-1815', ['Thinkers emphasised reason, evidence, and individual rights.', 'Political ideas about consent and liberty spread.', 'Its ideas influenced revolutions in America and France.']],
  ['Industrial Revolution', 'c. 1760-1914', ['Mechanised production transformed work and cities.', 'Coal, steam power, and railways reshaped economies.', 'Industrialisation created new wealth and harsh working conditions.']],
  ['French Revolution', '1789-1799', ['The monarchy was overthrown.', 'The Declaration of the Rights of Man was issued.', 'Political violence and war changed France and Europe.']],
  ['Victorian Era', '1837-1901', ['Queen Victoria reigned over the United Kingdom.', 'Britain expanded its global empire.', 'Industrial growth, reform movements, and urbanisation reshaped society.']],
  ['Meiji Era', '1868-1912', ['Japan ended the Tokugawa shogunate.', 'The state modernised its military, industry, and education.', 'Japan emerged as a major imperial power.']],
  ['World War I', '1914-1918', ['Trench warfare caused unprecedented casualties.', 'The Russian Revolution occurred during the war.', 'The Treaty of Versailles redrew borders and imposed terms on Germany.']],
  ['Interwar Period', '1918-1939', ['Economic instability culminated in the Great Depression.', 'Fascist and authoritarian movements gained power.', 'International tensions set the stage for another world war.']],
  ['World War II', '1939-1945', ['The Holocaust murdered six million Jews and other persecuted groups.', 'The Allies defeated the Axis powers.', 'The war ended with nuclear attacks on Hiroshima and Nagasaki.']],
  ['Cold War', '1947-1991', ['The United States and Soviet Union led rival blocs.', 'Nuclear deterrence shaped global politics.', 'The Soviet Union dissolved in 1991.']]
].map(([name, dates, moments]) => ({ name, dates, moments, timePeriod: true, cardKicker: 'Time period', deckName: 'Time Periods' }));

// Introductory working definitions for reasoning in everyday contexts. Similar
// forms are not automatically fallacious: context and supporting evidence matter.
const logicDeck = [
  ['Argument basics', 'Argument', 'A set of statements in which premises are offered as reasons for a conclusion.', 'Separate the supporting reasons from the claim they are meant to establish.', 'The forecast says rain is likely, so take an umbrella. The forecast is the premise; taking an umbrella is the conclusion.'],
  ['Argument basics', 'Premise', 'A statement offered as support for a conclusion.', 'Ask whether the premise is true, relevant, and sufficient for the conclusion.', 'All whales are mammals. Moby is a whale. The first two statements are premises.'],
  ['Argument basics', 'Conclusion', 'The claim an argument is trying to establish.', 'Ask whether the conclusion follows from the stated premises.', 'All whales are mammals. Moby is a whale. Therefore, Moby is a mammal. The final statement is the conclusion.'],
  ['Argument basics', 'Conditional statement', 'A statement of the form if P, then Q. P is the antecedent; Q is the consequent.', 'Do not assume the converse or the inverse without further support.', 'If an animal is a whale, then it is a mammal. This does not mean every mammal is a whale.'],
  ['Argument basics', 'Necessary condition', 'A condition that must be present for something else to occur, though it may not be enough on its own.', 'Ask whether the outcome could occur without that condition.', 'With an 18-plus voting rule, being at least 18 is necessary to vote, but it may not be sufficient because other eligibility rules can apply.'],
  ['Argument basics', 'Sufficient condition', 'A condition that guarantees an outcome when it is met, though other conditions may also lead to that outcome.', 'Ask whether meeting the condition always brings about the result.', 'Being a square is sufficient for being a rectangle, but it is not necessary because many rectangles are not squares.'],
  ['Argument basics', 'Counterexample', 'A specific case that shows a universal claim or inference is false.', 'Look for one clear case that meets the premises but defeats the conclusion.', 'The claim all birds fly is disproved by an ostrich: it is a bird that does not fly.'],

  ['Deductive logic', 'Deductive reasoning', 'Reasoning intended to make the conclusion unavoidable if the premises are true.', 'Test the form first, then test whether the premises are true.', 'All mammals are warm-blooded. Whales are mammals. Therefore, whales are warm-blooded.'],
  ['Deductive logic', 'Validity', 'A deductive argument is valid when, if its premises were true, its conclusion would have to be true.', 'Validity concerns logical form, not whether the premises are actually true.', 'All reptiles are birds. Lizards are reptiles. Therefore, lizards are birds. The form is valid even though its first premise is false.'],
  ['Deductive logic', 'Soundness', 'A sound argument is valid and has true premises.', 'Check validity and every premise; either failure makes an argument unsound.', 'All mammals are warm-blooded. Whales are mammals. Therefore, whales are warm-blooded. This argument is sound.'],
  ['Deductive logic', 'Modus ponens', 'A valid form: if P then Q; P; therefore Q.', 'Confirm that the antecedent is actually affirmed.', 'If the alarm is set, it will ring. The alarm is set. Therefore, it will ring.'],
  ['Deductive logic', 'Modus tollens', 'A valid form: if P then Q; not Q; therefore not P.', 'Confirm that the consequent is actually denied.', 'If it is a square, it has four sides. This shape does not have four sides. Therefore, it is not a square.'],
  ['Formal fallacy', 'Affirming the consequent', 'An invalid form: if P then Q; Q; therefore P. Q might have another cause.', 'Look for other ways the consequent could be true.', 'If it is a square, it has four sides. This shape has four sides. Therefore, it is a square. It could be a non-square rectangle.'],
  ['Formal fallacy', 'Denying the antecedent', 'An invalid form: if P then Q; not P; therefore not Q. Q might occur another way.', 'Ask whether the consequent can still be true without the antecedent.', 'If it is a square, it has four sides. This shape is not a square. Therefore, it does not have four sides. It could be a rectangle.'],

  ['Inductive reasoning', 'Inductive reasoning', 'Reasoning from observations or evidence to a conclusion that is probable rather than guaranteed.', 'Judge how strongly and reliably the evidence supports the conclusion.', 'Most buses on this route arrived late this week, so tomorrow bus may also be late.'],
  ['Inductive reasoning', 'Inductive strength', 'The degree to which premises make an inductive conclusion likely.', 'Consider sample size, representativeness, measurement quality, and alternatives.', 'A random poll of 2,000 voters is usually stronger evidence about an election than asking ten friends.'],
  ['Inductive reasoning', 'Abductive reasoning', 'Inferring the explanation that best accounts for the available evidence.', 'Compare plausible alternatives and test the proposed explanation further.', 'A car will not start and its lights are dim. A weak battery is a better explanation than an empty fuel tank.'],

  ['Evidence', 'Correlation and causation', 'A correlation shows that two variables vary together; it does not by itself show that one causes the other.', 'Look for confounders, reverse causation, and evidence that isolates the causal effect.', 'Ice-cream sales and sunburn both rise on sunny days. Ice cream does not cause sunburn; sunshine helps explain both.'],
  ['Evidence', 'Confounding variable', 'A factor related to both variables that can create or distort an apparent causal relationship.', 'Ask what third factor could explain the association.', 'Coffee drinkers may have more lung cancer partly because smoking is associated with both coffee drinking and lung cancer.'],
  ['Evidence', 'Reverse causation', 'Mistaking an effect for a cause, or getting the direction of causation backwards.', 'Ask whether the supposed outcome could instead influence the supposed cause.', 'People who are ill visit doctors more often. Doctor visits do not therefore cause illness.'],
  ['Evidence', 'Base rate', 'The underlying frequency of an event before case-specific information is considered.', 'Start with how common the event is, then consider how accurate the new evidence is.', 'A condition affects 1 in 1,000 people. A positive screening test needs interpretation using the test false-positive rate as well as the result.'],
  ['Evidence', 'Representative sample', 'A sample that resembles the population relevant to the question in important ways.', 'Ask who was included, who was missed, and whether selection was systematic.', 'A survey run only at one university cannot automatically represent all adults in a country.'],
  ['Evidence', 'Selection bias', 'A systematic distortion caused by how people, cases, or data enter a sample.', 'Check whether inclusion depends on a factor related to the result.', 'A survey of people who chose to finish a demanding health program may overstate how easy the program is to complete.'],
  ['Evidence', 'Falsifiability', 'A claim is falsifiable when some possible observation could count against it.', 'Use it to identify claims that can be tested; falsifiability alone does not make a claim true.', 'All swans are white is falsifiable because finding one black swan would count against it.'],
  ['Evidence', 'Burden of proof', 'A person advancing a disputed claim normally owes reasons or evidence for it.', 'Do not treat a lack of disproof as proof; match the evidence to the size of the claim.', 'Someone claiming a supplement cures every illness needs strong evidence. Others do not have to prove the claim false first.'],
  ['Evidence', 'Evidence quality', 'Evidence is stronger when it is reliable, relevant, sufficient, and open to independent checking.', 'Prefer direct, well-measured evidence over a vivid but isolated anecdote.', 'One online review can suggest a question; a well-designed comparison study is stronger evidence that a product works.'],

  ['Logical fallacy', 'Straw man', 'Misrepresenting a position so that it is easier to attack.', 'Restate the other view in its strongest accurate form before criticising it.', 'Ava suggests reducing homework. Ben replies that Ava wants students to learn nothing. Ben has changed her view.'],
  ['Logical fallacy', 'Ad hominem', 'Dismissing a claim merely by attacking the person making it instead of addressing the reasons or evidence.', 'Separate irrelevant insult from genuinely relevant questions about expertise, incentives, or conflicts of interest.', 'Do not listen to Leo on recycling; he failed maths last year. This attacks Leo rather than his argument.'],
  ['Logical fallacy', 'False dilemma', 'Presenting only two options when other reasonable options exist.', 'Ask what alternatives, compromises, or gradations have been omitted.', 'Either approve this policy exactly as written or you do not care about children. Revising the policy is another option.'],
  ['Logical fallacy', 'Slippery slope', 'Claiming a first step will lead to extreme later outcomes without adequate support for the links in the chain.', 'Examine the evidence for each alleged step; some causal chains are real.', 'Allowing phones at lunch will inevitably make school fail. The intervening steps have not been shown.'],
  ['Logical fallacy', 'Circular reasoning', 'Using a claim as its own support, directly or through restated assumptions.', 'Look for independent reasons that do not already assume the conclusion.', 'This website is trustworthy because it publishes only trustworthy information. The conclusion is doing the supporting.'],
  ['Logical fallacy', 'Hasty generalisation', 'Drawing a broad conclusion from too little or unrepresentative evidence.', 'Ask whether the cases are numerous and representative enough.', 'Two rude tourists came from City X, so everyone from City X must be rude. Two people are not a representative sample.'],
  ['Logical fallacy', 'Appeal to unqualified authority', 'Treating a source as decisive evidence outside its relevant expertise or without checking the supporting evidence.', 'Qualified expert opinion can be useful; assess expertise, methods, and broader expert agreement.', 'A famous actor says a medicine works, so it must work. Fame is not medical expertise or clinical evidence.'],
  ['Logical fallacy', 'Post hoc fallacy', 'Inferring that one event caused another merely because it happened first.', 'Time order is necessary for many causes but never sufficient evidence by itself.', 'Mia wore lucky socks and her team won, so she says the socks caused the win. The sequence alone proves nothing.'],
  ['Logical fallacy', 'Red herring', 'Introducing an irrelevant point that distracts from the issue under discussion.', 'Bring the discussion back to the claim and evidence that need evaluation.', 'Asked whether a bridge is safe, a mayor replies that the town has beautiful parks. The parks do not address bridge safety.'],
  ['Logical fallacy', 'Equivocation', 'Switching the meaning of a word or phrase during an argument.', 'Define key terms and check that each use has the same meaning.', 'A feather is light. What is light cannot be dark. Therefore, a feather cannot be dark. Light changes meaning between the premises.'],
  ['Logical fallacy', 'Appeal to ignorance', 'Claiming something is true or false only because it has not been proved otherwise.', 'Distinguish absence of evidence from evidence of absence, while considering whether evidence should be expected.', 'No one has proved ghosts do not exist, so ghosts exist. The missing disproof is not positive evidence.'],
  ['Logical fallacy', 'Composition', 'Assuming that what is true of each part must be true of the whole.', 'Check whether the property carries over when parts are combined.', 'Each brick is small, so the wall made from the bricks is small. The whole can have a different property.'],
  ['Logical fallacy', 'Division', 'Assuming that what is true of a whole must be true of every part.', 'Check whether the property belongs to each member or only to the group.', 'The library is old, so every book in it is old. A whole can have a property its parts lack.'],

  ['Cognitive bias', 'Confirmation bias', 'Giving extra attention to evidence that supports an existing belief while discounting contrary evidence.', 'Deliberately seek credible evidence that could change your mind.', 'Sam thinks a diet works and reads only success stories while ignoring well-designed studies that found no benefit.'],
  ['Cognitive bias', 'Availability heuristic', 'Judging frequency or risk by how easily examples come to mind.', 'Use relevant statistics when memorable cases may distort intuition.', 'After seeing a plane-crash story, Kim judges flying to be extremely dangerous because the event is vivid.'],
  ['Cognitive bias', 'Survivorship bias', 'Focusing on visible successes while overlooking failures that are no longer visible.', 'Ask what cases are missing from the evidence.', 'Studying only billionaire founders can make starting a business look easy because failed businesses are left out.'],
  ['Cognitive bias', 'Sunk cost fallacy', 'Letting unrecoverable past costs control a decision that should depend on future costs and benefits.', 'Treat money, time, or effort already spent as gone when choosing the next step.', 'Ravi keeps watching a film he dislikes because he paid for the ticket, even though leaving would improve his evening.'],
  ['Cognitive bias', 'Anchoring bias', 'Relying too heavily on the first number or idea encountered when making a later judgment.', 'Generate an independent estimate before seeing a suggested value when possible.', 'A jacket first marked 300 dollars can make a 150-dollar sale price seem cheap even if similar jackets usually cost 90 dollars.'],
  ['Cognitive bias', 'Framing effect', 'Changing a judgment because equivalent information is presented in different words or formats.', 'Translate claims into a common form before comparing them.', 'A treatment described as having a 90 percent survival rate can feel different from one described as having a 10 percent death rate.'],
  ['Cognitive bias', 'Motivated reasoning', 'Evaluating evidence in a way that protects a desired conclusion or identity.', 'Notice emotional stakes and apply the same standard to evidence on both sides.', 'A fan carefully scrutinises criticism of their team but accepts flattering rumours without checking them.'],

  ['Thinking tool', 'Steelman', 'Presenting the strongest fair version of another position before responding to it.', 'State what evidence or values make the view appealing, then address that version.', 'Before criticising school uniforms, acknowledge that they can reduce clothing costs and pressure to dress a certain way.'],
  ['Thinking tool', 'Principle of charity', 'Interpreting another persons argument in its most reasonable plausible form before judging it.', 'Clarify ambiguity instead of assuming the weakest possible meaning.', 'If a colleague says the report is unclear, interpret this as a request for clearer structure rather than as a claim that nobody understood it.'],
  ['Thinking tool', 'Occams razor', 'When explanations account for the evidence equally well, prefer the one that adds fewer unsupported assumptions.', 'Use simplicity as a tie-breaker, not as proof that a simple explanation is true.', 'If a lamp will not turn on and its battery is flat, replace the battery before proposing a rare wiring fault.'],
  ['Thinking tool', 'Operational definition', 'A precise statement of how a concept will be measured or identified in a particular inquiry.', 'Ask exactly what was counted, measured, or classified.', 'A study defines regular exercise as at least 150 minutes of moderate activity each week. That makes the term testable.'],
  ['Decision tool', 'Expected value', 'The average outcome of a choice over many similar cases, found by weighting outcomes by their probabilities.', 'Compare probabilities and outcomes, while remembering that risk and values also matter.', 'A game costs 10 dollars and has a 20 percent chance of paying 100 dollars. Its expected payout is 20 dollars, so its expected net value is 10 dollars.'],
  ['Decision tool', 'Opportunity cost', 'The value of the best alternative given up when a choice is made.', 'Compare an option with the best realistic alternative, not only with doing nothing.', 'Spending an evening on extra work may mean giving up study time, rest, or time with family.']
].map(([conceptType, name, definition, practice, example]) => ({ conceptType, name, definition, practice, example, logic: true, cardKicker: 'Critical thinking', deckName: 'Logic and Critical Thinking' }));

const religionDeck = [
  ['Buddhism', 'Northeastern Indian subcontinent, especially the ancient Magadha region.', ['The Four Noble Truths address suffering and its ending.', 'The Noble Eightfold Path guides ethical conduct, meditation, and wisdom.', 'Karma, rebirth, and liberation (nirvana) are important ideas in many traditions.']],
  ['Christianity', 'Roman Judaea in the eastern Mediterranean, in the 1st century CE.', ['Jesus Christ and his teachings are central.', 'Most Christians affirm one God and understand Jesus as the Christ.', 'Scripture, worship, and community life are important, with practices varying among churches.']],
  ['Hinduism', 'The Indian subcontinent; it developed through many traditions rather than a single founding event.', ['Dharma concerns duty, ethics, and right living.', 'Karma and rebirth shape many Hindu understandings of life.', 'Many paths and forms of devotion seek liberation (moksha).']],
  ['Islam', 'Mecca and Medina on the Arabian Peninsula, in the 7th century CE.', ['Belief in one God (Allah) and Muhammad as a prophet is central.', 'The Quran is regarded as revelation.', 'The Five Pillars structure core religious practice.']],
  ['Judaism', 'The ancient Levant, especially the land of Israel, over the 2nd and 1st millennia BCE.', ['The covenant between God and the Jewish people is central.', 'The Torah and its interpretation guide religious life.', 'Community, ethical practice, worship, and study are important.']],
  ['Sikhism', 'The Punjab region of South Asia, in the late 15th century CE.', ['Belief in one God is central.', 'The teachings of the Gurus and the Guru Granth Sahib guide the tradition.', 'Equality, service, honest work, and sharing are core values.']],
  ['Jainism', 'Northern Indian subcontinent; its roots are ancient and it was shaped by teachers called Tirthankaras.', ['Ahimsa, or non-violence toward living beings, is a central principle.', 'Karma and rebirth bind the soul; liberation is the goal.', 'Non-possessiveness and careful ethical discipline are highly valued.']],
  ['Baháʼí Faith', 'Iran, in the 19th century CE.', ['The unity of humanity is a central teaching.', 'It teaches progressive revelation through a line of messengers.', 'It promotes peace, equality, education, and the elimination of prejudice.']],
  ['Shinto', 'Japan; it developed from ancient Japanese religious traditions.', ['Kami, often described as sacred presences or spirits, are important.', 'Shrine rituals emphasise respect, gratitude, and purity.', 'Seasonal festivals and ties to places, ancestors, and community are significant.']],
  ['Daoism', 'China, with formative texts and traditions emerging in the first millennium BCE.', ['The Dao is understood as the underlying way or order of reality.', 'Wu wei encourages action in harmony with circumstances rather than force.', 'Balance, naturalness, and cultivation are important themes.']],
  ['Confucianism', 'China, associated with the teachings of Confucius in the 6th-5th centuries BCE.', ['Ethical relationships and social responsibility are central.', 'Learning, self-cultivation, and humane conduct are valued.', 'Ritual propriety and respect for family and ancestors are important.']],
  ['Zoroastrianism', 'Ancient Iran; its early history is associated with the teachings of Zarathustra.', ['Ahura Mazda is the supreme wise lord in Zoroastrian belief.', 'Good thoughts, good words, and good deeds are central ethical ideals.', 'Human choice is important in the struggle between good and destructive forces.']]
].map(([name, origin, ideology]) => ({ name, origin, ideology, religion: true, cardKicker: 'Religion', deckName: 'Religions' }));

const networkingDeck = [
  ['IP address', 'A numerical address that identifies a device on an IP network.', 'It is the network address other devices use to find your phone, laptop, or server.'],
  ['MAC address', 'A hardware identifier assigned to a network interface, usually used on a local network.', 'It is a built-in identifier for a device’s network connection, mainly useful while devices are nearby on the same network.'],
  ['DNS', 'The Domain Name System translates names such as example.com into IP addresses.', 'DNS is the internet’s address book: you type a name, and it finds the number your device needs to contact.'],
  ['DHCP', 'A service that automatically gives devices IP addresses and other network settings.', 'When you join Wi-Fi, DHCP usually gives your device the settings it needs so you do not have to enter them manually.'],
  ['Router', 'A device that forwards traffic between different networks, such as a home network and the internet.', 'A router is the decision point between networks: it sends your request from home toward the internet, and the reply back to you.'],
  ['Switch', 'A device that connects devices on the same local network and forwards data to the right port.', 'A switch is useful inside one building or office: it helps data reach the right connected device instead of sending it to every device.'],
  ['Firewall', 'Hardware or software that permits, blocks, or monitors network traffic according to rules.', 'A firewall is a security checkpoint that decides which network connections are allowed through and which should be stopped.'],
  ['Modem', 'A device that connects a local network to an internet service by converting signals for the service line.', 'A modem translates the signal used by your internet provider into a form your home network can use.'],
  ['Subnet mask', 'A value that separates the network part of an IP address from the device part.', 'It tells a device which nearby addresses belong to its local network and which ones require sending traffic to the router.'],
  ['Default gateway', 'The router a device uses to reach addresses outside its local network.', 'When a destination is not on your local network, your device sends the traffic to the default gateway as its way out.'],
  ['NAT', 'Network Address Translation lets many private devices share one public IP address.', 'NAT lets the phones and computers in a home appear to the wider internet through one shared public address.'],
  ['LAN', 'A Local Area Network connects devices within a limited area such as a home, school, or office.', 'Your home Wi-Fi and its connected devices form a LAN because they can communicate within the same local place.'],
  ['WAN', 'A Wide Area Network links networks across large distances; the internet is the largest example.', 'A WAN joins local networks that are far apart, such as an organisation’s offices in different cities.'],
  ['VPN', 'A Virtual Private Network creates an encrypted connection through another network.', 'A VPN creates a protected connection over the internet, so traffic between you and the VPN service is harder for others on that network to read.'],
  ['TCP', 'Transmission Control Protocol delivers data reliably and in order.', 'TCP keeps track of the pieces of a message and requests another copy if a piece goes missing.'],
  ['UDP', 'User Datagram Protocol sends data with low overhead but does not guarantee delivery or order.', 'UDP sends messages quickly without checking every one arrived, which can suit live audio, video, or games.'],
  ['HTTP', 'The web protocol used to request and transfer web pages and other resources.', 'HTTP is the shared set of rules a browser and a website use when asking for a page, image, or other web content.'],
  ['HTTPS', 'HTTP protected by TLS encryption, helping keep data private and verify the website.', 'HTTPS is the normal secure version of web browsing: it helps protect what you send and confirms you are talking to the intended site.'],
  ['TLS', 'Transport Layer Security encrypts data sent between systems over a network.', 'TLS wraps data in encryption while it travels, so someone watching the connection cannot easily read or alter it.'],
  ['Port', 'A numbered endpoint that identifies a particular network service on a device.', 'An IP address gets traffic to the right device; a port gets it to the right service or application on that device.'],
  ['Packet', 'A small formatted unit of data sent across a network.', 'Networks split a larger message into small packets, which can travel separately and be put back together at the destination.'],
  ['Bandwidth', 'The maximum amount of data a connection can carry in a given time.', 'Bandwidth is the capacity of a connection: more capacity lets it carry more data at once, like adding lanes to a road.'],
  ['Latency', 'The delay between sending data and receiving a response.', 'Latency is the travel time for a message and reply; low latency makes an interaction feel more immediate.'],
  ['Jitter', 'Variation in network delay over time.', 'Jitter means the travel time is inconsistent, which can make a voice or video call sound uneven even when average delay is acceptable.'],
  ['Packet loss', 'Packets that fail to reach their destination.', 'Packet loss is when some pieces of a message disappear on the way, causing gaps, retries, or lower-quality calls.'],
  ['Ethernet', 'A common wired-networking standard used to connect devices by cable.', 'Ethernet is the usual network cable connection; it is often chosen where a stable, fast wired link is useful.'],
  ['Wi-Fi', 'A wireless networking technology that uses radio signals to connect devices to a network.', 'Wi-Fi lets devices join a network without a cable, using radio signals to reach a nearby access point or router.'],
  ['Access point', 'A device that provides Wi-Fi access to a wired network.', 'An access point is the part of a network that gives nearby wireless devices a way onto the wired network behind it.'],
  ['SSID', 'The name used to identify a Wi-Fi network.', 'The SSID is the network name you see in your phone or laptop’s Wi-Fi list.'],
  ['Ping', 'A tool that tests reachability and estimates the round-trip delay to another device.', 'Ping sends a small check-in message and measures whether a reply returns and how long the round trip takes.']
].map(([name, definition, plainExample]) => ({ name, definition, plainExample, networking: true, cardKicker: 'Networking term', deckName: 'Networking' }));

// A deliberately stable starter set of facts for the user to curate further.
const usStatesDeck = [
  ['Alabama','Montgomery','AL','South','Huntsville','Dec 14, 1819 (22nd)','Yellowhammer State','52,420 sq mi'],
  ['Alaska','Juneau','AK','West','Anchorage','Jan 3, 1959 (49th)','The Last Frontier','665,384 sq mi'],
  ['Arizona','Phoenix','AZ','West','Phoenix','Feb 14, 1912 (48th)','Grand Canyon State','113,990 sq mi'],
  ['Arkansas','Little Rock','AR','South','Little Rock','Jun 15, 1836 (25th)','Natural State','53,179 sq mi'],
  ['California','Sacramento','CA','West','Los Angeles','Sep 9, 1850 (31st)','Golden State','163,695 sq mi'],
  ['Colorado','Denver','CO','West','Denver','Aug 1, 1876 (38th)','Centennial State','104,094 sq mi'],
  ['Connecticut','Hartford','CT','Northeast','Bridgeport','Jan 9, 1788 (5th)','Constitution State','5,543 sq mi'],
  ['Delaware','Dover','DE','South','Wilmington','Dec 7, 1787 (1st)','First State','2,489 sq mi'],
  ['Florida','Tallahassee','FL','South','Jacksonville','Mar 3, 1845 (27th)','Sunshine State','65,758 sq mi'],
  ['Georgia','Atlanta','GA','South','Atlanta','Jan 2, 1788 (4th)','Peach State','59,425 sq mi'],
  ['Hawaii','Honolulu','HI','West','Honolulu','Aug 21, 1959 (50th)','Aloha State','10,932 sq mi'],
  ['Idaho','Boise','ID','West','Boise','Jul 3, 1890 (43rd)','Gem State','83,569 sq mi'],
  ['Illinois','Springfield','IL','Midwest','Chicago','Dec 3, 1818 (21st)','Prairie State','57,914 sq mi'],
  ['Indiana','Indianapolis','IN','Midwest','Indianapolis','Dec 11, 1816 (19th)','Hoosier State','36,420 sq mi'],
  ['Iowa','Des Moines','IA','Midwest','Des Moines','Dec 28, 1846 (29th)','Hawkeye State','56,273 sq mi'],
  ['Kansas','Topeka','KS','Midwest','Wichita','Jan 29, 1861 (34th)','Sunflower State','82,278 sq mi'],
  ['Kentucky','Frankfort','KY','South','Louisville','Jun 1, 1792 (15th)','Bluegrass State','40,408 sq mi'],
  ['Louisiana','Baton Rouge','LA','South','New Orleans','Apr 30, 1812 (18th)','Pelican State','52,378 sq mi'],
  ['Maine','Augusta','ME','Northeast','Portland','Mar 15, 1820 (23rd)','Pine Tree State','35,380 sq mi'],
  ['Maryland','Annapolis','MD','South','Baltimore','Apr 28, 1788 (7th)','Old Line State','12,406 sq mi'],
  ['Massachusetts','Boston','MA','Northeast','Boston','Feb 6, 1788 (6th)','Bay State','10,554 sq mi'],
  ['Michigan','Lansing','MI','Midwest','Detroit','Jan 26, 1837 (26th)','Great Lakes State','96,714 sq mi'],
  ['Minnesota','Saint Paul','MN','Midwest','Minneapolis','May 11, 1858 (32nd)','North Star State','86,936 sq mi'],
  ['Mississippi','Jackson','MS','South','Jackson','Dec 10, 1817 (20th)','Magnolia State','48,432 sq mi'],
  ['Missouri','Jefferson City','MO','Midwest','Kansas City','Aug 10, 1821 (24th)','Show-Me State','69,707 sq mi'],
  ['Montana','Helena','MT','West','Billings','Nov 8, 1889 (41st)','Treasure State','147,040 sq mi'],
  ['Nebraska','Lincoln','NE','Midwest','Omaha','Mar 1, 1867 (37th)','Cornhusker State','77,348 sq mi'],
  ['Nevada','Carson City','NV','West','Las Vegas','Oct 31, 1864 (36th)','Silver State','110,572 sq mi'],
  ['New Hampshire','Concord','NH','Northeast','Manchester','Jun 21, 1788 (9th)','Granite State','9,349 sq mi'],
  ['New Jersey','Trenton','NJ','Northeast','Newark','Dec 18, 1787 (3rd)','Garden State','8,723 sq mi'],
  ['New Mexico','Santa Fe','NM','West','Albuquerque','Jan 6, 1912 (47th)','Land of Enchantment','121,590 sq mi'],
  ['New York','Albany','NY','Northeast','New York City','Jul 26, 1788 (11th)','Empire State','54,555 sq mi'],
  ['North Carolina','Raleigh','NC','South','Charlotte','Nov 21, 1789 (12th)','Tar Heel State','53,819 sq mi'],
  ['North Dakota','Bismarck','ND','Midwest','Fargo','Nov 2, 1889 (39th)','Peace Garden State','70,704 sq mi'],
  ['Ohio','Columbus','OH','Midwest','Columbus','Mar 1, 1803 (17th)','Buckeye State','44,826 sq mi'],
  ['Oklahoma','Oklahoma City','OK','South','Oklahoma City','Nov 16, 1907 (46th)','Sooner State','69,899 sq mi'],
  ['Oregon','Salem','OR','West','Portland','Feb 14, 1859 (33rd)','Beaver State','98,379 sq mi'],
  ['Pennsylvania','Harrisburg','PA','Northeast','Philadelphia','Dec 12, 1787 (2nd)','Keystone State','46,054 sq mi'],
  ['Rhode Island','Providence','RI','Northeast','Providence','May 29, 1790 (13th)','Ocean State','1,545 sq mi'],
  ['South Carolina','Columbia','SC','South','Charleston','May 23, 1788 (8th)','Palmetto State','32,020 sq mi'],
  ['South Dakota','Pierre','SD','Midwest','Sioux Falls','Nov 2, 1889 (40th)','Mount Rushmore State','77,116 sq mi'],
  ['Tennessee','Nashville','TN','South','Nashville','Jun 1, 1796 (16th)','Volunteer State','42,144 sq mi'],
  ['Texas','Austin','TX','South','Houston','Dec 29, 1845 (28th)','Lone Star State','268,596 sq mi'],
  ['Utah','Salt Lake City','UT','West','Salt Lake City','Jan 4, 1896 (45th)','Beehive State','84,897 sq mi'],
  ['Vermont','Montpelier','VT','Northeast','Burlington','Mar 4, 1791 (14th)','Green Mountain State','9,616 sq mi'],
  ['Virginia','Richmond','VA','South','Virginia Beach','Jun 25, 1788 (10th)','Old Dominion','42,775 sq mi'],
  ['Washington','Olympia','WA','West','Seattle','Nov 11, 1889 (42nd)','Evergreen State','71,298 sq mi'],
  ['West Virginia','Charleston','WV','South','Charleston','Jun 20, 1863 (35th)','Mountain State','24,230 sq mi'],
  ['Wisconsin','Madison','WI','Midwest','Milwaukee','May 29, 1848 (30th)','Badger State','65,496 sq mi'],
  ['Wyoming','Cheyenne','WY','West','Cheyenne','Jul 10, 1890 (44th)','Equality State','97,813 sq mi']
].map(([name, capital, abbreviation, region, largestCity, statehood, nickname, area]) => ({ name, capital, abbreviation, region, largestCity, statehood, nickname, area, usState: true, cardKicker: 'US state', deckName: 'US States' }));

const ismsDeck = [
  ['Political ideology', 'Communism', ['Seeks a classless society with common ownership of major productive resources.', 'Marxist traditions analyse history through material conditions and class conflict.', 'Communist theory and historical communist states have taken varied forms.']],
  ['Political ideology', 'Socialism', ['Supports social, public, or worker ownership or control of significant productive resources.', 'Places strong emphasis on reducing economic inequality and securing material welfare.', 'Includes democratic, revolutionary, market-socialist, and planned-economy traditions.']],
  ['Political ideology', 'Liberalism', ['Emphasises individual rights, civil liberties, and equality before the law.', 'Usually supports constitutional government and limits on state power.', 'Includes diverse traditions, from social liberalism to classical liberalism.']],
  ['Political ideology', 'Conservatism', ['Values inherited institutions, social continuity, and established traditions.', 'Usually favours gradual change over sweeping reform.', 'Contains varied economic, social, religious, and national traditions.']],
  ['Political ideology', 'Libertarianism', ['Places individual liberty at the centre of political life.', 'Usually seeks limited government and strong protections for personal choice and property.', 'Includes different views on markets, civil liberties, and the role of the state.']],
  ['Political ideology', 'Nationalism', ['Treats the nation as a primary source of political identity and loyalty.', 'Often supports national self-determination and sovereignty.', 'Can be civic, ethnic, cultural, inclusive, or exclusionary in different contexts.']],
  ['Political ideology', 'Fascism', ['An authoritarian, ultranationalist politics centred on national rebirth and hierarchy.', 'Rejects liberal pluralism and often elevates a leader, party, or unified national will.', 'Historical fascist movements used militarism, mass mobilisation, and political violence.']],
  ['Political ideology', 'Populism', ['Frames politics as a conflict between ordinary people and a corrupt elite.', 'Claims politics should express the will of the people.', 'Can attach to left-wing, right-wing, democratic, or authoritarian movements.']],
  ['Political ideology', 'Anarchism', ['Challenges coercive hierarchy, especially the state.', 'Favours voluntary association, mutual aid, and decentralised organisation.', 'Includes individualist, communist, syndicalist, and other traditions.']],
  ['Political ideology', 'Feminism', ['Seeks gender equality in rights, power, and social opportunity.', 'Examines how gender roles and institutions can create unequal outcomes.', 'Includes liberal, radical, socialist, intersectional, and other traditions.']],
  ['Political ideology', 'Environmentalism', ['Prioritises protection of ecosystems and long-term ecological sustainability.', 'Connects environmental conditions to policy, economics, health, and justice.', 'Ranges from conservation-focused approaches to transformative green politics.']],
  ['Political ideology', 'Social democracy', ['Pursues equality and social protection through democratic institutions.', 'Usually supports a mixed economy with regulation and public services.', 'Differs from revolutionary socialism by seeking reform within constitutional democracy.']],
  ['Economic system', 'Capitalism', ['Uses private ownership of productive assets and voluntary exchange.', 'Relies heavily on markets and prices to coordinate economic activity.', 'Profit, investment, and competition are important incentives, with varying levels of regulation.']],
  ['Economic system', 'Mercantilism', ['Treats national wealth and power as closely connected to trade and state policy.', 'Traditionally favours exports, protective barriers, and accumulation of reserves.', 'Was prominent in early modern European imperial and commercial policy.']],
  ['Economic theory', 'Keynesianism', ['Argues that aggregate demand strongly affects output and employment.', 'Supports public spending, taxation, and monetary policy to stabilise downturns.', 'Accepts a role for markets while advocating active macroeconomic management.']],
  ['Economic policy', 'Neoliberalism', ['A contested term commonly used for market-oriented reforms from the late 20th century.', 'Often associated with deregulation, privatisation, free trade, and fiscal restraint.', 'Supporters and critics use the term differently, so context matters.']],
  ['Economic policy', 'Protectionism', ['Uses trade barriers or preferences to shield domestic producers from foreign competition.', 'Tools can include tariffs, quotas, subsidies, and procurement rules.', 'It trades some gains from open trade for domestic industry or strategic goals.']],
  ['Political principle', 'Individualism', ['Treats the individual as a primary unit of moral and political importance.', 'Emphasises personal autonomy, responsibility, and rights.', 'Can coexist with many different economic and political systems.']],
  ['Political principle', 'Collectivism', ['Gives priority to group goals, shared duties, or social solidarity.', 'Often stresses cooperation and collective responsibility.', 'Can appear in many ideologies and does not by itself specify one form of government.']],
  ['Political principle', 'Egalitarianism', ['Treats equality as a central moral or political value.', 'May focus on equal rights, equal opportunity, equal social standing, or more equal outcomes.', 'Different forms disagree about how much inequality is acceptable and how it should be addressed.']],
  ['Political principle', 'Statism', ['Favours a substantial role for the state in directing social or economic life.', 'Can involve public ownership, regulation, planning, or central administration.', 'Exists in democratic as well as authoritarian political systems.']],
  ['Government structure', 'Federalism', ['Divides authority between a national government and regional governments.', 'Each level has constitutionally protected powers.', 'It aims to combine shared rule with regional self-government.']],
  ['Government structure', 'Authoritarianism', ['Concentrates political power in a leader or small group.', 'Limits political competition, civil liberties, or independent institutions.', 'It may permit some social or economic freedom while restricting political power.']],
  ['Government structure', 'Totalitarianism', ['Seeks unusually extensive control over public and private life.', 'Uses an official ideology, mass mobilisation, and strong surveillance or coercion.', 'The term is most often applied to extreme twentieth-century regimes.']],
  ['Power and empire', 'Imperialism', ['Extends a state’s power beyond its borders through political, military, economic, or cultural dominance.', 'Can operate formally through rule or informally through unequal influence.', 'Often connects to strategic competition, resources, markets, and prestige.']],
  ['Power and empire', 'Colonialism', ['Involves external control of a territory and its people, often with settlement or administrative rule.', 'Typically reorganises land, labour, law, and trade for the colonising power.', 'Its effects include dispossession, resistance, cultural change, and enduring inequalities.']],
  ['Social theory', 'Marxism', ['Analyses society through material conditions and conflict between economic classes.', 'Critiques capitalism as a system based on private ownership and exploitation.', 'Envisions the abolition of class divisions, though Marxist traditions differ sharply in strategy.']],
  ['Social theory', 'Syndicalism', ['Sees trade unions as key organisations for transforming society.', 'Favours worker control of industry through unions or industrial federations.', 'Often supports direct action such as strikes rather than relying only on electoral politics.']],
  ['Social theory', 'Corporatism', ['Organises society through recognised occupational or interest groups.', 'Seeks coordination among labour, business, professions, and the state.', 'It can appear in democratic bargaining systems or authoritarian state-controlled systems.']],
  ['Ethical theory', 'Utilitarianism', ['Judges actions largely by their consequences for well-being.', 'Aims to promote the greatest overall good or happiness.', 'Raises questions about how to measure welfare and protect individual rights.']],
  ['Philosophical approach', 'Rationalism', ['Treats reason as a major source of knowledge.', 'Often holds that some truths can be known independently of sensory experience.', 'Emphasises logical principles, concepts, and deduction.']],
  ['Philosophical approach', 'Empiricism', ['Treats experience and observation as central sources of knowledge.', 'Emphasises evidence gathered through the senses and experiment.', 'Has strongly influenced modern scientific methods.']],
  ['Philosophical approach', 'Pragmatism', ['Evaluates ideas partly by how they work in practice.', 'Treats inquiry as problem-solving rather than a search for certainty alone.', 'Emphasises testing beliefs through their practical consequences.']],
  ['Philosophical approach', 'Existentialism', ['Focuses on individual existence, freedom, choice, and responsibility.', 'Examines anxiety, meaning, and living authentically in an uncertain world.', 'Includes both religious and non-religious thinkers.']],
  ['Humanistic outlook', 'Humanism', ['Centres human dignity, agency, and flourishing.', 'Emphasises reason, ethical reflection, and concern for human welfare.', 'Can be religious or secular.']],
  ['Public philosophy', 'Secularism', ['Seeks to distinguish religious institutions from state authority.', 'Supports equal treatment of people with different beliefs or no religion.', 'Takes different legal and cultural forms across countries.']],
  ['Public philosophy', 'Pluralism', ['Recognises that diverse beliefs, groups, and interests can legitimately coexist.', 'Supports institutions that allow disagreement, participation, and compromise.', 'Contrasts with systems that demand a single official worldview.']]
].map(([category, term, traits]) => ({ name: `${category.replace(/\b\w/g, letter => letter.toUpperCase())}: ${term}`, traits, ism: true, cardKicker: 'Key -ism', deckName: '-Isms' }));

const economicsDeck = [
  ['Scarcity', ['Resources such as time, land, labour, and money are limited relative to wants.', 'Every choice therefore involves giving up another possible use.', 'Example: spending an hour studying means not using that hour for paid work or rest.']],
  ['Opportunity cost', ['The value of the best alternative given up when making a choice.', 'It includes more than money; time and missed opportunities matter too.', 'Example: the opportunity cost of attending university includes income not earned while studying.']],
  ['Supply and demand', ['Demand describes how much buyers want at different prices; supply describes how much sellers offer.', 'Prices often move toward a point where quantity supplied and demanded match.', 'Shifts in either curve can change prices and quantities.']],
  ['Inflation', ['A sustained rise in the general price level over time.', 'It reduces the purchasing power of money when incomes do not keep up.', 'Central banks commonly use interest rates to influence inflation.']],
  ['Interest rate', ['The price paid to borrow money, usually expressed as a percentage.', 'Higher rates can discourage borrowing and encourage saving.', 'They affect mortgages, business investment, exchange rates, and inflation.']],
  ['Gross domestic product (GDP)', ['The market value of final goods and services produced within a country over a period.', 'It is a measure of economic activity, not a complete measure of well-being.', 'Real GDP adjusts for inflation; GDP per person helps compare average output.']],
  ['Unemployment', ['The share of people seeking work who cannot find it under a given definition.', 'It can rise in recessions and fall in expansions.', 'The rate does not capture everyone who wants work, such as discouraged workers.']],
  ['Recession', ['A broad, sustained decline in economic activity.', 'It commonly involves weaker output, spending, investment, and employment.', 'Governments and central banks may respond with fiscal or monetary policy.']],
  ['Fiscal policy', ['Government decisions about spending, taxation, and borrowing.', 'It can support demand during downturns or restrain demand during overheating.', 'Its effects depend on timing, design, debt, and economic conditions.']],
  ['Monetary policy', ['Central-bank actions that influence interest rates, credit conditions, and money in the economy.', 'It is commonly used to pursue stable prices and, in some systems, employment goals.', 'Its effects reach households and firms through financial markets and banks.']],
  ['Budget deficit', ['Occurs when a government spends more in a period than it receives in revenue.', 'Deficits add to public debt unless offset by later surpluses.', 'A deficit can be useful or risky depending on economic conditions and financing.']],
  ['Public debt', ['The accumulated amount a government owes from past borrowing.', 'Debt is often assessed relative to the size of the economy and borrowing costs.', 'It can finance investment or emergency spending but creates future repayment obligations.']],
  ['Productivity', ['Output produced per unit of input, such as per worker or hour worked.', 'Higher productivity can support rising living standards over time.', 'Technology, skills, infrastructure, and institutions all influence it.']],
  ['Comparative advantage', ['A country or person has it when they can produce something at a lower opportunity cost than another.', 'It explains why trade can benefit both sides even when one side is more productive at everything.', 'Benefits from trade can still be distributed unevenly within countries.']],
  ['Exchange rate', ['The price of one currency expressed in another currency.', 'It affects import prices, export competitiveness, travel, and foreign debt.', 'Rates move with trade, interest rates, investment flows, and expectations.']],
  ['Externality', ['A cost or benefit imposed on people who were not part of a transaction.', 'Pollution is a negative externality; vaccination can create positive externalities.', 'Taxes, subsidies, rules, or property rights can sometimes address them.']],
  ['Market failure', ['A situation where market outcomes do not efficiently or fairly allocate resources on their own.', 'Externalities, public goods, monopoly power, and information gaps are common causes.', 'It can justify intervention, though interventions can also fail.']],
  ['Income inequality', ['Describes how unevenly income is distributed across people or households.', 'It can be measured using shares of income, ratios, or indices such as the Gini coefficient.', 'Debates concern both fairness and effects on opportunity, growth, and social cohesion.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Economic foundation', deckName: 'Economic Foundations' }));

const organisationsDeck = [
  ['United Nations (UN)', ['Founded in 1945 after World War II; headquartered in New York City.', 'Provides a forum for diplomacy, international law, development, and humanitarian coordination.', 'Its Security Council has special authority over peace and security, including five permanent veto-holding members.']],
  ['World Health Organization (WHO)', ['Founded in 1948; headquartered in Geneva, Switzerland.', 'Coordinates international public-health work and develops health guidance and standards.', 'It supports disease surveillance, emergency response, and health-system strengthening.']],
  ['International Monetary Fund (IMF)', ['Founded in 1944; headquartered in Washington, DC.', 'Promotes international monetary cooperation and financial stability.', 'It lends to countries facing balance-of-payments crises, often alongside policy conditions.']],
  ['World Bank Group', ['Created in 1944; headquartered in Washington, DC.', 'Finances development projects and provides policy research and technical support.', 'Its institutions lend or support investment in lower- and middle-income countries.']],
  ['World Trade Organization (WTO)', ['Established in 1995; headquartered in Geneva, Switzerland.', 'Provides rules and a negotiating forum for international trade.', 'It administers trade agreements and offers a process for resolving member disputes.']],
  ['North Atlantic Treaty Organization (NATO)', ['Founded in 1949; headquartered in Brussels, Belgium.', 'A collective-defence alliance linking North American and European members.', 'Its core commitment is that an attack on one member is treated as an attack on all.']],
  ['European Union (EU)', ['Developed from postwar European communities; its modern form began in 1993.', 'A political and economic union with shared institutions and a single market.', 'Member states pool some sovereignty while retaining national governments.']],
  ['African Union (AU)', ['Launched in 2002; headquartered in Addis Ababa, Ethiopia.', 'Brings African states together on peace, development, integration, and governance.', 'It succeeded the Organisation of African Unity and supports continental cooperation.']],
  ['Association of Southeast Asian Nations (ASEAN)', ['Founded in 1967; headquartered in Jakarta, Indonesia.', 'Promotes regional cooperation, stability, and economic integration in Southeast Asia.', 'It operates largely through consultation and consensus among member states.']],
  ['Organization of American States (OAS)', ['Founded in 1948; headquartered in Washington, DC.', 'Brings together states of the Americas around democracy, human rights, security, and development.', 'It also observes elections and supports regional diplomacy.']],
  ['Organisation for Economic Co-operation and Development (OECD)', ['Founded in 1961; headquartered in Paris, France.', 'A policy forum best known for comparative data and analysis among mostly high-income economies.', 'It develops standards and recommendations on issues such as tax, education, and governance.']],
  ['Group of Seven (G7)', ['An informal forum of major advanced economies, plus the European Union.', 'Leaders coordinate on economic issues, security, development, and global crises.', 'It is not a treaty organisation and has no permanent legal authority.']],
  ['Group of Twenty (G20)', ['A forum bringing together major advanced and emerging economies.', 'Members coordinate on global economic and financial issues.', 'Its wider membership gives it a broader economic reach than the G7.']],
  ['International Atomic Energy Agency (IAEA)', ['Established in 1957; headquartered in Vienna, Austria.', 'Promotes safe, secure, and peaceful uses of nuclear technology.', 'It applies safeguards to help verify that nuclear materials are not diverted to weapons.']],
  ['International Court of Justice (ICJ)', ['Created in 1945; based in The Hague, Netherlands.', 'It is the principal judicial organ of the United Nations.', 'It decides legal disputes between states that consent to its jurisdiction and gives advisory opinions.']],
  ['International Criminal Court (ICC)', ['Established by the Rome Statute in 2002; based in The Hague, Netherlands.', 'Tries individuals for genocide, crimes against humanity, war crimes, and aggression.', 'It acts when national courts are unwilling or unable genuinely to prosecute.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'International organisation', deckName: 'Major International Organisations' }));

const climateDeck = [
  ['Weather and climate', ['Weather is short-term atmospheric conditions; climate is the long-term pattern, usually measured over decades.', 'A cold day does not disprove long-term warming, just as a hot day alone does not prove it.', 'Climate affects expected conditions and risks, while weather describes a particular event.']],
  ['Greenhouse effect', ['Certain gases absorb and re-emit heat, warming the lower atmosphere and surface.', 'The natural greenhouse effect makes Earth habitable.', 'Human activities increase this effect by adding heat-trapping gases.']],
  ['Greenhouse gases', ['Carbon dioxide, methane, nitrous oxide, and fluorinated gases trap heat in the atmosphere.', 'They differ in sources, potency, and how long they persist.', 'Reducing emissions requires addressing energy, land use, industry, agriculture, and waste.']],
  ['Carbon cycle', ['Carbon moves among the atmosphere, oceans, land, living things, and rocks.', 'Burning fossil fuels moves long-stored carbon into the atmosphere quickly.', 'Forests, soils, and oceans absorb some emissions but cannot absorb all of them indefinitely.']],
  ['Global warming', ['The long-term rise in Earths average surface temperature, chiefly driven by human greenhouse-gas emissions.', 'Warming changes rainfall, ice, oceans, ecosystems, and extreme-heat risk.', 'Its effects vary by place and interact with existing vulnerabilities.']],
  ['Radiative forcing', ['A measure of how a factor changes Earths energy balance.', 'Positive forcing warms the climate; negative forcing cools it.', 'Greenhouse gases create positive forcing, while some aerosols have cooling effects.']],
  ['Mitigation', ['Actions that reduce greenhouse-gas emissions or increase removal of greenhouse gases.', 'Examples include clean energy, efficiency, electrification, forest protection, and methane reduction.', 'Mitigation limits the scale of future climate change.']],
  ['Adaptation', ['Adjusting systems and communities to actual or expected climate impacts.', 'Examples include heat plans, flood protection, drought-tolerant crops, and resilient infrastructure.', 'Adaptation reduces harm but cannot prevent every loss.']],
  ['Climate feedback', ['A process that amplifies or dampens an initial climate change.', 'Melting ice reduces reflectivity, which can cause more warming: a positive feedback.', 'Some feedbacks are well understood while others add uncertainty to projections.']],
  ['Albedo', ['The share of incoming sunlight a surface reflects back into space.', 'Ice and snow have high albedo; dark ocean and land absorb more energy.', 'Loss of reflective ice can increase regional warming.']],
  ['Sea-level rise', ['Sea level rises as ocean water warms and expands and as land ice melts.', 'It increases coastal flooding, erosion, and saltwater intrusion risks.', 'Local sea-level change can differ because land also rises or sinks.']],
  ['Extreme events', ['Climate change shifts the likelihood or intensity of some heatwaves, heavy rainfall, droughts, and fire weather.', 'It does not mean every extreme event has one single cause.', 'Scientists use attribution studies to estimate how climate change affected an event.']],
  ['Net zero', ['A balance between human-caused greenhouse-gas emissions and removals from the atmosphere.', 'It requires deep emissions cuts; removals cannot substitute for all reductions.', 'The date and pathway matter because cumulative emissions drive warming.']],
  ['Climate justice', ['Examines how climate harms and responsibilities are unevenly distributed.', 'Places that contributed least to emissions may face severe impacts.', 'It connects climate action with equity, development, rights, and participation.']],
  ['Tipping point', ['A threshold after which a system can change rapidly or become hard to reverse.', 'Potential examples include ice sheets, coral reefs, and forest systems.', 'Risk increases with warming, though timing and thresholds remain uncertain.']],
  ['El Niño and La Niña', ['Natural Pacific Ocean-atmosphere patterns that influence weather around the world.', 'They can temporarily raise or lower global average temperature and shift rainfall.', 'They occur alongside, not instead of, the long-term warming trend.']],
  ['Paris Agreement', ['A 2015 international climate agreement under the UN climate convention.', 'Countries submit and update national climate plans and report progress.', 'It aims to hold warming well below 2C and pursue efforts toward 1.5C.']],
  ['Climate resilience', ['The capacity of people, systems, and ecosystems to withstand and recover from climate shocks.', 'It combines preparation, adaptation, social support, and robust infrastructure.', 'Resilience is strongest when planning includes local knowledge and vulnerable groups.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Climate concept', deckName: 'Climate Literacy' }));

const statisticsDeck = [
  ['Mean', ['The arithmetic average: add all values and divide by how many there are.', 'It is sensitive to extreme values.', 'Example: for 2, 3, and 100, the mean is 35, which does not describe a typical value well.']],
  ['Median', ['The middle value after observations are ordered.', 'It is less affected by extreme values than the mean.', 'Example: for 2, 3, and 100, the median is 3.']],
  ['Mode', ['The most frequent value in a dataset.', 'A dataset can have one mode, several modes, or none.', 'Example: in 1, 2, 2, 3, the mode is 2.']],
  ['Range', ['The difference between the largest and smallest values.', 'It is a simple measure of spread but depends entirely on two observations.', 'Example: scores from 40 to 90 have a range of 50.']],
  ['Standard deviation', ['A measure of how spread out values are around the mean.', 'A larger standard deviation means observations vary more.', 'Example: two classes can have the same average score but very different consistency.']],
  ['Distribution', ['The overall pattern of values in a dataset, including centre, spread, shape, and outliers.', 'Looking at a distribution often reveals more than one summary number.', 'Example: income data are often right-skewed because a few values are very high.']],
  ['Population and sample', ['A population is the full group of interest; a sample is the part actually studied.', 'Samples are used because measuring everyone is often impractical.', 'Example: polling 1,000 voters is a sample of all eligible voters.']],
  ['Sampling bias', ['A systematic problem that makes a sample unrepresentative of the population.', 'Larger samples do not fix a biased sampling method.', 'Example: an online poll may miss people without reliable internet access.']],
  ['Margin of error', ['A range expressing expected sampling uncertainty in an estimate.', 'It is affected by sample size and confidence level.', 'Example: 52 percent plus or minus 3 points suggests a plausible range around 49 to 55 percent.']],
  ['Confidence interval', ['A range produced by a method designed to capture an unknown population value at a stated frequency.', 'It communicates uncertainty better than a single estimate alone.', 'Example: a 95 percent interval is not a 95 percent chance that one fixed interval contains the true value.']],
  ['Correlation', ['A measure of how two variables move together.', 'Correlation can be positive, negative, or near zero.', 'Example: ice-cream sales and sunburns correlate because both rise in hot weather.']],
  ['Causation', ['A relationship where changing one factor produces a change in another.', 'Causal claims need stronger evidence than correlation alone.', 'Example: a randomised trial can help test whether a treatment causes an outcome.']],
  ['Base rate', ['The underlying frequency of an event before considering extra information.', 'Ignoring it can produce dramatic errors in judgement.', 'Example: a highly accurate test for a very rare condition can still produce many false positives.']],
  ['Absolute risk', ['The direct probability that an outcome will occur in a group.', 'It shows the real-world size of a risk.', 'Example: risk rising from 1 in 10,000 to 2 in 10,000 doubles relatively but remains small absolutely.']],
  ['Relative risk', ['A comparison of risk between two groups.', 'It can sound large even when the absolute difference is small.', 'Example: “100 percent higher risk” may mean an increase from 1 case to 2 cases per 10,000.']],
  ['P-value', ['A measure of how unusual observed data would be if a specified null model were true.', 'It is not the probability that a hypothesis is true or false.', 'Example: a small p-value can signal evidence against a null model but does not measure practical importance.']],
  ['Regression to the mean', ['Extreme observations tend to be followed by less extreme observations partly by chance.', 'It can make ineffective interventions look successful.', 'Example: a team with an unusually bad game often improves next game even without a new strategy.']],
  ['Outlier', ['An observation far from the rest of the data.', 'It may be an error, a rare event, or an important signal.', 'Example: one billionaire can strongly raise the mean income of a small group.']],
  ['Percentage points', ['The arithmetic difference between two percentages.', 'It is different from a percentage change.', 'Example: a rate moving from 10 percent to 12 percent rises by 2 percentage points, or 20 percent relatively.']],
  ['Misleading graph', ['A chart can distort perception through truncated axes, unequal scales, or omitted context.', 'Always inspect labels, units, time span, and denominator.', 'Example: a y-axis beginning at 95 can make a small change look enormous.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Data concept', deckName: 'Statistics and Data Literacy' }));

const movementsDeck = [
  ['Art movement', 'Renaissance', ['c. 1400-1600 in Europe; renewed engagement with classical learning.', 'Used perspective, naturalistic observation, and human-centred subjects.', 'Associated figures include Leonardo da Vinci, Michelangelo, and Raphael.']],
  ['Art movement', 'Baroque', ['c. 1600-1750; developed across Europe and its empires.', 'Known for drama, movement, rich contrast, and emotional intensity.', 'Associated figures include Caravaggio, Rembrandt, and Bernini.']],
  ['Art movement', 'Neoclassicism', ['c. 1750-1850; drew on Greek and Roman models.', 'Favoured clarity, order, civic virtue, and restrained form.', 'Associated figures include Jacques-Louis David and Antonio Canova.']],
  ['Art movement', 'Romanticism', ['Late 18th to mid-19th century; reacted against strict rationalism and industrial modernity.', 'Emphasised emotion, imagination, nature, and the sublime.', 'Associated figures include J.M.W. Turner, Delacroix, and Goya.']],
  ['Art movement', 'Impressionism', ['Late 19th-century France; focused on modern life and fleeting visual impressions.', 'Used visible brushstrokes and changing light rather than polished finish.', 'Associated figures include Monet, Renoir, and Degas.']],
  ['Art movement', 'Cubism', ['Early 20th century, especially Paris.', 'Broke objects into geometric forms and multiple viewpoints.', 'Associated figures include Pablo Picasso and Georges Braque.']],
  ['Art movement', 'Surrealism', ['Early to mid-20th century; influenced by dreams and the unconscious.', 'Used unexpected imagery and irrational juxtapositions.', 'Associated figures include Salvador Dali, Rene Magritte, and Leonora Carrington.']],
  ['Literary movement', 'Enlightenment', ['17th and 18th centuries; linked literature with reason, science, and reform.', 'Used satire, essays, and political writing to question authority.', 'Associated figures include Voltaire, Jonathan Swift, and Mary Wollstonecraft.']],
  ['Literary movement', 'Romanticism', ['Late 18th to mid-19th century; valued feeling, imagination, and nature.', 'Often focused on the individual, the sublime, and rebellion against convention.', 'Associated figures include Wordsworth, Goethe, and Mary Shelley.']],
  ['Literary movement', 'Realism', ['Mid-19th century onward; portrayed ordinary life and social conditions.', 'Favoured detailed observation over idealisation or melodrama.', 'Associated figures include George Eliot, Flaubert, and Tolstoy.']],
  ['Literary movement', 'Modernism', ['Late 19th to mid-20th century; responded to rapid social and technological change.', 'Experimented with form, fragmentation, and subjective experience.', 'Associated figures include Virginia Woolf, James Joyce, and T.S. Eliot.']],
  ['Literary movement', 'Harlem Renaissance', ['1920s-1930s cultural flowering centred in Harlem, New York.', 'Celebrated Black life while confronting racism and inequality.', 'Associated figures include Langston Hughes, Zora Neale Hurston, and Claude McKay.']],
  ['Literary movement', 'Magical realism', ['20th-century mode strongly associated with Latin American literature.', 'Treats extraordinary events as part of ordinary reality.', 'Associated figures include Gabriel Garcia Marquez, Isabel Allende, and Alejo Carpentier.']],
  ['Literary movement', 'Postmodernism', ['Mid- to late-20th century onward; questions grand narratives and fixed meanings.', 'Uses irony, metafiction, pastiche, and fragmentation.', 'Associated figures include Toni Morrison, Thomas Pynchon, and Italo Calvino.']],
  ['Music period', 'Baroque', ['c. 1600-1750; developed complex tonal harmony and formal structures.', 'Known for ornamentation, counterpoint, and the concerto.', 'Associated composers include Bach, Handel, and Vivaldi.']],
  ['Music period', 'Classical', ['c. 1750-1820; emphasised balance, clarity, and formal proportion.', 'The symphony, string quartet, and sonata became central forms.', 'Associated composers include Haydn, Mozart, and early Beethoven.']],
  ['Music period', 'Romantic', ['19th century; expanded expressive range, orchestral colour, and virtuosity.', 'Often drew on nationalism, literature, and personal emotion.', 'Associated composers include Chopin, Tchaikovsky, and Wagner.']],
  ['Music movement', 'Jazz', ['Originated in African American communities in the United States in the early 20th century.', 'Improvisation, swing, blue notes, and rhythmic interplay are central.', 'Major styles include New Orleans jazz, bebop, cool jazz, and fusion.']],
  ['Music movement', 'Blues', ['Developed in African American communities of the southern United States.', 'Often uses blue notes, call-and-response, and recurring chord patterns.', 'It strongly influenced jazz, rock, rhythm and blues, and popular music.']],
  ['Music movement', 'Rock', ['Developed in the 1950s from blues, country, rhythm and blues, and other styles.', 'Often centres on electric guitar, drums, bass, and strong backbeat rhythms.', 'It diversified into many subgenres and became a major global popular-music form.']],
  ['Music movement', 'Hip-hop', ['Originated in 1970s Bronx communities in New York City.', 'Includes rapping, DJing, breakdancing, and graffiti as interconnected cultural forms.', 'Sampling, rhythmic flow, and social commentary are central to many styles.']]
].map(([category, term, traits]) => ({ name: `${category}: ${term}`, traits, knowledgeDeck: true, cardKicker: 'Cultural movement', deckName: 'Art, Literature and Music Movements' }));

const battlesWarsDeck = [
  ['Battle', 'Marathon', ['490 BCE: Athenian and Plataean forces defeated a Persian army near Marathon.', 'The victory helped preserve the independence of Athens during the first Persian invasion of Greece.', 'It became a lasting symbol of a smaller citizen army defeating a larger imperial force.']],
  ['Battle', 'Gaugamela', ['331 BCE: Alexander III of Macedon decisively defeated Darius III of Persia in present-day Iraq.', 'Alexander used disciplined infantry and cavalry manoeuvres to break the Persian line.', 'The battle opened the way to the collapse of the Achaemenid Empire and Macedonian rule in much of western Asia.']],
  ['Battle', 'Cannae', ['216 BCE: Hannibal of Carthage encircled and destroyed a much larger Roman army during the Second Punic War.', 'His double-envelopment tactic is one of historys most studied battlefield manoeuvres.', 'Rome survived by avoiding another pitched battle with Hannibal and eventually defeated Carthage.']],
  ['Battle', 'Tours (Poitiers)', ['732: Frankish forces under Charles Martel defeated an Umayyad raiding force in what is now France.', 'The battle helped secure Frankish power in western Europe.', 'Its later reputation as a decisive defence of Christian Europe is debated; its immediate context was regional power and raiding.']],
  ['Battle', 'Hastings', ['1066: William, duke of Normandy, defeated the English king Harold II.', 'The Norman victory followed a hard-fought battle after Harold had already marched north to defeat another invasion.', 'It transformed Englands ruling elite, landholding, language, and links with continental Europe.']],
  ['Siege', 'Constantinople', ['1453: Ottoman forces led by Mehmed II captured Constantinople from the Byzantine Empire.', 'Cannons, naval pressure, and a prolonged siege overcame the citys formidable defences.', 'The capture ended the Byzantine Empire and made the city an Ottoman capital, later known as Istanbul.']],
  ['Battle', 'Waterloo', ['1815: British-led and Prussian forces defeated Napoleon Bonaparte in present-day Belgium.', 'The battle ended Napoleons return to power after his escape from exile.', 'It helped begin a long European balance-of-power settlement after years of revolutionary and Napoleonic war.']],
  ['Battle', 'Gettysburg', ['1863: Union and Confederate armies fought a three-day battle in Pennsylvania during the American Civil War.', 'The Confederate defeat ended Robert E. Lees second invasion of the North.', 'Together with Vicksburg, it marked a major strategic turning point in favour of the Union.']],
  ['Battle', 'the Somme', ['1916: British, French, and German forces fought a long First World War offensive on the Western Front.', 'It illustrated the enormous human cost of trench warfare and industrial firepower.', 'The offensive did not produce a decisive breakthrough, but it weakened German forces and shaped later tactics.']],
  ['Battle', 'Stalingrad', ['1942-43: Soviet forces encircled and defeated a major German army at Stalingrad, now Volgograd.', 'The urban battle and winter conditions produced catastrophic losses on both sides.', 'It was a decisive turning point on the Eastern Front, after which Germany largely fought defensively in the east.']],
  ['War', 'Peloponnesian War', ['431-404 BCE: Athens and Sparta led rival alliances in a prolonged Greek war.', 'Athens relied on naval power and empire; Sparta eventually gained support from Persia.', 'Spartas victory weakened the Greek city-states and ended Athenian dominance.']],
  ['War', 'Hundred Years War', ['1337-1453: A series of conflicts between English and French rulers, mainly over claims to the French throne.', 'It featured changing alliances, longbow victories, and the rise of French figures such as Joan of Arc.', 'France emerged stronger and England largely lost its continental possessions.']],
  ['War', 'Thirty Years War', ['1618-48: A devastating central European conflict that began with religious and constitutional disputes in the Holy Roman Empire.', 'It expanded into a struggle among major European powers, with shifting alliances across religious lines.', 'The Peace of Westphalia reshaped European diplomacy and reinforced the sovereignty of many states.']],
  ['War', 'American Revolutionary War', ['1775-83: Thirteen British colonies fought for independence in North America.', 'French support after the American victory at Saratoga was crucial to the outcome.', 'The Treaty of Paris recognised the United States and the revolution influenced later debates over republican government and rights.']],
  ['Revolution', 'Haitian Revolution', ['1791-1804: Enslaved people in the French colony of Saint-Domingue led a revolution against slavery and colonial rule.', 'It involved complex conflicts among formerly enslaved people, free people of colour, France, Britain, and Spain.', 'Haiti became the first independent Black republic and the first state founded after a successful revolt by enslaved people.']],
  ['War', 'Napoleonic Wars', ['1803-15: A series of European wars involving Napoleons French Empire and successive coalitions.', 'French conquest spread some revolutionary legal and administrative ideas while also provoking resistance and nationalism.', 'Napoleons defeat led to the Congress of Vienna and a new European balance of power.']],
  ['War', 'World War I', ['1914-18: A global war triggered by the assassination of Archduke Franz Ferdinand amid alliance rivalries, militarism, imperial competition, and nationalism.', 'Trench warfare dominated much of the Western Front, while fighting and mobilisation reached many regions.', 'The war destroyed several empires, redrew borders, and created conditions that contributed to later upheaval and World War II.']],
  ['War', 'World War II', ['1939-45: A global war begun in Europe by Nazi Germanys invasion of Poland and expanded by Axis aggression in Europe, Asia, and the Pacific.', 'It included the Holocaust, mass civilian bombing, genocide, and unprecedented industrial mobilisation.', 'Allied victory reshaped the world through the United Nations, decolonisation, nuclear weapons, and the Cold War.']],
  ['Cold war', 'Cold War', ['c. 1947-91: A global rivalry between the United States and its allies and the Soviet Union and its allies.', 'The superpowers avoided direct full-scale war but competed through nuclear arms, espionage, ideology, aid, and proxy conflicts.', 'It ended with the collapse of communist governments in Eastern Europe and the dissolution of the Soviet Union.']],
  ['War', 'Vietnam War', ['A long conflict in Vietnam that intensified with major United States involvement in the 1960s and early 1970s.', 'It combined conventional warfare, guerrilla warfare, and a wider Cold War struggle across Indochina.', 'North Vietnamese victory in 1975 reunified Vietnam under a communist government and deeply affected US politics and military strategy.']]
].map(([category, name, traits]) => ({ name: `${category}: ${name}`, traits, knowledgeDeck: true, cardKicker: 'Battles and wars', deckName: 'Battles and Wars' }));

// Plain-English pronunciation guides for geographic names. These deliberately
// follow the app's existing reader-friendly style rather than IPA.
const worldGeographyFeaturePronunciations = {
  'Nile': 'NYLE',
  'Amazon': 'AM-uh-zon',
  'Yangtze': 'YANG-tsee',
  'Mississippi–Missouri': 'miss-iss-IP-ee muh-ZOOR-ee',
  'Congo': 'KON-goh',
  'Ganges–Brahmaputra': 'GAN-jeez brah-muh-POO-truh',
  'Danube': 'DAN-yoob',
  'Mekong': 'MAY-kong',
  'Volga': 'VOL-guh',
  'Himalayas': 'him-uh-LAY-uhz',
  'Andes': 'AN-deez',
  'Rocky Mountains': 'ROK-ee MOUN-tinz',
  'Alps': 'ALPS',
  'Atlas Mountains': 'AT-luhs MOUN-tinz',
  'Great Dividing Range': 'GRAYT dih-VYE-ding RAYNJ',
  'Sahara': 'suh-HAH-ruh',
  'Arabian Desert': 'uh-RAY-bee-uhn DEZ-ert',
  'Gobi': 'GOH-bee',
  'Atacama': 'at-uh-KAH-muh',
  'Antarctic Desert': 'ant-ARK-tik DEZ-ert',
  'Pacific Ocean': 'puh-SIF-ik OH-shun',
  'Atlantic Ocean': 'at-LAN-tik OH-shun',
  'Indian Ocean': 'IN-dee-uhn OH-shun',
  'Arctic Ocean': 'ARK-tik OH-shun',
  'Southern Ocean': 'SUH-dhern OH-shun',
  'Mediterranean Sea': 'med-ih-tuh-RAY-nee-uhn SEE',
  'Caribbean Sea': 'KARR-ih-BEE-uhn SEE',
  'South China Sea': 'south CHY-nuh SEE',
  'Baltic Sea': 'BAWL-tik SEE',
  'Red Sea': 'RED SEE',
  'Caspian Sea': 'KASS-pee-uhn SEE',
  'Lake Baikal': 'BY-kahl',
  'Lake Victoria': 'VIK-TOR-ee-uh',
  'Lake Superior': 'soo-PEER-ee-ur',
  'Lake Tanganyika': 'tan-gun-YEE-kuh',
  'Aral Sea': 'AR-uhl SEE',
  'Strait of Hormuz': 'STRAYT of hor-MOOZ',
  'Strait of Malacca': 'STRAYT of muh-LAK-uh',
  'Bosporus': 'BOSS-puh-rus',
  'Dardanelles': 'dar-duh-NELZ',
  'Bering Strait': 'BAIR-ing STRAYT',
  'English Channel': 'ING-glish CHAN-uhl',
  'Bab el-Mandeb': 'bab el-MAN-deb',
  'Panama Canal': 'PAN-uh-mah kuh-NAL',
  'Suez Canal': 'SOO-ez kuh-NAL',
  'Tibetan Plateau': 'tih-BET-un pluh-TOH',
  'Great Plains': 'GRAYT PLAYNZ',
  'Pampas': 'PAM-puhs',
  'Amazon Basin': 'AM-uh-zon BAY-sin',
  'East African Rift': 'east AF-ri-kuhn RIFT',
  'Great Barrier Reef': 'GRAYT BARR-ee-uh REEF',
  'Pacific Ring of Fire': 'puh-SIF-ik RING of FY-uh'
};

// [latitude, longitude, zoom]. A single marker is intentionally used as an
// orientation point for very large or linear features, rather than suggesting
// that the whole feature occupies one precise point.
const worldGeographyFeatureMapLocations = {
  'Nile': [25.5, 32.5, 4],
  'Amazon': [-3.5, -62, 4],
  'Yangtze': [30.6, 112.5, 4],
  'Mississippi–Missouri': [39, -94, 4],
  'Congo': [-2, 23, 4],
  'Ganges–Brahmaputra': [25, 89.5, 5],
  'Danube': [46.5, 19.5, 4],
  'Mekong': [17, 105.5, 4],
  'Volga': [51.5, 47, 4],
  'Himalayas': [29, 84, 4],
  'Andes': [-20, -69, 3],
  'Rocky Mountains': [42, -110, 4],
  'Alps': [46.5, 10, 6],
  'Atlas Mountains': [32, -5, 5],
  'Great Dividing Range': [-27, 151, 4],
  'Sahara': [23, 13, 3],
  'Arabian Desert': [23, 46, 4],
  'Gobi': [43, 105, 4],
  'Atacama': [-24, -69, 5],
  'Antarctic Desert': [-82, 0, 2],
  'Pacific Ocean': [0, -160, 2],
  'Atlantic Ocean': [10, -35, 2],
  'Indian Ocean': [-20, 80, 3],
  'Arctic Ocean': [85, 0, 2],
  'Southern Ocean': [-62, 0, 2],
  'Mediterranean Sea': [35, 18, 4],
  'Caribbean Sea': [16, -75, 4],
  'South China Sea': [14, 114, 4],
  'Baltic Sea': [58, 20, 4],
  'Red Sea': [20, 39, 4],
  'Caspian Sea': [42, 51, 4],
  'Lake Baikal': [53.5, 108, 5],
  'Lake Victoria': [-1, 33, 5],
  'Lake Superior': [47.7, -87.5, 5],
  'Lake Tanganyika': [-6, 30, 5],
  'Aral Sea': [45, 59.5, 5],
  'Strait of Hormuz': [26.6, 56.3, 7],
  'Strait of Malacca': [3.2, 100.5, 5],
  'Bosporus': [41.1, 29.05, 9],
  'Dardanelles': [40.2, 26.4, 8],
  'Bering Strait': [65.5, -169, 5],
  'English Channel': [50.2, -1, 5],
  'Bab el-Mandeb': [12.6, 43.3, 7],
  'Panama Canal': [9.1, -79.7, 8],
  'Suez Canal': [30, 32.5, 7],
  'Tibetan Plateau': [33, 88, 4],
  'Great Plains': [42, -100, 4],
  'Pampas': [-35, -61, 4],
  'Amazon Basin': [-4, -61, 3],
  'East African Rift': [-3, 36, 4],
  'Great Barrier Reef': [-18.3, 147.7, 5],
  'Pacific Ring of Fire': [25, -150, 2]
};

const worldGeographyFeaturesDeck = [
  ['River', 'Nile', ['Flows north through northeastern Africa into the Mediterranean Sea.', 'Its valley and delta supported ancient Egyptian agriculture and settlement.', 'Water sharing among upstream and downstream countries remains regionally important.']],
  ['River', 'Amazon', ['Carries more water than any other river and drains the largest rainforest basin.', 'Flows mostly through Brazil after rising in the Andes.', 'Its forests and waterways shape South American biodiversity, rainfall, and climate.']],
  ['River', 'Yangtze', ['Asia’s longest river flows across China to the East China Sea.', 'It connects major inland cities and industrial regions with the coast.', 'The Three Gorges Dam is one of the world’s largest hydroelectric projects.']],
  ['River system', 'Mississippi–Missouri', ['Drains much of central North America into the Gulf of Mexico.', 'It has long been a major route for trade, farming, and settlement.', 'Levees and other engineering have greatly reshaped its natural flow.']],
  ['River', 'Congo', ['Flows through central Africa and crosses the Equator twice.', 'It has the deepest measured river channel and one of the largest discharges.', 'Its basin contains the second-largest tropical rainforest system.']],
  ['River system', 'Ganges–Brahmaputra', ['Rises in and near the Himalayas and forms a huge delta in Bangladesh and India.', 'It supports hundreds of millions through water, farming, transport, and culture.', 'Monsoon rainfall and meltwater make the region fertile but flood-prone.']],
  ['River', 'Danube', ['Flows across or along the borders of ten European countries before reaching the Black Sea.', 'It connects central and eastern Europe through a major navigation corridor.', 'Its delta is one of Europe’s most important wetlands.']],
  ['River', 'Mekong', ['Flows from the Tibetan Plateau through six countries in East and Southeast Asia.', 'It supports major fisheries, rice farming, and river communities.', 'Dams and rainfall shifts create trade-offs between energy, ecology, and livelihoods.']],
  ['River', 'Volga', ['Europe’s longest river flows entirely through Russia to the Caspian Sea.', 'It is central to Russian transport, industry, and hydroelectric power.', 'Canals connect it with several other seas and river systems.']],
  ['Mountain range', 'Himalayas', ['The world’s highest mountain range includes Mount Everest.', 'It formed as the Indian and Eurasian tectonic plates collided.', 'Glaciers and snowfields feed major Asian river systems.']],
  ['Mountain range', 'Andes', ['The world’s longest continental mountain range runs along western South America.', 'It formed mainly through subduction along South America’s Pacific margin.', 'Its high plateaus, volcanoes, and climates shape settlement from Colombia to Chile.']],
  ['Mountain range', 'Rocky Mountains', ['A major North American mountain system extending from Canada into the United States.', 'It forms an important continental divide between Pacific and other drainage basins.', 'Its landscapes support forests, mineral resources, tourism, and national parks.']],
  ['Mountain range', 'Alps', ['A high European range spanning several countries, including France, Switzerland, Italy, and Austria.', 'They formed as the African and Eurasian plates collided.', 'Passes, tunnels, and rivers have long connected and divided European regions.']],
  ['Mountain range', 'Atlas Mountains', ['Stretch across northwestern Africa through Morocco, Algeria, and Tunisia.', 'They separate parts of the Mediterranean coast from the Sahara and interior plateaus.', 'Their elevation creates local climates and supports varied farming and pastoral communities.']],
  ['Mountain range', 'Great Dividing Range', ['Runs along much of eastern Australia, close to the Pacific coast.', 'It influences rainfall and separates many coastal and inland drainage systems.', 'It includes highlands, tablelands, and the Australian Alps.']],
  ['Desert', 'Sahara', ['The largest hot desert stretches across much of North Africa.', 'It includes rocky plateaus, mountains, salt flats, and oases as well as dunes.', 'Its climate and routes shaped trans-Saharan trade and settlement for millennia.']],
  ['Desert', 'Arabian Desert', ['Covers much of the Arabian Peninsula, including the vast Rub al Khali sand sea.', 'It has very low rainfall and large temperature ranges.', 'Oil and gas resources, coastal cities, and oasis routes shape the region’s modern geography.']],
  ['Desert', 'Gobi', ['A cold desert spanning northern China and southern Mongolia.', 'It has sparse rainfall, rocky terrain, and severe seasonal temperature variation.', 'It was an important obstacle and corridor in the history of the Mongol world and Silk Road.']],
  ['Desert', 'Atacama', ['A hyper-arid desert along northern Chile and southern Peru.', 'The Humboldt Current and Andes rain shadow help make it one of Earth’s driest places.', 'Its clear, dry, high-altitude areas are important for astronomy.']],
  ['Desert', 'Antarctic Desert', ['Antarctica is Earth’s largest desert because it receives very little precipitation.', 'Most of the continent is covered by a thick ice sheet.', 'Its ice stores a large share of the world’s freshwater and affects sea level.']],
  ['Ocean', 'Pacific Ocean', ['The largest and deepest ocean covers more area than all land combined.', 'It is bounded by the seismically active Ring of Fire.', 'Its currents, islands, fisheries, and climate patterns affect the whole planet.']],
  ['Ocean', 'Atlantic Ocean', ['Separates the Americas from Europe and Africa.', 'Its currents, including the Gulf Stream system, redistribute heat and affect climate.', 'It became the main ocean route linking Europe, Africa, and the Americas after the 15th century.']],
  ['Ocean', 'Indian Ocean', ['Lies between Africa, Asia, Australia, and Antarctica.', 'Seasonal monsoon winds have shaped trade across it for thousands of years.', 'Major shipping routes carry energy and goods between the Middle East, Asia, Africa, and Europe.']],
  ['Ocean', 'Arctic Ocean', ['The smallest and shallowest world ocean surrounds the North Pole.', 'Sea ice strongly affects climate, ecosystems, and global heat reflection.', 'Warming is changing ice cover and interest in shipping routes and resources.']],
  ['Ocean', 'Southern Ocean', ['Encircles Antarctica and links the Atlantic, Indian, and Pacific oceans.', 'The Antarctic Circumpolar Current helps drive global ocean circulation.', 'Its cold waters absorb heat and carbon dioxide while supporting rich ecosystems.']],
  ['Sea', 'Mediterranean Sea', ['Nearly enclosed by Europe, Africa, and Asia, with a narrow Atlantic connection at Gibraltar.', 'Its coasts were central to ancient and medieval trade, empire, and cultural exchange.', 'High evaporation makes it saltier than the Atlantic.']],
  ['Sea', 'Caribbean Sea', ['A tropical sea bounded by Central America, northern South America, and island arcs.', 'It contains many islands and reef ecosystems and is exposed to hurricanes.', 'Colonial trade, slavery, piracy, and tourism have all been shaped by its sea routes.']],
  ['Sea', 'South China Sea', ['A marginal sea between Southeast Asia, southern China, Taiwan, and the Philippines.', 'It carries some of the world’s busiest shipping traffic.', 'Its islands, reefs, fisheries, and seabed resources are subject to overlapping claims.']],
  ['Sea', 'Baltic Sea', ['A brackish sea in northern Europe connected to the North Sea by narrow Danish straits.', 'It is nearly enclosed and has limited water exchange, making it environmentally sensitive.', 'It has connected Scandinavian, Baltic, German, Polish, and Russian trade networks.']],
  ['Sea', 'Red Sea', ['A narrow sea between northeast Africa and the Arabian Peninsula.', 'It connects to the Mediterranean through the Suez Canal and to the Indian Ocean via Bab el-Mandeb.', 'Its warm, salty water supports extensive coral reefs and a major shipping corridor.']],
  ['Inland sea', 'Caspian Sea', ['The world’s largest enclosed inland body of water is called a sea despite being lake-like.', 'It borders five countries and contains major oil and gas resources.', 'Its legal status and environmental management require regional cooperation.']],
  ['Lake', 'Lake Baikal', ['A deep rift lake in Siberia holding more liquid fresh water than any other lake.', 'It is the world’s deepest lake and contains many endemic species.', 'Its age and depth make it a major scientific record of environmental change.']],
  ['Lake', 'Lake Victoria', ['Africa’s largest lake by surface area is shared by Tanzania, Uganda, and Kenya.', 'It is a major source of the White Nile.', 'Fishing, invasive species, pollution, and population growth have transformed its ecosystem.']],
  ['Lake', 'Lake Superior', ['The largest Great Lake by surface area borders the United States and Canada.', 'Its cold, deep water creates severe storms and a long shipping history.', 'It is part of a freshwater system connecting the continental interior to the Atlantic.']],
  ['Lake', 'Lake Tanganyika', ['A long, deep rift lake in East Africa bordered by four countries.', 'It is among the world’s deepest and oldest lakes.', 'Its unique fish species make it a centre of freshwater biodiversity.']],
  ['Shrinking lake', 'Aral Sea', ['Once among the world’s largest lakes, it shrank after its feeder rivers were diverted for irrigation.', 'The collapse damaged fisheries, exposed toxic salt flats, and altered local climate.', 'It is a widely cited example of large-scale environmental mismanagement.']],
  ['Strait', 'Strait of Hormuz', ['Links the Persian Gulf to the Gulf of Oman and Arabian Sea.', 'A large share of seaborne oil and liquefied natural gas passes through it.', 'Its location makes it a recurring focus of regional and global security concerns.']],
  ['Strait', 'Strait of Malacca', ['Runs between the Malay Peninsula and Sumatra, linking the Indian Ocean and South China Sea.', 'It is one of the world’s busiest shipping chokepoints.', 'Its narrowness and heavy traffic make navigation and regional cooperation important.']],
  ['Strait', 'Bosporus', ['A Turkish strait connecting the Black Sea with the Sea of Marmara.', 'It divides the European and Asian sides of Istanbul.', 'Together with the Dardanelles, it controls access between the Black Sea and Mediterranean.']],
  ['Strait', 'Dardanelles', ['A Turkish strait connecting the Aegean Sea with the Sea of Marmara.', 'It forms the southern half of the Turkish Straits system.', 'Its strategic importance was starkly demonstrated in the Gallipoli campaign during World War I.']],
  ['Strait', 'Bering Strait', ['Separates Alaska from Russia and connects the Arctic Ocean with the Bering Sea.', 'At its narrowest, the United States and Russia are relatively close across the water.', 'It is important for marine life and a focus of Arctic shipping change.']],
  ['Channel', 'English Channel', ['Separates southern England from northern France and joins the Atlantic with the North Sea.', 'It is one of the world’s busiest shipping areas.', 'The Channel Tunnel provides a fixed rail link beneath it.']],
  ['Strait', 'Bab el-Mandeb', ['Links the Red Sea to the Gulf of Aden and Indian Ocean.', 'It is a critical route for ships using the Suez Canal.', 'Instability around the Horn of Africa and Yemen can disrupt global shipping through it.']],
  ['Canal', 'Panama Canal', ['Uses a lock system and Gatun Lake to connect the Atlantic and Pacific across Panama.', 'It greatly shortened sea journeys that once required rounding South America.', 'Its capacity and water supply are strategically important for global trade.']],
  ['Canal', 'Suez Canal', ['A sea-level canal across Egypt connecting the Mediterranean and Red Sea.', 'It is the shortest major sea route between Europe and much of Asia.', 'Blockages or conflict there can reroute ships around southern Africa and disrupt supply chains.']],
  ['Plateau', 'Tibetan Plateau', ['A vast high-elevation region north of the Himalayas, often called the Roof of the World.', 'Its height influences Asian climate and monsoon patterns.', 'Major rivers including the Yangtze, Mekong, and Indus have headwaters nearby.']],
  ['Plain', 'Great Plains', ['A broad grassland region east of the Rocky Mountains in North America.', 'Deep soils and relatively flat land support major grain and livestock production.', 'Drought, wind erosion, and groundwater use remain important environmental issues.']],
  ['Plain', 'Pampas', ['Fertile lowlands centred in Argentina and extending into Uruguay and Brazil.', 'Their grasslands support cattle ranching and large-scale grain farming.', 'The region helped make Argentina a major agricultural exporter.']],
  ['Basin', 'Amazon Basin', ['The drainage basin of the Amazon covers much of northern South America.', 'It contains the largest remaining tropical rainforest and an immense river network.', 'Forest loss affects biodiversity, rainfall recycling, carbon storage, and Indigenous communities.']],
  ['Rift system', 'East African Rift', ['A system of faults where the African continent is slowly pulling apart.', 'It includes volcanoes, deep lakes, and highlands from the Red Sea region into southern Africa.', 'Many early hominin sites lie nearby, making it important to human-evolution research.']],
  ['Reef system', 'Great Barrier Reef', ['The world’s largest coral reef system lies off northeastern Australia.', 'It supports exceptional marine biodiversity and major tourism and fishing economies.', 'Ocean warming, acidification, pollution, and storms threaten its coral communities.']],
  ['Tectonic belt', 'Pacific Ring of Fire', ['A horseshoe-shaped zone of volcanoes and earthquakes around much of the Pacific.', 'It marks several active plate boundaries, especially subduction zones.', 'Many of the world’s most powerful earthquakes and volcanic eruptions occur along it.']]
].map(([category, name, traits]) => ({ name: category + ': ' + name, traits, pronunciation: worldGeographyFeaturePronunciations[name] || '', mapLocation: worldGeographyFeatureMapLocations[name] || null, worldGeographyFeature: true, factLabel: 'Key facts', knowledgeDeck: true, cardKicker: 'World geography feature', deckName: 'World Geography Features' }));

// Ranked by area, excluding continental landmasses. Areas are rounded to the
// nearest square kilometre from the referenced world-island listing.
const largestIslandsDeck = [
  [1, 'Greenland', 2108459, 'North Atlantic and Arctic, northeast of Canada', 'Kingdom of Denmark', ['The world’s largest island has broad self-government within the Danish Realm.', 'Most of its surface is covered by the Greenland Ice Sheet.', 'Kalaallit Inuit culture and Arctic climate change are central to understanding the island.'], 'GREEN-lund', [72, -40]],
  [2, 'New Guinea', 773751, 'Southwest Pacific, north of Australia', 'Indonesia; Papua New Guinea', ['The island is divided politically between Indonesia in the west and Papua New Guinea in the east.', 'Its central highlands and rainforests support exceptional biodiversity.', 'It contains one of the world’s greatest concentrations of distinct languages.'], 'new GIN-ee', [-5.5, 142]],
  [3, 'Borneo', 723154, 'Maritime Southeast Asia', 'Brunei; Indonesia; Malaysia', ['Borneo is shared by three countries, including the sovereign state of Brunei.', 'It contains extensive tropical rainforest and major river systems.', 'Deforestation, peatlands, and orangutan habitat are major environmental issues.'], 'BOR-nee-oh', [1, 114]],
  [4, 'Madagascar', 592521, 'Indian Ocean, east of southern Africa', 'Madagascar', ['Madagascar is the main island of the Republic of Madagascar.', 'Long isolation produced many endemic species, including lemurs and baobabs.', 'Its ecosystems face pressure from habitat loss, fire, and climate change.'], 'MAD-uh-GAS-kuh', [-19, 47]],
  [5, 'Baffin Island', 507205, 'Canadian Arctic Archipelago', 'Canada', ['Baffin Island is Canada’s largest island and part of Nunavut.', 'Its rugged Arctic landscapes include fjords, mountains, and tundra.', 'Inuit communities and seasonal sea ice shape life across the island.'], 'BAF-in', [68, -72]],
  [6, 'Sumatra', 428134, 'Western Indonesia', 'Indonesia', ['Sumatra lies along the Sunda Arc, where tectonic activity produces frequent earthquakes and volcanoes.', 'It contains critical habitat for tigers, elephants, rhinoceroses, and orangutans.', 'Its economy includes agriculture, petroleum, mining, and major ports.'], 'soo-MAH-truh', [-0.5, 102]],
  [7, 'Honshu', 228296, 'Japanese archipelago, northwest Pacific', 'Japan', ['Honshu is Japan’s largest and most populous island.', 'Tokyo, Kyoto, Osaka, and Mount Fuji are all on Honshu.', 'It sits on active plate boundaries and experiences frequent earthquakes.'], 'HON-shoo', [36.5, 138]],
  [8, 'Victoria Island', 219191, 'Canadian Arctic Archipelago', 'Canada', ['Victoria Island is divided between Nunavut and the Northwest Territories.', 'It is the eighth-largest island in the world but sparsely populated.', 'The landscape is Arctic tundra with a long, cold winter.'], 'vik-TOR-ee-uh', [71, -110]],
  [9, 'Great Britain', 218635, 'Northwest Europe', 'United Kingdom', ['Great Britain contains England, Scotland, and Wales; Northern Ireland is on the island of Ireland.', 'It is the largest island in Europe.', 'Its dense settlement and industrial history have had major global influence.'], 'grayt BRIT-un', [55, -3]],
  [10, 'Ellesmere Island', 197790, 'Canadian Arctic Archipelago', 'Canada', ['Ellesmere Island is one of the world’s most northerly large islands.', 'It has polar desert, ice caps, and extremely sparse settlement.', 'The island is part of Nunavut and lies close to Greenland.'], 'ELZ-meer', [80, -75]],
  [11, 'Sulawesi', 169981, 'Central Indonesia', 'Indonesia', ['Sulawesi’s distinctive branching shape creates long coastlines and isolated peninsulas.', 'Wallace’s Line runs nearby, helping explain its unusual mix of Asian and Australasian wildlife.', 'Its people, languages, and religions are highly diverse.'], 'soo-luh-WAY-see', [-2, 121]],
  [12, 'South Island', 150683, 'New Zealand', 'New Zealand', ['South Island is the larger of New Zealand’s two main islands by area.', 'The Southern Alps run along much of its length and include Aoraki / Mount Cook.', 'Its landscapes include fiords, glaciers, grasslands, and major conservation areas.'], 'south EYE-lund', [-44, 170]],
  [13, 'Java', 127467, 'Indonesia, between Sumatra and Bali', 'Indonesia', ['Java is Indonesia’s most populous island and contains Jakarta and other major cities.', 'A chain of active volcanoes crosses the island.', 'It has long been a political, cultural, and economic centre of Indonesia.'], 'JAH-vuh', [-7, 110]],
  [14, 'North Island', 114573, 'New Zealand', 'New Zealand', ['North Island contains New Zealand’s capital, Wellington, and its largest city, Auckland.', 'It has active volcanic and geothermal areas, including the Taupo Volcanic Zone.', 'Māori history and culture are especially prominent across the island.'], 'north EYE-lund', [-39, 176]],
  [15, 'Newfoundland', 108878, 'Northeast coast of North America', 'Canada', ['Newfoundland is the main island of Canada’s province of Newfoundland and Labrador.', 'Its fisheries played a major role in North Atlantic history.', 'The island lies close to the Grand Banks, a once exceptionally rich fishing ground.'], 'NEW-fund-lund', [49.5, -56]],
  [16, 'Cuba', 105468, 'Caribbean Sea', 'Cuba', ['Cuba is the main island of the Republic of Cuba and the largest island in the Caribbean.', 'It lies between the Gulf of Mexico, Atlantic Ocean, and Caribbean Sea.', 'Its history has been shaped by Spanish colonialism, plantation economies, revolution, and Cold War politics.'], 'CUBE-uh', [21.5, -79.5]],
  [17, 'Luzon', 104835, 'Northern Philippines', 'Philippines', ['Luzon is the Philippines’ largest and most populous island.', 'Metro Manila lies on Luzon, along with major farming regions and volcanoes.', 'Its position on the Pacific Ring of Fire brings typhoons, earthquakes, and volcanic risk.'], 'loo-ZON', [16.2, 121.2]],
  [18, 'Iceland', 100261, 'North Atlantic Ocean', 'Iceland', ['Iceland sits on the Mid-Atlantic Ridge, where tectonic plates diverge.', 'Volcanoes, glaciers, geothermal energy, and waterfalls define much of its landscape.', 'It is a sovereign island country with a small population concentrated around Reykjavík.'], 'EYE-s-luhnd', [65, -19]],
  [19, 'Mindanao', 94469, 'Southern Philippines', 'Philippines', ['Mindanao is the southernmost of the Philippines’ three main island groups.', 'It includes high mountains, fertile plains, and major Muslim-majority areas.', 'Its history and politics are shaped by Indigenous peoples, migration, and conflict over autonomy.'], 'min-duh-NOW', [7.5, 125]],
  [20, 'Ireland', 83721, 'Northwest Europe', 'Ireland; United Kingdom', ['The island is divided between the independent Republic of Ireland and Northern Ireland, part of the United Kingdom.', 'Its history includes British rule, partition, and the Northern Ireland peace process.', 'It has a mild oceanic climate and a long tradition of farming, literature, and migration.'], 'EYE-uh-lund', [53.4, -8]],
  [21, 'Hokkaido', 77659, 'Northern Japan', 'Japan', ['Hokkaido is Japan’s northernmost main island.', 'It is known for cooler climate, forests, volcanoes, farming, and skiing.', 'The Indigenous Ainu people have deep historical connections to the island.'], 'hok-KY-doh', [43.5, 143]],
  [22, 'Hispaniola', 74366, 'Greater Antilles, Caribbean', 'Dominican Republic; Haiti', ['Hispaniola is shared by Haiti in the west and the Dominican Republic in the east.', 'It is one of the Caribbean’s most mountainous and environmentally varied islands.', 'The island was central to the earliest period of Spanish colonisation in the Americas.'], 'his-pan-ee-OH-luh', [19, -71]],
  [23, 'Sakhalin', 74237, 'Northwest Pacific, north of Japan', 'Russia', ['Sakhalin is a long island off Russia’s far-eastern coast, separated from mainland Asia by the Tatar Strait.', 'It has major oil and gas projects as well as forests and salmon rivers.', 'Control of its southern part was contested between Russia and Japan in the twentieth century.'], 'SAK-uh-leen', [51, 143]],
  [24, 'Banks Island', 70191, 'Canadian Arctic Archipelago', 'Canada', ['Banks Island is part of the Northwest Territories in Canada’s western Arctic.', 'It is sparsely inhabited and supports Arctic wildlife including muskoxen.', 'The island’s coastal waters and sea ice are changing rapidly as the Arctic warms.'], 'BANKS EYE-lund', [73.2, -121]],
  [25, 'Sri Lanka', 65916, 'Indian Ocean, southeast of India', 'Sri Lanka', ['Sri Lanka is an island country separated from India by the Palk Strait and Gulf of Mannar.', 'Its central highlands, monsoon climate, and tea-growing regions shape its geography.', 'The island’s history includes ancient kingdoms, colonial rule, and a long civil conflict.'], 'shree-LUNG-kuh', [7.8, 80.7]],
  [26, 'Tasmania', 64333, 'South of mainland Australia', 'Australia', ['Tasmania is an island state of Australia, separated from the mainland by Bass Strait.', 'It has cool temperate forests, mountains, and a large protected wilderness area.', 'Its ecology includes distinctive species such as the Tasmanian devil.'], 'taz-MAY-nee-uh', [-42, 147]],
  [27, 'Devon Island', 55535, 'Canadian Arctic Archipelago', 'Canada', ['Devon Island is the world’s largest uninhabited island.', 'Its polar desert conditions make it a useful analogue for some Mars research.', 'It is part of Nunavut and has a stark landscape of plateaus, ice caps, and fjords.'], 'DEV-un EYE-lund', [75, -83]],
  [28, 'Alexander Island', 51947, 'Off the west coast of Antarctica', 'Antarctica', ['Alexander Island is the largest island in Antarctica.', 'It lies west of the Antarctic Peninsula and is largely covered by ice.', 'The island falls under the Antarctic Treaty System rather than national sovereignty.'], 'al-ig-ZAN-der EYE-lund', [-71.5, -70]],
  [29, 'Isla Grande de Tierra del Fuego', 47272, 'Southern tip of South America', 'Argentina; Chile', ['This is the largest island in South America.', 'It is shared by Argentina and Chile and separated from the mainland by the Strait of Magellan.', 'Its subpolar climate, channels, and winds made it important to maritime exploration.'], 'tee-AIR-uh del FWAY-goh', [-54, -68]],
  [30, 'Severny Island', 45245, 'Northern Novaya Zemlya, Russian Arctic', 'Russia', ['Severny Island is the northern island of the Novaya Zemlya archipelago.', 'It has a large ice cap and severe Arctic climate.', 'During the Soviet era, the archipelago was used for nuclear testing, including the Tsar Bomba test.'], 'seh-VYOR-nee EYE-lund', [76, 68]]
].map(([rank, name, area, location, countries, facts, pronunciation, mapLocation]) => ({ rank, name, area, location, countries, facts, pronunciation, mapLocation, island: true, cardKicker: 'World’s largest island', deckName: 'World’s Largest Islands' }));

const philosophyDeck = [
  ['Ancient Greek thinker', 'Socrates', ['Known mainly through the writings of others, especially Plato.', 'Used questioning to expose assumptions and examine how people should live.', 'His trial and execution made him a lasting symbol of philosophical inquiry and civic tension.']],
  ['Ancient Greek thinker', 'Plato', ['Founded the Academy in Athens and wrote dialogues featuring Socrates.', 'Argued that changing things are imperfect reflections of more stable Forms or Ideas.', 'His Republic explores justice, education, political authority, and the philosopher-ruler.']],
  ['Ancient Greek thinker', 'Aristotle', ['Studied at Plato’s Academy and later founded the Lyceum.', 'Developed influential work in logic, ethics, biology, politics, metaphysics, and rhetoric.', 'His virtue ethics focuses on character, practical judgment, and habituation.']],
  ['Chinese tradition', 'Confucianism', ['Emphasises ethical relationships, learning, ritual propriety, and humane conduct.', 'Social harmony begins with self-cultivation and responsibilities within family and public life.', 'It has deeply influenced education, government, and moral thought across East Asia.']],
  ['Chinese tradition', 'Daoism', ['Centres on the Dao, often understood as the underlying way or pattern of reality.', 'Values naturalness, simplicity, and wu wei: acting without forced striving.', 'Classical texts associated with it include the Dao De Jing and Zhuangzi.']],
  ['Indian tradition', 'Buddhist philosophy', ['Examines suffering, impermanence, causation, and the nature of the self.', 'Many traditions reject a permanent, independent self and stress dependent arising.', 'Its methods include ethical reflection, meditation, and analysis of experience.']],
  ['Indian tradition', 'Vedānta', ['A family of traditions interpreting the Upanishads, Bhagavad Gita, and Brahma Sutras.', 'It explores the relation between ultimate reality, often called Brahman, and the self, or atman.', 'Major schools disagree about whether self and ultimate reality are identical or distinct.']],
  ['Indian tradition', 'Nyāya', ['A classical Indian school focused on logic, debate, and reliable knowledge.', 'It analyses perception, inference, comparison, and testimony as routes to knowledge.', 'Its careful arguments influenced later Indian philosophy across many traditions.']],
  ['Hellenistic school', 'Stoicism', ['Teaches that flourishing depends on virtue and on focusing effort where one has control.', 'External events are not fully up to us, but judgments and choices can be cultivated.', 'Its ideas about resilience, duty, and universal human community remain influential.']],
  ['Hellenistic school', 'Epicureanism', ['Argues that a good life seeks tranquility and freedom from unnecessary fear.', 'It treats pleasure chiefly as freedom from bodily pain and mental disturbance, not excess.', 'Friendship, modest desires, and understanding nature are central to its ideal life.']],
  ['Hellenistic school', 'Skepticism', ['Questions whether certainty is available in many contested matters.', 'Ancient skeptics often recommended suspending judgment when evidence is evenly balanced.', 'It remains a useful reminder to distinguish strong evidence from confident assertion.']],
  ['Medieval thinker', 'Augustine of Hippo', ['A Christian philosopher and theologian who drew heavily on Platonism.', 'Explored memory, time, will, evil, grace, and the relation between faith and reason.', 'His Confessions is both a spiritual autobiography and a major work of introspection.']],
  ['Medieval thinker', 'Avicenna', ['A Persian philosopher and physician who developed Aristotelian and Neoplatonic ideas.', 'His distinction between essence and existence influenced later Islamic and European thought.', 'His floating-person thought experiment examines self-awareness and the soul.']],
  ['Medieval thinker', 'Maimonides', ['A Jewish philosopher who sought to reconcile religious law with Aristotelian reason.', 'He argued that language about God is limited and often works by saying what God is not.', 'Guide for the Perplexed remains central to medieval Jewish philosophy.']],
  ['Medieval thinker', 'Thomas Aquinas', ['A Christian thinker who integrated Aristotelian philosophy with Catholic theology.', 'Held that reason can establish some truths while revelation addresses others.', 'His natural-law ethics links moral reasoning to human flourishing and purpose.']],
  ['Medieval thinker', 'Ibn Khaldun', ['A North African historian and thinker who analysed social and political change.', 'His idea of asabiyyah describes group solidarity in the rise and decline of dynasties.', 'His Muqaddimah is often seen as a foundational work in historical and social analysis.']],
  ['Early modern school', 'Rationalism', ['Holds that reason can provide important knowledge independently of sensory experience.', 'Rationalists often emphasise logic, innate structures, or self-evident principles.', 'Descartes, Spinoza, and Leibniz are commonly associated with the tradition.']],
  ['Early modern school', 'Empiricism', ['Emphasises experience and observation as the main sources of knowledge.', 'Empiricists are wary of claims that outrun what evidence can support.', 'Locke, Berkeley, and Hume are central figures in the British empiricist tradition.']],
  ['Political idea', 'Social contract', ['Explains political authority as grounded in an agreement, real or hypothetical, among people.', 'It asks what rules free and equal persons could reasonably accept.', 'Hobbes, Locke, Rousseau, and Rawls developed very different versions of the idea.']],
  ['Early modern thinker', 'René Descartes', ['Sought secure knowledge by doubting beliefs that could possibly be false.', 'His cogito argument begins from the claim that thinking establishes the thinker’s existence.', 'He is associated with mind–body dualism and a rationalist approach to science.']],
  ['Early modern thinker', 'Baruch Spinoza', ['Argued that God and nature are one infinite substance rather than separate entities.', 'Held that everything follows from necessity, challenging ordinary ideas of free will.', 'Saw understanding causes and emotions as a path toward greater freedom and peace.']],
  ['Early modern thinker', 'John Locke', ['Argued that the mind begins without innate ideas and gains knowledge through experience.', 'Developed influential accounts of natural rights, consent, and limited government.', 'His political thought strongly shaped liberal constitutional traditions.']],
  ['Early modern thinker', 'David Hume', ['Examined how habit and experience shape belief, especially beliefs about cause and effect.', 'Argued that reason alone does not supply moral motivation.', 'His skepticism challenged claims about the self, induction, religion, and certainty.']],
  ['Early modern thinker', 'Jean-Jacques Rousseau', ['Critiqued inequality and asked how political freedom can coexist with collective rule.', 'His general will concerns the common good rather than merely the majority’s wishes.', 'His work influenced democratic, republican, and revolutionary thought.']],
  ['Modern thinker', 'Immanuel Kant', ['Argued that the mind actively structures experience through concepts and forms such as space and time.', 'In ethics, he stressed acting from principles that could be willed as universal laws.', 'He distinguished the world as it appears to us from things as they are independently.']],
  ['Ethical theory', 'Utilitarianism', ['Judges actions by their consequences for well-being or happiness.', 'It seeks the greatest overall good, while traditions disagree about what counts as good.', 'It is influential in policy, economics, animal ethics, and public decision-making.']],
  ['Modern thinker', 'John Stuart Mill', ['Refined utilitarianism by distinguishing higher from lower pleasures.', 'Defended liberty of thought and expression in On Liberty.', 'Argued that social progress requires experimentation in ways of living.']],
  ['Modern thinker', 'G. W. F. Hegel', ['Explored how history, ideas, and institutions develop through conflict and transformation.', 'Saw freedom as realised not only individually but through social and political institutions.', 'His dialectical method strongly influenced later continental philosophy and Marxism.']],
  ['Political philosophy', 'Marxism', ['Analyses history through class relations and material production.', 'Argues that capitalism creates wealth while also producing exploitation and recurring conflict.', 'Marxist traditions differ widely on economics, politics, revolution, and the state.']],
  ['Modern movement', 'Existentialism', ['Focuses on individual existence, freedom, responsibility, anxiety, and meaning.', 'Often rejects the idea that a fixed human essence determines how one must live.', 'Kierkegaard, Nietzsche, Sartre, de Beauvoir, and Camus are commonly associated with it.']],
  ['Modern thinker', 'Søren Kierkegaard', ['Emphasised the individual’s subjective relation to choice, faith, and anxiety.', 'Critiqued systems that make human existence seem abstract or impersonal.', 'His work is a major source for existentialist thought.']],
  ['Modern thinker', 'Friedrich Nietzsche', ['Critiqued traditional morality, religious certainty, and herd conformity.', 'Explored how values are historically created and can be re-evaluated.', 'His ideas about power, culture, nihilism, and self-overcoming remain widely debated.']],
  ['Modern movement', 'Pragmatism', ['Evaluates ideas partly by how they work in inquiry and lived practice.', 'Treats beliefs as tools that should remain open to revision in light of experience.', 'Peirce, William James, and John Dewey developed influential but distinct versions.']],
  ['Modern thinker', 'William James', ['Developed a pluralistic pragmatism attentive to lived experience.', 'Explored religious experience, free will, habit, and the stream of consciousness.', 'He judged many beliefs by their practical consequences for life and inquiry.']],
  ['Modern thinker', 'John Dewey', ['Applied pragmatism to education, democracy, art, and public problem-solving.', 'Saw learning as active inquiry through experience rather than passive absorption.', 'Argued that democracy is a shared way of life, not only a voting system.']],
  ['Modern movement', 'Phenomenology', ['Studies how things appear in conscious experience before importing scientific assumptions.', 'It attends to perception, time, embodiment, and the first-person perspective.', 'Husserl began the movement; later thinkers transformed it in several directions.']],
  ['Modern thinker', 'Jean-Paul Sartre', ['Argued that people are radically free and responsible for their choices.', 'His phrase existence precedes essence rejects a pre-given human purpose.', 'His work joined existential philosophy with literature, politics, and anti-colonial engagement.']],
  ['Modern thinker', 'Simone de Beauvoir', ['Developed existentialist accounts of freedom, oppression, and embodiment.', 'The Second Sex analysed how woman is constructed as the Other in patriarchal societies.', 'Her work is foundational to modern feminist philosophy.']],
  ['Modern movement', 'Analytic philosophy', ['Uses careful argument, logical analysis, and attention to language.', 'It became especially influential in English-speaking universities in the twentieth century.', 'Its methods now shape work across logic, mind, language, ethics, and political philosophy.']],
  ['Modern thinker', 'Ludwig Wittgenstein', ['Early work explored how language and logic can picture facts.', 'Later work stressed that meaning depends on use within diverse language games.', 'He deeply influenced analytic philosophy while resisting simple philosophical systems.']],
  ['Political thinker', 'John Rawls', ['Used a hypothetical original position and veil of ignorance to model fairness.', 'His theory gives priority to equal basic liberties and permits inequalities only under demanding conditions.', 'A Theory of Justice reshaped twentieth-century political philosophy.']],
  ['Modern thinker', 'Michel Foucault', ['Studied how knowledge and power shape institutions, norms, and self-understanding.', 'His histories examined prisons, medicine, sexuality, and surveillance.', 'He challenged the idea that knowledge is ever wholly separate from social power.']],
  ['African tradition', 'Ubuntu philosophy', ['Often expressed through the idea that a person becomes a person through other people.', 'Emphasises relational identity, mutual care, and community rather than radical individualism.', 'It informs ethical and political discussions in several southern African contexts, though interpretations vary.']],
  ['Modern movement', 'Feminist philosophy', ['Examines how gender shapes knowledge, ethics, politics, language, and social institutions.', 'Challenges assumptions that treat male experience as universal or neutral.', 'It includes traditions with different views on equality, care, embodiment, race, class, and power.']],
  ['Modern movement', 'Postcolonial philosophy', ['Examines how colonial domination continues to shape knowledge, culture, identity, and political power.', 'Questions Eurocentric assumptions in canonical philosophy and social theory.', 'It is linked to thinkers such as Frantz Fanon, Edward Said, and Gayatri Spivak.']],
  ['Ethical theory', 'Care ethics', ['Emphasises relationships, dependency, care, and responsiveness to particular people.', 'It challenges moral theories focused only on abstract rules or aggregate outcomes.', 'It developed partly from feminist critiques and is used in health, education, and political ethics.']],
  ['Ethical theory', 'Virtue ethics', ['Focuses on character and the qualities needed to live well.', 'It asks what a wise and virtuous person would do in context rather than applying rules mechanically.', 'Aristotle is a major source, but many global traditions also develop virtue-centred ethics.']],
  ['Ethical theory', 'Deontology', ['Judges actions partly by whether they respect duties, rights, and moral constraints.', 'It holds that some acts can be wrong even when they might produce good outcomes.', 'Kantian ethics is a prominent form, but deontological thinking takes several forms.']],
  ['Ethical theory', 'Consequentialism', ['Judges actions primarily by the outcomes they bring about.', 'Utilitarianism is its best-known form, but other versions value things besides happiness.', 'It must address how to compare outcomes, distribute benefits, and protect individuals.']],
  ['Core field', 'Epistemology', ['The study of knowledge, justification, belief, evidence, and doubt.', 'It asks what makes a belief knowledge rather than lucky guesswork.', 'Its questions matter for science, testimony, memory, media, and everyday reasoning.']],
  ['Core field', 'Ethics', ['The study of how people should act and what makes lives, character, or institutions good.', 'It includes questions about duty, harm, virtue, rights, justice, care, and value.', 'Applied ethics brings these tools to medicine, technology, animals, and climate.']],
  ['Core field', 'Political philosophy', ['Examines authority, justice, rights, liberty, equality, democracy, and the state.', 'It asks when political power is legitimate and how institutions should distribute benefits and burdens.', 'Its debates connect directly to law, citizenship, economic systems, and global justice.']]
].map(([category, name, traits]) => ({ name: category + ': ' + name, traits, knowledgeDeck: true, cardKicker: 'Philosophy', deckName: 'Philosophy' }));

const technologicalAdvancementsDeck = [
  ['Movable-type printing press', 'c. 1450', 'Johannes Gutenberg', 'Made books far cheaper to reproduce in Europe and accelerated the spread of literacy, religious debate, and scientific ideas.'],
  ['Mechanical clock', 'c. 1300', 'Medieval European clockmakers', 'Introduced regular mechanical timekeeping, which helped coordinate work, trade, and public life.'],
  ['Steam locomotive', '1804', 'Richard Trevithick', 'Applied high-pressure steam power to rail transport, helping make rapid overland freight and passenger travel practical.'],
  ['Electric telegraph', '1837', 'William Fothergill Cooke and Charles Wheatstone', 'Sent coded messages through electrical wires, shrinking the time needed for long-distance communication.'],
  ['Photography', '1839', 'Louis Daguerre', 'Provided the first widely practical photographic process, permanently recording images with light-sensitive materials.'],
  ['Telephone', '1876', 'Alexander Graham Bell', 'Converted speech into electrical signals and back again, enabling real-time voice communication at a distance.'],
  ['Internal-combustion engine', '1876', 'Nikolaus Otto', 'The four-stroke engine became a foundation for cars, trucks, aircraft, and many portable machines.'],
  ['Radio communication', '1895', 'Guglielmo Marconi', 'Demonstrated practical wireless telegraphy, laying the groundwork for broadcasting, navigation, and wireless networks.'],
  ['Powered aeroplane', '1903', 'Orville and Wilbur Wright', 'Achieved controlled, sustained powered flight with a heavier-than-air aircraft.'],
  ['Electronic computer', '1941', 'Konrad Zuse', 'The Z3 was a programmable, automatic digital computer, an important step toward modern general-purpose computing.'],
  ['Penicillin', '1928', 'Alexander Fleming', 'The discovery of penicillin launched the antibiotic era and transformed treatment of bacterial infections.'],
  ['Transistor', '1947', 'John Bardeen, Walter Brattain, and William Shockley', 'Replaced many vacuum tubes with a small, durable electronic switch and amplifier.'],
  ['Integrated circuit', '1958', 'Jack Kilby', 'Placed multiple electronic components on one semiconductor chip, enabling compact and reliable electronics.'],
  ['Laser', '1960', 'Theodore Maiman', 'Produced a controlled beam of coherent light now used in communications, manufacturing, medicine, and measurement.'],
  ['Microprocessor', '1971', 'Federico Faggin, Ted Hoff, Stan Mazor, and Masatoshi Shima', 'Put a computer central processing unit on one chip, making personal and embedded computing possible at scale.'],
  ['Global Positioning System', '1978', 'United States Department of Defense', 'The first GPS satellite began a navigation system that uses timing signals from orbit to determine position on Earth.'],
  ['TCP/IP internet protocol suite', '1974', 'Vinton Cerf and Robert Kahn', 'Defined the networking rules that let independent networks exchange data as one internet.'],
  ['World Wide Web', '1989', 'Tim Berners-Lee', 'Combined web addresses, hyperlinks, and browsers to make information easy to publish and navigate over the internet.'],
  ['Lithium-ion battery', '1980', 'John B. Goodenough and colleagues', 'Provided a high-energy rechargeable battery chemistry central to portable electronics and electric vehicles.'],
  ['CRISPR-Cas9 genome editing', '2012', 'Jennifer Doudna and Emmanuelle Charpentier', 'Turned a bacterial defence system into a precise, widely usable tool for editing DNA.']
].map(([name, date, inventor, description]) => ({ name, date, inventor, description, advancement: true, cardKicker: 'Technological advancement', deckName: 'Major Technological Inventions' }));

const industrialAdvancementsDeck = [
  ['Coke smelting for iron', '1709', 'Abraham Darby I', 'Used coke instead of charcoal to smelt iron, helping expand iron production without relying on scarce wood fuel.'],
  ['Seed drill', '1701', 'Jethro Tull', 'Placed seeds at regular depth and spacing, improving sowing efficiency and supporting higher agricultural output.'],
  ['Spinning jenny', 'c. 1764', 'James Hargreaves', 'Let one worker spin several threads at once, sharply increasing yarn production.'],
  ['Water frame', '1769', 'Richard Arkwright', 'Used water power to spin strong cotton thread and helped establish the factory system.'],
  ['Watt steam engine', '1769', 'James Watt', 'Its separate condenser greatly improved steam-engine efficiency and made steam power useful across industry.'],
  ['Power loom', '1785', 'Edmund Cartwright', 'Mechanised weaving and moved textile production further from homes into mills and factories.'],
  ['Interchangeable parts', 'c. 1798', 'Eli Whitney', 'Standardised components so products could be assembled and repaired more quickly, a key step toward mass production.'],
  ['Bessemer process', '1856', 'Henry Bessemer', 'Made large quantities of steel far more cheaply by blowing air through molten iron.'],
  ['Open-hearth steelmaking', '1865', 'Carl Wilhelm Siemens and Pierre-Emile Martin', 'Enabled controlled, large-scale steel production using a regenerative furnace.'],
  ['Electric dynamo', '1866', 'Werner von Siemens', 'Generated electricity efficiently enough to support practical electric power systems and factories.'],
  ['Refrigerated railcar', '1867', 'J. B. Sutherland', 'Allowed perishable food to travel long distances, reshaping agriculture, cities, and food supply chains.'],
  ['Scientific management', '1911', 'Frederick Winslow Taylor', 'Applied measurement and task analysis to factory work, increasing output while also intensifying debates over worker control.'],
  ['Moving assembly line', '1913', 'Ford Motor Company', 'Brought work to workers in sequence, drastically reducing the time needed to build a Model T.'],
  ['Haber-Bosch process', '1909', 'Fritz Haber and Carl Bosch', 'Synthesised ammonia from nitrogen and hydrogen, enabling large-scale fertiliser production and many industrial chemicals.'],
  ['Numerical control machining', '1952', 'John T. Parsons and MIT', 'Used coded instructions to guide machine tools, paving the way for computer numerical control and automated manufacturing.'],
  ['Containerisation', '1956', 'Malcolm McLean', 'Standard shipping containers made cargo transfers faster, cheaper, and more reliable across ships, trains, and trucks.'],
  ['Industrial robot', '1961', 'George Devol and Unimation', 'The first Unimate robot began automated heavy, repetitive factory work.'],
  ['Programmable logic controller', '1968', 'Richard Morley', 'Replaced hard-wired relay controls with reprogrammable industrial automation.'],
  ['Lean production system', '1950s', 'Taiichi Ohno and Toyota', 'Focused on reducing waste, improving flow, and continuous improvement in manufacturing.'],
  ['Stereolithography', '1983', 'Chuck Hull', 'Created objects layer by layer from digital designs, launching modern additive manufacturing.']
].map(([name, date, inventor, description]) => ({ name, date, inventor, description, advancement: true, cardKicker: 'Industrial advancement', deckName: 'Major Industrial Advancements' }));

const dinosaurPronunciations = {
  'Tyrannosaurus rex': 'tie-RAN-oh-SOR-us reks',
  'Triceratops': 'try-SAIR-uh-tops',
  'Velociraptor mongoliensis': 'veh-LOSS-ih-RAP-tor mon-GO-lee-EN-sis',
  'Stegosaurus': 'steg-oh-SOR-us',
  'Brachiosaurus': 'BRACK-ee-oh-SOR-us',
  'Diplodocus': 'dih-PLOD-oh-kus',
  'Allosaurus': 'AL-oh-SOR-us',
  'Spinosaurus': 'SPY-noh-SOR-us',
  'Ankylosaurus': 'ang-KYE-loh-SOR-us',
  'Iguanodon': 'ih-GWAH-noh-don',
  'Parasaurolophus': 'par-uh-saw-ROL-oh-fus',
  'Pachycephalosaurus': 'pack-ee-SEF-uh-loh-SOR-us',
  'Archaeopteryx': 'ar-kee-OP-tuh-riks',
  'Deinonychus': 'dye-NON-ih-kus',
  'Carnotaurus': 'car-NO-tor-us',
  'Apatosaurus': 'uh-PAT-oh-SOR-us',
  'Giganotosaurus': 'jig-uh-NOH-toh-SOR-us',
  'Microraptor': 'MY-kroh-RAP-tor',
  'Gallimimus': 'GAL-ih-MY-mus',
  'Oviraptor': 'OH-vee-RAP-tor',
  'Therizinosaurus': 'ther-ih-ZIN-oh-SOR-us',
  'Maiasaura': 'MY-uh-SOR-uh',
  'Coelophysis': 'see-LOH-fy-sis',
  'Plateosaurus': 'PLAT-ee-oh-SOR-us',
  'Utahraptor': 'YOO-tah-RAP-tor',
  'Eoraptor': 'EE-oh-RAP-tor',
  'Herrerasaurus': 'heh-RARE-uh-SOR-us',
  'Dilophosaurus': 'dye-LOF-oh-SOR-us',
  'Megalosaurus': 'MEG-uh-loh-SOR-us',
  'Ceratosaurus': 'seh-RAT-oh-SOR-us',
  'Camarasaurus': 'kam-AIR-uh-SOR-us',
  'Mamenchisaurus': 'mah-MEN-chee-SOR-us',
  'Shunosaurus': 'SHOO-noh-SOR-us',
  'Kentrosaurus': 'ken-TROH-SOR-us',
  'Heterodontosaurus': 'het-er-oh-DON-toh-SOR-us',
  'Psittacosaurus': 'sit-uh-koh-SOR-us',
  'Protoceratops': 'PROH-toh-SEH-ruh-tops',
  'Styracosaurus': 'sty-RACK-oh-SOR-us',
  'Corythosaurus': 'kor-ITH-oh-SOR-us',
  'Edmontosaurus': 'ed-MON-toh-SOR-us',
  'Nigersaurus': 'ny-JAIR-SOR-us',
  'Argentinosaurus': 'ar-jen-TEE-noh-SOR-us',
  'Saltasaurus': 'SALT-uh-SOR-us',
  'Acrocanthosaurus': 'AK-roh-kan-THOH-SOR-us',
  'Carcharodontosaurus': 'kar-KAR-oh-DON-toh-SOR-us',
  'Deinocheirus': 'dye-NOH-KYE-rus',
  'Sinosauropteryx': 'SY-noh-saw-ROP-tuh-riks',
  'Yi qi': 'EE chee',
  'Leaellynasaura': 'lee-EL-ih-nuh-SOR-uh',
  'Australovenator': 'oss-TRAY-loh-VEN-uh-tor'
};

const dinosaurDeck = [
  ['Tyrannosaurus rex', 'Carnivore', 'Theropod; bipedal', 'Late Cretaceous, about 68-66 million years ago', 'About 12-13 m long', 'Western North America', 'One of the largest known terrestrial predators, with a deep skull and powerful bite.'],
  ['Triceratops', 'Herbivore', 'Ceratopsian; quadrupedal', 'Late Cretaceous, about 68-66 million years ago', 'About 8-9 m long', 'Western North America', 'Recognisable for three facial horns and a large bony neck frill.'],
  ['Velociraptor mongoliensis', 'Carnivore', 'Dromaeosaurid theropod; feathered and bipedal', 'Late Cretaceous, about 75-71 million years ago', 'About 2 m long', 'Mongolia and northern China', 'A relatively small predator with a large sickle-shaped claw on each hind foot.'],
  ['Stegosaurus', 'Herbivore', 'Thyreophoran; quadrupedal', 'Late Jurassic, about 155-145 million years ago', 'About 7-9 m long', 'North America and Portugal', 'Had two rows of large back plates and tail spikes known as a thagomizer.'],
  ['Brachiosaurus', 'Herbivore', 'Sauropod; quadrupedal', 'Late Jurassic, about 154-150 million years ago', 'About 20-22 m long', 'North America', 'Its longer front limbs gave it a high, giraffe-like posture for browsing tall vegetation.'],
  ['Diplodocus', 'Herbivore', 'Sauropod; quadrupedal', 'Late Jurassic, about 154-152 million years ago', 'About 24-27 m long', 'North America', 'A long-necked dinosaur with an exceptionally long, whip-like tail.'],
  ['Allosaurus', 'Carnivore', 'Theropod; bipedal', 'Late Jurassic, about 155-145 million years ago', 'About 8-10 m long', 'North America and Portugal', 'A major Jurassic predator with blade-like teeth and arms ending in three claws.'],
  ['Spinosaurus', 'Carnivore', 'Theropod; bipedal and semi-aquatic', 'Late Cretaceous, about 99-93 million years ago', 'About 14-15 m long', 'North Africa', 'Had a tall sail and adaptations consistent with hunting in and around waterways.'],
  ['Ankylosaurus', 'Herbivore', 'Armoured thyreophoran; quadrupedal', 'Late Cretaceous, about 68-66 million years ago', 'About 6-8 m long', 'Western North America', 'Its body armour and heavy tail club were formidable defensive features.'],
  ['Iguanodon', 'Herbivore', 'Ornithopod; mainly bipedal or quadrupedal', 'Early Cretaceous, about 126-122 million years ago', 'About 9-10 m long', 'Europe', 'Had a distinctive thumb spike, once mistakenly reconstructed as a horn.'],
  ['Parasaurolophus', 'Herbivore', 'Hadrosaur; bipedal or quadrupedal', 'Late Cretaceous, about 76-73 million years ago', 'About 9-10 m long', 'Western North America', 'Its long hollow head crest may have helped with sound production and display.'],
  ['Pachycephalosaurus', 'Likely herbivore or omnivore', 'Marginocephalian; bipedal', 'Late Cretaceous, about 70-66 million years ago', 'About 4-5 m long', 'Western North America', 'Known for a thick, domed skull roof, probably used in display or combat.'],
  ['Archaeopteryx', 'Carnivore', 'Avialan theropod; feathered and capable of flight or gliding', 'Late Jurassic, about 150 million years ago', 'About 0.5 m long', 'Germany', 'A bird-like dinosaur with feathers, wings, teeth, and a long bony tail.'],
  ['Deinonychus', 'Carnivore', 'Dromaeosaurid theropod; feathered and bipedal', 'Early Cretaceous, about 115-108 million years ago', 'About 3-3.5 m long', 'North America', 'Its discovery helped reshape scientific views of dinosaurs as active, dynamic animals.'],
  ['Carnotaurus', 'Carnivore', 'Abelisaurid theropod; bipedal', 'Late Cretaceous, about 72-69 million years ago', 'About 7.5-9 m long', 'Argentina', 'Had two horns above its eyes and unusually short forelimbs.'],
  ['Apatosaurus', 'Herbivore', 'Sauropod; quadrupedal', 'Late Jurassic, about 152-151 million years ago', 'About 21-23 m long', 'North America', 'A massive long-necked dinosaur once commonly, but incorrectly, called Brontosaurus in many museums.'],
  ['Giganotosaurus', 'Carnivore', 'Carcharodontosaurid theropod; bipedal', 'Late Cretaceous, about 99-97 million years ago', 'About 12-13 m long', 'Argentina', 'One of the largest known meat-eating dinosaurs, discovered in Patagonia.'],
  ['Microraptor', 'Carnivore', 'Dromaeosaurid theropod; feathered and four-winged glider', 'Early Cretaceous, about 120 million years ago', 'About 1 m long', 'China', 'Had long flight feathers on both its arms and legs.'],
  ['Gallimimus', 'Likely omnivore', 'Ornithomimid theropod; bipedal', 'Late Cretaceous, about 70 million years ago', 'About 6 m long', 'Mongolia', 'An ostrich-like dinosaur with long legs adapted for fast running.'],
  ['Oviraptor', 'Likely omnivore', 'Oviraptorosaur theropod; feathered and bipedal', 'Late Cretaceous, about 75-71 million years ago', 'About 1.5-2 m long', 'Mongolia', 'Fossils found brooding eggs corrected the mistaken idea that it was simply an egg thief.'],
  ['Therizinosaurus', 'Herbivore', 'Therizinosaur theropod; bipedal', 'Late Cretaceous, about 70-66 million years ago', 'About 9-10 m long', 'Mongolia', 'A giant theropod with a long neck, small head, and enormous hand claws.'],
  ['Maiasaura', 'Herbivore', 'Hadrosaur; bipedal or quadrupedal', 'Late Cretaceous, about 76-74 million years ago', 'About 8-9 m long', 'North America', 'Nesting sites with young fossils provided strong evidence of dinosaur parental care.'],
  ['Coelophysis', 'Carnivore', 'Early theropod; bipedal', 'Late Triassic, about 216-203 million years ago', 'About 2.5-3 m long', 'North America', 'A slender early dinosaur known from large bonebeds at Ghost Ranch, New Mexico.'],
  ['Plateosaurus', 'Herbivore', 'Early sauropodomorph; bipedal or quadrupedal', 'Late Triassic, about 214-204 million years ago', 'About 7-10 m long', 'Europe', 'One of the earliest well-known large herbivorous dinosaurs.'],
  ['Eoraptor', 'Likely omnivore', 'Early saurischian; bipedal', 'Late Triassic, about 231 million years ago', 'About 1 m long', 'Argentina', 'One of the oldest well-documented dinosaurs, from the Ischigualasto Formation.'],
  ['Herrerasaurus', 'Carnivore', 'Early saurischian; bipedal', 'Late Triassic, about 231 million years ago', 'About 3-6 m long', 'Argentina', 'An early predator from the same ancient Argentine fossil beds that preserve Eoraptor.'],
  ['Dilophosaurus', 'Carnivore', 'Early neotheropod; bipedal', 'Early Jurassic, about 184 million years ago', 'About 7 m long', 'North America', 'Its paired head crests were real, but there is no fossil evidence that it spat venom or had a neck frill.'],
  ['Megalosaurus', 'Carnivore', 'Megalosaurid theropod; bipedal', 'Middle Jurassic, about 168-165 million years ago', 'About 6 m long', 'England', 'The first dinosaur to be formally named, in 1824—before the word “dinosaur” existed.'],
  ['Ceratosaurus', 'Carnivore', 'Ceratosaur theropod; bipedal', 'Late Jurassic, about 153-148 million years ago', 'About 5-7 m long', 'North America and Portugal', 'Had a distinctive horn on its snout and smaller horns above its eyes.'],
  ['Camarasaurus', 'Herbivore', 'Sauropod; quadrupedal', 'Late Jurassic, about 155-145 million years ago', 'About 15-18 m long', 'North America', 'One of the most common sauropods in Jurassic North American fossil beds, with a short deep skull.'],
  ['Mamenchisaurus', 'Herbivore', 'Sauropod; quadrupedal', 'Late Jurassic, about 160-145 million years ago', 'About 20-22 m long', 'China', 'Famous for an exceptionally long neck, which made up roughly half of its body length.'],
  ['Shunosaurus', 'Herbivore', 'Sauropod; quadrupedal', 'Middle to Late Jurassic, about 165-155 million years ago', 'About 9-10 m long', 'China', 'A sauropod with a tail club, showing that this defence was not limited to armoured dinosaurs.'],
  ['Kentrosaurus', 'Herbivore', 'Stegosaur; quadrupedal', 'Late Jurassic, about 155-150 million years ago', 'About 4.5-5 m long', 'Tanzania', 'A smaller relative of Stegosaurus with plates near the front of its body and long tail spikes.'],
  ['Heterodontosaurus', 'Likely herbivore or omnivore', 'Early ornithischian; bipedal', 'Early Jurassic, about 200 million years ago', 'About 1-2 m long', 'South Africa', 'Its name means “different-toothed lizard”: it had several specialised tooth shapes, including tusk-like canines.'],
  ['Psittacosaurus', 'Herbivore', 'Early ceratopsian; bipedal', 'Early Cretaceous, about 119-98 million years ago', 'About 1.8 m long', 'Asia', 'An early relative of later horned dinosaurs, with a parrot-like beak but no large frill or facial horns.'],
  ['Protoceratops', 'Herbivore', 'Ceratopsian; quadrupedal', 'Late Cretaceous, about 75-71 million years ago', 'About 1.8 m long', 'Mongolia', 'A small horned-dinosaur relative with a frill, illustrating an earlier stage before Triceratops-like horns evolved.'],
  ['Styracosaurus', 'Herbivore', 'Ceratopsian; quadrupedal', 'Late Cretaceous, about 76-74 million years ago', 'About 5-5.5 m long', 'North America', 'Its dramatic frill carried several long spikes, while a large horn projected from its nose.'],
  ['Corythosaurus', 'Herbivore', 'Hadrosaur; bipedal or quadrupedal', 'Late Cretaceous, about 77-75 million years ago', 'About 8-9 m long', 'North America', 'A duck-billed dinosaur with a tall hollow crest that may have aided display and sound production.'],
  ['Edmontosaurus', 'Herbivore', 'Hadrosaur; bipedal or quadrupedal', 'Late Cretaceous, about 73-66 million years ago', 'About 9-12 m long', 'North America', 'A large duck-bill that lived alongside Tyrannosaurus rex near the end of the Cretaceous.'],
  ['Nigersaurus', 'Herbivore', 'Rebbachisaurid sauropod; quadrupedal', 'Early Cretaceous, about 115-105 million years ago', 'About 9 m long', 'Niger', 'Had a broad muzzle and a jaw packed with hundreds of rapidly replaced teeth, suited to low browsing.'],
  ['Argentinosaurus', 'Herbivore', 'Titanosaur sauropod; quadrupedal', 'Late Cretaceous, about 97-94 million years ago', 'About 30-35 m long', 'Argentina', 'Known from limited remains, but it was among the largest land animals ever to have lived.'],
  ['Saltasaurus', 'Herbivore', 'Titanosaur sauropod; quadrupedal', 'Late Cretaceous, about 72-66 million years ago', 'About 12-13 m long', 'Argentina', 'Its fossil skin armour showed that some long-necked sauropods carried bony plates called osteoderms.'],
  ['Acrocanthosaurus', 'Carnivore', 'Carcharodontosaurid theropod; bipedal', 'Early Cretaceous, about 113-108 million years ago', 'About 11-12 m long', 'North America', 'A large predator with tall neural spines along its neck, back, and tail.'],
  ['Carcharodontosaurus', 'Carnivore', 'Carcharodontosaurid theropod; bipedal', 'Late Cretaceous, about 99-94 million years ago', 'At least 12.5 m long', 'North Africa', 'A huge predator named for its shark-like teeth and closely related to Giganotosaurus.'],
  ['Deinocheirus', 'Likely omnivore', 'Ornithomimosaur theropod; bipedal', 'Late Cretaceous, about 70 million years ago', 'About 11 m long', 'Mongolia', 'Known for enormous arms and claws; later fossils revealed a giant, hump-backed, duck-billed-bodied theropod.'],
  ['Sinosauropteryx', 'Carnivore', 'Compsognathid theropod; bipedal', 'Early Cretaceous, about 125 million years ago', 'About 1 m long', 'China', 'Its fossil preserves a feather-like covering, providing early clear evidence that some non-avian dinosaurs had feathers.'],
  ['Yi qi', 'Likely insectivore', 'Maniraptoran theropod; tree-climbing', 'Late Jurassic, about 160 million years ago', 'About 0.4 m long', 'China', 'Had unusually long rod-like wrist bones that supported membranous wings, showing a different experiment in dinosaur flight.'],
  ['Leaellynasaura', 'Herbivore', 'Ornithopod; bipedal', 'Early Cretaceous, about 118-110 million years ago', 'About 2-3 m long', 'Australia', 'A small dinosaur from ancient high-latitude forests, helping show that dinosaurs lived in polar environments.'],
  ['Australovenator', 'Carnivore', 'Neovenatorid theropod; bipedal', 'Late Cretaceous, about 95 million years ago', 'About 5-6 m long', 'Australia', 'One of Australia’s best-known large predatory dinosaurs, discovered in Queensland.'],
  ['Utahraptor', 'Carnivore', 'Dromaeosaurid theropod; feathered and bipedal', 'Early Cretaceous, about 135-130 million years ago', 'About 5-7 m long', 'North America', 'A very large relative of Velociraptor with a formidable sickle claw.']
].map(([name, diet, bodyType, period, size, location, feature]) => ({ name, diet, bodyType, period, size, location, feature, pronunciation: dinosaurPronunciations[name] || '', dinosaur: true, cardKicker: 'Dinosaur', deckName: 'Dinosaurs' }));

const dinosaurTerminologyDeck = [
  ['Dinosaur', 'DYE-noh-sor', 'A member of Dinosauria: a group of reptiles that includes extinct non-avian dinosaurs and living birds.'],
  ['Dinosauria', 'dye-noh-SOR-ee-uh', 'The clade containing the last common ancestor of Triceratops and modern birds, plus all of its descendants.'],
  ['Theropod', 'THEER-oh-pod', 'A mostly bipedal dinosaur group that includes Tyrannosaurus, Velociraptor, and birds.'],
  ['Sauropod', 'SOR-oh-pod', 'A group of long-necked, long-tailed, four-legged herbivorous dinosaurs such as Diplodocus and Brachiosaurus.'],
  ['Ornithischian', 'or-nith-ISS-kee-un', 'One of the two traditional major dinosaur branches, including stegosaurs, ankylosaurs, ceratopsians, and hadrosaurs.'],
  ['Saurischian', 'saw-RISS-kee-un', 'The other traditional major dinosaur branch, including theropods and sauropods.'],
  ['Ornithopod', 'or-NITH-oh-pod', 'A mostly herbivorous group that includes Iguanodon and duck-billed dinosaurs.'],
  ['Ceratopsian', 'seh-rat-OP-see-un', 'A horned dinosaur group that includes Triceratops and its relatives.'],
  ['Hadrosaur', 'HAD-roh-sor', 'A duck-billed herbivorous dinosaur, often adapted for efficient chewing with complex tooth batteries.'],
  ['Ankylosaur', 'ANG-kih-loh-sor', 'An armoured, low-slung herbivorous dinosaur; some members had a tail club.'],
  ['Stegosaur', 'STEG-oh-sor', 'A plated thyreophoran dinosaur, typically with spikes on the tail.'],
  ['Thyreophora', 'thy-ree-OF-or-uh', 'The dinosaur group that includes stegosaurs and ankylosaurs, many of which had armour or plates.'],
  ['Titanosaur', 'tie-TAN-oh-sor', 'A diverse group of sauropods, including many of the largest land animals known.'],
  ['Dromaeosaurid', 'drom-ee-oh-SOR-id', 'A family of feathered theropods, often called raptors, with an enlarged sickle claw on the foot.'],
  ['Oviraptorosaur', 'oh-vee-RAP-tor-oh-sor', 'A group of feathered theropods with beaks, commonly found in Asian Cretaceous deposits.'],
  ['Abelisaurid', 'uh-BELL-ih-sor-id', 'A group of theropods common in southern continents, often with short deep skulls and reduced arms.'],
  ['Carcharodontosaurid', 'car-car-oh-DON-toh-SOR-id', 'A group of large theropods named for their shark-like teeth; Giganotosaurus is a member.'],
  ['Therizinosaur', 'ther-ih-ZIN-oh-sor', 'A group of unusual theropods that evolved long claws, long necks, and mostly herbivorous diets.'],
  ['Avialan', 'ay-vee-AY-lun', 'A bird-line theropod; this group includes modern birds and close extinct relatives such as Archaeopteryx.'],
  ['Pterosaur', 'TAIR-oh-sor', 'A flying reptile that lived alongside dinosaurs but was not itself a dinosaur.'],
  ['Synapsid', 'SIN-ap-sid', 'A branch of amniotes that includes mammals and their extinct relatives; it is not a dinosaur group.'],
  ['Non-avian dinosaur', 'non-AY-vee-un DYE-noh-sor', 'Any dinosaur outside the bird lineage; all non-avian dinosaurs died out at the end of the Cretaceous.'],
  ['Clade', 'klayd', 'A group consisting of a common ancestor and every descendant of that ancestor.'],
  ['Taxonomy', 'tak-SON-uh-mee', 'The scientific practice of naming and classifying organisms by their relationships.'],
  ['Fossil', 'FOSS-il', 'Preserved remains, traces, or impressions of ancient life, usually found in sedimentary rock.'],
  ['Palaeontologist', 'pay-lee-on-TOL-oh-jist', 'A scientist who studies ancient life through fossils and geological evidence.'],
  ['Holotype', 'HOH-loh-type', 'The single specimen designated as the reference example when a new species is formally named.'],
  ['Mesozoic Era', 'mez-oh-ZOH-ik EER-uh', 'The era from about 252 to 66 million years ago, encompassing the Triassic, Jurassic, and Cretaceous periods.'],
  ['Triassic Period', 'try-ASS-ik', 'The first period of the Mesozoic Era, about 252 to 201 million years ago, when dinosaurs first appeared.'],
  ['Jurassic Period', 'joo-RASS-ik', 'The middle Mesozoic period, about 201 to 145 million years ago, known for many large sauropods and theropods.'],
  ['Cretaceous Period', 'kreh-TAY-shus', 'The final Mesozoic period, about 145 to 66 million years ago, ending with the mass extinction of non-avian dinosaurs.'],
  ['Mass extinction', 'mass ik-STINK-shun', 'A geologically rapid loss of a large fraction of species worldwide; the end-Cretaceous event ended non-avian dinosaurs.'],
  ['K–Pg boundary', 'KAY PEE-JEE BOWN-duh-ree', 'The rock-layer boundary marking the end of the Cretaceous and start of the Paleogene, about 66 million years ago.']
].map(([name, pronunciation, definition]) => ({ name, pronunciation, definition, dinosaurTerm: true, cardKicker: 'Dinosaur term', deckName: 'Dinosaur Terminology' }));

const dinosaurImageArticleTitles = {
  'Tyrannosaurus rex': 'Tyrannosaurus',
  'Velociraptor mongoliensis': 'Velociraptor',
  'Yi qi': 'Yi (dinosaur)'
};

const basicPhysicsDeck = [
  ['Motion', ['Describes a change in position over time relative to a chosen reference frame.', 'Distance is how much ground is covered; displacement includes direction.', 'A moving object can be at rest relative to one observer and moving relative to another.']],
  ['Speed and velocity', ['Speed is distance travelled per unit time and has no direction.', 'Velocity is displacement per unit time and includes direction.', 'An object can keep the same speed while changing velocity by turning.']],
  ['Acceleration', ['Acceleration is the rate at which velocity changes.', 'It can result from speeding up, slowing down, or changing direction.', 'Its SI unit is metres per second squared (m/s²).']],
  ['Force', ['A force is a push or pull that can change an object’s motion or shape.', 'Net force is the combined effect of all forces acting on an object.', 'The SI unit of force is the newton (N).']],
  ['Inertia', ['Inertia is an object’s tendency to resist a change in its motion.', 'More massive objects have greater inertia.', 'It explains why passengers lurch forward when a car stops suddenly.']],
  ['Newton’s first law', ['An object remains at rest or in uniform straight-line motion unless acted on by a net external force.', 'This is also called the law of inertia.', 'It applies when forces are balanced, not when no forces exist.']],
  ['Newton’s second law', ['Net force equals mass times acceleration: F = ma.', 'For the same force, a larger mass accelerates less.', 'For the same mass, a larger net force produces more acceleration.']],
  ['Newton’s third law', ['For every force, there is an equal and opposite force on another object.', 'The paired forces act on different objects, so they do not cancel each other.', 'Walking works because your foot pushes the ground backward and the ground pushes you forward.']],
  ['Mass and weight', ['Mass measures the amount of matter and is measured in kilograms.', 'Weight is the gravitational force on a mass and is measured in newtons.', 'Mass stays essentially the same from place to place; weight changes with gravity.']],
  ['Momentum', ['Momentum equals mass times velocity: p = mv.', 'It is conserved in a closed system when external forces are negligible.', 'A small fast object and a large slow object can have the same momentum.']],
  ['Work', ['Work is done when a force causes displacement in its direction.', 'Work equals force times distance moved in the force direction.', 'Its SI unit is the joule (J).']],
  ['Energy', ['Energy is the capacity to do work or bring about change.', 'Forms include kinetic, gravitational potential, chemical, thermal, and electrical energy.', 'Energy can change form but is conserved in a closed system.']],
  ['Power', ['Power is the rate at which energy is transferred or work is done.', 'Power equals energy divided by time.', 'Its SI unit is the watt (W), equal to one joule per second.']],
  ['Heat and temperature', ['Temperature measures the average kinetic energy of particles.', 'Heat is energy transferred because of a temperature difference.', 'Heat flows spontaneously from warmer to cooler objects.']],
  ['Waves', ['A wave transfers energy and information without requiring matter to travel with it overall.', 'Mechanical waves need a medium; electromagnetic waves can travel through vacuum.', 'Amplitude, wavelength, frequency, and speed describe a wave.']],
  ['Frequency and wavelength', ['Frequency is the number of wave cycles each second, measured in hertz.', 'Wavelength is the distance between matching points on successive cycles.', 'Wave speed equals frequency times wavelength.']],
  ['Sound', ['Sound is a mechanical pressure wave and needs a material medium.', 'Pitch is mainly related to frequency; loudness relates to amplitude.', 'Sound travels faster in most solids and liquids than in air.']],
  ['Light', ['Visible light is electromagnetic radiation.', 'It can be reflected, refracted, diffracted, and absorbed.', 'In a vacuum, light travels at about 300,000 kilometres per second.']],
  ['Electric charge', ['Electric charge is a property that causes electric forces.', 'Like charges repel and unlike charges attract.', 'Charge is measured in coulombs and is conserved.']],
  ['Electric circuits', ['A circuit provides a closed path for electric charge to move.', 'Current is the rate of charge flow; voltage is energy transferred per unit charge.', 'Resistance opposes current, described by Ohm’s law: V = IR.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Basic physics', deckName: 'Basic Physics' }));

const intermediatePhysicsDeck = [
  ['Kinematic equations', ['Relate displacement, velocity, acceleration, and time for constant-acceleration motion.', 'Examples include v = u + at and s = ut + ½at².', 'They are not valid without adjustment when acceleration changes significantly.']],
  ['Projectile motion', ['Treats horizontal and vertical motion independently when air resistance is neglected.', 'Gravity accelerates the object downward while horizontal velocity remains constant.', 'At the highest point, vertical velocity is zero but horizontal velocity remains.']],
  ['Circular motion', ['An object moving in a circle changes velocity continuously because its direction changes.', 'It needs a net inward force called centripetal force.', 'Without that inward force, it would continue tangentially in a straight line.']],
  ['Torque', ['Torque is the turning effect of a force about an axis.', 'It depends on force and perpendicular lever-arm distance.', 'Balanced rotational systems have zero net torque.']],
  ['Angular momentum', ['Angular momentum describes rotational motion and depends on mass distribution and angular speed.', 'It is conserved when external torque is zero.', 'Figure skaters spin faster by drawing their arms inward.']],
  ['Gravitational fields', ['A gravitational field describes the force per unit mass at each point in space.', 'Near Earth’s surface, field strength is about 9.8 N/kg.', 'Gravity follows an inverse-square relationship with distance from a mass.']],
  ['Electric potential', ['Electric potential is electric potential energy per unit charge.', 'Voltage is a potential difference between two points.', 'Charges move spontaneously from higher to lower potential energy when allowed.']],
  ['Capacitance', ['Capacitors store separated electric charge and energy in an electric field.', 'Capacitance is charge stored per volt.', 'They are used for timing, filtering, energy storage, and signal processing.']],
  ['Magnetic fields', ['Moving charges and electric currents create magnetic fields.', 'Magnetic forces act on moving charges and current-carrying wires.', 'Field direction can be found with right-hand rules.']],
  ['Electromagnetic induction', ['A changing magnetic flux can create an electromotive force.', 'Faraday’s law relates induced voltage to the rate of change of flux.', 'Generators and transformers rely on electromagnetic induction.']],
  ['Special relativity', ['The laws of physics are the same in all inertial frames, and light speed in vacuum is invariant.', 'Time intervals and lengths depend on relative motion at high speed.', 'Mass-energy equivalence is expressed by E = mc².']],
  ['Quantum mechanics', ['Describes physical systems at atomic and subatomic scales.', 'Outcomes are represented probabilistically rather than as fixed classical paths.', 'Measurements are associated with quantised states and observable values.']],
  ['Wave-particle duality', ['Light and matter show both wave-like and particle-like behaviour.', 'A particle’s wavelength is related to its momentum by the de Broglie relation.', 'Which behaviour is observed depends on the experiment.']],
  ['Photoelectric effect', ['Light can eject electrons from a material when its frequency is high enough.', 'Increasing intensity increases the number of emitted electrons, not necessarily their maximum energy.', 'It provided key evidence that light is quantised into photons.']],
  ['First law of thermodynamics', ['Energy is conserved: a system’s internal-energy change equals heat added minus work done by the system.', 'It links thermal processes to the general conservation of energy.', 'Sign conventions should always be stated clearly.']],
  ['Second law of thermodynamics', ['Total entropy of an isolated system tends not to decrease.', 'Heat engines cannot convert all absorbed heat into useful work.', 'It explains why many processes have a preferred direction.']],
  ['Ideal gas law', ['Relates pressure, volume, amount, and temperature: PV = nRT.', 'It is an approximation that works best for gases at low pressure and high temperature.', 'It combines several earlier gas-law relationships.']],
  ['Radioactive decay', ['Unstable nuclei transform by emitting particles or electromagnetic radiation.', 'Decay is random for an individual nucleus but predictable statistically for a large sample.', 'Half-life is the time for half the nuclei in a sample to decay.']],
  ['Nuclear binding energy', ['Binding energy is the energy needed to separate a nucleus into its nucleons.', 'Mass defect is converted to binding energy through E = mc².', 'Fusion of light nuclei and fission of very heavy nuclei can release energy.']],
  ['Semiconductors', ['Semiconductors have electrical conductivity between conductors and insulators.', 'Doping creates n-type and p-type material with controlled charge carriers.', 'Transistors and diodes use semiconductor junctions to control current.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Intermediate physics', deckName: 'Intermediate Physics' }));

const mathsConceptsDeck = [
  ['Order of operations', ['Sets a shared convention for evaluating expressions: grouping, exponents, multiplication/division, then addition/subtraction.', 'Multiplication and division have equal priority and are evaluated left to right.', 'Clear brackets prevent ambiguity.']],
  ['Variables and expressions', ['A variable represents an unknown or changeable value.', 'An expression combines numbers, variables, and operations without an equals sign.', 'Algebra uses symbolic rules to manipulate expressions while preserving value.']],
  ['Equations', ['An equation states that two expressions have the same value.', 'Solving an equation finds values that make the statement true.', 'The same valid operation must be applied to both sides.']],
  ['Inequalities', ['An inequality compares quantities using signs such as <, >, ≤, or ≥.', 'Adding or subtracting the same amount preserves the comparison.', 'Multiplying or dividing by a negative number reverses the inequality sign.']],
  ['Functions', ['A function assigns each allowed input exactly one output.', 'Inputs form the domain; resulting outputs form the range.', 'Functions can be represented by rules, tables, graphs, or mappings.']],
  ['Linear functions', ['Have a constant rate of change and graph as straight lines.', 'In y = mx + b, m is slope and b is the vertical intercept.', 'Slope measures change in y for each one-unit change in x.']],
  ['Quadratic functions', ['Contain a squared term and graph as parabolas.', 'They can have zero, one, or two real roots.', 'Factoring, completing the square, and the quadratic formula are common solution methods.']],
  ['Exponents', ['An exponent indicates repeated multiplication of a base.', 'Exponent laws simplify products, quotients, and powers of powers.', 'Negative exponents represent reciprocals and fractional exponents represent roots.']],
  ['Logarithms', ['A logarithm asks which exponent produces a given value.', 'They turn multiplication into addition and powers into products.', 'They are useful for scales spanning large ranges, such as pH and decibels.']],
  ['Ratios and proportions', ['A ratio compares quantities by division.', 'A proportion states that two ratios are equal.', 'Scaling a recipe or map uses proportional reasoning.']],
  ['Percentages', ['A percentage expresses a quantity out of 100.', 'Percentage change is measured relative to the original amount.', 'Successive percentage changes do not usually cancel by simple subtraction.']],
  ['Sequences', ['A sequence is an ordered list generated by a rule.', 'Arithmetic sequences have constant differences; geometric sequences have constant ratios.', 'A recurrence defines each term from earlier terms.']],
  ['Probability', ['Probability quantifies uncertainty on a scale from 0 to 1.', 'For equally likely outcomes, it is favourable outcomes divided by total outcomes.', 'Independent events multiply; mutually exclusive events add.']],
  ['Mean, median, and mode', ['Mean is the arithmetic average; median is the middle ordered value; mode is the most frequent value.', 'The mean is sensitive to extreme values, while the median is more robust.', 'Different summaries can be appropriate for the same data set.']],
  ['Standard deviation', ['Measures how spread values are around their mean.', 'A small standard deviation indicates values are clustered; a large one indicates greater spread.', 'It has the same units as the data, unlike variance.']],
  ['Coordinate geometry', ['Represents points with numerical coordinates on axes.', 'Distance, slope, midpoint, and equations can describe geometric relationships.', 'It connects algebraic methods to geometric problems.']],
  ['Transformations', ['Translations shift figures, rotations turn them, reflections flip them, and dilations resize them.', 'Rigid transformations preserve distances and angles.', 'Coordinates make transformation rules precise.']],
  ['Area and volume', ['Area measures two-dimensional coverage; volume measures three-dimensional space.', 'Units must be squared for area and cubed for volume.', 'Decomposing complex shapes into simpler ones is often useful.']],
  ['Pythagorean theorem', ['For a right triangle, a² + b² = c², where c is the hypotenuse.', 'It calculates missing side lengths and underlies the distance formula.', 'Its converse can test whether a triangle is right-angled.']],
  ['Trigonometry', ['Relates angles and side ratios in triangles using sine, cosine, and tangent.', 'The unit circle extends these functions beyond right triangles.', 'It models periodic phenomena such as waves and rotations.']],
  ['Limits', ['A limit describes the value a function approaches as its input approaches a point.', 'It provides the foundation for derivatives and integrals.', 'A limit can exist even when a function is undefined at that point.']],
  ['Derivatives', ['A derivative measures instantaneous rate of change or slope of a curve.', 'It is used to model velocity, growth, optimisation, and sensitivity.', 'Differentiation rules make derivatives of many functions efficient to calculate.']],
  ['Integrals', ['An integral accumulates quantities, often represented as area under a curve.', 'Definite integrals produce totals over an interval; indefinite integrals describe antiderivatives.', 'The fundamental theorem of calculus connects integration and differentiation.']],
  ['Matrices', ['Matrices are rectangular arrays of numbers representing transformations, systems, or data.', 'Matrix multiplication composes linear transformations and solves systems of equations.', 'They are central to graphics, physics, statistics, and machine learning.']]
].map(([name, traits]) => ({ name, traits, knowledgeDeck: true, cardKicker: 'Maths concept', deckName: 'Maths Concepts' }));

const vocabularyWords = [
  ['abate', 'To become less intense, widespread, or severe.', 'diminish, subside, ease', 'intensify, worsen, increase', 'After the medicine took effect, the severe pain began to abate.'],
  ['alleviate', 'To make pain, difficulty, or a problem less severe.', 'ease, relieve, lessen', 'aggravate, worsen, intensify', 'The new medication helped alleviate her symptoms.'],
  ['ambivalent', 'Having mixed or opposing feelings about something.', 'uncertain, conflicted, torn', 'certain, decisive, unreserved', 'He felt ambivalent about moving away from his friends.'],
  ['anachronism', 'A person, object, or idea that is out of its proper historical time.', 'historical mismatch, throwback', 'timely detail, contemporary feature', 'A wristwatch in a medieval film would be an anachronism.'],
  ['ardent', 'Showing strong enthusiasm, passion, or devotion.', 'passionate, fervent, eager', 'apathetic, indifferent, lukewarm', 'She is an ardent supporter of public libraries.'],
  ['arbitrary', 'Based on personal choice rather than a clear reason, rule, or system.', 'random, capricious, unreasoned', 'reasoned, systematic, justified', 'The deadline felt arbitrary because nobody explained it.'],
  ['austere', 'Plain and simple in style; sometimes strict or severe.', 'spartan, severe, unadorned', 'luxurious, ornate, indulgent', 'The room was austere, with bare walls and simple furniture.'],
  ['benevolent', 'Kind and well meaning; intended to help others.', 'kind, charitable, compassionate', 'cruel, malicious, hostile', 'The benevolent donor funded scholarships for local students.'],
  ['candid', 'Truthful and direct, especially about a difficult subject.', 'frank, open, forthright', 'evasive, guarded, dishonest', 'They had a candid conversation about the project risks.'],
  ['capricious', 'Changing suddenly and unpredictably in mood or behaviour.', 'fickle, impulsive, erratic', 'steady, predictable, consistent', 'The capricious weather changed from sunshine to hail within an hour.'],
  ['clandestine', 'Kept secret, often because it is not permitted or is sensitive.', 'secret, covert, concealed', 'open, public, overt', 'The journalists met in a clandestine location.'],
  ['coherent', 'Logical, clear, and forming a connected whole.', 'clear, logical, consistent', 'confused, disjointed, incoherent', 'Her proposal was coherent and easy to follow.'],
  ['complacent', 'Too satisfied with a situation to notice possible problems or need for improvement.', 'self-satisfied, smug, uncritical', 'vigilant, alert, self-critical', 'The company became complacent and lost ground to competitors.'],
  ['concise', 'Giving much information clearly in few words.', 'brief, succinct, compact', 'wordy, rambling, verbose', 'Write a concise summary of the article.'],
  ['conundrum', 'A confusing and difficult problem or question.', 'puzzle, dilemma, predicament', 'solution, certainty, clarity', 'Choosing between two excellent job offers was a conundrum.'],
  ['copious', 'Existing or produced in large amounts.', 'abundant, plentiful, profuse', 'scant, sparse, limited', 'The researcher kept copious notes during the interviews.'],
  ['credulous', 'Too ready to believe things, especially without enough evidence.', 'gullible, trusting, naive', 'sceptical, discerning, doubtful', 'A credulous reader may share a false headline without checking it.'],
  ['cursory', 'Done quickly and without careful attention to detail.', 'hasty, superficial, perfunctory', 'thorough, careful, meticulous', 'A cursory inspection missed the crack in the bridge.'],
  ['dearth', 'A lack or shortage of something.', 'scarcity, shortage, absence', 'abundance, surplus, plenty', 'There is a dearth of reliable data on the issue.'],
  ['deference', 'Respectful submission to another persons judgement or authority.', 'respect, regard, consideration', 'defiance, disrespect, insolence', 'Out of deference to the chair, the group waited to speak.'],
  ['diligent', 'Showing steady, careful effort in work or study.', 'hardworking, conscientious, assiduous', 'lazy, careless, negligent', 'Her diligent preparation made the presentation look effortless.'],
  ['discern', 'To recognise or understand something that is not obvious.', 'detect, distinguish, perceive', 'overlook, miss, confuse', 'It can be hard to discern a pattern in noisy data.'],
  ['dissonance', 'A lack of harmony or agreement; a clash between ideas, sounds, or beliefs.', 'discord, conflict, inconsistency', 'harmony, agreement, consonance', 'The clear mismatch between the companys promises and its actions created dissonance.'],
  ['eclectic', 'Drawing ideas, styles, or tastes from many different sources.', 'diverse, varied, wide-ranging', 'narrow, uniform, limited', 'Her music taste is eclectic, ranging from jazz to electronic music.'],
  ['eloquent', 'Fluent, persuasive, and effective in speaking or writing.', 'articulate, expressive, persuasive', 'inarticulate, clumsy, tongue-tied', 'His eloquent speech made a strong case for reform.'],
  ['enigmatic', 'Difficult to understand or interpret; mysterious.', 'mysterious, puzzling, cryptic', 'clear, obvious, transparent', 'The painting has an enigmatic smile.'],
  ['ephemeral', 'Lasting for a very short time.', 'fleeting, transient, short-lived', 'lasting, enduring, permanent', 'Internet trends can be remarkably ephemeral.'],
  ['equivocal', 'Open to more than one interpretation; deliberately unclear.', 'ambiguous, vague, noncommittal', 'clear, definite, unambiguous', 'The minister avoided committing to either side and gave an equivocal answer.'],
  ['fastidious', 'Very attentive to accuracy, detail, and cleanliness.', 'meticulous, exacting, careful', 'careless, sloppy, lax', 'The editor was fastidious about punctuation.'],
  ['feasible', 'Possible and practical to do successfully.', 'workable, achievable, practicable', 'impractical, impossible, unworkable', 'The engineers decided the plan was feasible within the budget.'],
  ['fervent', 'Having or showing intense feeling or enthusiasm.', 'passionate, ardent, zealous', 'apathetic, indifferent, tepid', 'He gave a fervent defence of free expression.'],
  ['frugal', 'Careful not to waste money or resources.', 'thrifty, economical, sparing', 'wasteful, extravagant, lavish', 'They were frugal and repaired things instead of replacing them.'],
  ['gregarious', 'Fond of company; sociable.', 'outgoing, sociable, convivial', 'reserved, solitary, withdrawn', 'Her gregarious nature made her a natural host.'],
  ['hinder', 'To create difficulties for someone or something; to slow progress.', 'impede, obstruct, hamper', 'help, assist, facilitate', 'Poor visibility can hinder a rescue operation.'],
  ['immutable', 'Unable to be changed.', 'fixed, unchanging, permanent', 'changeable, flexible, mutable', 'The law was not immutable; parliament could amend it.'],
  ['impartial', 'Treating all people or sides fairly and without favouritism.', 'fair, neutral, unbiased', 'biased, partial, prejudiced', 'An impartial referee is essential to a fair match.'],
  ['implicit', 'Suggested or understood without being directly stated.', 'implied, unstated, indirect', 'explicit, stated, direct', 'There was an implicit promise that the information would remain private.'],
  ['incipient', 'Beginning to happen or develop.', 'emerging, early, budding', 'mature, established, developed', 'The report identified an incipient shortage of housing.'],
  ['inevitable', 'Certain to happen and unable to be avoided.', 'unavoidable, inescapable, certain', 'avoidable, uncertain, preventable', 'Without a functioning brake, the cars collision with the barrier was inevitable.'],
  ['ingenious', 'Clever, original, and inventive.', 'inventive, resourceful, clever', 'unimaginative, clumsy, ordinary', 'The device uses an ingenious way to filter water.'],
  ['judicious', 'Showing good judgement and careful thought.', 'wise, sensible, prudent', 'reckless, foolish, unwise', 'A judicious pause prevented the argument from escalating.'],
  ['lucid', 'Clear and easy to understand.', 'clear, intelligible, coherent', 'confusing, obscure, muddled', 'Her lucid explanation made the theory accessible.'],
  ['meticulous', 'Very careful and precise about details.', 'thorough, exact, fastidious', 'careless, rough, imprecise', 'He kept meticulous records of every expense.'],
  ['mitigate', 'To make something harmful, serious, or painful less severe.', 'lessen, reduce, alleviate', 'intensify, worsen, aggravate', 'Planting trees can help mitigate urban heat.'],
  ['novice', 'A person new to a field or activity.', 'beginner, learner, newcomer', 'expert, veteran, specialist', 'The course is designed for a novice who is new to the field.'],
  ['obsolete', 'No longer used because something newer or better has replaced it.', 'outdated, superseded, antiquated', 'current, modern, up-to-date', 'Many phones no longer include technology that is now obsolete.'],
  ['obstinate', 'Stubbornly refusing to change an opinion or action.', 'stubborn, inflexible, headstrong', 'flexible, cooperative, yielding', 'The obstinate stain would not come out.'],
  ['paradox', 'A statement or situation that seems self-contradictory but may reveal a truth.', 'contradiction, puzzle, irony', 'certainty, straightforwardness, consistency', 'The seemingly self-contradictory statement was true, making it a paradox.'],
  ['pragmatic', 'Focused on practical results rather than theory or ideals alone.', 'practical, realistic, sensible', 'idealistic, impractical, theoretical', 'They took a pragmatic approach and fixed the most urgent problem first.'],
  ['precarious', 'Not securely held or in a safe, stable position.', 'unstable, risky, uncertain', 'secure, stable, safe', 'The climber was in a precarious position on the ledge.'],
  ['prolific', 'Producing many works, results, or offspring.', 'productive, fruitful, abundant', 'unproductive, barren, sparse', 'She was a prolific writer, publishing several books each year.'],
  ['prudent', 'Acting with care and thought for the future.', 'wise, cautious, judicious', 'reckless, rash, imprudent', 'Saving part of each pay cheque is a prudent habit.'],
  ['resilient', 'Able to recover quickly from difficulty or change.', 'adaptable, tough, robust', 'fragile, vulnerable, brittle', 'The community proved resilient after the flood.'],
  ['reticent', 'Not revealing thoughts or feelings readily; reserved.', 'reserved, quiet, restrained', 'talkative, outspoken, forthcoming', 'She was reticent about her plans until they were final.'],
  ['scrupulous', 'Very careful to do what is right and to attend to detail.', 'ethical, meticulous, conscientious', 'careless, dishonest, negligent', 'The auditor was scrupulous in checking every figure.'],
  ['sporadic', 'Occurring at irregular intervals; not frequent or continuous.', 'occasional, intermittent, scattered', 'constant, regular, continuous', 'The interruptions were sporadic rather than constant.'],
  ['substantive', 'Important, meaningful, and based on real content rather than appearance.', 'substantial, significant, meaningful', 'trivial, superficial, insignificant', 'The meeting produced a substantive discussion of the policy.'],
  ['tenuous', 'Very weak, slight, or uncertain.', 'fragile, weak, flimsy', 'strong, solid, secure', 'The link between the two events was tenuous.'],
  ['ubiquitous', 'Present, appearing, or found everywhere.', 'widespread, universal, pervasive', 'rare, scarce, limited', 'Smartphones have become ubiquitous in daily life.'],
  ['vacillate', 'To keep changing between different opinions or actions.', 'waver, hesitate, dither', 'decide, commit, resolve', 'Do not vacillate so long that the opportunity disappears.'],
  ['vehement', 'Showing strong feeling; forceful or passionate.', 'intense, forceful, fervent', 'mild, gentle, restrained', 'She gave a vehement denial of the accusation.'],
  ['wary', 'Feeling or showing caution about possible dangers or problems.', 'cautious, watchful, alert', 'trusting, careless, unwary', 'Be wary of claims that sound too good to be true.']
];

const vocabularyExpansionDeck = [
  ['aberration','A departure from what is normal or expected.'],['abhor','To hate deeply.'],['abstain','To deliberately refrain from doing something.'],['acumen','The ability to make good judgements quickly.'],['admonish','To warn or rebuke firmly.'],['adversity','A difficult or unfortunate situation.'],['advocate','To publicly support a cause or proposal.'],['affluent','Having a great deal of money or wealth.'],['aggregate','A total formed by combining separate parts.'],['agile','Quick and nimble in movement or thought.'],['altruism','Selfless concern for the wellbeing of others.'],['ambiguous','Open to more than one meaning.'],['ameliorate','To make a problem or condition better.'],['amicable','Friendly and peaceable.'],['anomaly','Something unusual that does not fit a pattern.'],['antagonize','To cause someone to become hostile.'],['apathy','A lack of interest, enthusiasm, or concern.'],['appease','To calm someone by meeting demands or making concessions.'],['apprehensive','Anxious or fearful about the future.'],['aptitude','A natural ability to learn or do something.'],['archetype','A very typical example or original model.'],['arduous','Requiring great effort and determination.'],['articulate','Able to express ideas clearly and effectively.'],['ascetic','Practising severe self-discipline and avoiding indulgence.'],['assiduous','Showing great care and persistent effort.'],['assimilate','To absorb and adapt to new information or culture.'],['astute','Having sharp judgement and practical intelligence.'],['audacious','Willing to take bold and surprising risks.'],['autonomy','The right or ability to govern oneself.'],['averse','Strongly disliking or opposed to something.'],['banal','So common that it lacks originality or interest.'],['belligerent','Hostile and ready to fight or argue.'],['bolster','To support or strengthen something.'],['brevity','Shortness of time or expression.'],['cacophony','A harsh mixture of loud, unpleasant sounds.'],['catalyst','Something that speeds up change or action.'],['censure','Strong official criticism or disapproval.'],['circuitous','Longer than necessary and not direct.'],['coerce','To force someone to act by pressure or threats.'],['collaborate','To work jointly with others.'],['commence','To begin.'],['compassion','Sympathetic concern and a wish to help.'],['compelling','Very persuasive or interesting.'],['concede','To admit something is true, often reluctantly.'],['conducive','Making a result or situation likely.'],['conspicuous','Clearly visible or attracting attention.'],['constrain','To limit or restrict.'],['contemplate','To think about deeply and carefully.'],['contentious','Likely to cause disagreement or argument.'],['corroborate','To confirm with supporting evidence.'],['credence','Belief that something is true.'],['criterion','A standard used for judgement or decision.'],['culpable','Deserving blame for a wrongdoing.'],['daunting','Seeming difficult enough to discourage someone.'],['debunk','To expose a claim as false.'],['debilitate','To make someone or something weak.'],['decorum','Behaviour that is proper and polite.'],['deduce','To reach a conclusion using evidence.'],['defer','To postpone or yield to another person.'],['deficit','A shortfall between what is needed and available.'],['deliberate','Done carefully and intentionally.'],['demean','To lower the dignity or status of someone.'],['denote','To indicate or be a sign of.'],['deplete','To use up most or all of something.'],['derivative','Copied from another source and lacking originality.'],['desolate','Empty, bleak, and without life or comfort.'],['deter','To discourage someone from acting.'],['detrimental','Causing harm or damage.'],['deviate','To depart from an established course or norm.'],['dexterous','Skillful with the hands or in thinking.'],['diffuse','To spread over a wide area.'],['dilemma','A difficult choice between undesirable options.'],['diminish','To make or become smaller or less important.'],['disclose','To reveal previously hidden information.'],['disparate','Fundamentally different in kind.'],['dispel','To make a feeling, belief, or doubt disappear.'],['disposition','A persons usual mood or temperament.'],['doctrine','A set of beliefs taught by a group.'],['dormant','Temporarily inactive but able to become active.'],['dubious','Hesitant to believe; doubtful.'],['elaborate','Detailed and carefully arranged.'],['elicit','To draw out a response or information.'],['elusive','Difficult to find, catch, or understand.'],['empathy','The ability to understand another persons feelings.'],['emulate','To imitate in order to equal or surpass.'],['endure','To last through hardship or continue over time.'],['enhance','To improve the quality or value of something.'],['erratic','Unpredictable and irregular.'],['ethical','Morally right according to accepted principles.'],['evoke','To bring a feeling, image, or memory to mind.'],['exacerbate','To make a problem worse.'],['exemplary','Serving as an excellent example.'],['expedient','Convenient and practical, though not always ideal.'],['explicit','Stated clearly and directly.'],['facilitate','To make an action or process easier.'],['fallacious','Based on a mistaken belief or invalid reasoning.'],['fluctuate','To change irregularly in level or amount.'],['formidable','Inspiring fear or respect because of difficulty.'],['frivolous','Not having a serious or useful purpose.'],['futile','Incapable of producing a useful result.']
].map(([name, definition]) => ({ name, definition, vocabularyExpansion: true, vocabulary: true, cardKicker: 'Vocabulary', deckName: 'Vocabulary' }));

const vocabularyUsageChoices = {
  abate: ['abate', 'intensify', 'hinder'], alleviate: ['alleviate', 'hinder', 'vacillate'], ambivalent: ['ambivalent', 'diligent', 'lucid'], anachronism: ['anachronism', 'paradox', 'conundrum'],
  ardent: ['ardent', 'cursory', 'reticent'], arbitrary: ['arbitrary', 'coherent', 'judicious'], austere: ['austere', 'copious', 'gregarious'], benevolent: ['benevolent', 'capricious', 'obstinate'],
  candid: ['candid', 'equivocal', 'clandestine'], capricious: ['capricious', 'prudent', 'immutable'], clandestine: ['clandestine', 'candid', 'ubiquitous'], coherent: ['coherent', 'dissonant', 'arbitrary'],
  complacent: ['complacent', 'vigilant', 'diligent'], concise: ['concise', 'copious', 'verbose'], conundrum: ['conundrum', 'solution', 'anachronism'], copious: ['copious', 'tenuous', 'cursory'],
  credulous: ['credulous', 'sceptical', 'meticulous'], cursory: ['cursory', 'meticulous', 'substantive'], dearth: ['dearth', 'abundance', 'copious'], deference: ['deference', 'defiance', 'impartiality'],
  diligent: ['diligent', 'capricious', 'cursory'], discern: ['discern', 'overlook', 'vacillate'], dissonance: ['dissonance', 'coherence', 'deference'], eclectic: ['eclectic', 'uniform', 'austere'],
  eloquent: ['eloquent', 'inarticulate', 'reticent'], enigmatic: ['enigmatic', 'lucid', 'candid'], ephemeral: ['ephemeral', 'immutable', 'ubiquitous'], equivocal: ['equivocal', 'candid', 'coherent'],
  fastidious: ['fastidious', 'cursory', 'complacent'], feasible: ['feasible', 'tenuous', 'obsolete'], fervent: ['fervent', 'ambivalent', 'cursory'], frugal: ['frugal', 'copious', 'capricious'],
  gregarious: ['gregarious', 'reticent', 'austere'], hinder: ['hinder', 'alleviate', 'facilitate'], immutable: ['immutable', 'capricious', 'ephemeral'], impartial: ['impartial', 'biased', 'gregarious'],
  implicit: ['implicit', 'explicit', 'candid'], incipient: ['incipient', 'obsolete', 'ubiquitous'], inevitable: ['inevitable', 'feasible', 'arbitrary'], ingenious: ['ingenious', 'obsolete', 'cursory'],
  judicious: ['judicious', 'capricious', 'arbitrary'], lucid: ['lucid', 'enigmatic', 'dissonant'], meticulous: ['meticulous', 'cursory', 'arbitrary'], mitigate: ['mitigate', 'aggravate', 'hinder'],
  novice: ['novice', 'expert', 'virtuoso'], obsolete: ['obsolete', 'current', 'innovative'], obstinate: ['obstinate', 'flexible', 'impartial'], paradox: ['paradox', 'certainty', 'conundrum'],
  pragmatic: ['pragmatic', 'idealistic', 'capricious'], precarious: ['precarious', 'secure', 'copious'], prolific: ['prolific', 'barren', 'sporadic'], prudent: ['prudent', 'reckless', 'capricious'],
  resilient: ['resilient', 'fragile', 'tenuous'], reticent: ['reticent', 'gregarious', 'candid'], scrupulous: ['scrupulous', 'careless', 'credulous'], sporadic: ['sporadic', 'constant', 'ubiquitous'],
  substantive: ['substantive', 'trivial', 'cursory'], tenuous: ['tenuous', 'solid', 'resilient'], ubiquitous: ['ubiquitous', 'rare', 'sporadic'], vacillate: ['vacillate', 'decide', 'discern'],
  vehement: ['vehement', 'mild', 'reticent'], wary: ['wary', 'credulous', 'complacent']
};

const vocabularyPronunciations = {
  alleviate: 'uh-LEE-vee-ate', ambivalent: 'am-BIV-uh-lent', anachronism: 'uh-NAK-ruh-niz-um', ardent: 'AR-dent', arbitrary: 'AR-bi-trer-ee', austere: 'aw-STEER', benevolent: 'buh-NEV-uh-lent',
  capricious: 'kuh-PRISH-us', clandestine: 'klan-DES-tin', complacent: 'kum-PLAY-sent', conundrum: 'kuh-NUN-drum', copious: 'KOH-pee-us', credulous: 'KREJ-uh-lus', cursory: 'KUR-suh-ree',
  dearth: 'DURTH', deference: 'DEF-er-ens', diligent: 'DIL-uh-jent', discern: 'dih-SURN', dissonance: 'DIS-uh-nuns', eclectic: 'ek-LEK-tik', eloquent: 'EL-uh-kwent', enigmatic: 'en-ig-MAT-ik',
  ephemeral: 'ih-FEM-er-ul', equivocal: 'ih-KWIV-uh-kul', fastidious: 'fa-STID-ee-us', feasible: 'FEE-zuh-bul', fervent: 'FUR-vunt', frugal: 'FROO-gul', gregarious: 'grih-GAIR-ee-us',
  immutable: 'ih-MYOO-tuh-bul', impartial: 'im-PAR-shul', implicit: 'im-PLIS-it', incipient: 'in-SIP-ee-ent', inevitable: 'in-EV-it-uh-bul', ingenious: 'in-JEEN-yus', judicious: 'joo-DISH-us',
  meticulous: 'muh-TIK-yuh-lus', mitigate: 'MIT-ih-gate', obsolete: 'ob-suh-LEET', obstinate: 'OB-stuh-nit', paradox: 'PAIR-uh-doks', pragmatic: 'prag-MAT-ik', precarious: 'prih-KAIR-ee-us',
  prolific: 'pruh-LIF-ik', prudent: 'PROO-dent', resilient: 'rih-ZIL-yunt', reticent: 'RET-ih-sunt', scrupulous: 'SKROO-pyuh-lus', sporadic: 'spuh-RAD-ik', substantive: 'SUB-stun-tiv',
  tenuous: 'TEN-yoo-us', ubiquitous: 'yoo-BIK-wi-tus', vacillate: 'VAS-uh-late', vehement: 'VEE-uh-ment'
};

function vocabularyDeckForPrompts(promptTypes = ['definition', 'antonym', 'synonym', 'usage']) {
  const recallCards = vocabularyWords.flatMap(([word, definition, synonyms, antonyms, usage]) => promptTypes.filter(promptType => ['definition', 'antonym', 'synonym', 'usage'].includes(promptType)).map(promptType => {
    const contextChoices = shuffle(vocabularyUsageChoices[word]);
    const prompts = {
      definition: [`Define “${word}”.`, 'Definition', definition],
      antonym: [`Think of an antonym for “${word}”.`, 'Possible antonyms', antonyms],
      synonym: [`Think of a synonym for “${word}”.`, 'Possible synonyms', synonyms],
      usage: [`Which word best completes this sentence? “${usage.replace(word, '_____')}” Options: ${contextChoices.join(' · ')}`, 'Best answer', word]
    };
    const [question, answerLabel, answer] = prompts[promptType];
    return { name: question, question, answerLabel, answer, word, definition, synonyms, antonyms, usage, promptType, pronunciation: vocabularyPronunciations[word] || '', vocabulary: true, cardKicker: promptType === 'usage' ? 'Context choice' : `${promptType[0].toUpperCase()}${promptType.slice(1)} practice`, deckName: 'Vocabulary' };
  }));
  return [...recallCards, ...vocabularyExpansionDeck];
}

const arithmeticAdditionPairs = [[47,38],[68,57],[125,79],[246,158],[375,286],[489,127],[725,168],[840,275],[193,408],[356,469],[612,288],[745,156],[999,101],[1_250,375],[2_480,620],[3_675,425],[5_090,910],[7_250,1_750],[8_888,1_112],[9_675,2_325]];
const arithmeticSubtractionPairs = [[93,47],[164,78],[250,136],[403,178],[600,275],[724,389],[850,476],[1_000,348],[1_250,675],[1_408,729],[2_000,856],[2_475,986],[3_600,1_475],[4_321,1_999],[5_000,2_375],[6_480,2_960],[7_777,3_333],[8_400,4_275],[9_999,5_432],[12_500,6_875]];
const arithmeticMultiplicationPairs = [[12,15],[14,16],[18,25],[24,35],[27,12],[32,18],[45,14],[48,25],[56,15],[64,12],[75,16],[84,15],[96,25],[125,8],[144,12],[225,4],[35,28],[42,24],[55,36],[72,18]];
const arithmeticDivisionPairs = [[144,12],[288,16],[450,18],[625,25],[720,24],[864,27],[900,36],[1_008,28],[1_200,48],[1_440,32],[1_575,35],[1_800,45],[2_016,56],[2_250,75],[2_520,72],[2_880,96],[3_600,120],[4_200,140],[5_040,144],[6_300,175]];
const arithmeticPercentPairs = [[10,340],[15,240],[20,375],[25,680],[30,450],[35,200],[40,725],[45,160],[50,1_250],[12,600],[18,250],[24,350],[32,125],[5,860],[8,475],[16,625],[60,340],[75,280],[125,96],[150,84]];
const intermediateArithmeticDeck = [
  ...arithmeticAdditionPairs.map(([left, right]) => ({ name: `${left.toLocaleString()} + ${right.toLocaleString()}`, answer: (left + right).toLocaleString(), category: 'Addition' })),
  ...arithmeticSubtractionPairs.map(([left, right]) => ({ name: `${left.toLocaleString()} − ${right.toLocaleString()}`, answer: (left - right).toLocaleString(), category: 'Subtraction' })),
  ...arithmeticMultiplicationPairs.map(([left, right]) => ({ name: `${left} × ${right}`, answer: (left * right).toLocaleString(), category: 'Multiplication' })),
  ...arithmeticDivisionPairs.map(([left, right]) => ({ name: `${left.toLocaleString()} ÷ ${right}`, answer: (left / right).toLocaleString(), category: 'Division' })),
  ...arithmeticPercentPairs.map(([percent, amount]) => ({ name: `${percent}% of ${amount.toLocaleString()}`, answer: (percent * amount / 100).toLocaleString(), category: 'Percentages' }))
].map(card => ({ ...card, arithmetic: true, cardKicker: card.category, deckName: 'Intermediate Arithmetic' }));

function mentalArithmeticNumber(value) {
  return Number(value).toLocaleString('en-US');
}

function mentalArithmeticPractice(values, equation, answer) {
  return values.map(value => ({ question: equation(value), answer: mentalArithmeticNumber(answer(value)) }));
}

const mentalArithmeticTricksDeck = [
  {
    name: 'Subtract from 100 with complements',
    trick: 'Split the number into tens and ones. Subtract the tens from 100, then subtract the ones.',
    why: 'You are taking away parts of 100 in place-value order, which is the same subtraction but easier to hold in your head.',
    worked: '100 − 47: 100 − 40 = 60, then 60 − 7 = 53.',
    practice: mentalArithmeticPractice([18, 27, 36, 44, 52, 59, 63, 68, 71, 74, 78, 81, 83, 86, 89, 91, 93, 94, 96, 98], value => `100 − ${value}`, value => 100 - value)
  },
  {
    name: 'Subtract from 1,000 with complements',
    trick: 'For a three-digit number, subtract the first two digits from 9 and the last digit from 10.',
    why: 'Borrowing from 1,000 turns its digits into 9, 9, and 10 for this mental shortcut.',
    worked: '1,000 − 368: 9 − 3 = 6, 9 − 6 = 3, and 10 − 8 = 2, so the answer is 632.',
    practice: mentalArithmeticPractice([127, 184, 236, 279, 318, 347, 426, 458, 509, 563, 618, 674, 725, 781, 836, 864, 907, 938, 965, 987], value => `1,000 − ${value}`, value => 1000 - value)
  },
  {
    name: 'Multiply by 5',
    trick: 'Halve the other number, then multiply by 10.',
    why: 'Five is half of 10, so n × 5 is the same as (n ÷ 2) × 10.',
    worked: '68 × 5: half of 68 is 34; 34 × 10 = 340.',
    practice: mentalArithmeticPractice([14, 18, 26, 32, 38, 44, 52, 58, 64, 72, 86, 94, 108, 126, 148, 164, 186, 224, 268, 346], value => `${value} × 5`, value => value * 5)
  },
  {
    name: 'Multiply by 9',
    trick: 'Multiply by 10, then subtract one copy of the original number.',
    why: 'Nine is one less than 10, so n × 9 = n × 10 − n.',
    worked: '47 × 9: 470 − 47 = 423.',
    practice: mentalArithmeticPractice([13, 18, 24, 29, 36, 42, 58, 67, 74, 86, 95, 108, 126, 143, 167, 184, 215, 268, 347, 486], value => `${value} × 9`, value => value * 9)
  },
  {
    name: 'Multiply a two-digit number by 11',
    trick: 'For a two-digit number whose digits add to 9 or less, place the digit sum between the original digits.',
    why: 'For 43 × 11, you are adding 43 × 10 and 43, which combines the two digits in the middle.',
    worked: '43 × 11: 4 + 3 = 7, so write 4 | 7 | 3 = 473.',
    practice: mentalArithmeticPractice([12, 14, 16, 21, 23, 24, 25, 32, 34, 35, 41, 42, 43, 45, 52, 53, 54, 61, 62, 63], value => `${value} × 11`, value => value * 11)
  },
  {
    name: 'Multiply by 25',
    trick: 'Divide the other number by 4, then multiply by 100.',
    why: 'Twenty-five is one quarter of 100, so n × 25 = (n ÷ 4) × 100.',
    worked: '36 × 25: 36 ÷ 4 = 9; 9 × 100 = 900.',
    practice: mentalArithmeticPractice([12, 16, 24, 28, 32, 44, 48, 52, 64, 72, 76, 84, 96, 108, 124, 148, 164, 188, 216, 284], value => `${value} × 25`, value => value * 25)
  },
  {
    name: 'Multiply by 50',
    trick: 'Halve the other number, then multiply by 100.',
    why: 'Fifty is half of 100, so n × 50 = (n ÷ 2) × 100.',
    worked: '38 × 50: half of 38 is 19; 19 × 100 = 1,900.',
    practice: mentalArithmeticPractice([14, 18, 26, 32, 44, 56, 62, 74, 86, 98, 114, 126, 148, 164, 186, 208, 246, 284, 368, 472], value => `${value} × 50`, value => value * 50)
  },
  {
    name: 'Multiply by 15',
    trick: 'Multiply by 10, then add half of that result.',
    why: 'Fifteen is 10 + 5, and multiplying by 5 is the same as halving then multiplying by 10.',
    worked: '48 × 15: 48 × 10 = 480 and 48 × 5 = 240; 480 + 240 = 720.',
    practice: mentalArithmeticPractice([12, 18, 24, 32, 36, 44, 52, 58, 64, 72, 86, 94, 108, 126, 148, 164, 186, 212, 248, 326], value => `${value} × 15`, value => value * 15)
  },
  {
    name: 'Square a number ending in 5',
    trick: 'Multiply the digits before the final 5 by the next whole number, then attach 25.',
    why: '(10n + 5)² = 100n(n + 1) + 25, so the first part is n × (n + 1), followed by 25.',
    worked: '35²: 3 × 4 = 12; attach 25 to get 1,225.',
    practice: mentalArithmeticPractice([15, 25, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145, 155, 165, 175, 185, 195, 205, 215], value => `${value}²`, value => value * value)
  },
  {
    name: 'Multiply numbers close to 100',
    trick: 'Note how far each number is below 100. Subtract one shortfall from the other number, then multiply the shortfalls for the final two digits; use a leading zero if needed.',
    why: '(100 − a)(100 − b) = 100(100 − a − b) + ab.',
    worked: '96 × 97: the shortfalls are 4 and 3; 96 − 3 = 93 and 4 × 3 = 12, giving 9,312.',
    practice: [[91, 92], [91, 94], [92, 96], [93, 95], [93, 98], [94, 97], [94, 99], [95, 96], [95, 98], [95, 99], [96, 97], [96, 98], [96, 99], [97, 98], [97, 99], [98, 98], [98, 99], [99, 99], [89, 96], [88, 97]].map(([left, right]) => ({ question: `${left} × ${right}`, answer: mentalArithmeticNumber(left * right) }))
  },
  {
    name: 'Multiply by doubling and halving',
    trick: 'Double one factor while halving the other; repeat until the multiplication is friendlier.',
    why: 'Doubling one factor and halving the other keeps the total product unchanged.',
    worked: '16 × 35: 8 × 70 = 4 × 140 = 560.',
    practice: [[16, 35], [18, 25], [24, 35], [28, 25], [32, 45], [36, 25], [48, 15], [52, 25], [56, 35], [64, 25], [72, 15], [84, 25], [96, 35], [108, 25], [112, 45], [128, 35], [144, 25], [156, 25], [168, 15], [192, 35]].map(([left, right]) => ({ question: `${left} × ${right}`, answer: mentalArithmeticNumber(left * right) }))
  },
  {
    name: 'Build percentages from 10%, 5%, and 1%',
    trick: 'Find 10% by moving the decimal one place left. Halve that for 5%, or combine pieces such as 10% + 5% for 15%.',
    why: 'Percent means “per hundred”, so 10% is one tenth, 5% is half of one tenth, and 1% is one hundredth.',
    worked: '15% of 240: 10% is 24 and 5% is 12; 24 + 12 = 36.',
    practice: [[1, 460], [5, 380], [10, 670], [15, 240], [20, 425], [25, 360], [1, 725], [5, 960], [10, 1_240], [15, 520], [20, 685], [25, 840], [1, 1_350], [5, 1_480], [10, 2_350], [15, 760], [20, 1_125], [25, 1_640], [5, 2_250], [15, 1_280]].map(([percent, amount]) => ({ question: `${percent}% of ${mentalArithmeticNumber(amount)}`, answer: mentalArithmeticNumber(percent * amount / 100) }))
  },
  {
    name: 'Divide by 5',
    trick: 'Multiply the number by 2, then divide by 10.',
    why: 'Dividing by 5 is the same as multiplying by 2 and dividing by 10, because 2 ÷ 10 = 1 ÷ 5.',
    worked: '340 ÷ 5: 340 × 2 = 680; 680 ÷ 10 = 68.',
    practice: mentalArithmeticPractice([35, 55, 85, 115, 145, 175, 205, 235, 265, 295, 340, 385, 425, 465, 515, 575, 635, 725, 845, 965], value => `${value} ÷ 5`, value => value / 5)
  },
  {
    name: 'Add by rounding and correcting',
    trick: 'Round one number to a nearby ten or hundred, add, then correct the small amount you changed.',
    why: 'Adding a small amount and then subtracting it again leaves the total unchanged, but makes the main addition easier.',
    worked: '398 + 276: use 400 + 276 = 676, then subtract the extra 2 to get 674.',
    practice: [[198, 347], [297, 458], [398, 276], [499, 368], [598, 427], [697, 286], [798, 154], [899, 236], [1_198, 475], [1_497, 628], [1_998, 346], [2_399, 785], [2_698, 457], [3_497, 684], [3_998, 526], [4_798, 315], [5_997, 428], [6_498, 756], [7_997, 845], [8_998, 638]].map(([left, right]) => ({ question: `${mentalArithmeticNumber(left)} + ${mentalArithmeticNumber(right)}`, answer: mentalArithmeticNumber(left + right) }))
  }
].map(card => ({ ...card, mentalArithmetic: true, cardKicker: 'Mental arithmetic trick', deckName: 'Mental Arithmetic Tricks' }));

function mentalArithmeticSessionDeck() {
  return mentalArithmeticTricksDeck.map(card => {
    const [practice] = shuffle(card.practice);
    return { ...card, practiceQuestion: practice.question, practiceAnswer: practice.answer };
  });
}

const fallbackReferenceFacts = {
  'Australia': { currency: 'Australian dollar', government: 'Federal parliamentary constitutional monarchy' },
  'Brazil': { currency: 'Brazilian real', government: 'Federal presidential republic' },
  'Canada': { currency: 'Canadian dollar', government: 'Federal parliamentary constitutional monarchy' },
  'China': { currency: 'Chinese yuan', government: 'Single-party socialist republic' },
  'Egypt': { currency: 'Egyptian pound', government: 'Presidential republic' },
  'France': { currency: 'Euro', government: 'Semi-presidential republic' },
  'Germany': { currency: 'Euro', government: 'Federal parliamentary republic' },
  'India': { currency: 'Indian rupee', government: 'Federal parliamentary republic' },
  'Indonesia': { currency: 'Indonesian rupiah', government: 'Presidential republic' },
  'Japan': { currency: 'Japanese yen', government: 'Parliamentary constitutional monarchy' },
  'Kenya': { currency: 'Kenyan shilling', government: 'Presidential republic' },
  'Mexico': { currency: 'Mexican peso', government: 'Federal presidential republic' },
  'New Zealand': { currency: 'New Zealand dollar', government: 'Parliamentary constitutional monarchy' },
  'Nigeria': { currency: 'Nigerian naira', government: 'Federal presidential republic' },
  'Norway': { currency: 'Norwegian krone', government: 'Parliamentary constitutional monarchy' },
  'South Africa': { currency: 'South African rand', government: 'Parliamentary republic' },
  'South Korea': { currency: 'South Korean won', government: 'Presidential republic' },
  'Spain': { currency: 'Euro', government: 'Parliamentary constitutional monarchy' },
  'Thailand': { currency: 'Thai baht', government: 'Constitutional monarchy' },
  'United Kingdom': { currency: 'Pound sterling', government: 'Parliamentary constitutional monarchy' },
  'United States': { currency: 'United States dollar', government: 'Federal presidential constitutional republic' }
};

// Some countries distinguish between constitutional, legislative,
// administrative, or government-seat capitals. Keep those distinctions visible.
const capitalDetails = {
  BOL: 'Sucre (constitutional and judicial); La Paz (seat of government)',
  BEN: 'Porto-Novo (official); Cotonou (seat of government)',
  BDI: 'Gitega (political); Bujumbura (economic)',
  CIV: 'Yamoussoukro (official); Abidjan (main government and economic centre)',
  LKA: 'Sri Jayawardenepura Kotte (legislative); Colombo (executive and commercial centre)',
  MYS: 'Kuala Lumpur (national); Putrajaya (federal administrative centre)',
  NLD: 'Amsterdam (constitutional); The Hague (seat of government)',
  SWZ: 'Mbabane (administrative); Lobamba (legislative and royal)',
  ZAF: 'Pretoria (administrative); Cape Town (legislative); Bloemfontein (judicial)',
  NRU: 'Yaren (de facto administrative centre; Nauru has no official capital)',
  'South Africa': 'Pretoria (administrative); Cape Town (legislative); Bloemfontein (judicial)'
};

const $ = id => document.getElementById(id);
const screens = ['library', 'folder', 'wwi-mode', 'wwi-flash-selection', 'wwi-events-order', 'wwi-game', 'wwi-timeline-setup', 'wwi-timeline', 'women-stem-mode', 'women-stem-setup', 'communication-setup', 'female-leaders-setup', 'country-prompt-selection', 'country-group-selection', 'country-selection', 'capitals-prompt-selection', 'capitals-group-selection', 'capitals-selection', 'capitals-setup', 'flags-selection', 'setup', 'flags-setup', 'country-borders-mode', 'country-borders-setup', 'country-borders-input', 'symbology-setup', 'world-geography-features-setup', 'islands-setup', 'elements-setup', 'dinosaurs-setup', 'body-parts-setup', 'vocabulary-setup', 'us-presidents-setup', 'australian-prime-ministers-setup', 'logic-setup', 'religions-setup', 'us-states-setup', 'culture-era-selection', 'study', 'results'];
const cultureEraOrder = ['2000s', '1900s', '1800s', '1700s', '1600s', 'pre-1600s'];
// Fisher-Yates shuffles every card position. A random sort comparator is biased
// and can leave noticeable runs of the source order intact.
function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}
const number = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
const decimal = value => new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(value);
const titleCase = value => value.replace(/\b\w/g, letter => letter.toUpperCase());
const sentenceCase = value => value ? `${value.charAt(0).toUpperCase()}${value.slice(1).toLowerCase()}` : value;
const sameCard = (first, second) => first.name === second.name;

const commonCountryNames = {
  'Bahamas, The': 'The Bahamas',
  'Brunei Darussalam': 'Brunei',
  'Cabo Verde': 'Cape Verde',
  'Congo, Dem. Rep.': 'Democratic Republic of the Congo',
  'Congo, Rep.': 'Republic of the Congo',
  "Cote d'Ivoire": 'Côte d’Ivoire',
  'Curacao': 'Curaçao',
  'Czechia': 'Czech Republic',
  'Egypt, Arab Rep.': 'Egypt',
  'Gambia, The': 'The Gambia',
  'Hong Kong SAR, China': 'Hong Kong',
  'Iran, Islamic Rep.': 'Iran',
  "Korea, Dem. People's Rep.": 'North Korea',
  'Korea, Rep.': 'South Korea',
  'Kyrgyz Republic': 'Kyrgyzstan',
  'Lao PDR': 'Laos',
  'Macao SAR, China': 'Macau',
  'Micronesia, Fed. Sts.': 'Micronesia',
  'Russian Federation': 'Russia',
  'Sao Tome and Principe': 'São Tomé and Príncipe',
  'Slovak Republic': 'Slovakia',
  'St. Martin (French part)': 'Saint Martin',
  'Sint Maarten (Dutch part)': 'Sint Maarten',
  'Syrian Arab Republic': 'Syria',
  'Taiwan, China': 'Taiwan',
  'Turkiye': 'Turkey',
  'Türkiye': 'Turkey',
  'Venezuela, RB': 'Venezuela',
  'Viet Nam': 'Vietnam',
  'Virgin Islands (U.S.)': 'U.S. Virgin Islands',
  'West Bank and Gaza': 'Palestine',
  'Yemen, Rep.': 'Yemen'
};

// The World Factbook language field gives percentages where available, otherwise
// lists languages in prevalence order. This compact local map keeps the deck
// usable without a second live data request.
const commonLanguages = {
  'Afghanistan':'Dari','Albania':'Albanian','Algeria':'Arabic','Andorra':'Catalan','Angola':'Portuguese','Antigua and Barbuda':'English','Argentina':'Spanish','Armenia':'Armenian','Australia':'English','Austria':'German','Azerbaijan':'Azerbaijani','Bahamas, The':'English','Bahrain':'Arabic','Bangladesh':'Bangla','Barbados':'English','Belarus':'Russian','Belgium':'Dutch','Belize':'English','Benin':'Fon','Bhutan':'Sharchopkha','Bolivia':'Spanish','Bosnia and Herzegovina':'Bosnian','Botswana':'Setswana','Brazil':'Portuguese','Brunei Darussalam':'Malay','Bulgaria':'Bulgarian','Burkina Faso':'Mossi','Burundi':'Kirundi','Cabo Verde':'Portuguese','Cambodia':'Khmer','Cameroon':'Cameroonian Pidgin English','Canada':'English','Central African Republic':'Sango','Chad':'Arabic','Chile':'Spanish','China':'Mandarin Chinese','Colombia':'Spanish','Comoros':'Comorian','Congo, Dem. Rep.':'French','Congo, Rep.':'French','Costa Rica':'Spanish','Cote d\'Ivoire':'Dioula','Croatia':'Croatian','Cuba':'Spanish','Cyprus':'Greek','Czechia':'Czech','Denmark':'Danish','Djibouti':'Somali','Dominican Republic':'Spanish','Ecuador':'Spanish','Egypt, Arab Rep.':'Arabic','El Salvador':'Spanish','Equatorial Guinea':'Spanish','Eritrea':'Tigrinya','Estonia':'Estonian','Eswatini':'siSwati','Ethiopia':'Oromo','Fiji':'Fijian','Finland':'Finnish','France':'French','Gabon':'French','Gambia, The':'Mandinka','Georgia':'Georgian','Germany':'German','Ghana':'Asante Twi','Greece':'Greek','Grenada':'English','Guatemala':'Spanish','Guinea':'Pular','Guinea-Bissau':'Guinea-Bissau Creole','Guyana':'English','Haiti':'Haitian Creole','Honduras':'Spanish','Hong Kong SAR, China':'Cantonese','Hungary':'Hungarian','Iceland':'Icelandic','India':'Hindi','Indonesia':'Indonesian','Iran, Islamic Rep.':'Persian','Iraq':'Arabic','Ireland':'English','Israel':'Hebrew','Italy':'Italian','Jamaica':'English','Japan':'Japanese','Jordan':'Arabic','Kazakhstan':'Kazakh','Kenya':'Swahili','Kiribati':'Gilbertese','Korea, Dem. People\'s Rep.':'Korean','Korea, Rep.':'Korean','Kosovo':'Albanian','Kuwait':'Arabic','Kyrgyz Republic':'Kyrgyz','Lao PDR':'Lao','Latvia':'Latvian','Lebanon':'Arabic','Lesotho':'Sesotho','Liberia':'English','Libya':'Arabic','Liechtenstein':'German','Lithuania':'Lithuanian','Luxembourg':'Luxembourgish','Macao SAR, China':'Cantonese','Madagascar':'Malagasy','Malawi':'Chichewa','Malaysia':'Malay','Maldives':'Dhivehi','Mali':'Bambara','Malta':'Maltese','Marshall Islands':'Marshallese','Mauritania':'Arabic','Mauritius':'Mauritian Creole','Mexico':'Spanish','Micronesia, Fed. Sts.':'English','Moldova':'Romanian','Monaco':'French','Mongolia':'Mongolian','Montenegro':'Serbian','Morocco':'Arabic','Mozambique':'Makhuwa','Myanmar':'Burmese','Namibia':'Oshiwambo','Nauru':'Nauruan','Nepal':'Nepali','Netherlands':'Dutch','New Zealand':'English','Nicaragua':'Spanish','Niger':'Hausa','Nigeria':'English','North Macedonia':'Macedonian','Norway':'Norwegian','Oman':'Arabic','Pakistan':'Punjabi','Palau':'Palauan','Panama':'Spanish','Papua New Guinea':'Tok Pisin','Paraguay':'Spanish','Peru':'Spanish','Philippines':'Tagalog','Poland':'Polish','Portugal':'Portuguese','Qatar':'Arabic','Romania':'Romanian','Russian Federation':'Russian','Rwanda':'Kinyarwanda','Samoa':'Samoan','San Marino':'Italian','Sao Tome and Principe':'Portuguese','Saudi Arabia':'Arabic','Senegal':'Wolof','Serbia':'Serbian','Seychelles':'Seychellois Creole','Sierra Leone':'Krio','Singapore':'English','Slovak Republic':'Slovak','Slovenia':'Slovene','Solomon Islands':'Pijin','Somalia':'Somali','South Africa':'Zulu','South Sudan':'Arabic','Spain':'Spanish','Sri Lanka':'Sinhala','St. Kitts and Nevis':'English','St. Lucia':'English','St. Vincent and the Grenadines':'English','Sudan':'Arabic','Suriname':'Dutch','Sweden':'Swedish','Switzerland':'German','Syrian Arab Republic':'Arabic','Taiwan, China':'Mandarin Chinese','Tajikistan':'Tajik','Tanzania':'Swahili','Thailand':'Thai','Timor-Leste':'Tetum','Togo':'Ewe','Tonga':'Tongan','Trinidad and Tobago':'English','Tunisia':'Arabic','Turkiye':'Turkish','T\u00fcrkiye':'Turkish','Turkmenistan':'Turkmen','Tuvalu':'Tuvaluan','Uganda':'English','Ukraine':'Ukrainian','United Arab Emirates':'Arabic','United Kingdom':'English','United States':'English','Uruguay':'Spanish','Uzbekistan':'Uzbek','Vanuatu':'Bislama','Venezuela, RB':'Spanish','Viet Nam':'Vietnamese','West Bank and Gaza':'Arabic','Yemen, Rep.':'Arabic','Zambia':'Bemba','Zimbabwe':'Shona'
};

const curatedFacts = {
  'Sao Tome and Principe': { history: ['Portugal settled the previously uninhabited islands in the 15th century.', 'Plantations shaped the colonial economy.', 'The country became independent in 1975.'], fun: ['It is Africa’s second-smallest sovereign state.', 'The islands lie near the equator in the Gulf of Guinea.', 'Cocoa is an important crop.'] },
  'Sint Maarten (Dutch part)': { history: ['France and the Netherlands divided Saint Martin in 1648.', 'The Dutch part was part of the Netherlands Antilles.', 'It became a separate country within the Kingdom of the Netherlands in 2010.'], fun: ['The island is shared with French Saint Martin.', 'Philipsburg is its capital.', 'Tourism is central to its economy.'] },
  'Turks and Caicos Islands': { history: ['The islands were inhabited by Lucayan people before European contact.', 'Britain governed them through several Caribbean colonies.', 'They remain a British overseas territory.'], fun: ['The islands are known for coral reefs and clear water.', 'Grand Turk is the capital island.', 'Salt production was historically important.'] },
  'British Virgin Islands': { history: ['The islands were inhabited by Indigenous Caribbean peoples before colonisation.', 'Britain took control in the 17th century.', 'They remain a British overseas territory.'], fun: ['The territory includes more than 50 islands and cays.', 'Road Town is its capital.', 'Sailing and diving are major attractions.'] },
  'Virgin Islands (U.S.)': { history: ['Denmark colonised the islands in the 17th century.', 'The United States purchased them from Denmark in 1917.', 'They remain an unincorporated US territory.'], fun: ['The territory includes Saint Thomas, Saint John, and Saint Croix.', 'Most of Saint John is protected as national parkland.', 'Charlotte Amalie has a famous natural harbour.'] },
  'Bermuda': { history: ['England settled Bermuda after a shipwreck in 1609.', 'It became a British overseas territory.', 'Bermuda has governed itself internally for centuries.'], fun: ['Bermuda is famous for pink-sand beaches.', 'It lies in the North Atlantic, not the Caribbean.', 'Bermuda shorts became a local formal style.'] },
  'Cayman Islands': { history: ['The islands were claimed by Britain in the 17th century.', 'They were administered from Jamaica until 1959.', 'They remain a British overseas territory.'], fun: ['The Cayman Islands are known for diving.', 'Grand Cayman is the largest island.', 'Seven Mile Beach is a famous shoreline.'] },
  'Faroe Islands': { history: ['Norse settlers arrived in the early medieval period.', 'The islands became part of the Danish realm.', 'They have extensive self-government within Denmark.'], fun: ['The Faroes lie between Iceland and Norway.', 'Their landscape is steep, green, and treeless.', 'Faroese is closely related to Old Norse.'] },
  'Greenland': { history: ['Inuit peoples have lived in Greenland for millennia.', 'Norse settlers established colonies in the south around 1000 CE.', 'Greenland has self-government within the Kingdom of Denmark.'], fun: ['Greenland is the world’s largest island.', 'Most of its land is covered by an ice sheet.', 'Its name in Greenlandic is Kalaallit Nunaanni.'] },
  'Isle of Man': { history: ['The island was part of the Norse Kingdom of the Isles.', 'It became linked to the English Crown in the 14th century.', 'It is a self-governing Crown Dependency.'], fun: ['The Isle of Man has its own parliament, Tynwald.', 'Tynwald claims to be the world’s oldest continuous parliament.', 'The island is famous for the TT motorcycle races.'] },
  'St. Martin (French part)': { history: ['France and the Netherlands divided Saint Martin in 1648.', 'The French part is an overseas collectivity of France.', 'It has long been shaped by Caribbean trade and migration.'], fun: ['The island is shared by two countries.', 'Aircraft fly very low over Maho Beach near the airport.', 'French and Dutch influences mix with Caribbean culture.'] },
  'Northern Mariana Islands': { history: ['Chamorro people lived in the islands before European contact.', 'Spain, Germany, and Japan controlled them at different times.', 'They became a US commonwealth in 1978.'], fun: ['The islands lie in the western Pacific.', 'Saipan is the largest island.', 'The Mariana Trench is nearby.'] },
  'New Caledonia': { history: ['Kanak peoples lived in New Caledonia before French colonisation.', 'France annexed the islands in 1853.', 'New Caledonia has special autonomous status within France.'], fun: ['The islands contain a vast lagoon and barrier reef.', 'They have major nickel deposits.', 'Kanak culture remains central to the territory.'] },
  'Puerto Rico (US)': { history: ['Taíno peoples lived in Puerto Rico before Spanish colonisation.', 'Spain ruled it until the Spanish-American War in 1898.', 'Puerto Rico became a US territory after that war.'], fun: ['Puerto Rico is a Caribbean island territory.', 'El Yunque is the only tropical rainforest in the US National Forest System.', 'Salsa music has deep Puerto Rican roots.'] },
  'French Polynesia': { history: ['Polynesian navigators settled the islands long before European arrival.', 'France established a protectorate in the 19th century.', 'It is now an overseas collectivity of France.'], fun: ['French Polynesia spreads across a vast area of the Pacific.', 'Tahiti is its largest and best-known island.', 'Bora Bora is famous for its lagoon.'] },
  'Kosovo': { history: ['Kosovo was part of the Ottoman Empire for centuries.', 'It was part of Yugoslavia in the 20th century.', 'Kosovo declared independence in 2008.'], fun: ['Kosovo is a landlocked Balkan territory.', 'Pristina is its capital and largest city.', 'The country has a notably young population.'] },
  'Kuwait': { history: ['Kuwait grew as a Gulf port and pearling centre.', 'Britain protected Kuwait from 1899 to 1961.', 'Iraq invaded Kuwait in 1990 and was expelled in 1991.'], fun: ['Kuwait lies at the northern end of the Persian Gulf.', 'Oil transformed its economy in the 20th century.', 'The Kuwait Towers are a national landmark.'] },
  'Russia': { history: ['The Russian Empire became one of history’s largest states.', 'The 1917 Revolution led to the Soviet Union.', 'Russia became independent after the Soviet Union dissolved in 1991.'], fun: ['Russia is the world’s largest country by area.', 'It spans 11 time zones.', 'Lake Baikal is the world’s deepest freshwater lake.'] },
  'Turkey': { history: ['Anatolia was home to ancient civilisations including the Hittites and Byzantines.', 'The Ottoman Empire ruled from the 13th century until after World War I.', 'The Republic of Türkiye was founded in 1923.'], fun: ['Türkiye bridges Europe and Asia.', 'Istanbul spans the Bosporus between two continents.', 'Cappadocia is famous for rock formations and balloon flights.'] },
  'Vietnam': { history: ['Vietnam resisted Chinese imperial control and developed independent dynasties.', 'France colonised Vietnam in the 19th century.', 'Vietnam reunified in 1975 after decades of war.'], fun: ['Vietnam has a long coastline on the South China Sea.', 'Ha Long Bay is known for limestone islands.', 'Vietnam is one of the world’s largest coffee producers.'] },
  'American Samoa': { history: ['Samoan peoples settled the islands long before European contact.', 'The eastern islands became a US territory in 1900.', 'American Samoa remains an unincorporated US territory.'], fun: ['American Samoa is in the South Pacific.', 'Its culture is strongly connected to fa’a Samoa.', 'Pago Pago has one of the Pacific’s best natural harbours.'] },
  'Aruba': { history: ['Aruba was inhabited by Caquetío people before European colonisation.', 'The Netherlands controlled Aruba from the 17th century.', 'Aruba became a separate country within the Kingdom of the Netherlands in 1986.'], fun: ['Aruba lies outside the main hurricane belt.', 'It is known for dry, sunny weather and beaches.', 'Papiamento is one of its official languages.'] },
  'Curacao': { history: ['Curaçao was inhabited by Caquetío people before Dutch colonisation.', 'The Dutch West India Company controlled the island from the 17th century.', 'Curaçao is now a country within the Kingdom of the Netherlands.'], fun: ['Willemstad is known for colourful waterfront buildings.', 'Papiamento is an official language.', 'The island lies in the southern Caribbean.'] },
  'Guam': { history: ['Chamorro people have lived on Guam for thousands of years.', 'Spain ruled Guam from the 17th century until 1898.', 'Guam became a US territory after the Spanish-American War.'], fun: ['Guam is the largest island in Micronesia.', 'Ancient latte stones are a Chamorro cultural symbol.', 'It lies in the western Pacific Ocean.'] },
  'Hong Kong': { history: ['Hong Kong was ceded to Britain after the First Opium War.', 'Britain returned Hong Kong to China in 1997.', 'It operates as a special administrative region of China.'], fun: ['Hong Kong has one of the world’s busiest harbours.', 'More than three-quarters of its land is undeveloped countryside.', 'Its skyline is among the world’s most recognisable.'] },
  'Dominica': { history: ['Dominica was claimed by France and later controlled by Britain.', 'It became independent in 1978.', 'It is a republic within the Commonwealth.'], fun: ['Dominica is called the Nature Island.', 'It has rainforest, waterfalls, and volcanic features.', 'The Caribbean’s largest Indigenous Kalinago community lives there.'] },
  'Kiribati': { history: ['Micronesian peoples settled the islands long before European contact.', 'Britain governed them as part of the Gilbert and Ellice Islands.', 'Kiribati became independent in 1979.'], fun: ['Kiribati spans all four hemispheres.', 'It is made up of low-lying coral atolls.', 'The Line Islands are among the first places to see a new day.'] },
  'Marshall Islands': { history: ['Marshallese people developed sophisticated Pacific navigation traditions.', 'The United States administered the islands after World War II.', 'The Marshall Islands became independent in free association with the US in 1986.'], fun: ['The islands are made of coral atolls and reefs.', 'Bikini Atoll gave its name to the swimsuit.', 'Rising sea levels are a major concern.'] },
  'Micronesia': { history: ['The islands were ruled by Spain, Germany, Japan, and the United States.', 'The Federated States of Micronesia formed in 1986.', 'It is in free association with the United States.'], fun: ['The country spans hundreds of islands across the Pacific.', 'Nan Madol is an ancient stone-built city on Pohnpei.', 'Traditional navigation remains important to island cultures.'] },
  'Monaco': { history: ['The Grimaldi family has ruled Monaco for centuries.', 'Monaco became a constitutional monarchy in the 19th century.', 'It has been closely linked to France while remaining sovereign.'], fun: ['Monaco is the world’s second-smallest sovereign state.', 'The Monaco Grand Prix runs through city streets.', 'It is famous for its casino district, Monte Carlo.'] },
  'Nauru': { history: ['Nauru was ruled by Germany, Australia, Japan, and later Australia again.', 'It became independent in 1968.', 'Phosphate mining transformed the island during the 20th century.'], fun: ['Nauru is one of the world’s smallest countries.', 'It is a single raised coral island.', 'It has no official capital city.'] },
  'Palau': { history: ['Palau was controlled by Spain, Germany, Japan, and the United States.', 'It became independent in free association with the US in 1994.', 'Palauan culture has deep Austronesian roots.'], fun: ['Palau is famous for its marine biodiversity.', 'Jellyfish Lake contains millions of mostly stingless jellyfish.', 'The Rock Islands are a UNESCO World Heritage Site.'] },
  'Papua New Guinea': { history: ['Papua New Guinea has thousands of years of diverse Indigenous history.', 'Germany and Britain controlled different parts before Australian administration.', 'It became independent in 1975.'], fun: ['More than 800 languages are spoken there.', 'It has the world’s third-largest island, New Guinea.', 'Birds-of-paradise are iconic native wildlife.'] },
  'San Marino': { history: ['San Marino traces its founding tradition to the fourth century.', 'It survived as an independent enclave through major European changes.', 'It is one of the world’s oldest republics.'], fun: ['San Marino is completely surrounded by Italy.', 'It has two elected heads of state at once.', 'Mount Titano overlooks its medieval towers.'] },
  'Tuvalu': { history: ['Tuvalu was governed by Britain as part of the Gilbert and Ellice Islands.', 'It became independent in 1978.', 'It remains a Commonwealth realm.'], fun: ['Tuvalu is one of the world’s smallest countries.', 'It consists of low-lying coral atolls.', 'Its internet domain, .tv, is internationally valuable.'] },
  'Andorra': { history: ['Andorra developed as a co-principality in the medieval Pyrenees.', 'France and the bishop of Urgell remain its co-princes.', 'It adopted its modern constitution in 1993.'], fun: ['Andorra is a small mountain state between France and Spain.', 'It has no airport or railway station.', 'Skiing and tourism are central to its economy.'] },
  'Bahrain': { history: ['Bahrain was part of ancient Dilmun trading networks.', 'Britain protected Bahrain from the 19th century.', 'Bahrain became independent in 1971.'], fun: ['Bahrain is an island kingdom in the Persian Gulf.', 'It was the first Gulf state to discover oil.', 'The Bahrain Fort is a UNESCO World Heritage Site.'] },
  'Brunei Darussalam': { history: ['Brunei was a powerful maritime sultanate in the 15th and 16th centuries.', 'Britain made Brunei a protectorate in 1888.', 'Brunei became fully independent in 1984.'], fun: ['Brunei lies on the island of Borneo.', 'Its wealth is closely linked to oil and gas.', 'The capital has a large water village called Kampong Ayer.'] },
  'Central African Republic': { history: ['The region was linked to Central African kingdoms and trade networks.', 'France colonised it as part of French Equatorial Africa.', 'It became independent in 1960.'], fun: ['The country is landlocked near Africa’s geographic centre.', 'Its name describes its central location on the continent.', 'Sango is a widely used national language.'] },
  'Liechtenstein': { history: ['Liechtenstein was created as a principality within the Holy Roman Empire.', 'It became sovereign after the empire dissolved in 1806.', 'It has remained a constitutional monarchy.'], fun: ['Liechtenstein is one of the world’s smallest countries.', 'It is doubly landlocked.', 'It has no airport.'] },
  'North Korea': { history: ['Korea was divided after World War II and North Korea was established in 1948.', 'The Korean War ended in an armistice in 1953.', 'North Korea developed as a highly centralised one-party state.'], fun: ['North Korea is on the northern half of the Korean Peninsula.', 'Its capital is Pyongyang.', 'The country shares borders with China, Russia, and South Korea.'] },
  'Qatar': { history: ['Qatar was shaped by Gulf maritime trade and pearling.', 'Britain protected Qatar until independence in 1971.', 'Natural gas transformed Qatar’s modern economy.'], fun: ['Qatar is a peninsula projecting into the Persian Gulf.', 'It hosted the 2022 FIFA World Cup.', 'The country has very large natural-gas reserves.'] },
  'Syria': { history: ['Syria contains some of the world’s oldest continually inhabited cities.', 'It was part of Roman, Byzantine, and Ottoman empires.', 'Syria became independent from France in 1946.'], fun: ['Damascus is famous for its ancient markets and crafts.', 'Palmyra was a major oasis city on ancient trade routes.', 'Syria lies at a historic crossroads of Asia, Africa, and Europe.'] },
  'Taiwan': { history: ['Taiwan was governed by Qing China, Japan, and the Republic of China at different times.', 'Japan ruled Taiwan from 1895 to 1945.', 'The Republic of China government relocated to Taiwan in 1949.'], fun: ['Taiwan is a mountainous island in East Asia.', 'Taipei 101 was once the world’s tallest building.', 'Night markets are a well-known feature of Taiwanese culture.'] },
  'Yemen': { history: ['Ancient South Arabian kingdoms prospered from incense trade.', 'North and South Yemen unified in 1990.', 'Yemen has experienced prolonged conflict in the 21st century.'], fun: ['Socotra is known for distinctive dragon’s-blood trees.', 'Sana’a is famous for its tower houses.', 'Yemen sits near the narrow Bab el-Mandeb shipping route.'] },
  'Antigua and Barbuda': { history: ['Britain colonised the islands in the 17th century.', 'Antigua and Barbuda became independent in 1981.', 'It remains a Commonwealth realm.'], fun: ['The country consists of two main islands and many smaller ones.', 'It is known for beaches and sailing.', 'English is the official language.'] },
  'The Bahamas': { history: ['The Lucayan people lived in the islands before European colonisation.', 'Britain made the Bahamas a crown colony in 1718.', 'The Bahamas became independent in 1973.'], fun: ['The Bahamas is an archipelago of more than 700 islands and cays.', 'It has some of the world’s clearest blue water.', 'The capital Nassau is on New Providence Island.'] },
  'Barbados': { history: ['Britain settled Barbados in 1627.', 'Sugar plantations shaped its colonial economy.', 'Barbados became independent in 1966 and a republic in 2021.'], fun: ['Barbados is the easternmost island in the Caribbean.', 'Rihanna was born in Barbados.', 'Flying fish is a traditional national dish.'] },
  'Grenada': { history: ['France and Britain competed for control of Grenada.', 'Britain gained control in the 18th century.', 'Grenada became independent in 1974.'], fun: ['Grenada is called the Spice Isle.', 'Nutmeg is an important crop.', 'The island is volcanic and mountainous.'] },
  'Jamaica': { history: ['Spain colonised Jamaica before Britain captured it in 1655.', 'Jamaica became independent from Britain in 1962.', 'The island has a strong history of resistance by enslaved people and Maroon communities.'], fun: ['Reggae music developed in Jamaica.', 'Blue Mountain coffee is grown in its highlands.', 'Usain Bolt was born in Jamaica.'] },
  'St. Kitts and Nevis': { history: ['Britain and France both established early Caribbean colonies there.', 'Britain gained control in the 18th century.', 'The federation became independent in 1983.'], fun: ['It is the smallest sovereign state in the Americas by area and population.', 'The two islands are volcanic.', 'Brimstone Hill Fortress is a UNESCO World Heritage Site.'] },
  'St. Lucia': { history: ['France and Britain repeatedly fought over Saint Lucia.', 'Britain took final control in 1814.', 'Saint Lucia became independent in 1979.'], fun: ['The Pitons are twin volcanic peaks and a national symbol.', 'Saint Lucia has produced two Nobel laureates.', 'Its national flower is the rose.'] },
  'St. Vincent and the Grenadines': { history: ['The islands were inhabited by Indigenous Caribbean peoples before colonisation.', 'Britain gained control in the 18th century.', 'The country became independent in 1979.'], fun: ['The country includes the main island of Saint Vincent and many Grenadine islands.', 'La Soufrière is an active volcano.', 'Tobago Cays are known for reefs and sailing.'] },
  'Suriname': { history: ['Suriname was a Dutch colony built around plantation agriculture.', 'It became independent from the Netherlands in 1975.', 'Its population reflects Indigenous, African, Asian, and European heritage.'], fun: ['Suriname is the smallest country in South America.', 'Dutch is its official language.', 'Most of the country is covered by rainforest.'] },
  'Trinidad and Tobago': { history: ['Spain colonised Trinidad before British rule; Tobago changed hands several times.', 'The two islands were joined administratively in 1889.', 'Trinidad and Tobago became independent in 1962.'], fun: ['Carnival is a major national celebration.', 'Steelpan music originated in Trinidad.', 'Trinidad lies close to the South American mainland.'] },
  'Pakistan': { history: ['Pakistan was created in 1947 during the partition of British India.', 'East Pakistan became Bangladesh after war in 1971.', 'Pakistan has alternated between civilian and military rule.'], fun: ['Pakistan contains K2, the world’s second-highest mountain.', 'The Indus River runs the length of the country.', 'The Indus Valley civilisation flourished there over 4,000 years ago.'] },
  'Philippines': { history: ['The Philippines was colonised by Spain for more than three centuries.', 'The United States took control after the Spanish-American War.', 'The Philippines gained full independence in 1946.'], fun: ['The Philippines is an archipelago of more than 7,000 islands.', 'It has one of the world’s longest coastlines.', 'Jeepneys are a distinctive form of public transport.'] },
  'Singapore': { history: ['Singapore was a British trading port from the 19th century.', 'It joined Malaysia in 1963 but became independent in 1965.', 'Its location helped it become a major global trading hub.'], fun: ['Singapore is a city-state.', 'It has four official languages.', 'The country is known for hawker-centre food culture.'] },
  'Sri Lanka': { history: ['Ancient Sri Lankan kingdoms developed around irrigation and Buddhist culture.', 'Portugal, the Netherlands, and Britain successively controlled coastal areas.', 'Sri Lanka gained independence from Britain in 1948.'], fun: ['Sri Lanka is known for tea-growing highlands.', 'It has large populations of Asian elephants.', 'The island was historically called Ceylon.'] },
  'Timor-Leste': { history: ['Portugal colonised the eastern part of Timor for centuries.', 'Indonesia occupied it from 1975 to 1999.', 'Timor-Leste restored independence in 2002.'], fun: ['Timor-Leste is one of Southeast Asia’s newest countries.', 'It shares the island of Timor with Indonesia.', 'Coffee is an important crop.'] },
  'Fiji': { history: ['Fiji was shaped by Indigenous iTaukei societies and Pacific navigation.', 'Britain annexed Fiji in 1874.', 'Fiji became independent in 1970.'], fun: ['Fiji is an archipelago of more than 300 islands.', 'Rugby is hugely popular.', 'The country has coral reefs and tropical forests.'] },
  'Samoa': { history: ['Samoan society is organised around a long-standing chiefly system.', 'Germany and then New Zealand administered Samoa.', 'Samoa became independent in 1962.'], fun: ['Samoa was the first Pacific island country to gain independence in the 20th century.', 'Fa’a Samoa means the Samoan way of life.', 'The islands are volcanic and tropical.'] },
  'Solomon Islands': { history: ['The islands were home to diverse Melanesian societies before colonial rule.', 'Britain governed the Solomon Islands as a protectorate.', 'The country became independent in 1978.'], fun: ['The country consists of nearly 1,000 islands.', 'It has some of the world’s richest coral reefs.', 'World War II wrecks are popular diving sites.'] },
  'Tonga': { history: ['Tonga developed a powerful Polynesian maritime kingdom.', 'It was a British protected state but was never formally colonised.', 'Tonga became fully independent in 1970.'], fun: ['Tonga is the Pacific’s only remaining monarchy.', 'It is an archipelago of more than 170 islands.', 'Tonga was among the first places to greet a new day.'] },
  'Vanuatu': { history: ['Vanuatu was jointly governed by Britain and France as the New Hebrides.', 'It became independent in 1980.', 'Its many islands retain diverse Melanesian cultures.'], fun: ['Vanuatu has more than 100 Indigenous languages.', 'It lies on the Pacific Ring of Fire.', 'Land diving on Pentecost Island helped inspire bungee jumping.'] },
  'Burundi': { history: ['The Kingdom of Burundi existed before European colonisation.', 'Germany and then Belgium controlled Burundi in the colonial era.', 'Burundi became independent in 1962.'], fun: ['Burundi is one of Africa’s most densely populated countries.', 'It lies beside Lake Tanganyika.', 'Drumming is an important cultural tradition.'] },
  'Cabo Verde': { history: ['Portugal settled the previously uninhabited islands in the 15th century.', 'Cabo Verde became a key Atlantic trade outpost.', 'It gained independence from Portugal in 1975.'], fun: ['The archipelago is volcanic and lies in the Atlantic Ocean.', 'Its music includes the melancholic style morna.', 'Cabo Verde is one of Africa’s most stable democracies.'] },
  'Comoros': { history: ['Comoros was linked to Indian Ocean trade networks and Swahili culture.', 'France controlled the islands during the colonial era.', 'Comoros became independent in 1975.'], fun: ['Comoros is an archipelago in the Indian Ocean.', 'It is known as the Perfume Islands for its fragrant crops.', 'The coelacanth, once thought extinct, lives in nearby waters.'] },
  'Equatorial Guinea': { history: ['The islands and mainland were colonised by Spain.', 'Equatorial Guinea gained independence in 1968.', 'Oil discovery transformed its economy in the late 20th century.'], fun: ['It is Africa’s only sovereign Spanish-speaking country.', 'The country includes a mainland region and islands.', 'It lies near the equator on the Gulf of Guinea.'] },
  'Guinea-Bissau': { history: ['The region was connected to West African trading states before Portuguese rule.', 'Portugal colonised Guinea-Bissau in the 19th century.', 'It declared independence in 1973, recognised by Portugal in 1974.'], fun: ['Guinea-Bissau has a low-lying Atlantic coast and many islands.', 'The Bijagós Archipelago is a biosphere reserve.', 'Cashews are a major export.'] },
  'Mauritius': { history: ['The island was colonised by the Dutch, French, and then British.', 'Mauritius became independent from Britain in 1968.', 'It became a republic in 1992.'], fun: ['The dodo lived only on Mauritius before becoming extinct.', 'Mauritius is surrounded by coral reefs.', 'Its population reflects African, Asian, and European heritage.'] },
  'Seychelles': { history: ['France settled the islands in the 18th century before British rule.', 'Seychelles became independent in 1976.', 'It became a republic shortly afterward.'], fun: ['Seychelles is an Indian Ocean archipelago of 115 islands.', 'The coco de mer produces the world’s largest seed.', 'Aldabra Atoll is home to giant tortoises.'] },
  'South Sudan': { history: ['The region was administered within Anglo-Egyptian Sudan.', 'South Sudan experienced long civil wars with Sudan.', 'It became independent in 2011.'], fun: ['South Sudan is home to the vast Sudd wetland.', 'The White Nile flows through the country.', 'It is the world’s newest widely recognised sovereign state.'] },
  'Tunisia': { history: ['Carthage was a major ancient Mediterranean power near modern Tunis.', 'Tunisia was part of the Roman and later Ottoman empires.', 'The 2010–11 revolution sparked the Arab Spring.'], fun: ['The ancient ruins of Carthage overlook the Mediterranean.', 'Tunisia’s Sahara includes sets used in Star Wars films.', 'Harissa chilli paste is a signature food.'] },
  'Zambia': { history: ['The region was home to diverse Bantu-speaking societies before colonial rule.', 'Britain ruled it as Northern Rhodesia.', 'Zambia became independent in 1964.'], fun: ['Victoria Falls lies on Zambia’s border with Zimbabwe.', 'The country is named after the Zambezi River.', 'Zambia is landlocked in southern Africa.'] },
  'Cote d\'Ivoire': { history: ['The region included Akan and other West African societies before French rule.', 'France colonised Côte d’Ivoire in the late 19th century.', 'It became independent in 1960.'], fun: ['Côte d’Ivoire is the world’s leading cocoa producer.', 'Its official capital is Yamoussoukro.', 'Abidjan is its largest city and economic centre.'] },
  'Djibouti': { history: ['Djibouti’s location made it important to Red Sea trade routes.', 'France established a colony there in the 19th century.', 'Djibouti became independent in 1977.'], fun: ['It sits near one of the world’s busiest shipping routes.', 'Lake Assal is one of Africa’s lowest points.', 'Whale sharks visit its waters seasonally.'] },
  'Eritrea': { history: ['Eritrea was linked to the ancient kingdom of Aksum.', 'Italy colonised Eritrea in the late 19th century.', 'Eritrea became independent from Ethiopia in 1993.'], fun: ['Eritrea has a long Red Sea coastline.', 'Asmara is known for Italian colonial-era modernist architecture.', 'The Dahlak Islands are a Red Sea archipelago.'] },
  'Eswatini': { history: ['The Swazi kingdom formed in the 18th and 19th centuries.', 'Britain administered Swaziland as a protectorate.', 'The country became independent in 1968 and renamed itself Eswatini in 2018.'], fun: ['Eswatini is one of Africa’s smallest countries.', 'It is one of the world’s few remaining absolute monarchies.', 'Its name means “land of the Swazi.”'] },
  'Gambia': { history: ['The Gambia River linked the region to West African trade and empires.', 'Britain colonised the narrow territory around the river.', 'The Gambia became independent in 1965.'], fun: ['The country follows the course of the Gambia River.', 'It is mainland Africa’s smallest country by area.', 'Birdwatching is popular in its wetlands and forests.'] },
  'Lesotho': { history: ['The Basotho kingdom was founded under King Moshoeshoe I.', 'Britain protected Basutoland from neighbouring expansion.', 'Lesotho became independent in 1966.'], fun: ['Lesotho is completely surrounded by South Africa.', 'It is the only independent country entirely above 1,000 metres elevation.', 'Its highlands are known for pony trekking.'] },
  'Liberia': { history: ['Liberia was founded in the 19th century by formerly enslaved people from the United States.', 'It declared independence in 1847.', 'Civil wars in the late 20th century caused major disruption.'], fun: ['Liberia is Africa’s oldest republic.', 'Its capital Monrovia is named after US President James Monroe.', 'The country has extensive rainforest.'] },
  'Libya': { history: ['Libya was part of Roman and later Ottoman territories.', 'Italy colonised Libya in the early 20th century.', 'Libya became independent in 1951.'], fun: ['Most of Libya lies within the Sahara Desert.', 'It has one of Africa’s longest Mediterranean coastlines.', 'Leptis Magna is a remarkably preserved Roman city.'] },
  'Sierra Leone': { history: ['The modern colony of Freetown was founded for formerly enslaved people.', 'Britain ruled Sierra Leone as a colony and protectorate.', 'Sierra Leone became independent in 1961.'], fun: ['The name Sierra Leone means “Lion Mountains.”', 'The country is known for diamonds.', 'Its coast has beaches and nearby islands.'] },
  'Togo': { history: ['Togo was a German colony before France took control after World War I.', 'French Togoland became independent as Togo in 1960.', 'The country lies on the Gulf of Guinea.'], fun: ['Togo is a narrow country stretching from coast to savanna.', 'Lomé is a major port city.', 'The country is known for colourful markets and fabrics.'] },
  'Mali': { history: ['The Mali Empire became a major West African power in the 13th century.', 'Timbuktu was an important centre of learning and trade.', 'Mali gained independence from France in 1960.'], fun: ['The Niger River runs through much of Mali.', 'Timbuktu is a UNESCO World Heritage Site.', 'The country spans Sahara, Sahel, and savanna zones.'] },
  'Mauritania': { history: ['The region was influenced by Berber and Arab trading networks.', 'France colonised Mauritania in the early 20th century.', 'Mauritania became independent in 1960.'], fun: ['Most of Mauritania lies within the Sahara.', 'The Eye of the Sahara is a striking circular geological formation.', 'The Atlantic coast supports major fishing grounds.'] },
  'Mozambique': { history: ['Swahili trading towns linked the coast to Indian Ocean commerce.', 'Portugal controlled Mozambique for centuries.', 'Mozambique gained independence in 1975.'], fun: ['Mozambique has a long Indian Ocean coastline.', 'The Bazaruto Archipelago is known for marine life.', 'Its flag includes a book, hoe, and rifle.'] },
  'Namibia': { history: ['Germany colonised Namibia in the late 19th century.', 'South Africa administered the territory after World War I.', 'Namibia gained independence in 1990.'], fun: ['Namibia contains the Namib, one of the world’s oldest deserts.', 'Its dunes meet the Atlantic Ocean along the Skeleton Coast.', 'It has one of the world’s lowest population densities.'] },
  'Niger': { history: ['The region was linked to trans-Saharan trade and states such as Songhai.', 'France colonised Niger in the early 20th century.', 'Niger became independent in 1960.'], fun: ['The Niger River gives the country its name.', 'Much of Niger is covered by the Sahara.', 'The Air Mountains rise dramatically from the desert.'] },
  'Rwanda': { history: ['The Kingdom of Rwanda developed a centralised monarchy before colonial rule.', 'Germany and then Belgium controlled Rwanda as a colony.', 'The 1994 genocide against the Tutsi devastated the country.'], fun: ['Rwanda is known as the Land of a Thousand Hills.', 'Mountain gorillas live in Volcanoes National Park.', 'Plastic bags are restricted nationwide.'] },
  'Senegal': { history: ['Senegal was connected to empires and trade networks in West Africa.', 'France made Dakar a major colonial administrative centre.', 'Senegal became independent in 1960.'], fun: ['Dakar sits on the Atlantic coast.', 'Gorée Island is a major site of memory for the Atlantic slave trade.', 'Senegal is famous for music including mbalax.'] },
  'Somalia': { history: ['Somali coastal cities traded across the Indian Ocean for centuries.', 'Britain and Italy divided the region into colonial territories.', 'Somalia became independent and unified in 1960.'], fun: ['Somalia has Africa’s longest mainland coastline.', 'Camels remain central to Somali culture and livelihoods.', 'Frankincense grows in parts of the north.'] },
  'Sudan': { history: ['Ancient Nubian kingdoms flourished along the Nile.', 'Sudan was ruled by the Turco-Egyptian and then Anglo-Egyptian administrations.', 'Sudan became independent in 1956.'], fun: ['Sudan has more ancient pyramids than Egypt.', 'The Blue and White Nile meet at Khartoum.', 'Its landscapes range from desert to savanna.'] },
  'Uganda': { history: ['Kingdoms including Buganda were important before colonial rule.', 'Britain administered Uganda as a protectorate.', 'Uganda became independent in 1962.'], fun: ['Uganda contains the source region of the Nile.', 'It is home to mountain gorillas and chimpanzees.', 'Lake Victoria borders much of southern Uganda.'] },
  'Benin': { history: ['The Kingdom of Dahomey was a powerful state in the region.', 'France colonised the territory in the 19th century.', 'Benin gained independence in 1960.'], fun: ['Benin is widely associated with the origins of Vodun traditions.', 'Its coast faces the Gulf of Guinea.', 'The Royal Palaces of Abomey are a UNESCO World Heritage Site.'] },
  'Burkina Faso': { history: ['Mossi kingdoms shaped the region for centuries.', 'France ruled the territory as Upper Volta.', 'Burkina Faso gained independence in 1960.'], fun: ['Its name means “Land of Upright People.”', 'Ouagadougou hosts a major African film festival.', 'The country lies in the Sahel region.'] },
  'Cameroon': { history: ['Cameroon was a German colony before being divided between France and Britain after World War I.', 'French Cameroon became independent in 1960.', 'British Southern Cameroons joined the new state in 1961.'], fun: ['Cameroon is often called “Africa in miniature” for its varied landscapes.', 'It has rainforest, savanna, mountains, and coastline.', 'Mount Cameroon is one of Africa’s highest volcanoes.'] },
  'Chad': { history: ['The Kanem-Bornu Empire was a major regional power around Lake Chad.', 'France colonised Chad in the early 20th century.', 'Chad became independent in 1960.'], fun: ['Lake Chad has supported communities for centuries.', 'The Sahara covers much of northern Chad.', 'The Ennedi Plateau has striking sandstone formations.'] },
  'Democratic Republic of the Congo': { history: ['The Kongo Kingdom and other states flourished before European colonisation.', 'King Leopold II controlled the Congo Free State as his personal possession.', 'The country gained independence from Belgium in 1960.'], fun: ['The Congo River is one of the world’s deepest rivers.', 'The country contains much of the Congo Basin rainforest.', 'It is home to bonobos, one of humanity’s closest living relatives.'] },
  'Republic of the Congo': { history: ['The region was linked to the Kongo Kingdom before French colonisation.', 'It became independent from France in 1960.', 'The country was known as Congo-Brazzaville after its capital.'], fun: ['Much of the country is covered by tropical rainforest.', 'Brazzaville sits opposite Kinshasa across the Congo River.', 'The two capitals are among the world’s closest capital-city pairs.'] },
  'Gabon': { history: ['Gabon was colonised by France in the 19th century.', 'It became independent in 1960.', 'Oil has been central to its modern economy.'], fun: ['Gabon protects large areas of rainforest in national parks.', 'It lies on the equator.', 'Loango National Park is known for coastal wildlife.'] },
  'Guinea': { history: ['Guinea included parts of the Mali Empire and later regional states.', 'France colonised Guinea in the 19th century.', 'Guinea voted for immediate independence from France in 1958.'], fun: ['The Niger, Senegal, and Gambia rivers rise in Guinea’s highlands.', 'Mount Nimba is a biodiversity hotspot.', 'Guinea has major bauxite reserves.'] },
  'Madagascar': { history: ['The Kingdom of Madagascar unified much of the island in the 19th century.', 'France annexed Madagascar in 1896.', 'Madagascar gained independence in 1960.'], fun: ['Most of Madagascar’s wildlife is found nowhere else.', 'Lemurs are native only to Madagascar.', 'The island is the world’s fourth largest.'] },
  'Malawi': { history: ['The Maravi Empire gave Malawi its name.', 'Britain ruled the territory as Nyasaland.', 'Malawi became independent in 1964.'], fun: ['Lake Malawi contains an extraordinary diversity of fish.', 'The country is called the “Warm Heart of Africa.”', 'It is a long, narrow country centred on a great lake.'] },
  'Afghanistan': { history: ['Afghanistan sat on routes linking Central, South, and West Asia.', 'It was contested by British and Russian imperial interests in the 19th century.', 'Decades of conflict followed the Soviet invasion of 1979.'], fun: ['The Hindu Kush mountains cross much of the country.', 'Lapis lazuli has been mined there for thousands of years.', 'The ancient city of Herat was a major Silk Road centre.'] },
  'Bangladesh': { history: ['Bengal was a major cultural and commercial region under several empires.', 'East Pakistan became independent as Bangladesh in 1971.', 'Language activism was central to the Bengali nationalist movement.'], fun: ['Bangladesh lies on the vast Ganges-Brahmaputra delta.', 'The Sundarbans mangrove forest is home to Bengal tigers.', 'It has one of the world’s largest river networks.'] },
  'Bhutan': { history: ['Bhutan developed as a Himalayan Buddhist kingdom in the 17th century.', 'It maintained independence while neighbouring powers expanded.', 'Bhutan transitioned to constitutional monarchy in 2008.'], fun: ['Bhutan measures Gross National Happiness alongside economic indicators.', 'Much of the country is mountainous and forested.', 'The takin is Bhutan’s unusual national animal.'] },
  'Cambodia': { history: ['The Khmer Empire built Angkor, one of the great cities of the medieval world.', 'Cambodia became a French protectorate in the 19th century.', 'The Khmer Rouge regime caused immense suffering from 1975 to 1979.'], fun: ['Angkor Wat is the world’s largest religious monument.', 'The Mekong River and Tonlé Sap shape Cambodian life.', 'The Cambodian flag features Angkor Wat.'] },
  'Laos': { history: ['The kingdom of Lan Xang was a major Lao state from the 14th century.', 'Laos became a French protectorate in the late 19th century.', 'The Lao People’s Democratic Republic was established in 1975.'], fun: ['Laos is Southeast Asia’s only landlocked country.', 'The Mekong forms much of its western border.', 'Sticky rice is a staple of Lao cuisine.'] },
  'Malaysia': { history: ['The Malacca Sultanate became a major maritime trading power.', 'Britain controlled Malaya through colonies and protectorates.', 'Malaysia was formed in 1963.'], fun: ['Malaysia is split between the Malay Peninsula and Borneo.', 'It is one of the world’s most biodiverse countries.', 'The rafflesia, the largest flower, grows in its forests.'] },
  'Maldives': { history: ['The Maldives was a Buddhist kingdom before converting to Islam in the 12th century.', 'It was a British protectorate until independence in 1965.', 'The Maldives became a republic in 1968.'], fun: ['The Maldives is the world’s lowest-lying country by average elevation.', 'Its islands sit on coral atolls in the Indian Ocean.', 'Bioluminescent plankton can make some beaches glow at night.'] },
  'Mongolia': { history: ['Genghis Khan united Mongol tribes in 1206.', 'The Mongol Empire became the largest contiguous land empire in history.', 'Mongolia became independent from Qing China in the early 20th century.'], fun: ['Mongolia is one of the world’s least densely populated countries.', 'The Gobi Desert covers much of the south.', 'Horses remain central to Mongolian culture.'] },
  'Myanmar': { history: ['The Pagan Kingdom unified much of present-day Myanmar in the 11th century.', 'Britain incorporated Burma into its Indian empire after three wars.', 'Myanmar gained independence in 1948.'], fun: ['Bagan contains thousands of Buddhist temples and pagodas.', 'Myanmar is known for the golden Shwedagon Pagoda.', 'Longyi garments are widely worn by people of all genders.'] },
  'Nepal': { history: ['Nepal was unified by Prithvi Narayan Shah in the 18th century.', 'It remained independent between British India and Qing China.', 'Nepal became a federal democratic republic in 2008.'], fun: ['Nepal contains eight of the world’s fourteen highest mountains.', 'Mount Everest lies on its border with China.', 'The national flag is the world’s only non-rectangular national flag.'] },
  'Belize': { history: ['Maya civilisation flourished in the region before European colonisation.', 'Britain ruled the territory as British Honduras.', 'Belize became independent in 1981.'], fun: ['Belize has the world’s second-largest barrier reef system.', 'English is its official language.', 'The Great Blue Hole is a famous marine sinkhole.'] },
  'Costa Rica': { history: ['Costa Rica was part of the Spanish colonial Captaincy General of Guatemala.', 'It became independent from Spain in 1821.', 'Costa Rica abolished its army in 1948.'], fun: ['Costa Rica protects a large share of its land for conservation.', 'It has coastlines on both the Pacific and Caribbean.', 'The phrase pura vida is a well-known national expression.'] },
  'Cuba': { history: ['Cuba was a Spanish colony until the end of the Spanish-American War in 1898.', 'The Cuban Revolution brought Fidel Castro to power in 1959.', 'Cuba became a one-party socialist state after the revolution.'], fun: ['Cuba is the Caribbean’s largest island nation.', 'Classic American cars are a familiar sight in Havana.', 'Cuban music has influenced styles around the world.'] },
  'Dominican Republic': { history: ['The island of Hispaniola was home to Taíno peoples before European colonisation.', 'Santo Domingo was the first permanent European settlement in the Americas.', 'The Dominican Republic became independent from Haiti in 1844.'], fun: ['It shares Hispaniola with Haiti.', 'The country has Caribbean beaches and high mountain ranges.', 'Baseball is its most popular sport.'] },
  'El Salvador': { history: ['The region was home to Maya and Pipil peoples before Spanish conquest.', 'El Salvador became independent from Spain in 1821.', 'A civil war lasted from 1979 to 1992.'], fun: ['El Salvador is Central America’s smallest country by area.', 'It is known as the Land of Volcanoes.', 'Pupusas are a signature national food.'] },
  'Guatemala': { history: ['Guatemala was a major centre of Maya civilisation.', 'It became independent from Spain in 1821.', 'A long civil war ended with peace accords in 1996.'], fun: ['Tikal is one of the largest Maya archaeological sites.', 'Guatemala has more than 30 volcanoes.', 'Its national bird is the resplendent quetzal.'] },
  'Haiti': { history: ['Haiti was the French colony of Saint-Domingue, built on enslaved labour.', 'The Haitian Revolution led to independence in 1804.', 'Haiti became the world’s first independent Black republic.'], fun: ['Haiti shares Hispaniola with the Dominican Republic.', 'Haitian Creole is one of its official languages.', 'Its art and music have distinctive global influence.'] },
  'Honduras': { history: ['Maya civilisation flourished in western Honduras, including Copán.', 'Honduras became independent from Spain in 1821.', 'It was part of the Federal Republic of Central America.'], fun: ['The Copán ruins are a major Maya site.', 'Honduras has Caribbean coast and Bay Islands.', 'The scarlet macaw is its national bird.'] },
  'Nicaragua': { history: ['Indigenous peoples lived around Nicaragua’s lakes and Pacific coast before Spanish rule.', 'Nicaragua became independent from Spain in 1821.', 'The Sandinista Revolution overthrew the Somoza dictatorship in 1979.'], fun: ['Lake Nicaragua contains freshwater sharks.', 'The country has many volcanoes and large lakes.', 'Granada is one of the Americas’ oldest colonial cities.'] },
  'Panama': { history: ['Panama was part of the Spanish Empire and later Gran Colombia.', 'Panama separated from Colombia in 1903.', 'Control of the Panama Canal transferred to Panama in 1999.'], fun: ['The Panama Canal connects the Atlantic and Pacific oceans.', 'Panama has coastlines on both oceans.', 'The country is a major bridge for wildlife between North and South America.'] },
  'Argentina': { history: ['Argentina declared independence from Spain in 1816.', 'It experienced major immigration from Europe in the late 19th and early 20th centuries.', 'Military rule ended and democracy returned in 1983.'], fun: ['Argentina is home to both the Andes and the Pampas grasslands.', 'Tango developed in the Río de la Plata region.', 'Aconcagua is the highest mountain outside Asia.'] },
  'Bolivia': { history: ['Bolivia was part of the Inca Empire before Spanish rule.', 'It gained independence from Spain in 1825.', 'It became a plurinational state under its 2009 constitution.'], fun: ['Bolivia has two capitals: Sucre and La Paz.', 'Salar de Uyuni is the world’s largest salt flat.', 'Lake Titicaca is among the world’s highest navigable lakes.'] },
  'Chile': { history: ['Chile declared independence from Spain in 1818.', 'A military dictatorship ruled from 1973 to 1990.', 'Chile returned to elected civilian government in 1990.'], fun: ['Chile is one of the world’s longest north-to-south countries.', 'The Atacama is among the driest places on Earth.', 'Easter Island is part of Chile.'] },
  'Colombia': { history: ['Colombia was part of the Spanish Viceroyalty of New Granada.', 'It gained independence from Spain in 1810–19.', 'It was part of Gran Colombia before that union dissolved.'], fun: ['Colombia is one of the world’s most biodiverse countries.', 'It is famous for emeralds and coffee.', 'The country has Caribbean and Pacific coastlines.'] },
  'Ecuador': { history: ['Ecuador was part of the Inca Empire and later Spanish rule.', 'It gained independence from Spain in 1822.', 'It left Gran Colombia to become an independent republic in 1830.'], fun: ['Ecuador is named for the equator.', 'The Galápagos Islands inspired Darwin’s thinking on evolution.', 'Cotopaxi is one of the world’s highest active volcanoes.'] },
  'Guyana': { history: ['Guyana was settled by Dutch trading colonies before British rule.', 'It became independent from Britain in 1966.', 'It became a republic within the Commonwealth in 1970.'], fun: ['Guyana is the only English-speaking country in South America.', 'Kaieteur Falls is one of the world’s most powerful waterfalls.', 'Much of Guyana is covered by rainforest.'] },
  'Paraguay': { history: ['Paraguay declared independence from Spain in 1811.', 'The Paraguayan War devastated the country in the 1860s.', 'A long military dictatorship ended in 1989.'], fun: ['Paraguay is officially bilingual in Spanish and Guaraní.', 'It is one of South America’s two landlocked countries.', 'The Paraguay River divides much of the country.'] },
  'Peru': { history: ['Peru was the centre of the Inca Empire before Spanish conquest.', 'It declared independence from Spain in 1821.', 'Ancient civilizations flourished there long before the Inca.'], fun: ['Machu Picchu is one of the world’s best-known archaeological sites.', 'Peru contains coast, Andes, and Amazon rainforest.', 'The potato was first domesticated in the Andes.'] },
  'Uruguay': { history: ['Uruguay became independent in 1828 between Brazil and Argentina.', 'It developed strong democratic institutions in the 20th century.', 'Military rule ended in 1985.'], fun: ['Uruguay is known for its Atlantic beaches and cattle culture.', 'Mate is a popular shared herbal drink.', 'It has one of South America’s smallest populations.'] },
  'Venezuela': { history: ['Venezuela declared independence from Spain in 1811.', 'Simón Bolívar was born in Caracas and helped lead regional independence struggles.', 'Venezuela was part of Gran Colombia until 1830.'], fun: ['Venezuela has the world’s highest uninterrupted waterfall, Angel Falls.', 'It has Caribbean coastlines, plains, mountains, and rainforest.', 'The country has very large petroleum reserves.'] },
  'Algeria': { history: ['Algeria was part of the Roman Empire and later major Islamic dynasties.', 'France conquered Algeria in 1830 and ruled it as a colony.', 'Algeria gained independence after a long war in 1962.'], fun: ['The Sahara covers most of Algeria.', 'Algeria is Africa’s largest country by area.', 'The ancient Roman site of Timgad is a UNESCO World Heritage Site.'] },
  'Angola': { history: ['Kingdoms including Kongo and Ndongo shaped pre-colonial Angola.', 'Portugal established a colonial presence from the 16th century.', 'Angola gained independence in 1975 after a long anti-colonial struggle.'], fun: ['Angola’s coastline faces the Atlantic Ocean.', 'The giant sable antelope is a national symbol.', 'Kalandula Falls is among Africa’s largest waterfalls.'] },
  'Botswana': { history: ['Tswana-speaking communities formed states in the region before colonial rule.', 'Britain administered the Bechuanaland Protectorate from the late 19th century.', 'Botswana became independent in 1966.'], fun: ['Botswana contains much of the Kalahari Desert.', 'The Okavango Delta is an inland delta rich in wildlife.', 'Diamonds have been central to Botswana’s modern economy.'] },
  'Ethiopia': { history: ['Ethiopia has a long history of statehood linked to the ancient kingdom of Aksum.', 'It was briefly occupied by Italy in the 1930s but was not permanently colonised.', 'Ethiopia became a federal republic after the fall of the Derg regime in 1991.'], fun: ['Ethiopia follows a calendar with 13 months.', 'Coffee’s origins are traditionally associated with Ethiopia.', 'The country has its own Ge’ez-derived writing system.'] },
  'Ghana': { history: ['The region included powerful states such as the Ashanti Empire.', 'Britain ruled the Gold Coast as a colony.', 'Ghana became the first sub-Saharan African colony to gain independence in 1957.'], fun: ['Ghana is one of the world’s leading cocoa producers.', 'Kente cloth is a globally recognised Ghanaian textile tradition.', 'Lake Volta is one of the world’s largest artificial lakes.'] },
  'Morocco': { history: ['Morocco was shaped by Amazigh kingdoms and Islamic dynasties including the Almoravids.', 'It became a French and Spanish protectorate in the early 20th century.', 'Morocco regained independence in 1956.'], fun: ['Morocco sits where the Atlantic Ocean meets the Mediterranean Sea.', 'The medina of Fez is one of the world’s largest car-free urban areas.', 'Moroccan cuisine is famous for tagines and couscous.'] },
  'Tanzania': { history: ['Swahili city-states linked the East African coast to Indian Ocean trade.', 'Tanganyika was governed by Germany and later Britain.', 'Tanganyika and Zanzibar united to form Tanzania in 1964.'], fun: ['Mount Kilimanjaro is Africa’s highest mountain.', 'The Serengeti hosts one of the world’s largest animal migrations.', 'Tanzania has more than 120 languages.'] },
  'Zimbabwe': { history: ['Great Zimbabwe was a major medieval stone-built city and trading centre.', 'Britain ruled the territory as Southern Rhodesia.', 'Zimbabwe became independent in 1980.'], fun: ['The country is named after Great Zimbabwe.', 'Victoria Falls lies on Zimbabwe’s border with Zambia.', 'Balancing rocks are a well-known Zimbabwean landscape feature.'] },
  'Iran': { history: ['Ancient Persia was home to the Achaemenid Empire, one of history’s largest empires.', 'Iran was long ruled by Persian dynasties including the Safavids and Qajars.', 'The 1979 revolution replaced the monarchy with an Islamic republic.'], fun: ['Iran has 24 UNESCO World Heritage Sites.', 'Persian poetry is central to Iranian culture.', 'The country spans deserts, mountains, and two major seas.'] },
  'Iraq': { history: ['Mesopotamia, between the Tigris and Euphrates, was home to early cities and writing.', 'Baghdad was the capital of the Abbasid Caliphate during an intellectual golden age.', 'Modern Iraq became independent from Britain in 1932.'], fun: ['The world’s earliest known writing developed in ancient Mesopotamia.', 'The marshes of southern Iraq are a unique wetland landscape.', 'Iraq contains ancient sites linked to Sumer, Akkad, Babylon, and Assyria.'] },
  'Israel': { history: ['The region contains sites sacred to Judaism, Christianity, and Islam.', 'The modern State of Israel was established in 1948.', 'Its history has been shaped by successive ancient and imperial powers.'], fun: ['Israel has coastlines on the Mediterranean, Red Sea, and Dead Sea.', 'The Dead Sea’s surface is one of Earth’s lowest land elevations.', 'Hebrew was revived as a widely spoken modern language.'] },
  'Jordan': { history: ['The Nabataean kingdom built Petra, a major caravan-trade city.', 'Jordan was part of the Ottoman Empire until World War I.', 'The Hashemite Kingdom of Jordan became independent in 1946.'], fun: ['Petra is carved into rose-coloured sandstone cliffs.', 'The Jordan River is important to several religious traditions.', 'Wadi Rum is a vast desert landscape used in many films.'] },
  'Lebanon': { history: ['Ancient Phoenician city-states on the coast were major Mediterranean traders.', 'Lebanon was under Ottoman rule for centuries.', 'It became independent from France in 1943.'], fun: ['The cedar is Lebanon’s national symbol.', 'Beirut is one of the Middle East’s oldest continually inhabited cities.', 'Lebanon has both Mediterranean beaches and snow-covered mountains.'] },
  'Oman': { history: ['Oman built a maritime empire that controlled trade routes in the Indian Ocean.', 'Its rulers expelled the Portuguese from Muscat in the 17th century.', 'Oman modernised rapidly after Sultan Qaboos came to power in 1970.'], fun: ['Oman has a long coastline on the Arabian Sea and Gulf of Oman.', 'Frankincense has been traded from Oman for thousands of years.', 'The country contains deserts, mountains, and green monsoon-fed areas.'] },
  'Saudi Arabia': { history: ['The Arabian Peninsula is the birthplace of Islam in the seventh century.', 'The modern kingdom was unified by Abdulaziz Ibn Saud in 1932.', 'Oil discovery transformed its economy in the 20th century.'], fun: ['Mecca and Medina are Islam’s holiest cities.', 'Saudi Arabia is the largest country on the Arabian Peninsula.', 'The Empty Quarter is one of the world’s largest sand deserts.'] },
  'United Arab Emirates': { history: ['The Emirates were known as the Trucial States under British protection.', 'Seven emirates formed the United Arab Emirates in 1971.', 'Oil wealth helped accelerate modern urban development.'], fun: ['The UAE is a federation of seven emirates.', 'Dubai’s Burj Khalifa is the world’s tallest building.', 'Abu Dhabi holds most of the country’s oil reserves.'] },
  'Armenia': { history: ['Armenia was the first state to adopt Christianity as its official religion, in the early fourth century.', 'It was divided between larger empires for centuries.', 'Armenia declared independence from the Soviet Union in 1991.'], fun: ['Armenia has a unique alphabet created in the fifth century.', 'Mount Ararat is a powerful national symbol.', 'Yerevan is one of the world’s oldest continually inhabited cities.'] },
  'Azerbaijan': { history: ['Azerbaijan lay on historic trade routes between Europe and Asia.', 'It was absorbed into the Russian Empire during the 19th century.', 'Azerbaijan declared independence from the Soviet Union in 1991.'], fun: ['Azerbaijan is called the Land of Fire because of natural gas flames.', 'Baku lies on the Caspian Sea.', 'Carpet weaving is an important cultural tradition.'] },
  'Georgia': { history: ['Georgia was an early Christian kingdom in the Caucasus.', 'It was divided between Persian, Ottoman, and Russian influence.', 'Georgia declared independence from the Soviet Union in 1991.'], fun: ['Georgia has an ancient winemaking tradition.', 'Its unique alphabet has three historic writing systems.', 'The Caucasus mountains shape much of its landscape.'] },
  'Kazakhstan': { history: ['Kazakh khanates emerged from the steppe in the 15th century.', 'Kazakhstan became part of the Russian Empire and later the Soviet Union.', 'It became independent in 1991.'], fun: ['Kazakhstan is the world’s largest landlocked country.', 'The Baikonur Cosmodrome launched the first human into space.', 'Its steppe is one of the world’s largest grassland regions.'] },
  'Kyrgyzstan': { history: ['Kyrgyz peoples have long lived across Central Asian mountain and steppe regions.', 'Kyrgyzstan became part of the Russian Empire and later the Soviet Union.', 'It became independent in 1991.'], fun: ['More than 90 percent of Kyrgyzstan is mountainous.', 'Lake Issyk-Kul is one of the world’s largest alpine lakes.', 'Traditional felt yurts remain an important cultural symbol.'] },
  'Tajikistan': { history: ['Tajik culture is closely connected to the Persian-speaking world.', 'The region was ruled by successive Persian, Arab, Mongol, and Russian powers.', 'Tajikistan became independent in 1991.'], fun: ['Tajikistan has some of Central Asia’s highest mountains.', 'The Pamir Highway crosses dramatic high-altitude landscapes.', 'Tajik is closely related to Persian.'] },
  'Turkmenistan': { history: ['Turkmen lands were crossed by branches of the Silk Road.', 'Turkmenistan was incorporated into the Russian Empire and later the Soviet Union.', 'It became independent in 1991.'], fun: ['The Karakum Desert covers much of the country.', 'The Darvaza gas crater is known as the “Door to Hell.”', 'Akhal-Teke horses are a celebrated national breed.'] },
  'Uzbekistan': { history: ['Cities such as Samarkand and Bukhara were major Silk Road centres.', 'The Timurid Empire was based in the region in the 14th and 15th centuries.', 'Uzbekistan became independent in 1991.'], fun: ['Samarkand’s Registan is one of Central Asia’s best-known architectural ensembles.', 'Uzbekistan is one of only two doubly landlocked countries.', 'Plov is a famous rice dish in Uzbek cuisine.'] },
  'Belarus': { history: ['Belarus was part of the Grand Duchy of Lithuania and later the Polish-Lithuanian Commonwealth.', 'It became part of the Russian Empire after the late-18th-century partitions of Poland.', 'Belarus declared independence as the Soviet Union dissolved in 1991.'], fun: ['Belarus is often called the land of lakes and forests.', 'Belovezhskaya Pushcha is home to European bison.', 'The red and green flag includes a traditional ornamental pattern.'] },
  'Bosnia': { history: ['Medieval Bosnia developed as an independent banate and kingdom.', 'Bosnia was ruled by the Ottoman Empire and later Austria-Hungary.', 'The 1992–95 war followed the breakup of Yugoslavia.'], fun: ['Sarajevo hosted the 1984 Winter Olympics.', 'The Stari Most bridge in Mostar is a celebrated symbol of the country.', 'Bosnia and Herzegovina has a short Adriatic coastline.'] },
  'Bulgaria': { history: ['The First Bulgarian Empire became a major medieval Balkan state.', 'Bulgaria was ruled by the Ottoman Empire for nearly five centuries.', 'It became a communist state after World War II and a democracy after 1989.'], fun: ['Bulgaria is famous for rose oil from the Valley of Roses.', 'Its Cyrillic alphabet is used by millions beyond Bulgaria.', 'Yogurt-making bacteria were first studied in Bulgarian yogurt.'] },
  'Croatia': { history: ['Croatia was linked to Hungary for centuries before Habsburg rule.', 'It became part of Yugoslavia after World War I.', 'Croatia declared independence in 1991.'], fun: ['Croatia has more than a thousand Adriatic islands.', 'The necktie is associated with Croatian soldiers and the word cravat.', 'Dubrovnik’s old city was used as a major filming location.'] },
  'Cyprus': { history: ['Cyprus was ruled by successive powers including Romans, Byzantines, Venetians, Ottomans, and Britain.', 'It became independent from Britain in 1960.', 'The island has been divided between Greek Cypriot and Turkish Cypriot administrations since 1974.'], fun: ['Cyprus is the third-largest island in the Mediterranean.', 'The island is associated with the ancient goddess Aphrodite.', 'Its national flag uniquely depicts the island’s outline.'] },
  'Luxembourg': { history: ['Luxembourg began as a medieval fortress county and later became a grand duchy.', 'It was occupied by Germany in both World Wars.', 'Luxembourg helped found European integration institutions after World War II.'], fun: ['Luxembourg is the world’s only remaining grand duchy.', 'It has three official administrative languages.', 'Public transport is free nationwide.'] },
  'Malta': { history: ['Malta was ruled by Phoenicians, Romans, Arabs, and the Knights of St John.', 'It became a British colony in 1814.', 'Malta gained independence in 1964 and became a republic in 1974.'], fun: ['Malta has some of the world’s oldest free-standing stone structures.', 'Maltese is a Semitic language written in the Latin alphabet.', 'The islands were awarded the George Cross for wartime resilience.'] },
  'Moldova': { history: ['Medieval Moldavia was a principality between larger regional powers.', 'Bessarabia became part of the Russian Empire in 1812.', 'Moldova declared independence from the Soviet Union in 1991.'], fun: ['Moldova is known for extensive underground wine cellars.', 'The country lies between Romania and Ukraine.', 'Its national language is Romanian.'] },
  'Montenegro': { history: ['Montenegro maintained periods of autonomy while much of the Balkans was under Ottoman rule.', 'It was an independent kingdom before joining Yugoslavia after World War I.', 'Montenegro restored independence by referendum in 2006.'], fun: ['Its name means “Black Mountain” in Venetian Italian.', 'Montenegro has dramatic Adriatic coast and high mountains in a small area.', 'Kotor is a UNESCO-listed fortified town.'] },
  'North Macedonia': { history: ['The region was part of ancient Macedon, the Roman Empire, and later Byzantine and Ottoman rule.', 'It became a republic within Yugoslavia after World War II.', 'It declared independence in 1991.'], fun: ['Lake Ohrid is one of Europe’s oldest and deepest lakes.', 'The country is landlocked in the Balkans.', 'Its capital Skopje sits on the Vardar River.'] },
  'Slovakia': { history: ['Slovak lands were part of Great Moravia and the Kingdom of Hungary.', 'They later belonged to Austria-Hungary.', 'Slovakia became independent after Czechoslovakia peacefully split in 1993.'], fun: ['Slovakia has thousands of caves, several open to visitors.', 'The High Tatras contain the country’s highest peaks.', 'Bratislava borders both Austria and Hungary.'] },
  'Slovenia': { history: ['Slovenian lands were long associated with the Habsburg monarchy.', 'Slovenia became part of Yugoslavia after World War I.', 'It declared independence in 1991 after a brief conflict.'], fun: ['More than half of Slovenia is forested.', 'Lake Bled has an island church and medieval castle.', 'The country has a small but diverse Adriatic coastline.'] },
  'Albania': { history: ['Illyrian lands were incorporated into the Roman Empire.', 'Albania declared independence from the Ottoman Empire in 1912.', 'Communist rule ended in the early 1990s.'], fun: ['Albania’s coast faces both the Adriatic and Ionian seas.', 'The Albanian language forms its own branch of Indo-European.', 'Its national flag features a double-headed eagle.'] },
  'Czechia': { history: ['Bohemia was an important kingdom within the Holy Roman Empire.', 'Czechoslovakia formed in 1918 after Austria-Hungary collapsed.', 'The Velvet Revolution ended communist rule in 1989.'], fun: ['Prague’s astronomical clock dates from the early 15th century.', 'Czechia has one of the highest densities of castles in Europe.', 'Pilsner beer originated in the city of Plzeň.'] },
  'Denmark': { history: ['Viking-age Denmark was a powerful Scandinavian kingdom.', 'Denmark ruled Norway in a union for centuries.', 'It was occupied by Nazi Germany during World War II.'], fun: ['Denmark is connected to Sweden by the Øresund Bridge.', 'LEGO was founded in Denmark.', 'The Danish flag is among the world’s oldest continuously used national flags.'] },
  'Estonia': { history: ['Estonia was ruled at different times by Danish, Swedish, and Russian powers.', 'It declared independence in 1918.', 'Estonia restored independence as the Soviet Union collapsed in 1991.'], fun: ['Estonia has more than 2,000 islands and islets.', 'It is known for early nationwide digital public services.', 'Nearly half of Estonia is forest.'] },
  'Finland': { history: ['Finland was part of Sweden for centuries.', 'It became a Russian grand duchy in 1809.', 'Finland declared independence in 1917.'], fun: ['Finland has around 188,000 lakes.', 'Saunas are central to Finnish culture.', 'The northern lights are regularly visible in Lapland.'] },
  'Iceland': { history: ['Norse settlers established the Alþingi around 930.', 'Iceland was ruled by Norway and later Denmark.', 'It became a republic in 1944.'], fun: ['Iceland sits on the Mid-Atlantic Ridge.', 'It has no native mosquitoes.', 'Most of its electricity comes from renewable sources.'] },
  'Ireland': { history: ['Ireland was incorporated into the United Kingdom in 1801.', 'Most of Ireland gained independence after the Irish War of Independence.', 'The Republic of Ireland was declared in 1949.'], fun: ['Ireland is known as the Emerald Isle for its green landscapes.', 'The harp is Ireland’s national emblem.', 'Halloween has roots in the Irish festival of Samhain.'] },
  'Latvia': { history: ['Latvia was shaped by German, Swedish, Polish-Lithuanian, and Russian rule.', 'It declared independence in 1918.', 'Latvia restored independence in 1991.'], fun: ['Latvia is one of Europe’s greenest countries by forest cover.', 'Riga is famous for Art Nouveau architecture.', 'The Latvian flag is among Europe’s oldest documented flags.'] },
  'Lithuania': { history: ['The Grand Duchy of Lithuania was once one of Europe’s largest states.', 'Lithuania joined Poland in a long-lasting commonwealth.', 'It was the first Soviet republic to declare independence in 1990.'], fun: ['Lithuanian is one of the oldest living Indo-European languages.', 'The Hill of Crosses is a renowned pilgrimage site.', 'Lithuania has a Baltic Sea coastline.'] },
  'Romania': { history: ['The Roman Empire conquered Dacia in the second century CE.', 'Wallachia and Moldavia united in 1859, forming modern Romania.', 'Romania’s communist regime fell in 1989.'], fun: ['The Danube Delta is one of Europe’s largest wetlands.', 'Romania has Europe’s largest brown-bear population outside Russia.', 'The Palace of Parliament in Bucharest is one of the world’s largest buildings.'] },
  'Serbia': { history: ['Medieval Serbia became an empire under Stefan Dušan in the 14th century.', 'Serbia was ruled by the Ottoman Empire for centuries.', 'Serbia became part of Yugoslavia after World War I.'], fun: ['Belgrade stands where the Danube meets the Sava.', 'Serbia is associated with inventor Nikola Tesla’s birthplace.', 'The Serbian alphabet is used alongside Latin script.'] },
  'Ukraine': { history: ['Kyiv was a major centre of the medieval state of Kyivan Rus.', 'Much of Ukraine was ruled by the Polish-Lithuanian Commonwealth and Russian Empire.', 'Ukraine declared independence from the Soviet Union in 1991.'], fun: ['Ukraine is one of the world’s leading sunflower-oil producers.', 'Kyiv’s Saint Sophia Cathedral is a UNESCO World Heritage Site.', 'The country has extensive fertile black-earth soils.'] },
  'Australia': {
    history: ['Aboriginal and Torres Strait Islander peoples have cared for the continent for tens of thousands of years, making their cultures among the world’s oldest continuing cultures.', 'Six self-governing British colonies federated on 1 January 1901 to form the Commonwealth of Australia.', 'The 1967 referendum enabled the federal government to make laws relating to Aboriginal and Torres Strait Islander peoples and include them in the census.'],
    fun: ['Australia is the only country that is also an entire continent.', 'The Great Barrier Reef is the world’s largest coral-reef system and can be seen from space under suitable conditions.', 'Australia has more than 10,000 beaches—enough to visit a different one every day for more than 27 years.']
  },
  'Brazil': {
    history: ['Portugal claimed the area of present-day Brazil in 1500, beginning more than three centuries of colonial rule.', 'Brazil declared independence from Portugal in 1822 and initially became an empire.', 'The country became a republic in 1889 after the monarchy was overthrown.'],
    fun: ['Brazil contains most of the Amazon rainforest, the largest tropical rainforest on Earth.', 'The Amazon River basin holds the largest volume of flowing water of any river system.', 'Brazil is the only Portuguese-speaking country in the Americas.']
  },
  'Canada': {
    history: ['First Nations, Inuit, and Métis peoples have diverse histories and cultures that long predate European settlement.', 'Canada was created by Confederation in 1867, initially uniting four provinces within the British Empire.', 'The Constitution Act of 1982 brought Canada’s constitution fully under Canadian control and included the Charter of Rights and Freedoms.'],
    fun: ['Canada has the world’s longest coastline.', 'It has more lakes than any other country and contains a large share of the world’s freshwater lakes.', 'Canada spans six primary time zones.']
  },
  'China': {
    history: ['The Qin dynasty first unified much of China in 221 BCE, establishing a model of centralized imperial rule.', 'The last imperial dynasty, the Qing, fell in 1911, leading to the Republic of China.', 'The People’s Republic of China was established in 1949; market-oriented reforms began in 1978.'],
    fun: ['China is one of the world’s two most populous countries.', 'The Great Wall is a network of fortifications built and rebuilt over many centuries, not one continuous wall.', 'Giant pandas are native to China’s mountain forests.']
  },
  'Egypt': {
    history: ['Ancient Egyptian civilization developed along the Nile, whose annual flooding supported agriculture for millennia.', 'Modern Egypt became formally independent from British protection in 1922, although British influence continued for decades.', 'The 1952 revolution ended the monarchy and led to the republic declared in 1953.'],
    fun: ['The pyramids at Giza are the only surviving wonder of the ancient world.', 'The Suez Canal links the Mediterranean Sea and the Red Sea, creating a vital shipping route between Europe and Asia.', 'Most Egyptians live near the Nile even though much of the country is desert.']
  },
  'France': {
    history: ['The French Revolution began in 1789 and transformed France from an absolute monarchy into a republic.', 'Napoleon Bonaparte became emperor in 1804 and his conquests reshaped much of Europe.', 'France was a founding member of the European Coal and Steel Community, a predecessor of today’s European Union.'],
    fun: ['France is the most visited country in the world by international tourist arrivals.', 'The Louvre in Paris is the world’s most visited art museum.', 'France has 12 time zones when its overseas territories are included.']
  },
  'Germany': {
    history: ['A unified German Empire was proclaimed in 1871 after Prussia defeated France.', 'After World War II, Germany was divided into West Germany and East Germany until reunification in 1990.', 'Germany helped found the European Coal and Steel Community, an early step toward European integration.'],
    fun: ['Germany has more than 1,500 kinds of sausage traditionally associated with its regional cuisines.', 'The modern Christmas-tree tradition became widely popular from German-speaking lands.', 'The Autobahn network includes some sections without a general federal speed limit.']
  },
  'India': {
    history: ['The Indus Valley Civilization was one of the world’s earliest urban civilizations, flourishing more than 4,000 years ago.', 'India gained independence from British rule in 1947 after a long movement that included mass nonviolent resistance.', 'Its constitution took effect in 1950, creating a sovereign democratic republic.'],
    fun: ['India is the world’s most populous country.', 'It has more than 20 constitutionally recognised scheduled languages.', 'The Indian Railways network is among the largest railway systems in the world.']
  },
  'Indonesia': {
    history: ['The archipelago was home to influential maritime states, including Srivijaya and Majapahit, before European colonization.', 'Indonesia declared independence from the Netherlands in 1945; Dutch recognition followed in 1949.', 'The country’s national motto, Bhinneka Tunggal Ika, means “Unity in Diversity.”'],
    fun: ['Indonesia is the world’s largest archipelagic country, with thousands of islands.', 'Komodo dragons, the largest living lizards, are native to several Indonesian islands.', 'Indonesia lies on the Pacific Ring of Fire and has more active volcanoes than any other country.']
  },
  'Japan': {
    history: ['Japan’s imperial institution is the world’s oldest continuing hereditary monarchy.', 'The Meiji Restoration of 1868 rapidly modernised Japan and ended the Tokugawa shogunate.', 'After World War II, Japan adopted a constitution in 1947 that renounced war as a sovereign right.'],
    fun: ['Japan has one of the world’s fastest and most punctual high-speed rail networks.', 'More than two-thirds of Japan is mountainous.', 'Japan has over 6,000 islands, though four main islands hold most of its population.']
  },
  'Kenya': {
    history: ['Kenya’s coast was part of Indian Ocean trading networks for centuries before British colonial rule.', 'Kenya gained independence from Britain in 1963 and became a republic in 1964.', 'The Mau Mau uprising was a major anti-colonial movement during the 1950s.'],
    fun: ['The Great Rift Valley runs through Kenya and has helped shape its landscapes and lakes.', 'Kenya is famous for long-distance runners, especially from high-altitude regions such as the Rift Valley.', 'Nairobi National Park sits beside the capital city, with wildlife visible against the city skyline.']
  },
  'Mexico': {
    history: ['Mesoamerican civilizations including the Maya and Aztec built major cities and complex societies before Spanish conquest.', 'Mexico won independence from Spain in 1821.', 'The Mexican Revolution began in 1910 and led to the Constitution of 1917.'],
    fun: ['Mexico is home to a remarkable variety of ecosystems, from deserts to tropical forests.', 'The ancient city of Chichen Itza contains El Castillo, one of the best-known Maya monuments.', 'Chocolate’s early history is closely connected to Mesoamerica, where cacao was prepared as a drink.']
  },
  'New Zealand': {
    history: ['Māori were the first people to settle Aotearoa New Zealand, arriving from Polynesia centuries before Europeans.', 'The Treaty of Waitangi was signed in 1840 between many Māori leaders and the British Crown, though its English and Māori texts differ.', 'New Zealand became the first self-governing country to grant women the vote in national elections, in 1893.'],
    fun: ['New Zealand was one of the last major landmasses settled by humans.', 'There are no native land snakes in New Zealand.', 'The country’s national symbol, the kiwi, is a flightless bird with nostrils at the end of its long beak.']
  },
  'Nigeria': {
    history: ['The area now called Nigeria included major pre-colonial states such as the Hausa city-states, the Oyo Empire, and the Benin Kingdom.', 'Britain combined the Northern and Southern Nigeria protectorates in 1914.', 'Nigeria gained independence in 1960 and became a republic in 1963.'],
    fun: ['Nigeria is Africa’s most populous country.', 'Nollywood, Nigeria’s film industry, is one of the world’s largest by number of films produced.', 'More than 500 languages are spoken in Nigeria.']
  },
  'Norway': {
    history: ['Vikings from Norway were part of the wider Norse seafaring world from roughly the eighth to eleventh centuries.', 'Norway entered a union with Sweden in 1814 and peacefully dissolved it in 1905.', 'Norway remained neutral in World War I but was occupied by Nazi Germany during World War II.'],
    fun: ['Norway’s coastline is deeply indented by fjords carved by glaciers.', 'The midnight sun can be seen in northern Norway during part of the summer.', 'The Nobel Peace Prize is awarded in Oslo, while the other Nobel Prizes are awarded in Stockholm.']
  },
  'South Africa': {
    history: ['South Africa has a deep human history, including some of the world’s oldest evidence of early human ancestors.', 'Apartheid, a system of racial segregation, was formally instituted in 1948 and dismantled in the early 1990s.', 'In 1994, South Africa held its first democratic election open to citizens of all races, making Nelson Mandela president.'],
    fun: ['South Africa has three capital cities: Pretoria, Cape Town, and Bloemfontein.', 'It is one of only a few countries with a floral kingdom entirely within its borders—the Cape Floristic Region.', 'The country has 11 official languages.']
  },
  'South Korea': {
    history: ['The Korean Peninsula was divided after World War II, with separate states established in the north and south in 1948.', 'The Korean War began in 1950 and ended with an armistice in 1953, not a peace treaty.', 'South Korea transitioned from military rule to a democratic system during the late 1980s.'],
    fun: ['Hangul, the Korean writing system, was created in the 15th century and is designed around the shapes made by the mouth and tongue.', 'South Korea has some of the world’s fastest average internet connections.', 'Jeju Island is home to a volcanic landscape and a distinctive local culture.']
  },
  'Spain': {
    history: ['Spain was shaped by Roman rule and by several centuries of Muslim-ruled Al-Andalus on much of the peninsula.', 'The union of the crowns of Castile and Aragon in the late 15th century helped form modern Spain.', 'After the death of dictator Francisco Franco in 1975, Spain transitioned to a parliamentary democracy.'],
    fun: ['Spain has one of the world’s largest numbers of UNESCO World Heritage Sites.', 'The running of the bulls in Pamplona is part of the annual San Fermín festival.', 'Spanish is one of the world’s most widely spoken languages.']
  },
  'Thailand': {
    history: ['Thailand, formerly known as Siam, is the only Southeast Asian country never formally colonised by a European power.', 'The absolute monarchy ended in 1932, when a constitutional monarchy was established.', 'Thailand’s modern capital, Bangkok, became the seat of government in the late 18th century.'],
    fun: ['Thailand is home to the world’s largest solid-gold Buddha image, housed in Bangkok.', 'Its traditional New Year festival, Songkran, is celebrated with water splashing.', 'Thailand has hundreds of islands in both the Andaman Sea and the Gulf of Thailand.']
  },
  'United Kingdom': {
    history: ['The Acts of Union of 1707 joined England and Scotland to create Great Britain; Ireland joined in 1801, forming the United Kingdom.', 'The Industrial Revolution began in Britain in the late 18th century and transformed manufacturing, transport, and urban life.', 'The British Empire once governed territories across much of the world, with decolonisation accelerating after World War II.'],
    fun: ['The United Kingdom contains four constituent countries: England, Scotland, Wales, and Northern Ireland.', 'London’s Underground was the world’s first underground railway, opening in 1863.', 'The UK has no single written constitutional document; its constitution is formed from laws, conventions, and court judgments.']
  },
  'Austria': {
    history: ['The Habsburg monarchy made Vienna a major European political and cultural centre for centuries.', 'Austria-Hungary was created in 1867 and dissolved after World War I.', 'Austria regained sovereignty in 1955 and adopted permanent neutrality.'],
    fun: ['Vienna is famous for coffeehouse culture.', 'Austria is the birthplace of composers including Mozart and Schubert.', 'About two-thirds of Austria is mountainous.']
  },
  'Belgium': {
    history: ['Belgium became independent from the Netherlands in 1830.', 'German armies invaded Belgium in both World Wars.', 'Belgium was a founding member of the European Coal and Steel Community.'],
    fun: ['Belgium has three official languages: Dutch, French, and German.', 'Belgian chocolatiers are renowned worldwide.', 'Brussels hosts major EU and NATO institutions.']
  },
  'Greece': {
    history: ['Ancient Greek city-states developed influential ideas in democracy, philosophy, and theatre.', 'Greece was part of the Byzantine and later Ottoman empires.', 'Modern Greece won independence from Ottoman rule in the 1820s.'],
    fun: ['Greece has thousands of islands, though only a fraction are inhabited.', 'The Olympic Games began at Olympia in ancient Greece.', 'Greek has been written for more than 3,000 years.']
  },
  'Hungary': {
    history: ['The Kingdom of Hungary was founded around 1000 under Stephen I.', 'Hungary became one half of Austria-Hungary in 1867.', 'The 1956 Hungarian Revolution challenged Soviet rule.'],
    fun: ['Hungary’s capital, Budapest, is divided by the Danube.', 'Rubik’s Cube was invented by Hungarian Ernő Rubik.', 'Hungarian belongs to the Uralic language family, unlike most neighbouring languages.']
  },
  'Italy': {
    history: ['Ancient Rome grew from a city-state into an empire spanning much of Europe and the Mediterranean.', 'Italy unified as a modern kingdom in 1861.', 'Italy became a republic after a 1946 referendum ended the monarchy.'],
    fun: ['Italy contains two independent states within its borders: Vatican City and San Marino.', 'The Leaning Tower of Pisa has leaned since its construction.', 'Italy has more UNESCO World Heritage Sites than any other country.']
  },
  'Netherlands': {
    history: ['The Dutch Republic became independent from Spanish rule in the late 16th century.', 'The Netherlands built a global trading empire during its 17th-century Golden Age.', 'The country was occupied by Nazi Germany during World War II.'],
    fun: ['Much of the Netherlands lies at or below sea level.', 'The Dutch have used windmills and pumping stations to reclaim land from water.', 'The Netherlands is one of the world’s leading flower exporters.']
  },
  'Poland': {
    history: ['Poland was once part of the large Polish-Lithuanian Commonwealth.', 'It was partitioned by neighbouring powers in the late 18th century and disappeared from the map for 123 years.', 'Poland helped trigger the end of communist rule in Eastern Europe through the Solidarity movement.'],
    fun: ['Poland is home to Europe’s largest population of wild bison.', 'Marie Curie was born in Warsaw.', 'Pierogi are a well-known Polish dumpling.']
  },
  'Portugal': {
    history: ['Portugal became an independent kingdom in the 12th century.', 'Portuguese explorers built one of the earliest global maritime empires.', 'Portugal’s 1974 Carnation Revolution ended an authoritarian dictatorship.'],
    fun: ['Portugal is Europe’s westernmost mainland country.', 'Portuguese is spoken across several continents.', 'The country is famous for azulejo painted tiles.']
  },
  'Sweden': {
    history: ['Sweden was a major Baltic power during the 17th century.', 'It entered a union with Norway in 1814, which ended peacefully in 1905.', 'Sweden has avoided direct involvement in war since 1814.'],
    fun: ['The Nobel Prizes are awarded in Stockholm, except the Peace Prize in Oslo.', 'Sweden’s right of public access allows people to roam much open countryside responsibly.', 'ABBA is one of Sweden’s best-known cultural exports.']
  },
  'Switzerland': {
    history: ['The Swiss Confederation developed from alliances among Alpine communities in the late Middle Ages.', 'Switzerland became a federal state in 1848.', 'Its long-standing neutrality was internationally recognised in 1815.'],
    fun: ['Switzerland has four national languages: German, French, Italian, and Romansh.', 'The country has more than 1,500 lakes.', 'Swiss direct democracy includes frequent national referendums.']
  },
  'United States': {
    history: ['The United States declared independence from Britain in 1776 and secured it after the American Revolutionary War.', 'Its Constitution was adopted in 1787 and established a federal system with separate executive, legislative, and judicial branches.', 'The Civil War of 1861–65 ended with the defeat of the Confederacy and the abolition of slavery.'],
    fun: ['The United States has 63 national parks, ranging from Arctic Alaska to tropical Florida.', 'It spans multiple climate zones, from tropical to Arctic.', 'The Library of Congress is the largest library in the world.']
  }
};

const majorHistoricalEmpires = {
  'Sao Tome and Principe':'Portuguese Empire',
  'Sint Maarten (Dutch part)':'Dutch Empire; French colonial empire',
  'Turks and Caicos Islands':'Lucayan societies; British Empire',
  'British Virgin Islands':'Indigenous Caribbean societies; British Empire',
  'Virgin Islands (U.S.)':'Danish Empire; United States territory',
  'Bermuda':'British Empire',
  'Cayman Islands':'Spanish Empire claim; British Empire',
  'Faroe Islands':'Norwegian Kingdom; Danish Empire',
  'Greenland':'Norse settlements; Danish Empire',
  'Isle of Man':'Norse Kingdom of the Isles; English Crown',
  'St. Martin (French part)':'French colonial empire; Dutch colonial empire',
  'Northern Mariana Islands':'Spanish Empire; German colonial empire; Japanese Empire; United States trusteeship',
  'New Caledonia':'Kanak chiefdoms; French colonial empire',
  'Puerto Rico (US)':'Taíno chiefdoms; Spanish Empire; United States territory',
  'French Polynesia':'Polynesian chiefdoms; French colonial empire',
  'Kosovo':'Roman Empire; Byzantine Empire; Ottoman Empire; Yugoslavia',
  'Kuwait':'Arab Caliphates; Ottoman Empire influence; British protectorate',
  'Russia':'Kievan Rus; Mongol Empire; Russian Empire; Soviet Union',
  'Turkey':'Hittite Empire; Roman Empire; Byzantine Empire; Ottoman Empire',
  'Vietnam':'Chinese empires; Đại Việt; French colonial empire',
  'American Samoa':'Samoan chiefdoms; United States territory',
  'Aruba':'Spanish Empire; Dutch Empire',
  'Curacao':'Spanish Empire; Dutch Empire',
  'Guam':'Spanish Empire; United States territory; Japanese Empire occupation',
  'Hong Kong':'Qing Empire; British Empire; China',
  'Dominica':'Kalinago societies; French colonial empire; British Empire',
  'Kiribati':'Gilbertese chiefdoms; British Empire',
  'Marshall Islands':'Marshallese chiefdoms; Japanese Empire; United States trusteeship',
  'Micronesia':'Spanish Empire; German colonial empire; Japanese Empire; United States trusteeship',
  'Monaco':'Genoese Republic; Grimaldi dynasty; French protectorate influence',
  'Nauru':'German colonial empire; Japanese Empire; Australian administration',
  'Palau':'Spanish Empire; German colonial empire; Japanese Empire; United States trusteeship',
  'Papua New Guinea':'German colonial empire; British Empire; Australian administration',
  'San Marino':'Roman Empire legacy; independent republic',
  'Tuvalu':'Polynesian chiefdoms; British Empire',
  'Andorra':'Roman Empire; Carolingian Empire; Holy Roman Empire influence',
  'Bahrain':'Dilmun civilisation; Achaemenid Persian Empire; Arab Caliphates; British protectorate',
  'Brunei Darussalam':'Bruneian Empire; British Empire protectorate',
  'Central African Republic':'Kanem-Bornu influence; French colonial empire',
  'Liechtenstein':'Holy Roman Empire; Austrian Empire influence',
  'North Korea':'Goguryeo Kingdom; Korean Empire; Japanese Empire; Soviet influence',
  'Qatar':'Arab Caliphates; Ottoman Empire; British protectorate',
  'Syria':'Assyrian Empire; Achaemenid Persian Empire; Roman Empire; Byzantine Empire; Ottoman Empire; French mandate',
  'Taiwan':'Qing Empire; Japanese Empire; Republic of China',
  'Yemen':'Sabaean Kingdom; Himyarite Kingdom; Ottoman Empire; British Empire (south)',
  'Antigua and Barbuda':'British Empire; French colonial influence',
  'The Bahamas':'Lucayan societies; British Empire',
  'Barbados':'British Empire',
  'Grenada':'French colonial empire; British Empire',
  'Jamaica':'Spanish Empire; British Empire',
  'St. Kitts and Nevis':'French colonial empire; British Empire',
  'St. Lucia':'French colonial empire; British Empire',
  'St. Vincent and the Grenadines':'French colonial empire; British Empire',
  'Suriname':'Dutch Empire',
  'Trinidad and Tobago':'Spanish Empire; British Empire',
  'Pakistan':'Maurya Empire; Gupta Empire; Delhi Sultanate; Mughal Empire; British Empire',
  'Philippines':'Bruneian Empire influence; Spanish Empire; United States colonial empire; Japanese Empire occupation',
  'Singapore':'Srivijaya Empire influence; Malacca Sultanate; British Empire; Japanese Empire occupation',
  'Sri Lanka':'Anuradhapura Kingdom; Chola Empire; Portuguese Empire; Dutch Empire; British Empire',
  'Timor-Leste':'Portuguese Empire; Japanese Empire occupation; Indonesian occupation',
  'Fiji':'Fijian kingdoms; British Empire',
  'Samoa':'Samoan chiefdoms; German colonial empire; New Zealand administration',
  'Solomon Islands':'Melanesian chiefdoms; British Empire',
  'Tonga':'Tongan Empire; British protected state',
  'Vanuatu':'Melanesian chiefdoms; British and French condominium',
  'Burundi':'Kingdom of Burundi; German colonial empire; Belgian colonial empire',
  'Cabo Verde':'Portuguese Empire',
  'Comoros':'Swahili sultanates; French colonial empire',
  'Equatorial Guinea':'Spanish Empire',
  'Guinea-Bissau':'Mali Empire influence; Portuguese Empire',
  'Mauritius':'Dutch Empire; French colonial empire; British Empire',
  'Seychelles':'French colonial empire; British Empire',
  'South Sudan':'Turco-Egyptian rule; British Empire administration; Sudan',
  'Tunisia':'Carthaginian Empire; Roman Empire; Byzantine Empire; Ottoman Empire; French protectorate',
  'Zambia':'Luba Empire influence; British Empire protectorate',
  'Cote d\'Ivoire':'Mali Empire influence; French colonial empire',
  'Djibouti':'Aksumite Empire influence; Ottoman Empire influence; French colonial empire',
  'Eritrea':'Aksumite Empire; Ottoman Empire; Italian colonial empire',
  'Eswatini':'Swazi Kingdom; British Empire protectorate',
  'Gambia, The':'Mali Empire influence; Songhai Empire influence; British Empire',
  'Lesotho':'Basotho Kingdom; British Empire protectorate',
  'Liberia':'Americo-Liberian republic; no formal colonial empire',
  'Libya':'Roman Empire; Byzantine Empire; Ottoman Empire; Italian colonial empire',
  'Sierra Leone':'British Empire',
  'Togo':'German colonial empire; French colonial empire',
  'Mali':'Ghana Empire; Mali Empire; Songhai Empire; French colonial empire',
  'Mauritania':'Ghana Empire influence; Almoravid Empire; French colonial empire',
  'Mozambique':'Swahili city-states; Portuguese Empire',
  'Namibia':'German colonial empire; South African administration',
  'Niger':'Mali Empire; Songhai Empire; Kanem-Bornu Empire; French colonial empire',
  'Rwanda':'Kingdom of Rwanda; German colonial empire; Belgian colonial empire',
  'Senegal':'Mali Empire; Jolof Empire; French colonial empire',
  'Somalia':'Ajuran Sultanate; Omani Empire influence; British and Italian colonial empires',
  'Sudan':'Kingdom of Kush; Ottoman Empire influence; Mahdist State; British Empire administration',
  'Uganda':'Buganda Kingdom; British Empire protectorate',
  'Benin':'Kingdom of Dahomey; Oyo Empire influence; French colonial empire',
  'Burkina Faso':'Mossi kingdoms; Mali Empire influence; French colonial empire',
  'Cameroon':'German colonial empire; French colonial empire; British Empire mandate',
  'Chad':'Kanem-Bornu Empire; Wadai Empire; French colonial empire',
  'Democratic Republic of the Congo':'Kingdom of Kongo; Luba Empire; Belgian colonial empire',
  'Republic of the Congo':'Kingdom of Kongo; French colonial empire',
  'Gabon':'French colonial empire',
  'Guinea':'Mali Empire; Songhai Empire; French colonial empire',
  'Madagascar':'Merina Kingdom; French colonial empire',
  'Malawi':'Maravi Empire; British Empire protectorate',
  'Afghanistan':'Achaemenid Persian Empire; Macedonian Empire; Kushan Empire; Mongol Empire; British Empire influence',
  'Bangladesh':'Maurya Empire; Gupta Empire; Mughal Empire; British Empire; Pakistan',
  'Bhutan':'Tibetan Empire influence; Bhutanese Kingdom; British Empire influence',
  'Cambodia':'Khmer Empire; French colonial empire',
  'Laos':'Lan Xang Kingdom; French colonial empire',
  'Malaysia':'Malacca Sultanate; Portuguese Empire; Dutch Empire; British Empire',
  'Maldives':'Maldivian Sultanate; Portuguese Empire influence; British protectorate',
  'Mongolia':'Mongol Empire; Yuan dynasty; Qing Empire; Soviet influence',
  'Myanmar':'Pagan Kingdom; Taungoo Empire; Konbaung Dynasty; British Empire',
  'Nepal':'Malla kingdoms; Kingdom of Nepal; British Empire influence',
  'Belize':'Maya city-states; Spanish Empire claim; British Empire',
  'Costa Rica':'Spanish Empire; Federal Republic of Central America',
  'Cuba':'Spanish Empire; United States occupation',
  'Dominican Republic':'Taíno chiefdoms; Spanish Empire; Haitian rule',
  'El Salvador':'Maya civilisation; Spanish Empire; Federal Republic of Central America',
  'Guatemala':'Maya city-states; Spanish Empire; Federal Republic of Central America',
  'Haiti':'Taíno chiefdoms; Spanish Empire; French colonial empire',
  'Honduras':'Maya city-states; Spanish Empire; Federal Republic of Central America',
  'Nicaragua':'Spanish Empire; Federal Republic of Central America',
  'Panama':'Spanish Empire; Gran Colombia; United States Canal Zone',
  'Argentina':'Inca Empire (northwest); Spanish Empire; Viceroyalty of the Río de la Plata',
  'Bolivia':'Tiwanaku state; Inca Empire; Spanish Empire',
  'Chile':'Inca Empire (north); Spanish Empire',
  'Colombia':'Muisca confederation; Spanish Empire; Gran Colombia',
  'Ecuador':'Inca Empire; Spanish Empire; Gran Colombia',
  'Guyana':'Dutch colonial empire; British Empire',
  'Paraguay':'Guaraní societies; Spanish Empire; Jesuit missions',
  'Peru':'Wari Empire; Inca Empire; Spanish Empire',
  'Uruguay':'Spanish Empire; Portuguese Empire; Brazilian Empire',
  'Venezuela':'Spanish Empire; Gran Colombia',
  'Algeria':'Roman Empire; Byzantine Empire; Umayyad Caliphate; Ottoman Empire; French colonial empire',
  'Angola':'Kingdom of Kongo; Portuguese Empire',
  'Botswana':'Tswana states; British Empire protectorate',
  'Ethiopia':'Aksumite Empire; Ethiopian Empire; Italian Empire occupation',
  'Ghana':'Ghana Empire influence; Ashanti Empire; British Empire',
  'Morocco':'Roman Empire (north); Almoravid Empire; Almohad Empire; French and Spanish protectorates',
  'Tanzania':'Omani Empire; German colonial empire; British Empire mandate',
  'Zimbabwe':'Kingdom of Zimbabwe; British Empire',
  'Iran':'Achaemenid Persian Empire; Parthian Empire; Sasanian Empire; Arab Caliphates; Safavid Empire',
  'Iraq':'Akkadian Empire; Assyrian Empire; Babylonian Empire; Achaemenid Persian Empire; Abbasid Caliphate; Ottoman Empire',
  'Israel':'Assyrian Empire; Babylonian Empire; Achaemenid Persian Empire; Roman Empire; Byzantine Empire; Ottoman Empire',
  'Jordan':'Nabataean Kingdom; Roman Empire; Byzantine Empire; Ottoman Empire; British Empire mandate',
  'Lebanon':'Assyrian Empire; Achaemenid Persian Empire; Roman Empire; Byzantine Empire; Ottoman Empire; French mandate',
  'Oman':'Omani Empire; Portuguese Empire (coastal forts); British Empire influence',
  'Saudi Arabia':'Rashidun Caliphate; Umayyad Caliphate; Abbasid Caliphate; Ottoman Empire (parts)',
  'United Arab Emirates':'Achaemenid Persian Empire influence; Omani Empire influence; British protectorate system',
  'Armenia':'Achaemenid Persian Empire; Roman Empire; Byzantine Empire; Ottoman Empire; Russian Empire; Soviet Union',
  'Azerbaijan':'Achaemenid Persian Empire; Sasanian Empire; Russian Empire; Soviet Union',
  'Georgia':'Roman Empire; Byzantine Empire; Persian empires; Ottoman Empire; Russian Empire; Soviet Union',
  'Kazakhstan':'Mongol Empire; Russian Empire; Soviet Union',
  'Kyrgyzstan':'Mongol Empire; Russian Empire; Soviet Union',
  'Tajikistan':'Achaemenid Persian Empire; Arab Caliphates; Mongol Empire; Russian Empire; Soviet Union',
  'Turkmenistan':'Achaemenid Persian Empire; Arab Caliphates; Mongol Empire; Russian Empire; Soviet Union',
  'Uzbekistan':'Achaemenid Persian Empire; Arab Caliphates; Mongol Empire; Timurid Empire; Russian Empire; Soviet Union',
  'Belarus':'Grand Duchy of Lithuania; Polish-Lithuanian Commonwealth; Russian Empire; Soviet Union',
  'Bosnia':'Roman Empire; Byzantine Empire; Ottoman Empire; Austria-Hungary',
  'Bulgaria':'Roman Empire; Byzantine Empire; First and Second Bulgarian Empires; Ottoman Empire',
  'Croatia':'Roman Empire; Habsburg monarchy; Austria-Hungary',
  'Cyprus':'Roman Empire; Byzantine Empire; Venetian Empire; Ottoman Empire; British Empire',
  'Luxembourg':'Holy Roman Empire; Burgundian Netherlands; Habsburg monarchy',
  'Malta':'Roman Empire; Byzantine Empire; Arab Caliphates; British Empire',
  'Moldova':'Ottoman Empire; Russian Empire; Soviet Union',
  'Montenegro':'Roman Empire; Byzantine Empire; Ottoman Empire; Austria-Hungary',
  'North Macedonia':'Roman Empire; Byzantine Empire; Ottoman Empire; Yugoslavia',
  'Slovakia':'Great Moravia; Kingdom of Hungary; Habsburg monarchy; Austria-Hungary',
  'Slovenia':'Roman Empire; Holy Roman Empire; Habsburg monarchy; Austria-Hungary',
  'Albania':'Roman Empire; Byzantine Empire; Ottoman Empire',
  'Czechia':'Great Moravia; Holy Roman Empire; Habsburg monarchy; Austria-Hungary',
  'Denmark':'Danish Empire; Kalmar Union',
  'Estonia':'Danish Empire; Swedish Empire; Russian Empire; Soviet Union',
  'Finland':'Swedish Empire; Russian Empire',
  'Iceland':'Norwegian kingdom; Danish Empire',
  'Ireland':'Roman Empire never ruled Ireland; British Empire',
  'Latvia':'Swedish Empire; Russian Empire; Soviet Union',
  'Lithuania':'Grand Duchy of Lithuania; Polish-Lithuanian Commonwealth; Russian Empire; Soviet Union',
  'Romania':'Roman Empire; Ottoman Empire; Habsburg monarchy',
  'Serbia':'Byzantine Empire; Serbian Empire; Ottoman Empire; Austria-Hungary',
  'Ukraine':'Mongol Empire; Polish-Lithuanian Commonwealth; Russian Empire; Habsburg monarchy; Soviet Union',
  'Austria':'Roman Empire; Holy Roman Empire; Habsburg monarchy; Austrian Empire; Austria-Hungary',
  'Belgium':'Roman Empire; Frankish Empire; Spanish Empire; Austrian Habsburg monarchy',
  'Greece':'Roman Empire; Byzantine Empire; Ottoman Empire',
  'Hungary':'Roman Empire (Pannonia); Ottoman Empire; Habsburg monarchy; Austria-Hungary',
  'Italy':'Roman Empire; Byzantine Empire (parts); Holy Roman Empire (north); Italian Empire',
  'Netherlands':'Roman Empire (south); Spanish Empire; Dutch Empire',
  'Poland':'Roman Empire (western fringe); Polish-Lithuanian Commonwealth; Russian Empire; German Empire; Austrian Empire',
  'Portugal':'Roman Empire; Portuguese Empire',
  'Sweden':'Swedish Empire',
  'Switzerland':'Roman Empire; Holy Roman Empire',
  'Australia':'British Empire (colonial rule)',
  'Brazil':'Portuguese Empire; Empire of Brazil',
  'Canada':'French colonial empire; British Empire',
  'China':'Qin Empire; Han Empire; Tang Empire; Yuan dynasty; Ming dynasty; Qing dynasty',
  'Egypt':'Achaemenid Persian; Roman; Byzantine; Ottoman; British Empire protectorate',
  'France':'Roman Empire; Carolingian Empire; First French Empire; Second French Empire',
  'Germany':'Roman Empire (western and southern regions); Holy Roman Empire; German Empire',
  'India':'Maurya Empire; Gupta Empire; Mughal Empire; British Empire',
  'Indonesia':'Srivijaya Empire; Majapahit Empire; Dutch Empire; Empire of Japan occupation',
  'Japan':'Empire of Japan',
  'Kenya':'Omani Empire (coastal areas); British Empire',
  'Mexico':'Spanish Empire; First Mexican Empire; Second Mexican Empire',
  'New Zealand':'British Empire',
  'Nigeria':'British Empire',
  'Norway':'Danish Empire (Denmark-Norway)',
  'South Africa':'Dutch Empire; British Empire',
  'South Korea':'Korean Empire; Empire of Japan annexation',
  'Spain':'Roman Empire; Umayyad Caliphate (parts); Spanish Empire',
  'Thailand':'Khmer Empire (parts of present-day northeast); Ayutthaya Kingdom',
  'United Kingdom':'Roman Empire (Britannia); British Empire',
  'United States':'British Empire; Spanish Empire; French colonial empire; Russian Empire (Alaska)'
};

// Canonical, reader-friendly pronunciations for every geographic place in the
// app. Keep one entry per place here; every deck resolves its guide from this
// registry. Use an empty string to deliberately hide a guide.
const placePronunciations = {
  // Historical places used in the World War collections.
  'Gallipoli': 'guh-LIP-uh-lee',
  'Tsingtao': 'CHING-DOW',
  'Qingdao': 'CHING-DOW',
  'Compiègne': 'kom-PYEN',
  'Sudetenland': 'soo-DAY-tuhn-land',
  'Treblinka': 'treh-BLINK-uh',
  'Manchuria': 'man-CHOOR-ee-uh',
  'Volgograd': 'VOL-guh-grad',
  'Verdun': 'vur-DUN',
  'Somme': 'SOM',
  'Amiens': 'AM-ee-enz',
  'Versailles': 'vair-SY',
  'Brest-Litovsk': 'brest lih-TOFSK',
  'Constantinople': 'kon-stan-tih-NOH-pul',
  'Munich': 'MYOO-nik',
  'Guadalcanal': 'gwah-dul-kuh-NAL',
  'Kokoda': 'koh-KOH-duh',
  'Auschwitz': 'OWSH-vits',
  'Hiroshima': 'hir-oh-SHEE-muh',
  'Nagasaki': 'nah-guh-SAH-kee',
  'Nuremberg': 'NYOOR-um-burg',
  'Stalingrad': 'STAH-lin-grad',
  'Dunkirk': 'dun-KURK',
  'Normandy': 'NOR-mun-dee',
  'Babyn Yar': 'BAH-bin YAR',
  'Wannsee': 'VAHN-zay',
  'El Alamein': 'el al-uh-MAYN',
  'Petrograd': 'PET-roh-grad',
  'Jutland': 'JUT-lund',
  'Mecca': 'MEK-uh',
  'Gona': 'GOH-nuh',
  'Buna': 'BOO-nah',
  "Aruba": 'a-ROO-buh',
  "Afghanistan": 'aff-GAN-niss-starn',
  "Angola": 'an-GOAL-luh',
  "Anguilla": 'an-GWEEL-uh',
  "Albania": 'al-BAY-nee-uh',
  "Andorra": 'an-DOOR-uh',
  "United Arab Emirates": 'yuh-NYE-tid ARR-ub EM-ih-ruhts',
  "Argentina": 'ar-jen-TEEN-uh',
  "Armenia": 'ar-MEAN-ee-uh',
  "American Samoa": 'uh-MERR-ih-kuhn suh-MOH-uh',
  "Antigua and Barbuda": 'an-TEE-guh and bar-BYOO-duh',
  "Australia": 'oss-TRAY-lee-uh',
  "Austria": 'OSS-tree-uh',
  "Azerbaijan": 'azz-uh-bye-JARN',
  "Burundi": 'buh-ROON-dee',
  "Belgium": 'BELL-jm',
  "Benin": 'beh-NEEN',
  "Burkina Faso": 'bur-KEE-nuh FASS-soh',
  "Bangladesh": 'bang-gluh-DESH',
  "Bulgaria": 'buhl-GAIR-ee-uh',
  "Bahrain": 'bah-RAIN',
  "Bahamas, The": 'bah-HARM-uz',
  "Bosnia and Herzegovina": 'bOZ-nee-yuh and hurt-si-GUV-uh-nuh',
  "Belarus": 'bel-La-RUCE',
  "Belize": 'buh-LEEZ',
  "Bermuda": 'ber-MYOO-duh',
  "Bolivia": 'buh-LIVE-ee-uh',
  "Brazil": 'bruh-ZILL',
  "Barbados": 'bar-BAY-doss',
  "Brunei Darussalam": 'broon-EYE',
  "Bhutan": 'boo-TARN',
  "Botswana": 'bots-WAH-nuh',
  "Central African Republic": 'SEN-trul AFF-ri-kuhn ri-PUB-lik',
  "Canada": 'KANna-duh',
  "Switzerland": 'SWIT-sir-luhnd',
  "Chile": 'CHILL-ee',
  "China": 'ch-EYE-nuh',
  "Cote d'Ivoire": 'coat-deev-WAH',
  "Cameroon": 'kamma-ROON',
  "Congo, Dem. Rep.": 'dem-uh-KRAT-ik ri-PUB-lik of the KONG-go',
  "Congo, Rep.": 'ri-PUB-lik of the KONG-go',
  "Colombia": 'k-LOM-bee-uh',
  "Comoros": 'KOM-muh-rose',
  "Cabo Verde": 'CAYP verd',
  "Costa Rica": 'cost-uh-REEK-uh',
  "Cuba": 'CUBE-uh',
  "Curacao": 'CURE-ah-sow',
  "Cayman Islands": 'KAY-mun',
  "Cyprus": 'S-EYE-pruhs',
  "Czechia": 'The CHECK republic',
  "Germany": 'JER-muh-knee',
  "Dominica": 'duh-MIN-ik-uh',
  "Denmark": 'DENN-mark',
  "Dominican Republic": 'duh-MIN-ik-uhn Republic',
  "Algeria": 'al-JEER-ee-uh',
  "Ecuador": 'EKK-wah-door',
  "Egypt, Arab Rep.": 'EE-jipt',
  "Eritrea": 'erra-TRAY-yuh',
  "Spain": 'SPAYN',
  "Estonia": 'es-STONY-yuh',
  "Ethiopia": 'ee-thee-OH-pee-yuh',
  "Finland": 'FIN-luhnd',
  "Fiji": 'FEE-gee',
  "France": 'FRUH-ns',
  "French Guiana": 'guy-ANN-nuh',
  "Faroe Islands": 'FAIR-row Islands',
  "Micronesia, Fed. Sts.": 'MY-kron-EE-zee-uh',
  "Gabon": 'ga-BONN',
  "United Kingdom": 'yuh-NYE-tid KING-dum',
  "Georgia": 'JAW-juh',
  "Ghana": 'GARN-uh',
  "Guinea": 'GIN-knee',
  "Gambia, The": 'GAM-bee-uh',
  "Guinea-Bissau": 'GIN-knee biss-OW',
  "Equatorial Guinea": 'eh-kwa-TOR-ee-al GIN-knee',
  "Greece": 'GREE-s',
  "Grenada": 'gruh-NAY-duh',
  "Greenland": 'GREEN-lund',
  "Guatemala": 'gwuht-tum-MAH-luh',
  "Guam": 'g-WUH-m',
  "Guyana": 'gi-ANN-uh',
  "Honduras": 'hon-DYUR-iss',
  "Hong Kong": 'hong KONG',
  "Croatia": 'crow-AY-shuh',
  "Haiti": 'HATE-tea',
  "Hungary": 'HUNG-guh-ree',
  "Indonesia": 'IN-duhn-KNEE-sha',
  "Isle of Man": 'EYE-ul of MAN',
  "India": 'IN-dee-yuh',
  "Ireland": 'EYE-a-luhnd',
  "Iran, Islamic Rep.": 'ee-RAHN',
  "Iraq": 'ee-RAHK',
  "Iceland": 'Eye-s-luhnd',
  "Italy": 'IT-ul-lee',
  "Jamaica": 'Juh-MAKE-uh',
  "Jordan": 'JOR-dun',
  "Japan": 'juh-PAN',
  "Kazakhstan": 'KAZ-uhk-STARN',
  "Kenya": 'KEN-yuh',
  "Kyrgyz Republic": 'kerg-iss-STARN',
  "Cambodia": 'cam-BOW-dee-uh',
  "Kiribati": 'kih-ruh-BAS',
  "St. Kitts and Nevis": 'saynt KITZ and KNEE-viss',
  "Korea, Rep.": 'kuh-REE-uh',
  "Kuwait": 'koo-WAIT',
  "Lao PDR": 'LAY-ows',
  "Lebanon": 'LEB-uh-non',
  "Liberia": 'lie-BEER-ee-uh',
  "Libya": 'LIB-ee-uh',
  "St. Lucia": 'saynt LOO-shuh',
  "Liechtenstein": 'LICK-tuhn-stine',
  "Sri Lanka": 'shree-LUNG-kuh',
  "Lesotho": 'la-SOO-too',
  "Lithuania": 'lith-oo-WAY-knee-uh',
  "Latvia": 'LAT-vee-uh',
  "St. Martin (French part)": 'saynt MAR-tin',
  "Morocco": 'more-OKK-oh',
  "Moldova": 'mall-DOH-vuh',
  "Madagascar": 'MAD-uh-GAS-kuh',
  "Maldives": 'MALL-deevs',
  "Mexico": 'MEX-ee-koh',
  "Marshall Islands": 'MAR-shul EYE-lundz',
  "North Macedonia": 'North Mass-uh-DOH-knee-uh',
  "Mali": 'MAH-lee',
  "Malta": 'MALL-tuh',
  "Myanmar": 'mee-ANN-mar',
  "Montenegro": 'mon-tin-EE-grow',
  "Mongolia": 'mon-GOAL-ee-uh',
  "Northern Mariana Islands": 'NOR-thun mair-ee-AN-uh EYE-lundz',
  "Mozambique": 'mo-zam-BEAK',
  "Mauritania": 'maw-ree-TAY-knee-yuh',
  "Mauritius": 'mer-ISH-us',
  "Malawi": 'muh-LA-wee',
  "Malaysia": 'muh-LAY-sha',
  "Namibia": 'nuh-MIH-bee-yuh',
  "New Caledonia": 'New ka-luh-DOH-knee-uh',
  "Niger": 'N-EYE-jer',
  "Nigeria": 'Ni-JEER-ee-uh',
  "Nicaragua": 'Ni-kor-AH-gwuh',
  "Netherlands": 'NETH-uh-lunds',
  "Norway": 'NORR-way',
  "Nepal": 'nee-PALL',
  "Naoero": 'nah-OOH-roo',
  "New Zealand": 'New Zee-lund',
  "Oman": 'oh-MARN',
  "Pakistan": 'puk-ee-STARN',
  "Panama": 'PAN-uh-muh',
  "Peru": 'puh-ROO',
  "Philippines": 'The FILL-uh-peens',
  "Palau": 'puhl-OW',
  "Papua New Guinea": 'PUP-ooh-uh new GIN-knee',
  "Poland": 'PO-lund',
  "Puerto Rico (US)": 'por-tor-REE-ko',
  "Korea, Dem. People's Rep.": 'kuh-REE-uh',
  "Portugal": 'POR-chu-guhl',
  "Paraguay": 'PA-ruh-g-why',
  "French Polynesia": 'French poll-lin-KNEE-ja',
  "Qatar": 'kuh-TAR',
  "Romania": 'roh-MAY-knee-uh',
  "Russian Federation": 'RUH-shuh',
  "Rwanda": 'roo-WUHN-duh',
  "Saudi Arabia": 'sow-dee uh-RAY-bee-uh',
  "Sudan": 'soo-DUHN',
  "Senegal": 'seh-nuh-GULL',
  "Solomon Islands": 'SOL-uh-mun EYE-lundz',
  "Sierra Leone": 'see-EH-ruh lee-OWN',
  "El Salvador": 'el SAL-va-door',
  "Somalia, Fed. Rep.": 'suh-MAH-lee-uh',
  "Serbia": 'SIR-bee-yuh',
  "South Sudan": 'south soo-DUHN',
  "Sao Tome and Principe": 'sow toe-MAY and prince-uh-PAY',
  "Suriname": 'soo-ree-NAHM',
  "Slovak Republic": 'sluh-VUK-ee-uh',
  "Slovenia": 'sluh-VEE-knee-uh',
  "Sweden": 'SWEE-duhn',
  "Eswatini": 'es-wa-TEEN-knee',
  "Sint Maarten (Dutch part)": 'sint MAR-tuhn',
  "Seychelles": 'say-SHELLS',
  "Syrian Arab Republic": 'SI-ree-ya',
  "Turks and Caicos Islands": 'terx and kay-koss islands',
  "Chad": 'CHAD',
  "Togo": 'TOE-go',
  "Thailand": 'TIE-luhnd',
  "Tajikistan": 'tuh-JEE-KI-starn',
  "Turkmenistan": 'turk-MEN-i-STARN',
  "Timor-Leste": 'tea-more-LEST-eh',
  "Tonga": 'TONG-uh',
  "Trinidad and Tobago": 'TIN-i-dad and Tuh-BAY-go',
  "Tunisia": 'tune-IZ-ee-yuh',
  "Turkiye": 'TER-key',
  "Tuvalu": 'two-VAH-loo',
  "Tanzania": 'TAN-zun-KNEE-uh',
  "Uganda": 'yoo-GAN-duh',
  "Ukraine": 'yoo-KRANE',
  "Uruguay": 'YOO-ruh-gwhy',
  "United States": 'yuh-NYE-tid STAYTS',
  "Uzbekistan": 'ooz-BEK-ee-starn',
  "St. Vincent and the Grenadines": 'saynt VIN-suhnt and the GREH-nuh-deenz',
  "Venezuela, RB": 'VEN-uhz-WAY-luh',
  "British Virgin Islands": 'BRIT-ish VIR-jin EYE-lundz',
  "Virgin Islands (U.S.)": 'VIR-jin EYE-lundz',
  "Viet Nam": 'vee-uht-NAAM',
  "Vanuatu": 'VAN-oo-WAA-too',
  "Samoa": 'suh-MOW-uh',
  "Kosovo": 'KOSS-uhv-oh',
  "Yemen, Rep.": 'YEM-uhn',
  "South Africa": 'south AFF-ri-kuh',
  "Zambia": 'ZAM-bee-uh',
  "Zimbabwe": 'zim-BUB-way',

  // Political-geography decks: sovereign States, territories, constituent
  // regions, and limited-recognition or disputed entities.
  "Holy See (Vatican City)": 'HOH-lee SEE (VAT-i-kuhn SIT-ee)',
  "State of Palestine": 'STAYT of PAL-uh-steen',
  "England": 'ING-glund',
  "Scotland": 'SKOT-lund',
  "Wales": 'WAYLZ',
  "Northern Ireland": 'NOR-thurn EYE-a-lund',
  "Aland Islands": 'OH-land EYE-lundz',
  "Cook Islands": 'kook EYE-lundz',
  "Niue": 'nee-OO-ay',
  "Western Sahara": 'WESS-turn suh-HAR-uh',
  "Northern Cyprus": 'NOR-thurn S-EYE-pruhs',
  "Abkhazia": 'ab-KAH-zee-uh',
  "South Ossetia": 'south oh-SEE-tee-uh',
  "Transnistria": 'trans-NIS-tree-uh',
  "Somaliland": 'soh-MAH-lee-land',
  "Gibraltar": 'jih-BRAWL-tuh',
  "Montserrat": 'mon-ser-AT',
  "Saint Helena, Ascension and Tristan da Cunha": 'saynt heh-LEE-nuh, uh-SEN-shun and TRIS-tun duh KOO-nyuh',
  "Jersey": 'JER-zee',
  "Guernsey": 'GURN-zee',
  "Guadeloupe": 'gwah-duh-LOOP',
  "Reunion": 'ray-oo-NYON',
  "Bonaire, Sint Eustatius and Saba": 'boh-NAIR, sint yoo-STAY-shus and SAH-buh',
  "Saint Barthelemy": 'saynt bar-tel-uh-MEE',
  "Cocos (Keeling) Islands": 'KOH-koss (KEE-ling) EYE-lundz',
  "Christmas Island": 'KRIS-muss EYE-lund',
  "Falkland Islands": 'FAWK-lund EYE-lundz',
  "Macao SAR, China": 'muh-COW',
  "Mayotte": 'my-YOTT',
  "Norfolk Island": 'NOR-fuk EYE-lund',
  "Pitcairn Islands": 'PIT-kairn EYE-lundz',
  "Saint Pierre and Miquelon": 'saynt PYERR and MIK-uh-lon',
  // Future-ready entries for countries outside the current World Bank deck.
  "Israel": 'IZZ-rale',
  "Martinique": 'ma-tin-EEK',
  "Taiwan, China": 'tie-WAHN',
  "Tokelau": 'TOE-kell-ow',
  "Wallis and Futuna": 'wol-liss and for-TUNE-uh',

  // Capital cities
  "Oranjestad": 'oh-RAHN-yuh-staht',
  "Kabul": 'kah-BOOL',
  "Luanda": 'loo-AND-uh',
  "Tirane": 'tih-RAH-nuh',
  "Andorra la Vella": 'an-DOR-uh luh VELL-yuh',
  "Abu Dhabi": 'AH-boo DAH-bee',
  "Buenos Aires": 'BWAY-noss AIR-eez',
  "Yerevan": 'yer-uh-VAHN',
  "Pago Pago": 'PAHNG-oh PAHNG-oh',
  "Saint John's": 'saynt JONZ',
  "Canberra": 'KAN-bruh',
  "Vienna": 'vee-EN-uh',
  "Baku": 'bah-KOO',
  "Bujumbura": 'boo-jum-BOO-ruh',
  "Brussels": 'BRUSS-ulz',
  "Porto-Novo": 'PAW-toe-NO-vo',
  "Ouagadougou": 'wuh-guh-DOO-GOO',
  "Dhaka": 'DAH-kuh',
  "Sofia": 'soh-FEE-uh',
  "Manama": 'muh-NAH-muh',
  "Nassau": 'na-SOW',
  "Sarajevo": 'sarr-uh-YAY-voh',
  "Minsk": 'MINSK',
  "Belmopan": 'bell-moh-PAHN',
  "Hamilton": 'HAM-il-tun',
  "La Paz": 'luh PAZ',
  "Brasilia": 'bruh-ZIL-ee-uh',
  "Bridgetown": 'BRIJ-town',
  "Bandar Seri Begawan": 'BAN-dar SEH-ree buh-GAH-wan',
  "Thimphu": 'tim-FOO',
  "Gaborone": 'gab-er-OH-nay',
  "Bangui": 'bang-GHEE',
  "Ottawa": 'OT-uh-wuh',
  "Bern": 'BURN',
  "Santiago": 'san-tee-AH-go',
  "Beijing": 'bay-JING',
  "Yamoussoukro": 'yam-moo-SOO-crow',
  "Yaounde": 'yah-OON-day',
  "Kinshasa": 'kin-SHUH-suh',
  "Brazzaville": 'BRUH-zuh-vill',
  "Bogota": 'boh-guh-TAH',
  "Moroni": 'moor-OH-knee',
  "Praia": 'PRY-yuh',
  "San Jose": 'san hoh-ZAY',
  "Havana": 'huh-VAN-uh',
  "Willemstad": 'VIL-um-staht',
  "George Town": 'JORJ TOWN',
  "Nicosia": 'nik-oh-SEE-uh',
  "Prague": 'PRAHG',
  "Berlin": 'ber-LIN',
  "Djibouti": 'ji-BOO-tee',
  "Roseau": 'roh-ZOH',
  "Copenhagen": 'koh-puhn-HAY-guhn',
  "Santo Domingo": 'SAN-toh doh-MING-go',
  "Algiers": 'al-JEERS',
  "Quito": 'KEE-toh',
  "Cairo": 'KY-row',
  "Asmara": 'Az-MA-ra',
  "Madrid": 'muh-DRID',
  "Tallinn": 'TAL-in',
  "Addis Ababa": 'ADD-iss A-buh-buh',
  "Helsinki": 'HEL-sing-kee',
  "Suva": 'SOO-vuh',
  "Paris": 'PARR-ee',
  "Torshavn": 'TOR-shavn',
  "Palikir": 'PAL-ih-keer',
  "Libreville": 'LEE-bruh-vill',
  "London": 'LUN-dun',
  "Tbilisi": 'tuh-BIL-ih-see',
  "Accra": 'a-KRAH',
  "Conakry": 'CON-uh-kree',
  "Banjul": 'ban-JEWEL',
  "Bissau": 'buh-SOW',
  "Malabo": 'muh-LAH-boh',
  "Athens": 'ATH-enz',
  "Saint George's": 'saynt JOR-jiz',
  "Nuuk": 'NOOK',
  "Guatemala City": 'gwaht-uh-MAH-luh SIT-ee',
  "Agana": 'ah-GAHN-yuh',
  "Georgetown": 'JORJ-town',
  "Tegucigalpa": 'tuh-goo-sih-GAL-puh',
  "Zagreb": 'ZAH-greb',
  "Port-au-Prince": 'port oh PRINSS',
  "Budapest": 'BOO-duh-pesht',
  "Jakarta": 'juh-KAR-tuh',
  "Douglas": 'DUG-lus',
  "New Delhi": 'new DEL-ee',
  "Dublin": 'DUB-lin',
  "Tehran": 'teh-RAHN',
  "Baghdad": 'bag-DAD',
  "Reykjavik": 'RAYK-yuh-vik',
  "Rome": 'ROHM',
  "Kingston": 'KING-stun',
  "Amman": 'uh-MAHN',
  "Tokyo": 'TOH-kee-oh',
  "Astana": 'ah-stah-NAH',
  "Nairobi": 'ny-ROW-bee',
  "Bishkek": 'bish-KEK',
  "Phnom Penh": 'puh-NOM PEN',
  "Tarawa": 'tuh-RAH-wuh',
  "Basseterre": 'bass-TAIR',
  "Seoul": 'SOHL',
  "Kuwait City": 'koo-WAIT SIT-ee',
  "Vientiane": 'vee-en-TYAHN',
  "Beirut": 'bay-ROOT',
  "Monrovia": 'mon-ROW-vee-uh',
  "Tripoli": 'TRIP-uh-lee',
  "Castries": 'KASS-treez',
  "Vaduz": 'vah-DOOTS',
  "Colombo": 'kuh-LUM-boh',
  "Maseru": 'MASS-uh-roo',
  "Vilnius": 'VIL-nee-us',
  "Luxembourg": 'LUKS-em-burg',
  "Riga": 'REE-guh',
  "Marigot": 'ma-ree-GOH',
  "Rabat": 'ruh-BART',
  "Monaco": 'MON-uh-koh',
  "Chisinau": 'kish-ih-NOW',
  "Antananarivo": 'ANT-uh-NAN-uh-REE-vo',
  "Male": 'MAH-lay',
  "Mexico City": 'MEX-ih-koh SIT-ee',
  "Majuro": 'MAH-juh-roh',
  "Skopje": 'SKOP-yee',
  "Bamako": 'ba-muh-KO',
  "Valletta": 'vuh-LET-uh',
  "Naypyidaw": 'NAY-pyee-daw',
  "Podgorica": 'pod-GOR-ih-tsuh',
  "Ulaanbaatar": 'oo-LAHN BAH-tor',
  "Saipan": 'sy-PAN',
  "Maputo": 'muh-POO-toe',
  "Nouakchott": 'new-ARK-shot',
  "Port Louis": 'port LOO-ee',
  "Lilongwe": 'lee-LONG-way',
  "Kuala Lumpur": 'KWAH-luh LUM-poor',
  "Windhoek": 'VIND-hook',
  "Noum'ea": 'noo-MAY-uh',
  "Niamey": 'nee-AHH-may',
  "Abuja": 'uh-BOO-juh',
  "Managua": 'muh-NAH-gwuh',
  "Amsterdam": 'AM-ster-dam',
  "Oslo": 'OZ-loh',
  "Kathmandu": 'kat-man-DOO',
  "Yaren District": 'YAR-en',
  "Wellington": 'WELL-ing-tun',
  "Muscat": 'MUS-kat',
  "Islamabad": 'iss-LAH-muh-bad',
  "Panama City": 'PAN-uh-mah SIT-ee',
  "Lima": 'LEE-muh',
  "Manila": 'muh-NIL-uh',
  "Koror": 'KOR-or',
  "Port Moresby": 'port MORZ-bee',
  "Warsaw": 'WOR-saw',
  "San Juan": 'san hwahn',
  "Pyongyang": 'pyung-YANG',
  "Lisbon": 'LIZ-bun',
  "Asuncion": 'uh-soon-SYON',
  "Papeete": 'pah-pay-AY-tay',
  "Doha": 'DOH-huh',
  "Bucharest": 'BYOO-kuh-rest',
  "Moscow": 'MOS-koh',
  "Kigali": 'kih-GUH-lee',
  "Riyadh": 'ree-YAHD',
  "Khartoum": 'kuh-TOMB',
  "Dakar": 'DAK-kar',
  "Singapore": 'sing-uh-PORE',
  "Honiara": 'hoh-nee-AH-ruh',
  "Freetown": 'FREE-town',
  "San Salvador": 'san SAL-vuh-dor',
  "San Marino": 'san muh-REE-noh',
  "Mogadishu": 'mog-a-DIH-shoo',
  "Belgrade": 'BELL-grayd',
  "Juba": 'JEW-buh',
  "Sao Tome": 'Sow toe-MAY',
  "Paramaribo": 'par-uh-MAR-ih-boh',
  "Bratislava": 'brat-ih-SLAH-vuh',
  "Ljubljana": 'lyoo-BLYAH-nuh',
  "Stockholm": 'STOK-hohm',
  "Mbabane": 'mm-buh-BAR-nay',
  "Philipsburg": 'FIL-ips-burg',
  "Victoria": 'vik-TOR-ee-uh',
  "Damascus": 'duh-MASS-kus',
  "Grand Turk": 'grand TERK',
  "N'Djamena": 'NN-juh-MAY-nuh',
  "Lome": 'LOW-may',
  "Bangkok": 'bang-KOK',
  "Dushanbe": 'doo-SHAHN-bay',
  "Ashgabat": 'ash-guh-BAHT',
  "Dili": 'DEE-lee',
  "Nuku'alofa": 'noo-koo-uh-LOH-fuh',
  "Port-of-Spain": 'port of SPAYN',
  "Tunis": 'CHOO-niss',
  "Ankara": 'ANG-kuh-ruh',
  "Funafuti": 'foo-nuh-FOO-tee',
  "Dodoma": 'DOUGH-duh-muh',
  "Kampala": 'kam-PA-la',
  "Kiev": 'KEE-iv',
  "Montevideo": 'mon-tuh-vid-AY-oh',
  "Washington D.C.": 'WOSH-ing-tun dee-SEE',
  "Tashkent": 'tash-KENT',
  "Kingstown": 'KINGZ-town',
  "Caracas": 'kuh-RAK-us',
  "Road Town": 'ROHD TOWN',
  "Charlotte Amalie": 'shar-LOT uh-MAH-lee',
  "Hanoi": 'ha-NOY',
  "Port-Vila": 'port VEE-luh',
  "Apia": 'AH-pee-uh',
  "Pristina": 'prish-TEE-nuh',
  "Sana'a": 'suh-NAH',
  "Pretoria": 'pruh-TOR-ree-uh',
  "Lusaka": 'loo-SAR-kuh',
  "Harare": 'ha-RA-ray',
  // Capitals for the supplemental political-geography cards.
  "Vatican City": 'VAT-i-kuhn SIT-ee',
  "East Jerusalem": 'east juh-ROO-suh-lum',
  "Ramallah": 'ruh-MAL-uh',
  "Edinburgh": 'ED-in-burr-uh',
  "Cardiff": 'KAR-dif',
  "Belfast": 'BEL-fast',
  "Mariehamn": 'mah-REE-uh-hahm',
  "Avarua": 'ah-vuh-ROO-uh',
  "Alofi": 'AH-loh-fee',
  "Taipei": 'tie-PAY',
  "El Aaiun": 'el uh-YOON',
  "North Nicosia": 'north nik-oh-SEE-uh',
  "Sukhumi": 'sook-HOO-mee',
  "Tskhinvali": 'tskin-VAH-lee',
  "Tiraspol": 'teer-ASS-pol',
  "Hargeisa": 'har-GAY-suh',
  "The Valley": 'thuh VAL-ee',
  "Brades": 'BRAYDZ',
  "Jamestown": 'JAYMZ-town',
  "Cockburn Town": 'KOH-burn TOWN',
  "Saint Helier": 'saynt HEL-ee-er',
  "Saint Peter Port": 'saynt PEE-ter port',
  "Macao": 'muh-COW',
  "Stanley": 'STAN-lee',
  "Mata-Utu": 'MAH-tuh OO-too',
  "Gustavia": 'gus-TAH-vee-uh',
  "Basse-Terre": 'bahs-TAIR',
  "Cayenne": 'kye-EN',
  "Fort-de-France": 'for duh FRAHNS',
  "Saint-Denis": 'saynt duh-NEE',
  "Mamoudzou": 'mah-mood-ZOO',
  "Plymouth": 'PLIM-uth',
  "Adamstown": 'AD-umz-town',
  "Flying Fish Cove": 'FLY-ing FISH KOHV',
  "West Island": 'west EYE-lund',
  // Included for multi-capital answers and future data updates.
  "Sucre": 'SOO-kray',
  "Cotonou": 'koh-toh-NOO',
  "Abidjan": 'ab-ih-JAHN',
  "Sri Jayawardenepura Kotte": 'shree jay-uh-WAR-duh-nuh-poor-uh KOT-tay',
  "Putrajaya": 'poo-truh-JYE-uh',
  "The Hague": 'thuh HAYG',
  "Lobamba": 'loh-BAHM-buh',
  "Cape Town": 'KAYP TOWN',
  "Bloemfontein": 'BLOOM-fon-tayn',
  "Gitega": 'gih-TAY-guh',
};

function displayCountryName(name) {
  return commonCountryNames[name] || name;
}

function countryPronunciation(card) {
  return pronunciationForPlace(card?.name, displayCountryName(card?.name));
}

function countryNameWithPronunciation(card, includePronunciation = true) {
  const name = escapeHtml(displayCountryName(card.name));
  const pronunciation = includePronunciation ? countryPronunciation(card) : '';
  return pronunciation ? `${name}<span class="inline-country-pronunciation">${escapeHtml(pronunciation)}</span>` : name;
}

const placeNameAliases = {
  // Common country names used by the country, flag, capital, and border decks.
  'The Bahamas': 'Bahamas, The',
  'Brunei': 'Brunei Darussalam',
  'Cape Verde': 'Cabo Verde',
  'Democratic Republic of the Congo': 'Congo, Dem. Rep.',
  'Republic of the Congo': 'Congo, Rep.',
  'Egypt': 'Egypt, Arab Rep.',
  'The Gambia': 'Gambia, The',
  'Iran': 'Iran, Islamic Rep.',
  'North Korea': "Korea, Dem. People's Rep.",
  'South Korea': 'Korea, Rep.',
  'Kyrgyzstan': 'Kyrgyz Republic',
  'Laos': 'Lao PDR',
  'Macau': 'Macao SAR, China',
  'Micronesia': 'Micronesia, Fed. Sts.',
  'Nauru': 'Naoero',
  'Russia': 'Russian Federation',
  'Slovakia': 'Slovak Republic',
  'Syria': 'Syrian Arab Republic',
  'Taiwan': 'Taiwan, China',
  'Turkey': 'Turkiye',
  'Venezuela': 'Venezuela, RB',
  'Vietnam': 'Viet Nam',
  'U.S. Virgin Islands': 'Virgin Islands (U.S.)',
  'Yemen': 'Yemen, Rep.',

  // Capital spellings supplied by the live country data source.
  'Brasília': 'Brasilia',
  'Bogotá': 'Bogota',
  'Chişinău': 'Chisinau',
  'Hagåtña': 'Agana',
  'Kyiv': 'Kiev',
  'Lomé': 'Lome',
  'Malé': 'Male',
  'Nouméa': "Noum'ea",
  'São Tomé': 'Sao Tome',
  'Tiranë': 'Tirane',
  'Tórshavn': 'Torshavn',
  'Washington, D.C.': 'Washington D.C.'
};

// Keep displayed country names and their data-source names tied to the same
// canonical pronunciation without maintaining a second pronunciation entry.
Object.entries(commonCountryNames).forEach(([sourceName, displayName]) => {
  if (!placeNameAliases[displayName]) placeNameAliases[displayName] = sourceName;
});

function normalisePlaceName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const placePronunciationNames = new Map(Object.keys(placePronunciations)
  .map(name => [normalisePlaceName(name), name]));

function pronunciationForPlace(...names) {
  for (const name of names) {
    const key = placeNameAliases[name] || name;
    if (placePronunciations[key] !== undefined) return placePronunciations[key];
    const canonicalName = placePronunciationNames.get(normalisePlaceName(key));
    if (canonicalName && placePronunciations[canonicalName] !== undefined) return placePronunciations[canonicalName];
  }
  return '';
}

function capitalPronunciationForName(name) {
  return pronunciationForPlace(name);
}

function capitalCityPronunciation(card) {
  return capitalPronunciationForName(card.capital) || capitalDetailPronunciations(card.capital || '');
}

function capitalDetailPronunciations(detail) {
  return Object.entries(placePronunciations)
    .filter(([city, pronunciation]) => pronunciation && detail.includes(city))
    .sort(([firstCity], [secondCity]) => detail.indexOf(firstCity) - detail.indexOf(secondCity))
    .map(([city, pronunciation]) => `${city}: ${pronunciation}`)
    .join(' · ');
}

function commonLanguage(card) {
  return card.language || commonLanguages[card.name] || 'No single language listed';
}

const aridClimateCountries = new Set('AFG ARE BHR BWA DZA DJI EGY IRN IRQ JOR KWT LBY MLI MNG MRT NAM NER OMN QAT SAU SOM TCD TKM TUN UZB YEM'.split(' '));
const mediterraneanClimateCountries = new Set('ALB CYP ESP FRA GRC HRV ISR ITA LBN MAR MLT MNE PRT SVN SYR TUR ZAF'.split(' '));

function generalClimate(card) {
  if (aridClimateCountries.has(card.id)) return 'Mostly arid or semi-arid';
  if (mediterraneanClimateCountries.has(card.id)) return 'Mostly Mediterranean, with regional variation';
  if (!Number.isFinite(card.latitude)) return 'Not available';

  const latitude = Math.abs(card.latitude);
  if (latitude >= 60) return 'Mostly cool temperate to subarctic';
  if (latitude >= 40) return 'Mostly temperate';
  if (latitude >= 23.5) return 'Mostly subtropical to temperate';
  if (latitude > 0) return 'Mostly tropical';
  return 'Varied; broad climate depends on region';
}

function capitalFact(card) {
  const detail = capitalDetails[card.id] || capitalDetails[card.name];
  const pronunciation = detail ? capitalDetailPronunciations(detail) : capitalCityPronunciation(card);
  return detail
    ? { label: 'Capital cities and seats', value: detail, pronunciation, multiple: true }
    : { label: 'Capital city', value: card.capital || 'Not available', pronunciation, multiple: false };
}

function factsFor(card) {
  const displayName = displayCountryName(card.name);
  const factAliases = { 'The Gambia': 'Gambia', 'Brunei': 'Brunei Darussalam', 'Türkiye': 'Turkey', 'Turkiye': 'Turkey', 'Cape Verde': 'Cabo Verde', 'Czech Republic': 'Czechia', 'Naoero': 'Nauru', 'Somalia, Fed. Rep.': 'Somalia' };
  return curatedFacts[displayName] || curatedFacts[card.name] || curatedFacts[factAliases[displayName]] || curatedFacts[factAliases[card.name]];
}

function majorEmpires(card) {
  const displayName = displayCountryName(card.name);
  const empireAliases = { 'The Gambia': 'Gambia, The', 'Brunei': 'Brunei Darussalam', 'Türkiye': 'Turkey', 'Turkiye': 'Turkey', 'Cape Verde': 'Cabo Verde', 'Czech Republic': 'Czechia', 'Naoero': 'Nauru', 'Somalia, Fed. Rep.': 'Somalia' };
  return majorHistoricalEmpires[displayName] || majorHistoricalEmpires[card.name] || majorHistoricalEmpires[empireAliases[displayName]] || majorHistoricalEmpires[empireAliases[card.name]] || 'Not available';
}

function randomFact(card, type) {
  const facts = factsFor(card)?.[type];
  return facts?.[Math.floor(Math.random() * facts.length)] || 'Not available';
}

function largestUrbanArea(card) {
  const displayName = commonCountryNames[card.name] || card.name;
  return card.largestUrbanArea || largestUrbanAreas[urbanAreaAliases[card.name] || urbanAreaAliases[displayName] || displayName] || 'Not available';
}

function referenceFact(card, field) {
  return card[field] || fallbackReferenceFacts[card.name]?.[field] || 'Not available';
}

function setMedianPopulation(cards) {
  if (cards.length < 100) return;
  const values = cards.map(card => card.population).filter(Number.isFinite).sort((first, second) => first - second);
  const middle = Math.floor(values.length / 2);
  medianPopulation = values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2;
}

function populationBand(population) {
  if (population < medianPopulation / 4) return { code: 'XS', name: 'Extra small', range: 'under one quarter of the global median' };
  if (population < medianPopulation / 1.5) return { code: 'S', name: 'Small', range: 'one quarter to two thirds of the global median' };
  if (population <= medianPopulation * 1.5) return { code: 'M', name: 'Medium', range: 'within one and a half times the global median' };
  if (population <= medianPopulation * 8) return { code: 'L', name: 'Large', range: 'one and a half to eight times the global median' };
  if (population <= medianPopulation * 30) return { code: 'XL', name: 'Extra large', range: 'eight to thirty times the global median' };
  return { code: 'XXL', name: 'Giant', range: 'more than thirty times the global median' };
}

function densityBand(density) {
  // A tenfold scale keeps meaningful separation across the sub-1 to 20,000+ global range.
  if (density < 1) return { code: '1', name: 'Extra sparse', range: 'under 1 person per km²' };
  if (density < 10) return { code: '2', name: 'Sparse', range: '1 to under 10 people per km²' };
  if (density < 100) return { code: '3', name: 'Moderate', range: '10 to under 100 people per km²' };
  if (density < 1000) return { code: '4', name: 'Dense', range: '100 to under 1,000 people per km²' };
  if (density < 10000) return { code: '5', name: 'Very dense', range: '1,000 to under 10,000 people per km²' };
  return { code: '6', name: 'Extremely dense', range: '10,000 or more people per km²' };
}

function densityBandMarkup(density) {
  const band = densityBand(density);
  return `<b class="density-band density-band-${band.code.toLowerCase()}" title="${band.name}: ${band.range}" aria-label="${band.name} population-density band: ${band.range}">${band.code}</b>`;
}

function show(name) {
  if (name === 'library') restoreActiveDeckFolder();
  screens.forEach(screen => $(`${screen}-screen`).classList.toggle('hidden', screen !== name));
  if (name === 'library') clearDeckSearch();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function normaliseDeckSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function restoreActiveDeckFolder() {
  if (!activeDeckFolder) return;
  const folderGrid = activeDeckFolder.querySelector('.deck-folder-grid');
  const folderDeckGrid = $('folder-deck-grid');
  if (folderGrid && folderDeckGrid) {
    folderGrid.append(...folderDeckGrid.querySelectorAll('.deck-card'));
  }
  activeDeckFolder = null;
}

function openDeckFolder(folder) {
  const storedGrid = folder.querySelector('.deck-folder-grid');
  const folderDeckGrid = $('folder-deck-grid');
  if (!storedGrid || !folderDeckGrid) return;

  restoreActiveDeckFolder();
  clearDeckSearch();
  const cards = [...storedGrid.querySelectorAll('.deck-card')];
  cards.forEach(card => card.classList.remove('hidden'));
  folderDeckGrid.replaceChildren(...cards);
  activeDeckFolder = folder;
  $('folder-title').textContent = folder.dataset.title || 'Subject folder';
  $('folder-detail').textContent = `${cards.length} deck${cards.length === 1 ? '' : 's'}`;
  show('folder');
}

function createDeckFolder(id, title, folderCards) {
  const section = document.createElement('section');
  section.className = 'deck-folder';
  section.dataset.folder = id;
  section.dataset.title = title;
  section.setAttribute('aria-label', title);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'deck-folder-card';
  trigger.setAttribute('aria-label', `Open ${title} folder`);
  const content = document.createElement('span');
  content.className = 'deck-content';
  const label = document.createElement('span');
  label.className = 'deck-label';
  label.textContent = 'Subject folder';
  const name = document.createElement('strong');
  name.textContent = title;
  const detail = document.createElement('span');
  detail.className = 'deck-detail';
  detail.textContent = `${folderCards.length} deck${folderCards.length === 1 ? '' : 's'}`;
  const action = document.createElement('span');
  action.className = 'deck-action';
  action.textContent = 'Open folder';
  content.append(label, name, detail);
  trigger.append(content, action);

  const grid = document.createElement('div');
  grid.className = 'deck-folder-grid hidden';
  folderCards.forEach(card => grid.append(card));
  trigger.addEventListener('click', () => openDeckFolder(section));
  section.append(trigger, grid);
  return section;
}

function organiseDeckLibrary() {
  const library = $('deck-grid');
  if (!library || library.dataset.organised === 'true') return;

  ['countries-deck', 'territories-deck', 'constituent-regions-deck', 'limited-recognition-deck'].forEach(id => $(id)?.remove());
  const worldDeckName = $('world-deck')?.querySelector('.deck-content strong');
  if (worldDeckName) worldDeckName.textContent = 'World Countries';

  const folders = [
    { id: 'geography', title: 'Geography and Places', decks: ['world-deck', 'world-capitals-deck', 'political-terms-deck', 'country-borders-deck', 'world-geography-features-deck', 'largest-islands-deck', 'flags-deck', 'us-states-deck'] },
    { id: 'history-culture', title: 'History and Culture', decks: ['time-periods-deck', 'battles-wars-deck', 'wwi-deck', 'wwii-deck', 'women-stem-deck', 'female-leaders-deck', 'us-presidents-deck', 'australian-prime-ministers-deck', 'famous-quotes-deck', 'classic-literature-deck', 'visual-art-deck', 'movements-deck', 'religions-deck', 'symbology-deck'] },
    { id: 'language', title: 'Language and Communication', decks: ['linguistics-deck', 'ology-deck', 'vocabulary-deck', 'communication-deck'] },
    { id: 'science', title: 'Science and Nature', decks: ['elements-deck', 'basic-physics-deck', 'intermediate-physics-deck', 'climate-deck', 'nutrition-deck', 'human-body-deck', 'dinosaurs-deck', 'dinosaur-terminology-deck'] },
    { id: 'ideas-society', title: 'Ideas and Society', decks: ['governments-deck', 'logic-deck', 'isms-deck', 'philosophy-deck', 'economics-deck', 'organisations-deck', 'statistics-deck'] },
    { id: 'technology-maths', title: 'Technology and Mathematics', decks: ['networking-deck', 'technology-deck', 'industry-deck', 'maths-concepts-deck', 'arithmetic-deck', 'mental-arithmetic-deck'] }
  ];
  const cards = new Map([...library.querySelectorAll('.deck-card')].map(card => [card.id, card]));
  const fragment = document.createDocumentFragment();

  folders.forEach(({ id, title, decks }) => {
    const folderCards = decks.map(deckId => cards.get(deckId)).filter(Boolean);
    if (!folderCards.length) return;
    folderCards.forEach(card => {
      cards.delete(card.id);
    });
    fragment.append(createDeckFolder(id, title, folderCards));
  });

  if (cards.size) {
    fragment.append(createDeckFolder('other', 'More to Explore', [...cards.values()]));
  }

  library.replaceChildren(fragment);
  library.dataset.organised = 'true';
}

function cultureDeckForType(type = activeCultureDeck) {
  return type === 'literature' ? classicLiteratureDeck : famousQuotesDeck;
}

function selectedCultureErasForType(type = activeCultureDeck) {
  return type === 'literature' ? selectedLiteratureEras : selectedQuoteEras;
}

function setSelectedCultureEras(type, eras) {
  if (type === 'literature') selectedLiteratureEras = new Set(eras);
  else selectedQuoteEras = new Set(eras);
}

function cultureDeckLabel(type = activeCultureDeck) {
  return type === 'literature' ? 'Classic Literature' : 'Famous Quotes';
}

function renderCultureEraSelection() {
  const cards = cultureDeckForType();
  const selectedEras = selectedCultureErasForType();
  const selectedCardCount = cards.filter(card => selectedEras.has(card.era)).length;
  const allSelected = selectedEras.size === cultureEraOrder.length;

  $('culture-era-selection-deck-name').textContent = `${cultureDeckLabel()} deck`;
  $('culture-era-selection-title').textContent = `Choose ${activeCultureDeck === 'literature' ? 'publication' : 'attribution'} periods`;
  $('culture-era-selection-intro').textContent = 'Select one or more periods to build your study set.';
  $('culture-era-count-all').textContent = `(${cards.length})`;
  cultureEraOrder.forEach(era => {
    const count = cards.filter(card => card.era === era).length;
    $(`culture-era-count-${era}`).textContent = `${count} ${activeCultureDeck === 'literature' ? 'books' : 'quotes'}`;
  });
  document.querySelectorAll('[data-culture-era]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedEras.has(button.dataset.cultureEra)));
  });
  $('continue-culture-era-selection').disabled = selectedCardCount === 0;
  $('culture-era-selection-summary').textContent = selectedCardCount
    ? (allSelected ? `All ${cards.length} ${activeCultureDeck === 'literature' ? 'books' : 'quotes'} selected.` : `${selectedCardCount} ${activeCultureDeck === 'literature' ? 'books' : 'quotes'} selected across ${selectedEras.size} period${selectedEras.size === 1 ? '' : 's'}.`)
    : 'Select one or more time periods.';
}

function showCultureEraSelection(type) {
  activeCultureDeck = type;
  if (!selectedCultureErasForType(type).size) setSelectedCultureEras(type, cultureEraOrder);
  renderCultureEraSelection();
  show('culture-era-selection');
}

function updateCultureDeckLabels() {
  $('famous-quotes-count').textContent = `${famousQuotesDeck.length} quotations · 6 periods`;
  $('classic-literature-count').textContent = `${classicLiteratureDeck.length} books · 6 periods`;
}

function updateDeckSearch() {
  const input = $('deck-search-input');
  if (!input) return;
  const query = normaliseDeckSearch(input.value);
  const cards = [...document.querySelectorAll('#deck-grid .deck-card')];
  const matches = cards.filter(card => normaliseDeckSearch(card.textContent).includes(query));

  cards.forEach(card => card.classList.toggle('hidden', query !== '' && !matches.includes(card)));
  document.querySelectorAll('#deck-grid .deck-folder').forEach(folder => {
    const folderCards = [...folder.querySelectorAll('.deck-card')];
    const matchingCards = folderCards.filter(card => !card.classList.contains('hidden'));
    const hasVisibleDeck = matchingCards.length > 0;
    folder.classList.toggle('hidden', query !== '' && !hasVisibleDeck);
    const detail = folder.querySelector('.deck-detail');
    if (detail) {
      detail.textContent = query
        ? `${matchingCards.length} matching deck${matchingCards.length === 1 ? '' : 's'}`
        : `${folderCards.length} deck${folderCards.length === 1 ? '' : 's'}`;
    }
  });
  $('clear-deck-search').classList.toggle('hidden', query === '');
  $('deck-search-empty').classList.toggle('hidden', query === '' || matches.length > 0);
  $('deck-search-status').textContent = query
    ? `${matches.length} deck${matches.length === 1 ? '' : 's'} found.`
    : `${cards.length} decks available.`;
}

function clearDeckSearch() {
  const input = $('deck-search-input');
  if (!input || input.value === '') return updateDeckSearch();
  input.value = '';
  updateDeckSearch();
}

function openFlagPreview(image) {
  const dialog = $('flag-preview');
  const label = image.dataset.previewLabel || image.alt.replace(/\. Select to enlarge\.$/, '') || 'Flag preview';
  $('flag-preview-title').textContent = label;
  $('flag-preview-image').src = image.dataset.largeUrl || image.src;
  $('flag-preview-image').alt = label === 'Flag preview' ? '' : label;
  if (!dialog.open) dialog.showModal();
  $('close-flag-preview').focus();
}

function openSymbolPreview(symbol) {
  const dialog = $('symbol-preview');
  const name = symbol.dataset.symbolName || 'Symbol';
  $('symbol-preview-title').textContent = `${name} preview`;
  $('symbol-preview-glyph').textContent = symbol.dataset.symbol || '';
  $('symbol-preview-description').textContent = symbol.dataset.symbolDescription || '';
  if (!dialog.open) dialog.showModal();
  $('close-symbol-preview').focus();
}

function fetchWithTimeout(url, timeout = 8000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);
  return fetch(url, { signal: controller.signal }).finally(() => window.clearTimeout(timer));
}

const countryContinents = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];
const politicalGroupOrder = ['sovereign', 'territories', 'constituent', 'limited'];

const politicalDeckConfigs = {
  world: { title: 'World Countries', singular: 'place', plural: 'places', cardKicker: 'World place', countId: 'world-count' },
  sovereign: { title: 'Sovereign States', singular: 'state', plural: 'states', cardKicker: 'Sovereign state', countId: 'country-count', sourceUrl: 'https://www.un.org/en/model-united-nations/un-glance' },
  territories: { title: 'Territories & Dependencies', singular: 'entity', plural: 'entities', cardKicker: 'Territory or dependency', countId: 'territories-count' },
  constituent: { title: 'Constituent & Autonomous Regions', singular: 'entity', plural: 'entities', cardKicker: 'Constituent or autonomous region', countId: 'constituent-regions-count' },
  limited: { title: 'Limited-Recognition & Disputed States', singular: 'entity', plural: 'entities', cardKicker: 'Contested political status', countId: 'limited-recognition-count' }
};

// 193 UN Member States plus the two UN observer States. Keeping this list
// explicit makes the Sovereign States deck stable even when a data source
// describes a territory as a "country" or changes an independence flag.
const sovereignStateCodes = new Set(`AFG ALB DZA AND AGO ATG ARG ARM AUS AUT AZE
BHS BHR BGD BRB BLR BEL BLZ BEN BTN BOL BIH BWA BRA BRN BGR BFA BDI
CPV KHM CMR CAN CAF TCD CHL CHN COL COM COG COD CRI CIV HRV CUB CYP CZE
DNK DJI DMA DOM ECU EGY SLV GNQ ERI EST SWZ ETH FJI FIN FRA GAB GMB GEO
DEU GHA GRC GRD GTM GIN GNB GUY HTI HND HUN ISL IND IDN IRN IRQ IRL ISR
ITA JAM JPN JOR KAZ KEN KIR PRK KOR KWT KGZ LAO LVA LBN LSO LBR LBY LIE
LTU LUX MDG MWI MYS MDV MLI MLT MHL MRT MUS MEX FSM MDA MCO MNG MNE MAR
MOZ MMR NAM NRU NPL NLD NZL NIC NER NGA MKD NOR OMN PAK PLW PAN PNG PRY
PER PHL POL PRT QAT ROU RUS RWA KNA LCA VCT WSM SMR STP SAU SEN SRB SYC
SLE SGP SVK SVN SLB SOM ZAF SSD ESP LKA SDN SUR SWE CHE SYR TJK THA TLS
TGO TON TTO TUN TUR TKM TUV UGA UKR ARE GBR TZA USA URY UZB VUT VEN VNM
YEM ZMB ZWE PSE VAT`.split(/\s+/));

// These groups are primary learning categories, not claims that political
// status is simple or universally agreed. The context field explains the
// distinction on each card and links out for further reading.
const politicalEntityMetadata = {
  PSE: { group: 'sovereign', name: 'State of Palestine', politicalStatus: 'Sovereign state — UN non-member observer State', politicalContext: 'The State of Palestine has UN non-member observer State status. Its recognition and territorial status remain politically contested.', sourceUrl: 'https://www.un.org/en/about-us/non-member-states' },
  VAT: { group: 'sovereign', name: 'Holy See (Vatican City)', politicalStatus: 'Sovereign state — UN non-member observer State', politicalContext: 'The Holy See conducts Vatican City foreign relations and holds UN observer State status.', sourceUrl: 'https://www.un.org/en/about-us/non-member-states' },

  ABW: { group: 'constituent', politicalStatus: 'Constituent country of the Kingdom of the Netherlands', politicalContext: 'Aruba governs its internal affairs as a constituent country; the Kingdom of the Netherlands handles matters such as defence and foreign relations.' },
  CUW: { group: 'constituent', politicalStatus: 'Constituent country of the Kingdom of the Netherlands', politicalContext: 'Curacao governs its internal affairs as a constituent country; the Kingdom of the Netherlands handles matters such as defence and foreign relations.' },
  SXM: { group: 'constituent', politicalStatus: 'Constituent country of the Kingdom of the Netherlands', politicalContext: 'Sint Maarten governs its internal affairs as a constituent country; the Kingdom of the Netherlands handles matters such as defence and foreign relations.' },
  FRO: { group: 'constituent', politicalStatus: 'Self-governing territory within the Kingdom of Denmark', politicalContext: 'The Faroe Islands have extensive self-government while Denmark retains responsibility for areas including defence and citizenship.' },
  GRL: { group: 'constituent', politicalStatus: 'Self-governing territory within the Kingdom of Denmark', politicalContext: 'Greenland has home rule and broad self-government; Denmark retains responsibility for defence and foreign policy in consultation with Greenland.' },
  HKG: { group: 'constituent', politicalStatus: 'Special Administrative Region of China', politicalContext: 'Hong Kong is a Special Administrative Region of China with a distinct legal and economic system under the Basic Law.' },
  MAC: { group: 'constituent', politicalStatus: 'Special Administrative Region of China', politicalContext: 'Macao is a Special Administrative Region of China with a distinct legal and economic system under the Basic Law.' },
  NCL: { group: 'constituent', politicalStatus: 'Special collectivity of France', politicalContext: 'New Caledonia has a distinct constitutional status within France, with substantial local powers and an ongoing debate about its future status.' },
  PYF: { group: 'constituent', politicalStatus: 'Autonomous overseas collectivity of France', politicalContext: 'French Polynesia has its own institutions and substantial autonomy while remaining part of the French Republic.' },
  ENG: { group: 'constituent', politicalStatus: 'Constituent country of the United Kingdom', politicalContext: 'England is one of the four constituent countries of the United Kingdom. Unlike the other three, it has no separate devolved legislature.' },
  SCT: { group: 'constituent', politicalStatus: 'Constituent country of the United Kingdom with devolved government', politicalContext: 'Scotland remains part of the United Kingdom and has a devolved Parliament with powers over many domestic matters.' },
  WLS: { group: 'constituent', politicalStatus: 'Constituent country of the United Kingdom with devolved government', politicalContext: 'Wales remains part of the United Kingdom and has a devolved Parliament and Government responsible for many domestic matters.' },
  NIR: { group: 'constituent', politicalStatus: 'Constituent country of the United Kingdom with devolved government', politicalContext: 'Northern Ireland remains part of the United Kingdom and has a devolved Assembly and Executive, subject to the arrangements of the Good Friday Agreement.' },
  ALA: { group: 'constituent', politicalStatus: 'Autonomous region of Finland', politicalContext: 'The Aland Islands are a Swedish-speaking, demilitarised autonomous region of Finland with their own parliament.' },
  COK: { group: 'constituent', politicalStatus: 'Self-governing state in free association with New Zealand', politicalContext: 'The Cook Islands governs its own affairs in free association with New Zealand and can enter treaties in its own right.', sourceUrl: 'https://www.mfat.govt.nz/en/countries-and-regions/australia-and-pacific/cook-islands' },
  NIU: { group: 'constituent', politicalStatus: 'Self-governing state in free association with New Zealand', politicalContext: 'Niue governs its own affairs in free association with New Zealand and has its own constitution and government.', sourceUrl: 'https://www.dfat.gov.au/geo/niue/niue-country-brief' },

  XKX: { group: 'limited', politicalStatus: 'Partially recognised state', politicalContext: 'Kosovo declared independence from Serbia in 2008. It is recognised by many states but not by Serbia and is not a UN Member State.' },
  TWN: { group: 'limited', politicalStatus: 'Self-governing de facto state with limited diplomatic recognition', politicalContext: 'Taiwan is governed by the Republic of China. The People’s Republic of China claims it, and only a small number of states maintain formal diplomatic recognition of Taiwan.' },
  ESH: { group: 'limited', name: 'Western Sahara', politicalStatus: 'Disputed territory with a partially recognised claimant state', politicalContext: 'Western Sahara is claimed largely by Morocco, while the Polisario Front seeks independence through the Sahrawi Arab Democratic Republic. The UN lists it as a Non-Self-Governing Territory.' },
  CYP_N: { group: 'limited', name: 'Northern Cyprus', politicalStatus: 'De facto state with limited recognition', politicalContext: 'Northern Cyprus governs the north of Cyprus and is recognised as a state only by Turkey; the UN regards the Republic of Cyprus as the state on the island.' },
  ABK: { group: 'limited', name: 'Abkhazia', politicalStatus: 'De facto state with limited recognition', politicalContext: 'Abkhazia operates separately from Georgia and is recognised by a small number of states; most states regard it as part of Georgia.' },
  SOS: { group: 'limited', name: 'South Ossetia', politicalStatus: 'De facto state with limited recognition', politicalContext: 'South Ossetia operates separately from Georgia and is recognised by a small number of states; most states regard it as part of Georgia.' },
  TNS: { group: 'limited', name: 'Transnistria', politicalStatus: 'De facto state without UN-member recognition', politicalContext: 'Transnistria operates separately from Moldova but is internationally recognised as part of Moldova.' },
  SML: { group: 'limited', name: 'Somaliland', politicalStatus: 'De facto state with limited recognition', politicalContext: 'Somaliland has operated separately from Somalia since 1991. Israel has recognised it, while the UN and most states continue to treat it as part of Somalia.', sourceUrl: 'https://dppa.un.org/en/speeches-and-statements/asg-khiari-warns-security-council-of-regional-risks-following-israels' },

  AIA: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'Anguilla is a self-governing British Overseas Territory; the United Kingdom is responsible for its sovereignty and international relations.' },
  BMU: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'Bermuda is a self-governing British Overseas Territory; the United Kingdom is responsible for its sovereignty and international relations.' },
  CYM: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'The Cayman Islands are a self-governing British Overseas Territory; the United Kingdom is responsible for its sovereignty and international relations.' },
  GIB: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'Gibraltar is a British Overseas Territory with internal self-government; the United Kingdom is responsible for sovereignty and international relations.' },
  MSR: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'Montserrat is a British Overseas Territory with local self-government; the United Kingdom is responsible for sovereignty and international relations.' },
  SHN: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'Saint Helena, Ascension and Tristan da Cunha are a British Overseas Territory under United Kingdom sovereignty.' },
  TCA: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'The Turks and Caicos Islands are a British Overseas Territory with local self-government; the United Kingdom is responsible for sovereignty and international relations.' },
  VGB: { group: 'territories', politicalStatus: 'British Overseas Territory', politicalContext: 'The British Virgin Islands are a British Overseas Territory with local self-government; the United Kingdom is responsible for sovereignty and international relations.', sourceUrl: 'https://www.gov.uk/foreign-travel-advice/british-virgin-islands' },
  ASM: { group: 'territories', politicalStatus: 'Unincorporated territory of the United States', politicalContext: 'American Samoa is an unincorporated United States territory with local self-government.' },
  GUM: { group: 'territories', politicalStatus: 'Unincorporated territory of the United States', politicalContext: 'Guam is an unincorporated United States territory with local self-government.' },
  MNP: { group: 'territories', politicalStatus: 'Commonwealth in political union with the United States', politicalContext: 'The Northern Mariana Islands are a self-governing commonwealth in political union with the United States.' },
  PRI: { group: 'territories', politicalStatus: 'Unincorporated territory of the United States', politicalContext: 'Puerto Rico is an unincorporated United States territory with local self-government.' },
  VIR: { group: 'territories', politicalStatus: 'Unincorporated territory of the United States', politicalContext: 'The United States Virgin Islands are an unincorporated United States territory with local self-government.' },
  IMN: { group: 'territories', politicalStatus: 'Crown Dependency', politicalContext: 'The Isle of Man is self-governing Crown Dependency. It is not part of the United Kingdom, though the UK handles defence and international representation.' },
  JEY: { group: 'territories', politicalStatus: 'Crown Dependency', politicalContext: 'Jersey is self-governing Crown Dependency. It is not part of the United Kingdom, though the UK handles defence and international representation.' },
  GGY: { group: 'territories', politicalStatus: 'Crown Dependency', politicalContext: 'Guernsey is self-governing Crown Dependency. It is not part of the United Kingdom, though the UK handles defence and international representation.' },
  GLP: { group: 'territories', politicalStatus: 'Overseas department and region of France', politicalContext: 'Guadeloupe is an overseas department and region of France, and is part of the French Republic.' },
  GUF: { group: 'territories', politicalStatus: 'Overseas department and region of France', politicalContext: 'French Guiana is an overseas department and region of France, and is part of the French Republic.' },
  MTQ: { group: 'territories', politicalStatus: 'Overseas department and region of France', politicalContext: 'Martinique is an overseas department and region of France, and is part of the French Republic.' },
  REU: { group: 'territories', politicalStatus: 'Overseas department and region of France', politicalContext: 'Reunion is an overseas department and region of France, and is part of the French Republic.' },
  MAF: { group: 'territories', politicalStatus: 'Overseas collectivity of France', politicalContext: 'Saint Martin is an overseas collectivity of France on the northern part of the island of Saint Martin.' }
};

const politicalEntitySupplements = [
  { id: 'VAT', iso2: 'VA', name: 'Holy See (Vatican City)', capital: 'Vatican City', population: 882, area: 0.44, continent: 'Europe', region: 'Southern Europe', language: 'Italian', currency: 'Euro', government: 'Elective absolute monarchy' },
  { id: 'PSE', iso2: 'PS', name: 'State of Palestine', capital: 'East Jerusalem (claimed); Ramallah (administrative centre)', population: null, area: null, continent: 'Asia', region: 'Western Asia', language: 'Arabic', currency: 'Israeli new shekel; Jordanian dinar', government: 'Semi-presidential republic' },
  { id: 'ENG', name: 'England', capital: 'London', population: 56500000, area: 130279, continent: 'Europe', region: 'Northern Europe', language: 'English', currency: 'Pound sterling', government: 'Constituent country within a constitutional monarchy' },
  { id: 'SCT', name: 'Scotland', capital: 'Edinburgh', population: 5490000, area: 77933, continent: 'Europe', region: 'Northern Europe', language: 'English; Scottish Gaelic; Scots', currency: 'Pound sterling', government: 'Constituent country with devolved government' },
  { id: 'WLS', name: 'Wales', capital: 'Cardiff', population: 3140000, area: 20782, continent: 'Europe', region: 'Northern Europe', language: 'English; Welsh', currency: 'Pound sterling', government: 'Constituent country with devolved government' },
  { id: 'NIR', name: 'Northern Ireland', capital: 'Belfast', population: 1920000, area: 14130, continent: 'Europe', region: 'Northern Europe', language: 'English; Irish; Ulster Scots', currency: 'Pound sterling', government: 'Constituent country with devolved government' },
  { id: 'ALA', name: 'Aland Islands', capital: 'Mariehamn', population: 30500, area: 1580, continent: 'Europe', region: 'Northern Europe', language: 'Swedish', currency: 'Euro', government: 'Autonomous region of Finland' },
  { id: 'COK', name: 'Cook Islands', capital: 'Avarua', population: 15000, area: 240, continent: 'Oceania', region: 'Polynesia', language: 'English; Cook Islands Maori', currency: 'New Zealand dollar; Cook Islands dollar', government: 'Self-governing parliamentary democracy in free association' },
  { id: 'NIU', name: 'Niue', capital: 'Alofi', population: 1700, area: 261, continent: 'Oceania', region: 'Polynesia', language: 'Niuean; English', currency: 'New Zealand dollar', government: 'Self-governing parliamentary democracy in free association' },
  { id: 'XKX', name: 'Kosovo', capital: 'Pristina', population: 1760000, area: 10887, continent: 'Europe', region: 'Southeast Europe', language: 'Albanian; Serbian', currency: 'Euro', government: 'Parliamentary republic' },
  { id: 'TWN', name: 'Taiwan', capital: 'Taipei', population: 23400000, area: 36197, continent: 'Asia', region: 'East Asia', language: 'Mandarin Chinese', currency: 'New Taiwan dollar', government: 'Semi-presidential republic' },
  { id: 'ESH', name: 'Western Sahara', capital: 'El Aaiun (claimed)', population: null, area: 266000, continent: 'Africa', region: 'North Africa', language: 'Arabic; Spanish', currency: 'Moroccan dirham; Sahrawi peseta', government: 'Disputed' },
  { id: 'CYP_N', name: 'Northern Cyprus', capital: 'North Nicosia', population: null, area: 3355, continent: 'Asia', region: 'Western Asia', language: 'Turkish', currency: 'Turkish lira', government: 'Semi-presidential republic' },
  { id: 'ABK', name: 'Abkhazia', capital: 'Sukhumi', population: null, area: 8660, continent: 'Asia', region: 'Caucasus', language: 'Abkhaz; Russian', currency: 'Russian ruble', government: 'Semi-presidential republic' },
  { id: 'SOS', name: 'South Ossetia', capital: 'Tskhinvali', population: null, area: 3900, continent: 'Asia', region: 'Caucasus', language: 'Ossetian; Russian', currency: 'Russian ruble', government: 'Semi-presidential republic' },
  { id: 'TNS', name: 'Transnistria', capital: 'Tiraspol', population: null, area: 4163, continent: 'Europe', region: 'Eastern Europe', language: 'Russian; Romanian; Ukrainian', currency: 'Transnistrian ruble', government: 'Presidential republic' },
  { id: 'SML', name: 'Somaliland', capital: 'Hargeisa', population: null, area: 176120, continent: 'Africa', region: 'Horn of Africa', language: 'Somali; Arabic', currency: 'Somaliland shilling', government: 'Presidential republic' }
];

function continentForGeography(country) {
  if (country.region === 'Americas') return country.subregion === 'South America' ? 'South America' : 'North America';
  return country.region;
}

function continentForIso3(code) {
  return countryContinents.find(continent => continentCodes[continent].has(code));
}

function politicalGroupForCard(card) {
  const metadata = politicalEntityMetadata[card.id];
  if (metadata?.group) return metadata.group;
  if (sovereignStateCodes.has(card.id)) return 'sovereign';
  // The compact offline fallback has no ISO codes, but it consists only of
  // sovereign states. Any unclassified live-data entity belongs with the
  // territories until it is deliberately given a more specific grouping above.
  return card.id ? 'territories' : 'sovereign';
}

function politicalStatusFor(group, card, metadata) {
  if (metadata?.politicalStatus) return metadata.politicalStatus;
  if (group === 'sovereign') return 'UN Member State (sovereign country)';
  if (group === 'territories') return 'Territory or dependency';
  if (group === 'constituent') return 'Constituent or autonomous region';
  return 'Limited-recognition or disputed political entity';
}

function politicalContextFor(group, card, metadata) {
  if (metadata?.politicalContext) return metadata.politicalContext;
  if (group === 'sovereign') return 'This deck follows the common 195-state convention: 193 UN Member States plus the Holy See and the State of Palestine as UN observer States.';
  if (group === 'territories') return 'This entity is not a sovereign state. Its constitutional relationship with another state is central to its status.';
  if (group === 'constituent') return 'This entity has a distinct constitutional status or substantial self-government while sharing sovereignty or constitutional ties with another state.';
  return 'Recognition and sovereignty are contested, so the status is described carefully rather than treated as settled.';
}

function politicalCard(card, group) {
  const metadata = politicalEntityMetadata[card.id] || {};
  const config = politicalDeckConfigs[group];
  return {
    ...card,
    name: metadata.name || card.name,
    continent: card.continent || continentForIso3(card.id),
    politicalEntity: true,
    politicalGroup: group,
    politicalStatus: politicalStatusFor(group, card, metadata),
    politicalContext: politicalContextFor(group, card, metadata),
    politicalSourceUrl: metadata.sourceUrl || config.sourceUrl || wikipediaArticleUrl(metadata.name || card.name),
    cardKicker: config.cardKicker,
    deckName: config.title
  };
}

function rebuildPoliticalDecks() {
  const baseById = new Map(deck.filter(card => card.id).map(card => [card.id, card]));
  const cards = [...deck, ...politicalEntitySupplements.filter(card => !baseById.has(card.id))];
  const grouped = { world: [], sovereign: [], territories: [], constituent: [], limited: [] };
  cards.forEach(card => {
    const group = politicalGroupForCard(card);
    const politicalCardForGroup = politicalCard(card, group);
    grouped[group].push(politicalCardForGroup);
    grouped.world.push({
      ...politicalCardForGroup,
      cardKicker: `World: ${politicalCardForGroup.cardKicker}`,
      deckName: 'World'
    });
  });
  Object.values(grouped).forEach(cardsForGroup => cardsForGroup.sort((first, second) => displayCountryName(first.name).localeCompare(displayCountryName(second.name))));
  politicalDecks = grouped;
  Object.entries(politicalDeckConfigs).forEach(([key, config]) => {
    const count = politicalDecks[key].length;
    const element = $(config.countId);
    if (element) element.textContent = `${count} ${count === 1 ? config.singular : config.plural}`;
  });
}

function activePoliticalDeck() {
  return politicalDecks[activePoliticalDeckKey] || [];
}

function politicalDeckForGroups(groups) {
  return politicalGroupOrder
    .filter(group => groups.has(group))
    .flatMap(group => politicalDecks[group] || [])
    .sort((first, second) => displayCountryName(first.name).localeCompare(displayCountryName(second.name)));
}

function countryDeckForGroups() {
  return politicalDeckForGroups(selectedCountryGroups);
}

function capitalsDeckForGroups() {
  return worldCapitalsDeck.filter(card => selectedCapitalGroups.has(card.politicalGroup));
}

function activePoliticalConfig() {
  return politicalDeckConfigs[activePoliticalDeckKey];
}

function updatePoliticalDeckLabels() {
  $('country-selection-deck-name').textContent = 'World Countries deck';
  $('country-setup-deck-name').textContent = 'World Countries deck';
  $('country-selection-intro').textContent = 'Turn continents on or off to build your study set.';
}

function openWorldCountriesDeck() {
  activePoliticalDeckKey = 'world';
  selectedCountryGroups = new Set(politicalGroupOrder);
  selectedCountryScopes = new Set(countryContinents);
  updatePoliticalDeckLabels();
  renderCountryGroupSelection();
  show('country-prompt-selection');
}

function restoreCachedCountryDeck() {
  try {
    const cached = JSON.parse(localStorage.getItem(countryDeckCacheKey));
    if (cached?.borderCacheVersion === countryBorderCacheVersion && Array.isArray(cached.cards) && cached.cards.length > 100 && cached.cards.every(card => card.continent)) {
      deck = cached.cards;
      countryBorderDataReady = deck.some(card => Array.isArray(card.borders));
    }
  } catch (_) { /* Browsing can continue without local storage. */ }
}

function cacheCountryDeck() {
  try {
    if (deck.length > 100 && deck.every(card => card.continent)) {
      localStorage.setItem(countryDeckCacheKey, JSON.stringify({ borderCacheVersion: countryBorderCacheVersion, cards: deck }));
    }
  } catch (_) { /* Browser storage is optional for this static site. */ }
}

function countryDeckForScope() {
  const activeDeck = countryDeckForGroups();
  if (selectedCountryScopes.size === countryContinents.length) return activeDeck;
  return activeDeck.filter(card => selectedCountryScopes.has(card.continent));
}

function flagsDeckForScope() {
  if (selectedFlagScopes.size === countryContinents.length) return flagsDeck;
  return flagsDeck.filter(card => selectedFlagScopes.has(card.continent));
}

function capitalsDeckForScope() {
  const activeDeck = capitalsDeckForGroups();
  if (selectedCapitalScopes.size === countryContinents.length) return activeDeck;
  return activeDeck.filter(card => selectedCapitalScopes.has(card.continent));
}

function updateCountryScopeCounts() {
  const activeDeck = countryDeckForGroups();
  $('scope-count-all').textContent = `(${activeDeck.length})`;
  countryContinents.forEach(continent => {
    const count = activeDeck.filter(card => card.continent === continent).length;
    $(`scope-count-${continent.replaceAll(' ', '-')}`).textContent = `${count} ${count === 1 ? 'place' : 'places'}`;
  });
  renderCountryScopeSelection();
}

function updateCapitalScopeCounts() {
  const activeDeck = capitalsDeckForGroups();
  $('capital-scope-count-all').textContent = `(${activeDeck.length})`;
  countryContinents.forEach(continent => {
    const count = activeDeck.filter(card => card.continent === continent).length;
    $(`capital-scope-count-${continent.replaceAll(' ', '-')}`).textContent = `${count} capital${count === 1 ? '' : 's'}`;
  });
  renderCapitalScopeSelection();
}

function renderCapitalScopeSelection() {
  const selectedDeck = capitalsDeckForScope();
  const allSelected = selectedCapitalScopes.size === countryContinents.length;
  const groupDeck = capitalsDeckForGroups();
  document.querySelectorAll('[data-capital-scope]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedCapitalScopes.has(button.dataset.capitalScope)));
  });
  $('continue-capitals-selection').disabled = selectedCapitalScopes.size === 0;
  $('capitals-selection-summary').textContent = allSelected
    ? `All ${groupDeck.length} capitals selected.`
    : selectedCapitalScopes.size
      ? `${selectedDeck.length} capitals selected across ${selectedCapitalScopes.size} continent${selectedCapitalScopes.size === 1 ? '' : 's'}.`
      : 'Select one or more continents.';
}

function renderCountryScopeSelection() {
  const selectedDeck = countryDeckForScope();
  const activeDeck = countryDeckForGroups();
  const allSelected = selectedCountryScopes.size === countryContinents.length;
  document.querySelectorAll('[data-country-scope]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedCountryScopes.has(button.dataset.countryScope)));
  });
  document.querySelector('#country-selection-screen .scope-grid').setAttribute('aria-label', 'World Countries set');
  $('continue-country-selection').disabled = selectedCountryScopes.size === 0;
  $('country-selection-summary').textContent = allSelected
    ? `All ${activeDeck.length} places selected.`
    : selectedCountryScopes.size
      ? `${selectedDeck.length} places selected across ${selectedCountryScopes.size} continent${selectedCountryScopes.size === 1 ? '' : 's'}.`
      : 'Select one or more continents.';
}

function renderPoliticalGroupSelection(type) {
  const isCapital = type === 'capital';
  const groups = isCapital ? selectedCapitalGroups : selectedCountryGroups;
  const deck = isCapital ? capitalsDeckForGroups() : countryDeckForGroups();
  const prefix = isCapital ? 'capital' : 'country';
  document.querySelectorAll(`[data-${prefix}-group]`).forEach(button => {
    const group = button.dataset[`${prefix}Group`];
    const count = isCapital
      ? worldCapitalsDeck.filter(card => card.politicalGroup === group).length
      : (politicalDecks[group] || []).length;
    button.setAttribute('aria-pressed', String(groups.has(group)));
    const countElement = button.querySelector('span');
    if (countElement) countElement.textContent = `${count} ${isCapital ? (count === 1 ? 'capital' : 'capitals') : (count === 1 ? 'place' : 'places')}`;
  });
  $(`continue-${prefix}-groups`).disabled = groups.size === 0 || deck.length === 0;
  $(`${prefix}-group-selection-summary`).textContent = groups.size === politicalGroupOrder.length
    ? `All ${deck.length} ${isCapital ? 'capitals' : 'places'} selected.`
    : groups.size
      ? `${deck.length} ${isCapital ? 'capitals' : 'places'} selected across ${groups.size} group${groups.size === 1 ? '' : 's'}.`
      : 'Select one or more groups.';
}

function renderCountryGroupSelection() {
  renderPoliticalGroupSelection('country');
}

function renderCapitalGroupSelection() {
  renderPoliticalGroupSelection('capital');
}

function updateFlagScopeCounts() {
  $('flag-scope-count-all').textContent = `${flagsDeck.length} flags`;
  countryContinents.forEach(continent => {
    const count = flagsDeck.filter(card => card.continent === continent).length;
    $(`flag-scope-count-${continent.replaceAll(' ', '-')}`).textContent = `${count} flag${count === 1 ? '' : 's'}`;
  });
  renderFlagScopeSelection();
}

function renderFlagScopeSelection() {
  const selectedDeck = flagsDeckForScope();
  const allSelected = selectedFlagScopes.size === countryContinents.length;
  document.querySelectorAll('[data-flag-scope]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedFlagScopes.has(button.dataset.flagScope)));
  });
  $('continue-flags-selection').disabled = selectedFlagScopes.size === 0;
  $('flags-selection-summary').textContent = allSelected
    ? `All ${flagsDeck.length} flags selected.`
    : selectedFlagScopes.size
      ? `${selectedDeck.length} flags selected across ${selectedFlagScopes.size} continent${selectedFlagScopes.size === 1 ? '' : 's'}.`
      : 'Select one or more continents.';
}

function elementsDeckForPeriods() {
  return elementsDeck.filter(card => selectedElementPeriods.has(card.period));
}

function renderElementPeriodSelection() {
  const selectedDeck = elementsDeckForPeriods();
  document.querySelectorAll('[data-element-period]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedElementPeriods.has(Number(button.dataset.elementPeriod))));
  });
  $('elements-period-summary').textContent = selectedElementPeriods.size === elementPeriods.length
    ? `All ${elementsDeck.length} elements selected.`
    : selectedElementPeriods.size
      ? `${selectedDeck.length} elements selected across ${selectedElementPeriods.size} row${selectedElementPeriods.size === 1 ? '' : 's'}.`
      : 'Select one or more rows.';
}

function isCountryCard(card) {
  return Boolean(card) && !card.communication && !card.element && !card.characteristics && !card.meaning && !card.timePeriod && !card.logic && !card.religion && !card.networking && !card.mentalArithmetic && !card.usState && !card.usPresident && !card.australianPrimeMinister && !card.ism && !card.knowledgeDeck && !card.advancement && !card.dinosaur && !card.dinosaurTerm && !card.worldCapital && !card.flag && !card.vocabulary && !card.famousQuote && !card.visualArt && !card.classicLiterature && !card.nutrition && !card.bodyPart && !card.countryBorders && !card.symbology;
}

function wikipediaArticleUrl(title) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(String(title).trim().replace(/\s+/g, '_'))}`;
}

function wikipediaSearchUrl(query) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(String(query).trim())}`;
}

function wikiquoteSearchUrl(query) {
  return `https://en.wikiquote.org/w/index.php?search=${encodeURIComponent(String(query).trim())}`;
}

function wiktionaryEntryUrl(term) {
  return `https://en.wiktionary.org/wiki/${encodeURIComponent(String(term).trim().replace(/\s+/g, '_'))}`;
}

function topicNameForReference(card) {
  const topic = String(card.name || '').replace(/^[^:]+:\s*/, '');
  const articleTitleOverrides = {
    'G. W. F. Hegel': 'Georg Wilhelm Friedrich Hegel',
    'Søren Kierkegaard': 'Søren Kierkegaard',
    'Vedānta': 'Vedanta',
    'Nyāya': 'Nyaya',
    'Coke smelting for iron': 'Abraham Darby I',
    'Movable-type printing press': 'Printing press'
  };
  return articleTitleOverrides[topic] || topic;
}

function sourceReferenceForCard(card) {
  if (!card || card.arithmetic || card.mentalArithmetic || card.visualArt || card.classicLiterature || card.nutrition) return null;

  if (card.womenHistory) return { label: 'Read more about this person', url: card.sourceUrl };
  if (card.worldWarFlashcard) return { label: 'Read the historical source', url: card.sourceUrl };

  if (card.vocabulary) {
    return { label: 'Look it up on Wiktionary', url: wiktionaryEntryUrl(card.word || card.name) };
  }
  if (card.famousQuote) {
    return { label: 'Explore this quote on Wikiquote', url: wikiquoteSearchUrl(card.quote) };
  }
  if (card.flag) {
    return { label: 'Read about this flag on Wikipedia', url: wikipediaArticleUrl(`Flag of ${displayCountryName(card.name)}`) };
  }
  if (card.countryBorders || card.island) return null;
  if (card.symbology) {
    return { label: 'Read more on Wikipedia', url: wikipediaArticleUrl(card.name) };
  }
  if (card.stateTerminology) {
    return { label: card.sourceUrl ? 'Read the reference source' : 'Read more on Wikipedia', url: card.sourceUrl || wikipediaArticleUrl(card.name) };
  }
  if (card.politicalEntity || isCountryCard(card) || card.worldCapital) return null;
  if (card.usState) {
    return { label: 'Read about this state on Wikipedia', url: wikipediaSearchUrl(`${card.name} state`) };
  }
  if (card.advancement || card.logic) {
    return { label: 'Explore this topic on Wikipedia', url: wikipediaSearchUrl(topicNameForReference(card)) };
  }
  if (card.meaning) {
    return { label: 'Look it up on Wiktionary', url: wiktionaryEntryUrl(card.name) };
  }

  return { label: 'Read more on Wikipedia', url: wikipediaArticleUrl(topicNameForReference(card)) };
}

function appendReferenceLink(card) {
  const reference = sourceReferenceForCard(card);
  const factList = $('fact-list');
  if (!reference || !factList || factList.querySelector('.reference-link')) return;

  const link = document.createElement('a');
  link.className = 'reference-link';
  link.href = reference.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = reference.label;
  factList.append(link);
  if (card.worldWarFlashcard) {
    const maps = createWorldWarMapLinks(card.worldWarLocations);
    if (maps) factList.append(maps);
  }
  window.requestAnimationFrame(sizeFlashcardToAnswer);
}

const flagFactNameAliases = {
  'Bahamas, The': 'The Bahamas', 'Brunei Darussalam': 'Brunei', 'Congo, Dem. Rep.': 'Democratic Republic of the Congo', 'Congo, Rep.': 'Republic of the Congo', 'Cote d\'Ivoire': 'Cote d\'Ivoire', 'Egypt, Arab Rep.': 'Egypt', 'Gambia, The': 'The Gambia', 'Iran, Islamic Rep.': 'Iran', "Korea, Dem. People's Rep.": 'Korea, North', 'Korea, Rep.': 'Korea, South', 'Kyrgyz Republic': 'Kyrgyzstan', 'Lao PDR': 'Laos', 'Micronesia, Fed. Sts.': 'Micronesia, Federated States of', 'Myanmar': 'Burma', 'Naoero': 'Nauru', 'Puerto Rico (US)': 'Puerto Rico', 'Russian Federation': 'Russia', 'Slovak Republic': 'Slovakia', 'Somalia, Fed. Rep.': 'Somalia', 'St. Kitts and Nevis': 'Saint Kitts and Nevis', 'St. Lucia': 'Saint Lucia', 'St. Martin (French part)': 'Saint Martin', 'St. Vincent and the Grenadines': 'Saint Vincent and the Grenadines', 'Syrian Arab Republic': 'Syria', 'Turkiye': 'Turkey', 'Venezuela, RB': 'Venezuela', 'Viet Nam': 'Vietnam', 'Virgin Islands (U.S.)': 'Virgin Islands', 'Yemen, Rep.': 'Yemen'
};
const flagFactPathOverrides = {
  'United Arab Emirates': 'middle-east/ae.json', 'Central African Republic': 'africa/ct.json', 'Cote d\'Ivoire': 'africa/iv.json', 'Congo, Dem. Rep.': 'africa/cg.json', 'Congo, Rep.': 'africa/cf.json', 'Dominican Republic': 'central-america-n-caribbean/dr.json', 'Micronesia, Fed. Sts.': 'australia-oceania/fm.json', 'Korea, Rep.': 'east-n-southeast-asia/ks.json', 'Myanmar': 'east-n-southeast-asia/bm.json', 'Puerto Rico (US)': 'central-america-n-caribbean/rq.json', "Korea, Dem. People's Rep.": 'east-n-southeast-asia/kn.json', 'Somalia, Fed. Rep.': 'africa/so.json', 'Sint Maarten (Dutch part)': 'central-america-n-caribbean/nn.json'
};
const normaliseFlagName = name => String(name || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/the$/g, '');
const escapeHtml = text => String(text).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);

function geographyMapLinkMarkup(card) {
  const location = card.mapLocation;
  if (!location) return '';

  const [latitude, longitude] = location;
  const featureName = String(card.name || '').replace(/^[^:]+:\s*/, '');
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${latitude},${longitude}`)}`;

  return `<div class="fact-world-geography-map"><span>Map</span><a class="world-geography-map-link" href="${escapeHtml(googleMapsUrl)}" target="_blank" rel="noreferrer">View ${escapeHtml(featureName)} in Google Maps</a></div>`;
}

function politicalStatusUrlFor(card) {
  if (card.politicalSourceUrl) return card.politicalSourceUrl;
  const name = card.countryName || card.name;
  return politicalCard({ ...card, name }, politicalGroupForCard(card)).politicalSourceUrl;
}

function geographyResourceLinksMarkup(card, { politicalStatus = false, wikipedia = false, wikipediaName = '' } = {}) {
  const name = wikipediaName || card.countryName || displayCountryName(card.name);
  const links = [];
  if (politicalStatus) links.push(`<a href="${escapeHtml(politicalStatusUrlFor(card))}" target="_blank" rel="noreferrer">Political status URL</a>`);
  if (wikipedia) links.push(`<a href="${escapeHtml(wikipediaArticleUrl(name))}" target="_blank" rel="noreferrer">Wikipedia: ${escapeHtml(name)}</a>`);
  return links.length ? `<div class="fact-resource-links"><span>Further reading</span>${links.join('')}</div>` : '';
}

function flagParts(raw) {
  const text = new DOMParser().parseFromString(String(raw).replace(/<br\s*\/?\s*>/gi, '\n'), 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
  const descriptionMatch = text.match(/description:\s*(.*?)(?=meaning:|$)/i);
  const meaningMatch = text.match(/meaning:\s*(.*)$/i);
  return { description: descriptionMatch?.[1]?.trim() || '', symbology: meaningMatch?.[1]?.trim() || '' };
}

function buildFlagsDeck() {
  flagsDeck = deck.map(card => {
    const political = politicalCard(card, politicalGroupForCard(card));
    return { ...card, politicalSourceUrl: political.politicalSourceUrl, flag: true, cardKicker: 'National flag', deckName: 'Flags' };
  });
  $('flags-count').textContent = `${flagsDeck.length} flags`;
  updateFlagScopeCounts();
}

function buildWorldCapitalsDeck() {
  // Match the combined World deck: the loaded country data plus the political
  // geography supplements, with the same deduplication by ISO-style ID.
  const baseById = new Map(deck.filter(card => card.id).map(card => [card.id, card]));
  const worldPlaces = [...deck, ...politicalEntitySupplements.filter(card => !baseById.has(card.id))]
    .map(card => politicalCard(card, politicalGroupForCard(card)));
  worldCapitalsDeck = worldPlaces
    .filter(card => card.capital && card.capital !== 'Not available')
    .map(card => ({
      id: card.id,
      name: card.capital,
      countryName: card.name,
      countryPopulation: card.population,
      continent: card.continent,
      politicalGroup: card.politicalGroup,
      politicalSourceUrl: card.politicalSourceUrl,
      worldCapital: true,
      cardKicker: 'World capital',
      deckName: 'World Capitals'
    }));
  $('world-capitals-count').textContent = `${worldCapitalsDeck.length} capitals`;
  updateCapitalScopeCounts();
}

function normaliseCapitalName(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

function capitalStudyDataFor(card) {
  const choices = capitalStudyDataByCountry.get(card.id) || [];
  const target = normaliseCapitalName(card.name);
  return choices.find(choice => normaliseCapitalName(choice.name) === target)
    || choices.find(choice => target.includes(normaliseCapitalName(choice.name)) || normaliseCapitalName(choice.name).includes(target))
    || choices[0]
    || {};
}

function capitalYear(value) {
  const match = String(value || '').match(/^-?\d{1,4}/);
  return match ? match[0].replace(/^0+/, '') || '0' : '';
}

function capitalStudyFactEntries(card, facts = selectedFacts) {
  const data = capitalStudyDataFor(card);
  const curatedFacts = capitalFactsByCountry[card.id] || [];
  const population = Number.isFinite(data.population) ? data.population : null;
  const area = Number.isFinite(data.area) && data.area > 0 ? data.area : null;
  const countryPopulation = Number.isFinite(card.countryPopulation) && card.countryPopulation > 0 ? card.countryPopulation : null;
  const share = population && countryPopulation ? (population / countryPopulation) * 100 : null;
  const density = population && area ? population / area : null;
  const hasDensity = Number.isFinite(density) && density > 0;
  const formerCapitals = data.formerCapitals?.length ? data.formerCapitals.join(', ') : 'Not available';
  const fallbackHistory = data.capitalSince
    ? `It has been recorded as a national capital since ${capitalYear(data.capitalSince)}.`
    : data.inception
      ? `The city is recorded as founded or established in ${capitalYear(data.inception)}.`
      : 'Not available';
  const history = curatedFacts[0] || fallbackHistory;
  const capitalFact = curatedFacts[1]
    || (formerCapitals !== 'Not available' ? `Former national capital: ${formerCapitals}.` : 'Not available');
  const values = {
    population: ['City population', population ? number(population) : 'Not available'],
    nationalShare: ['Estimated share of the national population', share ? `About ${decimal(share)}%` : 'Not available'],
    density: ['City population density', hasDensity ? `${decimal(density)} people / kmÂ²` : 'Not available'],
    formerCapitals: ['Previous known capitals', formerCapitals],
    history: ['Historical fact', history],
    fun: ['Capital fact', capitalFact]
  };
  return facts.map(fact => ({
    label: values[fact]?.[0],
    value: values[fact]?.[1],
    density: fact === 'density' && hasDensity ? density : null
  })).filter(entry => entry.label && entry.value);
}

function capitalStudyFactsMarkup(card, facts = selectedFacts) {
  return capitalStudyFactEntries(card, facts)
    .map(({ label, value, density }) => `<div class="fact-world-capital${density ? ' fact-density' : ''}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}${density ? densityBandMarkup(density) : ''}</strong></div>`)
    .join('');
}

async function loadCapitalStudyData() {
  try {
    const query = `SELECT ?iso3 ?capitalLabel
      (MAX(?populationValue) AS ?population)
      (MAX(?areaValue) AS ?area)
      (SAMPLE(?capitalSinceValue) AS ?capitalSince)
      (SAMPLE(?inceptionValue) AS ?inception)
      (GROUP_CONCAT(DISTINCT ?formerCapitalLabel; separator="; ") AS ?formerCapitals)
      WHERE {
        ?country wdt:P298 ?iso3 ; wdt:P36 ?capital .
        OPTIONAL { ?capital wdt:P1082 ?populationValue . }
        OPTIONAL { ?capital wdt:P2046 ?areaValue . }
        OPTIONAL { ?capital wdt:P571 ?inceptionValue . }
        OPTIONAL {
          ?capital p:P1376 ?capitalStatement .
          ?capitalStatement ps:P1376 ?country .
          ?capitalStatement pq:P580 ?capitalSinceValue .
        }
        OPTIONAL {
          ?formerCapital p:P1376 ?formerCapitalStatement .
          ?formerCapitalStatement ps:P1376 ?country ; pq:P582 ?formerCapitalEnd .
          FILTER(?formerCapital != ?capital)
        }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      GROUP BY ?iso3 ?capitalLabel`;
    const response = await fetchWithTimeout(`https://query.wikidata.org/sparql?${new URLSearchParams({ query, format: 'json' })}`, 15000);
    const data = await response.json();
    if (!Array.isArray(data?.results?.bindings)) throw new Error('Invalid capital data response');
    const details = new Map();
    data.results.bindings.forEach(row => {
      const id = row.iso3?.value;
      const name = row.capitalLabel?.value;
      if (!id || !name) return;
      const formerCapitals = (row.formerCapitals?.value || '')
        .split(';')
        .map(value => value.trim())
        .filter(value => value && normaliseCapitalName(value) !== normaliseCapitalName(name));
      const entry = {
        name,
        population: Number(row.population?.value),
        area: Number(row.area?.value),
        capitalSince: row.capitalSince?.value || '',
        inception: row.inception?.value || '',
        formerCapitals
      };
      const entries = details.get(id) || [];
      entries.push(entry);
      details.set(id, entries);
    });
    capitalStudyDataByCountry = details;
    buildWorldCapitalsDeck();
    renderCapitalGroupSelection();
    renderCapitalScopeSelection();
  } catch (_) {
    /* Optional city data is sourced independently so the capitals deck remains usable offline. */
  }
}

function buildCountryBordersDeck() {
  const cardsByCode = new Map(deck.filter(card => card.id).map(card => [card.id, card]));
  countryBordersDeck = deck.map(card => {
    const political = politicalCard(card, politicalGroupForCard(card));
    const borders = [...new Set(card.borders || [])]
      .map(code => {
        const neighbouringCard = cardsByCode.get(code);
        const fallbackName = card.borderNames?.[code] || code;
        const name = neighbouringCard?.name || fallbackName;
        return {
          name,
          displayName: neighbouringCard ? displayCountryName(neighbouringCard.name) : fallbackName,
          pronunciation: neighbouringCard ? countryPronunciation(neighbouringCard) : pronunciationForPlace(name)
        };
      })
      .filter(country => country.displayName)
      .sort((first, second) => first.displayName.localeCompare(second.displayName));

    return {
      id: card.id,
      name: card.name,
      politicalSourceUrl: political.politicalSourceUrl,
      borderingCountries: borders,
      countryBorders: true,
      cardKicker: 'Country borders',
      deckName: 'Country Borders'
    };
  }).filter(card => card.borderingCountries.length);

  const detail = countryBordersDeck.length
    ? `${countryBordersDeck.length} countries with land borders`
    : (countryBorderDataReady ? 'Border data unavailable' : 'Loading border data…');
  $('country-borders-count').textContent = detail;
}

function renderCountryBordersMode() {
  const available = countryBordersDeck.length > 0;
  const loading = !countryBordersResolved;
  $('country-borders-basic').disabled = loading || !available;
  $('country-borders-input').disabled = loading || !available;
  $('country-borders-mode-status').textContent = loading
    ? 'Loading land-border data…'
    : (available ? `${countryBordersDeck.length} countries and territories with land borders are ready to study.` : 'Border data could not be loaded. Please refresh the page and try again.');
}

function finishCountryBordersLoading() {
  if (countryBordersResolved) return;
  countryBorderDataReady = true;
  buildCountryBordersDeck();
  countryBordersResolved = true;
  resolveCountryBordersLoaded();
  renderCountryBordersMode();
  renderCountryBordersSetup();
}

function renderCountryBordersSetup() {
  const count = countryBordersDeck.length;
  $('country-borders-begin').disabled = count === 0;
  $('country-borders-data-note').textContent = count
    ? `${count} countries have at least one land border. Maritime boundaries are not included.`
    : (countryBorderDataReady ? 'Border data could not be loaded. Please try refreshing the page.' : 'Loading border data…');
}

function borderingCountriesMarkup(card) {
  if (!card.borderingCountries.length) return 'None — this country has no land borders.';
  return card.borderingCountries.map(country => {
    const name = escapeHtml(country.displayName);
    const pronunciation = countryBordersPronunciationEnabled && country.pronunciation ? ` (${escapeHtml(country.pronunciation)})` : '';
    return `${name}${pronunciation}`;
  }).join(', ');
}

function borderQuestionText(card) {
  const count = card.borderingCountries.length;
  const subject = count === 1 ? 'country or territory' : 'countries or territories';
  const verb = count === 1 ? 'borders' : 'border';
  return `Which ${count} ${subject} ${verb} ${displayCountryName(card.name)}?`;
}

function normaliseBorderInput(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .replace(/^the/, '');
}

function prepareBorderInputChoices() {
  const choices = new Map();
  const addChoice = (value, canonical = value) => {
    const key = normaliseBorderInput(value);
    if (key && canonical) choices.set(key, canonical);
  };

  deck.forEach(card => {
    const displayName = displayCountryName(card.name);
    addChoice(displayName, displayName);
    addChoice(card.name, displayName);
  });
  countryBordersDeck.forEach(card => {
    const displayName = displayCountryName(card.name);
    addChoice(displayName, displayName);
    addChoice(card.name, displayName);
    card.borderingCountries.forEach(country => {
      addChoice(country.displayName, country.displayName);
      addChoice(country.name, country.displayName);
    });
  });

  borderInputCountryChoices = choices;
  renderBorderInputGhost('');
}

function borderInputGhostSuggestion(value) {
  const typed = String(value || '');
  if (!typed.trim()) return '';
  const typedLower = typed.toLocaleLowerCase();
  return [...new Set(borderInputCountryChoices.values())]
    .filter(name => name.toLocaleLowerCase().startsWith(typedLower))
    .sort((first, second) => first.localeCompare(second))[0] || '';
}

function isMobileBorderInput() {
  const userAgentIndicatesMobile = navigator.userAgentData?.mobile
    || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  return Boolean(userAgentIndicatesMobile) || window.matchMedia('(max-width: 900px) and (pointer: coarse)').matches;
}

function addBorderInputAnswerFromEnter() {
  if (isMobileBorderInput()) {
    const suggestion = $('border-input-search').dataset.ghostSuggestion;
    if (suggestion) setBorderInputSearchValue(suggestion);
  }
  addBorderInputAnswer();
}

function renderBorderInputGhost(value) {
  const typed = String(value || '');
  const suggestion = borderInputGhostSuggestion(typed);
  $('border-input-entered').textContent = typed;
  $('border-input-suggestion').textContent = suggestion ? suggestion.slice(typed.length) : '';
  $('border-input-search').dataset.ghostSuggestion = suggestion;
}

function borderInputSearchValue() {
  return borderInputTypedValue;
}

function focusBorderInputSearchAtEnd() {
  const input = $('border-input-search');
  input.focus();
  const range = document.createRange();
  range.setStartAfter($('border-input-entered'));
  range.collapse(true);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function setBorderInputSearchValue(value, moveCursor = false) {
  borderInputTypedValue = String(value || '');
  renderBorderInputGhost(borderInputTypedValue);
  if (moveCursor) focusBorderInputSearchAtEnd();
}

function setBorderInputSearchDisabled(disabled) {
  const input = $('border-input-search');
  input.contentEditable = String(!disabled);
  input.setAttribute('aria-disabled', String(disabled));
}

function renderBorderInputAnswers() {
  const expectedCount = borderInputCurrentCard?.borderingCountries.length || 0;
  $('border-input-answer-list').innerHTML = borderInputAnswers.map(answer => `<li class="border-answer-chip"><span>${escapeHtml(answer.name)}</span><button type="button" data-border-answer-key="${escapeHtml(answer.key)}" aria-label="Remove ${escapeHtml(answer.name)}"${borderInputLocked ? ' disabled' : ''}>×</button></li>`).join('');
  $('border-input-count').textContent = `${borderInputAnswers.length} of ${expectedCount} countr${expectedCount === 1 ? 'y' : 'ies'} added.`;
  $('border-input-submit').disabled = borderInputLocked || borderInputAnswers.length !== expectedCount;
}

function updateBorderInputScore() {
  $('border-input-score').textContent = `Score ${borderInputCorrectTotal} / ${borderInputPossibleTotal}`;
}

function drawBorderInputQuestion() {
  borderInputCurrentCard = borderInputRemaining.shift() || null;
  if (!borderInputCurrentCard) {
    $('border-input-card').classList.add('hidden');
    $('border-input-complete').classList.remove('hidden');
    $('border-input-progress-label').textContent = `${borderInputSessionTotal} / ${borderInputSessionTotal}`;
    $('border-input-progress-bar').style.width = '100%';
    $('border-input-result-summary').textContent = `You identified ${borderInputCorrectTotal} of ${borderInputPossibleTotal} land-border answers correctly across ${borderInputSessionTotal} countries.`;
    return;
  }

  borderInputAnswers = [];
  borderInputLocked = false;
  const viewed = borderInputSessionTotal - borderInputRemaining.length;
  $('border-input-title').textContent = borderQuestionText(borderInputCurrentCard);
  $('border-input-instructions').textContent = isMobileBorderInput()
    ? 'Enter to autocomplete and add.'
    : 'Tab for autocorrect and Enter to add.';
  $('border-input-progress-label').textContent = `${viewed} / ${borderInputSessionTotal}`;
  $('border-input-progress-bar').style.width = `${(viewed / borderInputSessionTotal) * 100}%`;
  setBorderInputSearchValue('');
  setBorderInputSearchDisabled(false);
  $('border-input-add').disabled = false;
  $('border-input-skip').disabled = false;
  $('border-input-message').textContent = '';
  $('border-input-feedback').innerHTML = '';
  $('border-input-feedback').classList.add('hidden');
  $('border-input-next').classList.add('hidden');
  $('border-input-card').classList.remove('hidden');
  renderBorderInputAnswers();
  window.requestAnimationFrame(focusBorderInputSearchAtEnd);
}

function startBorderInputSession() {
  prepareBorderInputChoices();
  borderInputRemaining = shuffle(countryBordersDeck);
  borderInputSessionTotal = borderInputRemaining.length;
  borderInputCorrectTotal = 0;
  borderInputPossibleTotal = 0;
  borderInputAnswers = [];
  borderInputLocked = false;
  $('border-input-complete').classList.add('hidden');
  $('border-input-card').classList.remove('hidden');
  updateBorderInputScore();
  show('country-borders-input');
  drawBorderInputQuestion();
}

function addBorderInputAnswer() {
  if (!borderInputCurrentCard || borderInputLocked) return;
  const key = normaliseBorderInput(borderInputSearchValue());
  const name = borderInputCountryChoices.get(key);
  const expectedCount = borderInputCurrentCard.borderingCountries.length;
  if (!name) {
    $('border-input-message').textContent = 'Choose a country from the autocomplete list.';
    return;
  }
  if (borderInputAnswers.some(answer => answer.key === normaliseBorderInput(name))) {
    $('border-input-message').textContent = 'That country is already in your answer list.';
    return;
  }
  if (borderInputAnswers.length >= expectedCount) {
    $('border-input-message').textContent = `You already have ${expectedCount} answers. Remove one to make a change.`;
    return;
  }
  borderInputAnswers.push({ key: normaliseBorderInput(name), name });
  setBorderInputSearchValue('', true);
  $('border-input-message').textContent = '';
  renderBorderInputAnswers();
}

function removeBorderInputAnswer(key) {
  if (borderInputLocked) return;
  borderInputAnswers = borderInputAnswers.filter(answer => answer.key !== key);
  $('border-input-message').textContent = '';
  renderBorderInputAnswers();
  focusBorderInputSearchAtEnd();
}

function checkBorderInputAnswers() {
  if (!borderInputCurrentCard || borderInputLocked) return;
  const expectedCountries = borderInputCurrentCard.borderingCountries;
  if (borderInputAnswers.length !== expectedCountries.length) return;

  const expectedKeys = new Set(expectedCountries.map(country => normaliseBorderInput(country.displayName)));
  const correctAnswers = borderInputAnswers.filter(answer => expectedKeys.has(answer.key));
  const incorrectAnswers = borderInputAnswers.filter(answer => !expectedKeys.has(answer.key));
  const suppliedKeys = new Set(borderInputAnswers.map(answer => answer.key));
  const missingAnswers = expectedCountries.filter(country => !suppliedKeys.has(normaliseBorderInput(country.displayName))).map(country => country.displayName);
  const score = correctAnswers.length;

  borderInputCorrectTotal += score;
  borderInputPossibleTotal += expectedCountries.length;
  borderInputLocked = true;
  setBorderInputSearchDisabled(true);
  $('border-input-add').disabled = true;
  $('border-input-skip').disabled = true;
  $('border-input-message').textContent = '';
  renderBorderInputAnswers();
  updateBorderInputScore();

  const feedback = [`<p><strong>${score} / ${expectedCountries.length} correct.</strong></p>`];
  if (incorrectAnswers.length) feedback.push(`<p><strong>Not neighbours:</strong> ${incorrectAnswers.map(answer => escapeHtml(answer.name)).join(', ')}.</p>`);
  if (missingAnswers.length) feedback.push(`<p><strong>Missing:</strong> ${missingAnswers.map(escapeHtml).join(', ')}.</p>`);
  if (score === expectedCountries.length) feedback.push('<p>Perfect — you named every neighbouring country.</p>');
  $('border-input-feedback').innerHTML = feedback.join('');
  $('border-input-feedback').classList.remove('hidden');
  $('border-input-next').textContent = borderInputRemaining.length ? 'NEXT COUNTRY' : 'FINISH SESSION';
  $('border-input-next').classList.remove('hidden');
  $('border-input-next').focus();
}

function skipBorderInputQuestion() {
  if (!borderInputCurrentCard || borderInputLocked) return;
  drawBorderInputQuestion();
}

async function loadFlagDetails() {
  if (flagDetailsPromise) return flagDetailsPromise;
  flagDetailsPromise = (async () => {
    try {
      const cached = JSON.parse(localStorage.getItem('polymath-flag-details-v1'));
      if (cached && Object.keys(cached).length > 100) {
        flagDetailsByName = cached;
        return;
      }
    } catch (_) { /* A fresh source request remains available. */ }

    try {
      const tree = await fetchWithTimeout('https://api.github.com/repos/factbook/factbook.json/git/trees/master?recursive=1').then(response => response.json());
      const paths = tree.tree.filter(item => item.path.endsWith('.json') && item.path !== 'meta/categories.json').map(item => item.path);
      const records = [];
      for (let index = 0; index < paths.length; index += 16) {
        const batch = await Promise.all(paths.slice(index, index + 16).map(async path => {
          try {
            const record = await fetchWithTimeout(`https://raw.githubusercontent.com/factbook/factbook.json/master/${path}`).then(response => response.json());
            return { path, name: record.Government?.['Country name']?.['conventional short form']?.text, parts: flagParts(record.Government?.Flag?.text) };
          } catch (_) { return null; }
        }));
        records.push(...batch.filter(record => record?.name && (record.parts.description || record.parts.symbology)));
      }
      const detailsBySourceName = new Map(records.map(record => [normaliseFlagName(record.name), record.parts]));
      const detailsByPath = new Map(records.map(record => [record.path, record.parts]));
      flagDetailsByName = Object.fromEntries(deck.map(card => {
        const name = flagFactNameAliases[card.name] || card.name;
        return [card.name, detailsBySourceName.get(normaliseFlagName(name)) || detailsByPath.get(flagFactPathOverrides[card.name]) || { description: '', symbology: '' }];
      }));
      try { localStorage.setItem('polymath-flag-details-v1', JSON.stringify(flagDetailsByName)); } catch (_) { /* Browser storage is optional. */ }
      if (currentCard?.flag) {
        renderFront(currentCard);
        renderBack(currentCard);
        appendReferenceLink(currentCard);
      }
    } catch (_) { /* The image remains available if the reference text cannot be reached. */ }
  })();
  return flagDetailsPromise;
}

async function loadDinosaurImages() {
  if (dinosaurImagesPromise) return dinosaurImagesPromise;
  dinosaurImagesPromise = (async () => {
    try {
      const cached = JSON.parse(localStorage.getItem('polymath-dinosaur-images-v1'));
      if (cached && Object.keys(cached).length === dinosaurDeck.length) {
        dinosaurImagesByName = cached;
        return;
      }
    } catch (_) { /* Fresh images can still be requested. */ }

    const entries = [];
    for (let index = 0; index < dinosaurDeck.length; index += 5) {
      const batch = await Promise.all(dinosaurDeck.slice(index, index + 5).map(async card => {
        const article = dinosaurImageArticleTitles[card.name] || card.name;
        try {
          const response = await fetchWithTimeout(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article.replaceAll(' ', '_'))}`);
          if (!response.ok) return [card.name, null];
          const summary = await response.json();
          return [card.name, summary.thumbnail?.source && summary.content_urls?.desktop?.page
            ? { source: summary.thumbnail.source, page: summary.content_urls.desktop.page }
            : null];
        } catch (_) { return [card.name, null]; }
      }));
      entries.push(...batch);
    }
    dinosaurImagesByName = Object.fromEntries(entries);
    try { localStorage.setItem('polymath-dinosaur-images-v1', JSON.stringify(dinosaurImagesByName)); } catch (_) { /* Browser storage is optional. */ }
    if (currentCard?.dinosaur) {
      renderFront(currentCard);
      renderBack(currentCard);
      appendReferenceLink(currentCard);
    }
  })();
  return dinosaurImagesPromise;
}

function removeCard(list, card) {
  const cardIndex = list.findIndex(item => sameCard(item, card));
  if (cardIndex !== -1) list.splice(cardIndex, 1);
}

function moveToPile(card, pile) {
  removeCard(knownCards, card);
  removeCard(needsWork, card);
  pile.push(card);
}

function renderPile(kind) {
  const isNeeds = kind === 'needs';
  const cards = isNeeds ? needsWork : knownCards;
  const list = $(`${isNeeds ? 'needs-work' : 'known'}-list`);
  const count = $(`${isNeeds ? 'needs-work-count' : 'known-count-live'}`);
  const emptyMessage = sessionDeck[0]?.communication ? (isNeeds ? 'Exercises you want to practise again appear here.' : 'Exercises you have finished appear here.') : (isNeeds ? 'Cards you mark for review appear here.' : 'Cards you know appear here.');
  count.textContent = cards.length;
  list.innerHTML = cards.length
    ? cards.map(card => `<li><button type="button" class="pile-card" data-pile="${kind}" data-card="${card.name}">${isCountryCard(card) || card.flag || card.countryBorders ? countryNameWithPronunciation(card, card.countryBorders ? countryBordersPronunciationEnabled : true) : escapeHtml(card.name)}</button></li>`).join('')
    : `<li>${emptyMessage}</li>`;
}

function renderPiles() {
  renderPile('needs');
  renderPile('known');
}

function updateStudyStatus() {
  const viewed = sessionTotal - remaining.length;
  $('progress-label').textContent = `${Math.max(viewed, 1)} / ${sessionTotal}`;
  $('progress-bar').style.width = `${sessionTotal ? (viewed / sessionTotal) * 100 : 0}%`;
  $('reviewing-badge').classList.toggle('hidden', !reviewingPile);
  $('resume-deck').classList.toggle('hidden', !reviewingPile);
}

function dinosaurFactEntries(card, facts = selectedFacts) {
  const labels = {
    diet: 'Diet',
    bodyType: 'Body type',
    period: 'Geologic period',
    size: 'Approximate size',
    location: 'Known from',
    feature: 'Defining feature'
  };
  return facts.map(fact => ({ label: labels[fact], value: card[fact] })).filter(entry => entry.label && entry.value);
}

function dinosaurImageMarkup(card, className = 'fact-dinosaur-image') {
  if (!selectedFacts.includes('image')) return '';
  const image = dinosaurImagesByName[card.name];
  if (image?.source && image?.page) {
    return `<div class="${className}"><span>Image</span><img src="${escapeHtml(image.source)}" alt="Image of ${escapeHtml(card.name)}" loading="lazy" /><a href="${escapeHtml(image.page)}" target="_blank" rel="noreferrer">Image source</a></div>`;
  }
  const message = dinosaurImagesPromise ? 'Loading an open-source image…' : 'Image will load when this deck opens.';
  return `<div class="${className} dinosaur-image-status"><span>Image</span><strong>${message}</strong></div>`;
}

function dinosaurFactsMarkup(card, facts = selectedFacts, className = 'fact-dinosaur') {
  return dinosaurFactEntries(card, facts)
    .map(({ label, value }) => `<div class="${className}"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');
}

function bodyPartFunctionsMarkup(card, className = 'fact-body-part') {
  return card.functions
    .map((value, index) => `<div class="${className}"><span>${index === 0 ? 'Primary function' : 'Also helps'}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');
}

function symbolVisualMarkup(card, className = 'symbol-visual') {
  return `<span class="${className}" data-symbol="${escapeHtml(card.symbol)}" data-symbol-name="${escapeHtml(card.name)}" data-symbol-description="${escapeHtml(card.description)}" tabindex="0" role="button" aria-label="Open a large version of the ${escapeHtml(card.name)} symbol">${escapeHtml(card.symbol)}</span>`;
}

function presidentFactEntries(card, facts = selectedFacts) {
  const values = {
    number: ['Presidential number', card.number],
    affiliation: ['Political affiliation', card.affiliation],
    term: ['Term in office', card.term],
    lifespan: ['Lifespan', card.lifespan],
    facts: ['Notable fact', card.facts[Math.floor(Math.random() * card.facts.length)]]
  };
  return facts.map(fact => ({ label: values[fact]?.[0], value: values[fact]?.[1] })).filter(entry => entry.label && entry.value);
}

function presidentFactsMarkup(card, facts = selectedFacts, className = 'fact-president') {
  return presidentFactEntries(card, facts)
    .map(({ label, value }) => `<div class="${className}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');
}

function primeMinisterFactEntries(card, facts = selectedFacts) {
  const values = {
    number: ['Prime minister number', card.number],
    affiliation: ['Political affiliation', card.affiliation],
    term: ['Term in office', card.term],
    lifespan: ['Lifespan', card.lifespan],
    facts: ['Notable fact', card.facts[Math.floor(Math.random() * card.facts.length)]]
  };
  return facts.map(fact => ({ label: values[fact]?.[0], value: values[fact]?.[1] })).filter(entry => entry.label && entry.value);
}

function primeMinisterFactsMarkup(card, facts = selectedFacts, className = 'fact-president') {
  return primeMinisterFactEntries(card, facts)
    .map(({ label, value }) => `<div class="${className}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');
}

function leaderTermQuestion(role, term) {
  const ranges = String(term || '').split(';').map(range => range.trim()).filter(Boolean);
  const yearRanges = ranges.map(range => {
    const years = range.match(/\b\d{4}\b/g) || [];
    if (years.length >= 2) return `${years[0]}–${years[1]}`;
    if (years.length === 1 && /present/i.test(range)) return `${years[0]}–present`;
    return range;
  });

  if (yearRanges.length === 1) {
    const [start, end] = yearRanges[0].split('–');
    if (end === 'present') return `Who has been ${role} since ${start}?`;
    if (start && end) return `Who was ${role} between ${start} and ${end}?`;
  }

  return `Who was ${role} during these terms: ${yearRanges.join('; ')}?`;
}

function leaderTermAnswerMarkup(card, label, factsMarkup) {
  const otherFacts = selectedFacts.filter(fact => fact !== 'term');
  return `<div class="fact-president"><span>${escapeHtml(label)}</span><strong>${escapeHtml(card.name)}</strong></div>${factsMarkup(card, otherFacts)}`;
}

function womenHistoryFactsMarkup(card, className) {
  const contextLabel = card.womenHistory === 'stem' ? 'Era and field' : 'Era and role';
  const achievementLabel = card.womenHistory === 'stem' ? 'Achievements' : 'Role and achievements';
  const perspectiveLabel = card.womenHistory === 'stem' ? 'Context and recognition' : 'Impact and context';
  return [[contextLabel, card.context], [achievementLabel, card.achievement], [perspectiveLabel, card.perspective]]
    .filter(([, value]) => value)
    .map(([label, value]) => `<div class="${className}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join('');
}

function renderFront(card) {
  $('card-kicker').textContent = card.cardKicker || (card.characteristics ? 'Government system' : 'Country');
  $('country-name').textContent = card.vocabulary ? (card.question || card.name) : (card.logic ? `${titleCase(card.conceptType)} - ${card.name}` : (card.element || card.characteristics || card.meaning || card.usPresident || card.australianPrimeMinister || card.famousQuote || card.visualArt || card.classicLiterature || card.nutrition || card.bodyPart ? card.name : displayCountryName(card.name)));
  if (card.worldWarFlashcard) $('country-name').textContent = worldWarWithPronunciations(card.name);
  $('country-name').classList.toggle('vocabulary-question', Boolean((card.vocabulary && card.promptType === 'usage') || card.worldWarFlashcard));
  $('country-name').classList.toggle('nutrition-question', Boolean(card.nutrition));
  $('country-name').classList.toggle('country-border-question', Boolean(card.countryBorders && countryBordersPromptMode === 'country-first'));
  $('country-name').classList.toggle('leader-term-question', Boolean((card.usPresident && presidentPromptMode === 'term-first') || (card.australianPrimeMinister && primeMinisterPromptMode === 'term-first')));
  $('country-name').classList.remove('hidden');
  const pronunciation = card.worldWarFlashcard
    ? ''
    : card.worldGeographyFeature
    ? (worldGeographyFeaturePronunciationEnabled ? card.pronunciation : '')
    : card.island
    ? (islandsPronunciationEnabled ? card.pronunciation : '')
    : card.worldCapital
    ? (capitalPronunciationEnabled ? capitalPronunciationForName(card.name) : '')
    : (card.vocabulary ? (card.promptType === 'usage' ? '' : card.pronunciation) : (card.dinosaur || card.dinosaurTerm ? card.pronunciation : (isCountryCard(card) ? (countryPronunciationEnabled ? countryPronunciation(card) : '') : (card.flag ? countryPronunciation(card) : (card.countryBorders && countryBordersPronunciationEnabled ? countryPronunciation(card) : '')))));
  $('country-pronunciation').textContent = pronunciation;
  $('country-pronunciation').classList.toggle('hidden', !pronunciation);
  const frontFlagContent = $('front-flag-content');
  frontFlagContent.innerHTML = '';
  frontFlagContent.classList.add('hidden');
  const flagFirst = card.flag && flagPromptMode === 'flag-first';
  const dinosaurFactsFirst = card.dinosaur && dinosaurPromptMode === 'facts-first';
  const presidentFactsFirst = card.usPresident && presidentPromptMode === 'facts-first';
  const primeMinisterFactsFirst = card.australianPrimeMinister && primeMinisterPromptMode === 'facts-first';
  const presidentTermFirst = card.usPresident && presidentPromptMode === 'term-first';
  const primeMinisterTermFirst = card.australianPrimeMinister && primeMinisterPromptMode === 'term-first';
  const bodyPartFactsFirst = card.bodyPart && bodyPartPromptMode === 'facts-first';
  const usStateCapitalFirst = card.usState && usStatePromptMode === 'capital-first';
  const countryCapitalFirst = isCountryCard(card) && countryPromptMode === 'capital-first';
  const worldCapitalCountryFirst = card.worldCapital && capitalPromptMode === 'country-first';
  const countryBordersFirst = card.countryBorders && countryBordersPromptMode === 'borders-first';
  const mentalArithmeticQuestion = card.mentalArithmetic;
  const symbologyQuestion = card.symbology;
  const visualArtQuestion = card.visualArt;
  const classicLiteratureQuestion = card.classicLiterature;
  if (card.womenHistory && womenHistoryPromptMode === 'facts-first') {
    $('card-kicker').textContent = card.womenHistory === 'stem' ? 'Name this scientist or innovator' : 'Name this leader';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-dinosaur-clues">${womenHistoryFactsMarkup(card, 'front-dinosaur-fact')}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (mentalArithmeticQuestion) {
    $('card-kicker').textContent = 'Mental arithmetic trick';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-mental-arithmetic"><div><span>Trick</span><strong>${escapeHtml(card.name)}</strong></div><div><span>How to use it</span><strong>${escapeHtml(card.trick)}</strong></div><div><span>Why it works</span><strong>${escapeHtml(card.why)}</strong></div><div><span>Worked example</span><strong>${escapeHtml(card.worked)}</strong></div><div class="mental-practice"><span>Now you try</span><strong>${escapeHtml(card.practiceQuestion)}</strong></div></div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (symbologyQuestion) {
    $('card-kicker').textContent = 'Interpret this symbol';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    const description = selectedFacts.includes('description') ? `<div class="symbol-question-description"><span>Text description</span><strong>${escapeHtml(card.description)}</strong></div>` : '';
    frontFlagContent.innerHTML = `<div class="symbol-question">${symbolVisualMarkup(card, 'symbol-visual symbol-question-visual')}${description}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (flagFirst) {
    const details = flagDetailsByName[card.name];
    const description = details?.description || 'Flag details are loading from the World Factbook.';
    const flagUrl = card.iso2 ? `https://flagcdn.com/w640/${card.iso2.toLowerCase()}.png` : '';
    const descriptionMarkup = selectedFacts.includes('description') ? `<span>Text description</span><strong>${escapeHtml(description)}</strong>` : '';
    $('card-kicker').textContent = 'Name this country';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `${flagUrl ? `<img class="flag-image front-flag-image" src="${flagUrl}" data-large-url="https://flagcdn.com/w1280/${card.iso2.toLowerCase()}.png" alt="" tabindex="0" role="button" aria-label="Open a large version of this flag" />` : ''}${descriptionMarkup}`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(() => {
      const image = frontFlagContent.querySelector('img');
      if (image?.complete) sizeFlashcardToAnswer();
      else image?.addEventListener('load', sizeFlashcardToAnswer, { once: true });
    });
  } else if (dinosaurFactsFirst) {
    $('card-kicker').textContent = 'Name this dinosaur';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-dinosaur-clues">${dinosaurFactsMarkup(card, selectedFacts, 'front-dinosaur-fact')}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(() => {
      sizeFlashcardToAnswer();
      const image = frontFlagContent.querySelector('img');
      if (image && !image.complete) image.addEventListener('load', sizeFlashcardToAnswer, { once: true });
    });
  } else if (presidentFactsFirst) {
    $('card-kicker').textContent = 'Name this president';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-dinosaur-clues">${presidentFactsMarkup(card, selectedFacts)}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (presidentTermFirst) {
    $('card-kicker').textContent = 'Identify this president';
    $('country-name').textContent = leaderTermQuestion('U.S. President', card.term);
    $('country-pronunciation').classList.add('hidden');
  } else if (primeMinisterFactsFirst) {
    $('card-kicker').textContent = 'Name this prime minister';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-dinosaur-clues">${primeMinisterFactsMarkup(card, selectedFacts)}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (primeMinisterTermFirst) {
    $('card-kicker').textContent = 'Identify this prime minister';
    $('country-name').textContent = leaderTermQuestion('Australian Prime Minister', card.term);
    $('country-pronunciation').classList.add('hidden');
  } else if (bodyPartFactsFirst) {
    $('card-kicker').textContent = 'Name this body part';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-body-part-clues">${bodyPartFunctionsMarkup(card, 'front-body-part-fact')}</div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (usStateCapitalFirst) {
    $('card-kicker').textContent = 'Name this state';
    $('country-name').textContent = card.capital;
    $('country-pronunciation').classList.add('hidden');
  } else if (worldCapitalCountryFirst) {
    $('card-kicker').textContent = 'Name this capital';
    $('country-name').textContent = displayCountryName(card.countryName);
    $('country-pronunciation').classList.add('hidden');
  } else if (countryCapitalFirst) {
    const capital = capitalFact(card);
    $('card-kicker').textContent = 'Name this country or territory';
    $('country-name').textContent = capital.value;
    $('country-pronunciation').textContent = countryPronunciationEnabled ? capital.pronunciation : '';
    $('country-pronunciation').classList.toggle('hidden', !countryPronunciationEnabled || !capital.pronunciation);
  } else if (countryBordersFirst) {
    $('card-kicker').textContent = 'Name this country';
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-border-clues"><span>Land-bordering countries or territories</span><strong>${borderingCountriesMarkup(card)}</strong></div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else if (card.countryBorders) {
    $('card-kicker').textContent = 'Country borders';
    $('country-name').textContent = borderQuestionText(card);
  } else if (visualArtQuestion) {
    $('country-name').classList.add('hidden');
    frontFlagContent.innerHTML = card.imageUrl
      ? `<img class="artwork-image" src="${escapeHtml(card.imageUrl)}" data-large-url="${escapeHtml(card.imageUrl.replace('/843,/', '/1200,/'))}" alt="Artwork to identify. Select to enlarge." tabindex="0" role="button" aria-label="Open a large version of this artwork" loading="lazy" />`
      : '<strong>Artwork image could not be loaded. Use the source link after flipping.</strong>';
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(() => {
      const image = frontFlagContent.querySelector('img');
      if (image?.complete) sizeFlashcardToAnswer();
      else image?.addEventListener('load', sizeFlashcardToAnswer, { once: true });
    });
  } else if (classicLiteratureQuestion) {
    $('country-name').classList.add('hidden');
    $('country-pronunciation').classList.add('hidden');
    frontFlagContent.innerHTML = `<div class="front-literature-blurb"><span>Which classic is this?</span><strong>${escapeHtml(card.blurb)}</strong></div>`;
    frontFlagContent.classList.remove('hidden');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
  } else {
    frontFlagContent.innerHTML = '';
    frontFlagContent.classList.add('hidden');
  }
}

function renderBack(card) {
  if (card.worldWarFlashcard) {
    $('flashcard').classList.add('fact-heavy');
    const seen = new Set();
    worldWarWithPronunciations(card.name, seen);
    $('fact-list').innerHTML = `<div class="fact-knowledge"><span>Key facts</span><strong>${card.traits.map(trait => escapeHtml(worldWarWithPronunciations(trait, seen))).join('<br>')}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.womenHistory) {
    $('flashcard').classList.add('fact-heavy');
    const name = womenHistoryPromptMode === 'facts-first'
      ? `<div class="fact-president"><span>Name</span><strong>${escapeHtml(card.name)}</strong></div>`
      : '';
    $('fact-list').innerHTML = name + womenHistoryFactsMarkup(card, 'fact-president');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.mentalArithmetic) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-mental-arithmetic"><span>Now you try</span><strong>${escapeHtml(card.practiceQuestion)} = ${escapeHtml(card.practiceAnswer)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.symbology) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-symbol-visual">${symbolVisualMarkup(card, 'symbol-visual symbol-answer-visual')}</div><div class="fact-symbol-name"><span>Symbol</span><strong>${escapeHtml(card.name)}</strong></div><div class="fact-symbol-meaning"><span>Meaning and context</span><strong>${escapeHtml(card.meaning)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.flag) {
    const details = flagDetailsByName[card.name];
    const sourceText = details || { description: 'Flag details are loading from the World Factbook.', symbology: 'Flag details are loading from the World Factbook.' };
    const flagUrl = card.iso2 ? `https://flagcdn.com/w640/${card.iso2.toLowerCase()}.png` : '';
    $('flashcard').classList.add('fact-heavy');
    const answerFacts = flagPromptMode === 'flag-first'
      ? ['<div class="fact-flag-text fact-flag-country"><span>Country</span><strong>' + countryNameWithPronunciation(card) + '</strong></div>', ...selectedFacts.filter(fact => fact === 'symbology')]
      : selectedFacts;
    const resourceLinks = geographyResourceLinksMarkup(card, { politicalStatus: flagPoliticalStatusUrlEnabled, wikipedia: flagWikipediaEnabled });
    $('fact-list').innerHTML = answerFacts.map(fact => {
      if (typeof fact === 'string' && fact.startsWith('<div')) return fact;
      if (fact === 'image') return flagUrl
        ? `<div class="fact-flag-image"><img class="flag-image" src="${flagUrl}" data-large-url="https://flagcdn.com/w1280/${card.iso2.toLowerCase()}.png" alt="Flag of ${escapeHtml(displayCountryName(card.name))}. Select to enlarge." tabindex="0" role="button" aria-label="Open a large image of the flag of ${escapeHtml(displayCountryName(card.name))}" /></div>`
        : '<div class="fact-flag-text"><span>Image</span><strong>Flag image not available offline.</strong></div>';
      const label = fact === 'description' ? 'Text description' : 'Symbology';
      const value = sourceText[fact] || 'A sourced flag detail is not available for this card.';
      return `<div class="fact-flag-text"><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`;
    }).join('') + resourceLinks;
    window.requestAnimationFrame(() => {
      sizeFlashcardToAnswer();
      document.querySelectorAll('.flag-image').forEach(image => {
        const resize = () => sizeFlashcardToAnswer();
        if (image.complete) resize();
        else image.addEventListener('load', resize, { once: true });
      });
    });
    return;
  }
  if (card.worldCapital) {
    const capitalAnswer = capitalPromptMode === 'country-first'
      ? `<div class="fact-world-capital"><span>Capital</span><strong>${escapeHtml(card.name)}${capitalPronunciationEnabled ? `<em class="answer-pronunciation">${escapeHtml(capitalPronunciationForName(card.name))}</em>` : ''}</strong></div>`
      : `<div class="fact-world-capital"><span>Country or territory</span><strong>${escapeHtml(displayCountryName(card.countryName))}</strong></div>`;
    const resourceLinks = capitalWikipediaEnabled ? geographyResourceLinksMarkup(card, { wikipedia: true }) : '';
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.length > 2 || selectedFacts.includes('formerCapitals') || selectedFacts.includes('history') || selectedFacts.includes('fun') || Boolean(resourceLinks));
    $('fact-list').innerHTML = `${capitalAnswer}${capitalStudyFactsMarkup(card)}${resourceLinks}`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.countryBorders) {
    const resourceLinks = geographyResourceLinksMarkup(card, { politicalStatus: borderPoliticalStatusUrlEnabled, wikipedia: borderWikipediaEnabled });
    if (countryBordersPromptMode === 'borders-first') {
      $('flashcard').classList.toggle('fact-heavy', Boolean(resourceLinks));
      $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Country</span><strong>${countryNameWithPronunciation(card, countryBordersPronunciationEnabled)}</strong></div>${resourceLinks}`;
    } else {
      $('flashcard').classList.add('fact-heavy');
      const count = card.borderingCountries.length;
      const subject = count === 1 ? 'country or territory' : 'countries or territories';
      $('fact-list').innerHTML = `<div class="fact-borders"><span>${count} ${subject} sharing a land border</span><strong>${borderingCountriesMarkup(card)}</strong></div>${resourceLinks}`;
    }
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.famousQuote) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-quote"><span>Complete quote</span><strong>“${escapeHtml(card.quote)}”</strong></div><div class="fact-quote"><span>Said by</span><strong>${escapeHtml(card.speaker)}</strong></div><div class="fact-quote"><span>Context</span><strong>${escapeHtml(card.context)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.visualArt) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-quote"><span>Artwork</span><strong>${escapeHtml(card.name)}</strong></div><div class="fact-quote"><span>Artist</span><strong>${escapeHtml(card.artist)}</strong></div><div class="fact-quote"><span>Date</span><strong>${escapeHtml(card.date)}</strong></div><div class="fact-quote"><span>Why it matters</span><strong>${escapeHtml(card.fact)}</strong></div><a class="image-source-link" href="${escapeHtml(card.sourceUrl)}" target="_blank" rel="noreferrer">Image and collection source</a>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.classicLiterature) {
    $('flashcard').classList.add('fact-heavy');
    const cover = card.coverId
      ? `<div class="fact-book-cover"><img class="book-cover" src="https://covers.openlibrary.org/b/id/${card.coverId}-M.jpg?default=false" data-large-url="https://covers.openlibrary.org/b/id/${card.coverId}-L.jpg?default=false" alt="Cover of ${escapeHtml(card.name)}. Select to enlarge." tabindex="0" role="button" aria-label="Open a large version of this book cover" loading="lazy" /></div>`
      : '';
    const sourceUrl = `https://openlibrary.org/search?q=${encodeURIComponent(`${card.name} ${card.author}`)}`;
    $('fact-list').innerHTML = `${cover}<div class="fact-literature"><span>Book</span><strong>${escapeHtml(card.name)}</strong></div><div class="fact-literature"><span>Author</span><strong>${escapeHtml(card.author)}</strong></div><div class="fact-literature"><span>Genre</span><strong>${escapeHtml(card.genre)}</strong></div><div class="fact-literature"><span>First published</span><strong>${escapeHtml(card.date)}</strong></div><a class="image-source-link" href="${escapeHtml(sourceUrl)}" target="_blank" rel="noreferrer">Cover source: Open Library</a>`;
    const coverImage = document.querySelector('.book-cover');
    if (coverImage) {
      const resize = () => sizeFlashcardToAnswer();
      coverImage.addEventListener('load', resize, { once: true });
      coverImage.addEventListener('error', () => {
        coverImage.closest('.fact-book-cover')?.remove();
        resize();
      }, { once: true });
    }
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.nutrition) {
    $('flashcard').classList.add('fact-heavy');
    const macroClass = `nutrition-macro-${card.primaryMacro.toLowerCase()}`;
    $('fact-list').innerHTML = `<div class="fact-nutrition"><span>Calories</span><strong>≈ ${escapeHtml(String(card.calories))} kcal</strong></div><div class="fact-nutrition"><span>Primary macro</span><strong><b class="nutrition-macro ${macroClass}">${escapeHtml(card.primaryMacro)}</b></strong></div><div class="fact-nutrition"><span>Rich in</span><strong>${escapeHtml(card.richIn)}</strong></div><p class="nutrition-note">Approximate for the listed portion. Brands, recipes, and cooking methods can change the values.</p><a class="image-source-link" href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer">Nutrition source: USDA FoodData Central</a>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.bodyPart) {
    if (bodyPartPromptMode === 'facts-first') {
      $('flashcard').classList.remove('fact-heavy');
      $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Body part</span><strong>${escapeHtml(card.name)}</strong></div>`;
      window.requestAnimationFrame(sizeFlashcardToAnswer);
      return;
    }
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = bodyPartFunctionsMarkup(card);
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.usPresident) {
    if (presidentPromptMode === 'facts-first') {
      $('flashcard').classList.remove('fact-heavy');
      $('fact-list').innerHTML = `<div class="fact-linguistic"><span>U.S. President</span><strong>${escapeHtml(card.name)}</strong></div>`;
      window.requestAnimationFrame(sizeFlashcardToAnswer);
      return;
    }
    const termFirst = presidentPromptMode === 'term-first';
    const answerFacts = termFirst ? selectedFacts.filter(fact => fact !== 'term') : selectedFacts;
    $('flashcard').classList.toggle('fact-heavy', answerFacts.length > 3 || answerFacts.includes('facts'));
    $('fact-list').innerHTML = termFirst
      ? leaderTermAnswerMarkup(card, 'U.S. President', presidentFactsMarkup)
      : presidentFactsMarkup(card);
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.australianPrimeMinister) {
    if (primeMinisterPromptMode === 'facts-first') {
      $('flashcard').classList.remove('fact-heavy');
      $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Australian Prime Minister</span><strong>${escapeHtml(card.name)}</strong></div>`;
      window.requestAnimationFrame(sizeFlashcardToAnswer);
      return;
    }
    const termFirst = primeMinisterPromptMode === 'term-first';
    const answerFacts = termFirst ? selectedFacts.filter(fact => fact !== 'term') : selectedFacts;
    $('flashcard').classList.toggle('fact-heavy', answerFacts.length > 3 || answerFacts.includes('facts'));
    $('fact-list').innerHTML = termFirst
      ? leaderTermAnswerMarkup(card, 'Australian Prime Minister', primeMinisterFactsMarkup)
      : primeMinisterFactsMarkup(card);
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.vocabulary) {
    if (card.vocabularyExpansion) {
      $('flashcard').classList.remove('fact-heavy');
      $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Definition</span><strong>${escapeHtml(card.definition)}</strong></div>`;
      window.requestAnimationFrame(sizeFlashcardToAnswer);
      return;
    }
    $('flashcard').classList.add('fact-heavy');
    const definition = card.promptType === 'definition' ? '' : `<div class="fact-vocabulary"><span>Definition</span><strong>${escapeHtml(card.definition)}</strong></div>`;
    const pronunciation = card.pronunciation ? `<div class="fact-vocabulary"><span>Pronunciation of ${escapeHtml(card.word)}</span><strong>${escapeHtml(card.pronunciation)}</strong></div>` : '';
    $('fact-list').innerHTML = `<div class="fact-vocabulary"><span>${escapeHtml(card.answerLabel)}</span><strong>${escapeHtml(card.answer)}</strong></div>${definition}${pronunciation}<div class="fact-vocabulary"><span>In context</span><strong>${escapeHtml(card.usage)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.arithmetic) {
    $('flashcard').classList.remove('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Answer</span><strong>${escapeHtml(card.answer)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.dinosaurTerm) {
    $('flashcard').classList.remove('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Meaning</span><strong>${escapeHtml(card.definition)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.dinosaur) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = dinosaurPromptMode === 'facts-first'
      ? `<div class="fact-dinosaur"><span>Dinosaur</span><strong>${escapeHtml(card.name)}${card.pronunciation ? `<em class="answer-pronunciation">${escapeHtml(card.pronunciation)}</em>` : ''}</strong></div>${dinosaurImageMarkup(card)}`
      : `${dinosaurImageMarkup(card)}${dinosaurFactsMarkup(card)}`;
    window.requestAnimationFrame(() => {
      sizeFlashcardToAnswer();
      const image = $('fact-list').querySelector('img');
      if (image && !image.complete) image.addEventListener('load', sizeFlashcardToAnswer, { once: true });
    });
    return;
  }
  if (card.advancement) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-advancement"><span>Date</span><strong>${escapeHtml(card.date)}</strong></div><div class="fact-advancement"><span>Inventor / developer</span><strong>${escapeHtml(card.inventor)}</strong></div><div class="fact-advancement fact-advancement-description"><span>Why it matters</span><strong>${escapeHtml(card.description)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.knowledgeDeck) {
    $('flashcard').classList.add('fact-heavy');
    const map = card.worldGeographyFeature && worldGeographyFeatureMapEnabled ? geographyMapLinkMarkup(card) : '';
    $('fact-list').innerHTML = `<div class="fact-knowledge"><span>${escapeHtml(card.factLabel || 'Key ideas')}</span><strong>${card.traits.join('<br>')}</strong></div>${map}`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.island) {
    const islandFacts = {
      rank: ['World size rank', `#${card.rank}`],
      area: ['Area', `${number(card.area)} km²`],
      location: ['Location', card.location],
      countries: ['Country or countries', card.countries],
      facts: ['Key facts', card.facts.join('<br>')]
    };
    const map = islandsMapEnabled ? geographyMapLinkMarkup(card) : '';
    const resourceLinks = islandsWikipediaEnabled ? geographyResourceLinksMarkup(card, { wikipedia: true }) : '';
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.length > 2 || selectedFacts.includes('facts') || Boolean(map) || Boolean(resourceLinks));
    $('fact-list').innerHTML = `${selectedFacts.map(fact => {
      const [label, value] = islandFacts[fact];
      return `<div class="fact-island fact-${fact}"><span>${escapeHtml(label)}</span><strong>${value}</strong></div>`;
    }).join('')}${map}${resourceLinks}`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.ism) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-ism"><span>Defining traits</span><strong>${card.traits.join('<br>')}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.usState) {
    const stateFacts = {
      capital: ['Capital', card.capital],
      abbreviation: ['Postal abbreviation', card.abbreviation],
      region: ['US region', card.region],
      largestCity: ['Largest city', card.largestCity],
      statehood: ['Statehood', card.statehood],
      nickname: ['State nickname', card.nickname],
      area: ['Total area', card.area]
    };
    const stateAnswer = usStatePromptMode === 'capital-first'
      ? `<div class="fact-us-state fact-state"><span>State</span><strong>${escapeHtml(card.name)}</strong></div>`
      : '';
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.length > 3 || selectedFacts.includes('statehood') || usStatePromptMode === 'capital-first');
    $('fact-list').innerHTML = stateAnswer + selectedFacts.map(fact => {
      const [label, value] = stateFacts[fact];
      return `<div class="fact-us-state fact-${fact}"><span>${label}</span><strong>${value}</strong></div>`;
    }).join('');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.religion) {
    const religionFacts = {
      origin: ['Suggested place of origin', card.origin],
      ideology: ['Ideology', card.ideology.join('<br>')]
    };
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.includes('ideology'));
    $('fact-list').innerHTML = selectedFacts.map(fact => {
      const [label, value] = religionFacts[fact];
      return `<div class="fact-religion-${fact}"><span>${label}</span><strong>${value}</strong></div>`;
    }).join('');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.networking) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-linguistic"><span>Definition</span><strong>${escapeHtml(card.definition)}</strong></div><div class="fact-linguistic"><span>In plain terms</span><strong>${escapeHtml(card.plainExample)}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.timePeriod) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = `<div class="fact-time-dates"><span>When</span><strong>${card.dates}</strong></div><div class="fact-time-moments"><span>Defining moments</span><strong>${card.moments.join('<br>')}</strong></div>`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.logic) {
    const logicFacts = {
      definition: ['Definition', card.definition],
      practice: ['Think critically', card.practice],
      example: ['Clear example', card.example]
    };
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.length > 1 || selectedFacts.includes('example'));
    $('fact-list').innerHTML = selectedFacts.map(fact => {
      const [label, value] = logicFacts[fact];
      return `<div class="fact-logic-${fact}"><span>${label}</span><strong>${value}</strong></div>`;
    }).join('');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.element) {
    const elementFacts = {
      commonNames: ['Name and common names', card.commonNames],
      atomicNumber: ['Number on periodic table', card.atomicNumber],
      atomicWeight: ['Atomic weight', card.atomicWeight],
      symbol: ['Chemical symbol', card.symbol],
      family: ['Family on periodic table', card.family],
      uses: ['Top common usages', card.uses],
      rarity: ['Rarity on Earth', card.rarity]
    };
    const explanatoryFacts = ['uses', 'rarity'];
    $('flashcard').classList.toggle('fact-heavy', selectedFacts.length > 3 || selectedFacts.some(fact => explanatoryFacts.includes(fact)));
    $('fact-list').innerHTML = selectedFacts.map(fact => {
      const [label, value] = elementFacts[fact];
      return `<div class="fact-element fact-${fact}"><span>${label}</span><strong>${value}</strong></div>`;
    }).join('');
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.meaning) {
    $('flashcard').classList.toggle('fact-heavy', Boolean(card.examples));
    $('fact-list').innerHTML = `<div class="fact-affix"><span>${escapeHtml(card.answerLabel || 'Meaning')}</span><strong>${escapeHtml(card.meaning)}</strong></div>${card.examples ? `<div class="fact-affix"><span>Example words</span><strong>${escapeHtml(card.examples)}</strong></div>` : ''}`;
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  if (card.characteristics) {
    $('flashcard').classList.add('fact-heavy');
    $('fact-list').innerHTML = '<div class="fact-government"><span>Main characteristics</span><strong>' + card.characteristics.join('<br>') + '</strong></div>';
    window.requestAnimationFrame(sizeFlashcardToAnswer);
    return;
  }
  const hasPopulation = Number.isFinite(card.population) && card.population > 0;
  const hasDensity = Number.isFinite(card.density) && card.density > 0;
  const band = hasPopulation ? populationBand(card.population) : null;
  const capital = capitalFact(card);
  const countryCapitalFirst = isCountryCard(card) && countryPromptMode === 'capital-first';
  const resourceLinks = geographyResourceLinksMarkup(card, { politicalStatus: selectedFacts.includes('politicalStatusUrl'), wikipedia: selectedFacts.includes('wikipedia') });
  const countryFacts = selectedFacts.filter(fact => fact !== 'politicalStatusUrl' && fact !== 'wikipedia' && (!countryCapitalFirst || fact !== 'capital'));
  const countryAnswer = countryCapitalFirst
    ? `<div class="fact-country-answer"><span>Country or territory</span><strong>${countryNameWithPronunciation(card, countryPronunciationEnabled)}</strong></div>`
    : '';
  $('flashcard').classList.toggle('fact-heavy', capital.multiple || countryCapitalFirst || countryFacts.includes('history') || countryFacts.includes('empires') || countryFacts.includes('fun') || countryFacts.includes('politicalContext') || Boolean(resourceLinks));
  $('fact-list').innerHTML = countryAnswer + countryFacts.map(fact => {
    if (fact === 'capital') return `<div class="fact-${fact}${capital.multiple ? ' fact-capital-multiple' : ''}"><span>${capital.label}</span><strong>${capital.value}${countryPronunciationEnabled && capital.pronunciation !== '' ? `<em class="answer-pronunciation">${capital.pronunciation}</em>` : ''}</strong></div>`;
    if (fact === 'flag') {
      const flagUrl = card.iso2 ? `https://flagcdn.com/w640/${card.iso2.toLowerCase()}.png` : '';
      return flagUrl
        ? `<div class="fact-flag-image"><span>Flag</span><img class="flag-image" src="${flagUrl}" data-large-url="https://flagcdn.com/w1280/${card.iso2.toLowerCase()}.png" alt="Flag of ${escapeHtml(displayCountryName(card.name))}. Select to enlarge." tabindex="0" role="button" aria-label="Open a large image of the flag of ${escapeHtml(displayCountryName(card.name))}" /></div>`
        : '<div class="fact-flag-text"><span>Flag</span><strong>Flag image not available offline.</strong></div>';
    }
    if (fact === 'population') return hasPopulation
      ? `<div class="fact-${fact}"><span>Population</span><strong>${number(card.population)}<b class="population-band population-band-${band.code.toLowerCase()}" aria-label="${band.name} population band: ${band.range}">${band.code}</b></strong></div>`
      : `<div class="fact-${fact}"><span>Population</span><strong>Not available</strong></div>`;
    if (fact === 'language') return `<div class="fact-${fact}"><span>Common language</span><strong>${commonLanguage(card)}</strong></div>`;
    if (fact === 'region') return `<div class="fact-${fact}"><span>Region</span><strong>${card.region || 'Not available'}</strong></div>`;
    if (fact === 'climate') return `<div class="fact-${fact}"><span>General climate</span><strong>${generalClimate(card)}</strong></div>`;
    if (fact === 'area') return `<div class="fact-${fact}"><span>Land area</span><strong>${card.area ? `${number(card.area)} km²` : 'Not available'}</strong></div>`;
    if (fact === 'density') return hasDensity
      ? `<div class="fact-${fact}"><span>Population density</span><strong>${decimal(card.density)} people / km²${densityBandMarkup(card.density)}</strong></div>`
      : `<div class="fact-${fact}"><span>Population density</span><strong>Not available</strong></div>`;
    if (fact === 'largestCity') return `<div class="fact-${fact}"><span>Largest urban area</span><strong>${sentenceCase(largestUrbanArea(card))}</strong></div>`;
    if (fact === 'currency') return `<div class="fact-${fact}"><span>Currency</span><strong>${titleCase(referenceFact(card, 'currency'))}</strong></div>`;
    if (fact === 'politicalStatus') return `<div class="fact-political-status"><span>Known as</span><strong>${escapeHtml(card.politicalStatus || 'Not available')}</strong></div>`;
    if (fact === 'politicalContext') return `<div class="fact-political-context"><span>Status context</span><strong>${escapeHtml(card.politicalContext || 'Not available')}</strong></div>`;
    if (fact === 'history') return `<div class="fact-${fact}"><span>Historical fact</span><strong>${randomFact(card, 'history')}</strong></div>`;
    if (fact === 'empires') return `<div class="fact-${fact}"><span>Major historical empires</span><strong>${majorEmpires(card)}</strong></div>`;
    if (fact === 'fun') return `<div class="fact-${fact}"><span>Fun fact</span><strong>${randomFact(card, 'fun')}</strong></div>`;
    return `<div class="fact-country-government"><span>Government type</span><strong>${titleCase(referenceFact(card, 'government'))}</strong></div>`;
  }).join('') + resourceLinks;
  window.requestAnimationFrame(() => {
    sizeFlashcardToAnswer();
    document.querySelectorAll('.flag-image').forEach(image => {
      const resize = () => sizeFlashcardToAnswer();
      if (image.complete) resize();
      else image.addEventListener('load', resize, { once: true });
    });
  });
}

function sizeFlashcardToAnswer() {
  const flashcard = $('flashcard');
  const stage = document.querySelector('.card-stage');
  const countryName = $('country-name');
  const countryPronunciation = $('country-pronunciation');
  const facts = $('fact-list');
  const frontFlagContent = $('front-flag-content');
  if (!flashcard || !stage || !countryName || !countryPronunciation || !facts || !frontFlagContent) return;

  const compact = window.matchMedia('(max-width: 700px)').matches;
  const minimumHeight = compact ? 320 : 350;
  const fixedFaceSpace = compact ? 128 : 144;
  const contentHeight = element => {
    if (element.classList.contains('hidden')) return 0;
    return Math.ceil(Math.max(element.scrollHeight, element.getBoundingClientRect().height));
  };
  const questionHeight = [countryName, countryPronunciation, frontFlagContent]
    .reduce((height, element) => height + contentHeight(element), 0);
  const answerHeight = contentHeight(facts);
  const requiredHeight = Math.max(minimumHeight, Math.max(questionHeight, answerHeight) + fixedFaceSpace);

  stage.style.setProperty('--flashcard-height', `${requiredHeight}px`);
}

let flashcardResizeFrame = null;

function queueFlashcardResize() {
  if (flashcardResizeFrame !== null) return;
  flashcardResizeFrame = window.requestAnimationFrame(() => {
    flashcardResizeFrame = null;
    sizeFlashcardToAnswer();
  });
}

function renderWwiStudyCard(card) {
  const content = card.wwiStudy;
  const front = $('wwi-study-front');
  const back = $('wwi-study-back');
  const questions = shuffle([...content.questions]).slice(0, 3);
  const frontTerms = new Set();
  const frontText = text => escapeHtml(worldWarWithPronunciations(text, frontTerms));
  const backTerms = new Set();
  const backHeading = escapeHtml(worldWarWithPronunciations(card.name, backTerms));
  // Hints and answers start closed. They must not consume guides for visible questions.
  const visibleQuestions = questions.map(([question, hint, answer]) => ({
    question: escapeHtml(worldWarWithPronunciations(question, backTerms)), hint, answer
  }));
  const concealedText = text => escapeHtml(worldWarWithPronunciations(text, new Set(backTerms)));
  const source = sourceReferenceForCard(card);
  const warTitle = card.warTitle || 'World War I';
  $('wwi-study-card').setAttribute('aria-label', `${warTitle} study card`);
  front.innerHTML = `<p class="wwi-study-kicker">${escapeHtml(warTitle)} · Study</p>
    <h2 tabindex="-1">${frontText(card.name)}</h2>
    <section><h3>Overview</h3><p>${frontText(content.overview)}</p>${content.context ? `<p>${frontText(content.context)}</p>` : ''}</section>
    <section><h3>Key points</h3><ul>${content.points.map(point => `<li>${frontText(point)}</li>`).join('')}</ul></section>
    <section><h3>Big picture</h3><p>${frontText(content.bigPicture)}</p></section>
    <div class="wwi-study-resources">${source ? `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">Read the historical source</a>` : ''}</div>
    <button type="button" class="primary-button" data-wwi-study-side="questions">SHOW QUESTIONS</button>`;
  const maps = createWorldWarMapLinks(card.worldWarLocations);
  if (maps) front.querySelector('.wwi-study-resources').append(maps);
  back.innerHTML = `<p class="wwi-study-kicker">${escapeHtml(warTitle)} · Recall</p>
    <h2 tabindex="-1">Questions: ${backHeading}</h2>
    <p>Try to answer each question, then reveal the answer. Use a hint if you need one.</p>
    <ol class="wwi-study-questions">${visibleQuestions.map(({question, hint, answer}) => `<li>
      <p class="wwi-study-question">${question}</p>
      <div class="wwi-study-reveals">
        <details class="wwi-study-answer"><summary>Reveal answer</summary><p>${concealedText(answer)}</p></details>
        <details class="wwi-study-hint"><summary>Hint</summary><p>${concealedText(hint)}</p></details>
      </div>
    </li>`).join('')}</ol>
    <button type="button" class="secondary-button" data-wwi-study-side="overview">BACK TO OVERVIEW</button>`;
  front.classList.remove('hidden');
  back.classList.add('hidden');
}

function womenStemPortraitMarkup(card) {
  const portrait = womenStemPortraits[card.name];
  if (!portrait) return '<p>No verified portrait is available in this deck.</p>';
  const label = `Portrait of ${card.name}`;
  const license = portrait.licenseUrl
    ? `<a href="${escapeHtml(portrait.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(portrait.license)}</a>`
    : escapeHtml(portrait.license);
  return `<figure class="person-portrait">
    <button type="button" class="person-portrait-button" aria-label="Open a larger portrait of ${escapeHtml(card.name)}">
      <img src="${escapeHtml(portrait.src)}" data-preview-label="${escapeHtml(label)}" alt="" loading="lazy" />
    </button>
    <figcaption><a href="${escapeHtml(portrait.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a> · ${escapeHtml(portrait.creator)} · ${license}${portrait.modification ? ` · ${escapeHtml(portrait.modification)}` : ''}${portrait.resized ? ' · Wikimedia thumbnail (resized)' : ''}</figcaption>
  </figure>`;
}

function renderCommunicationCard(card) {
  const front = $('wwi-study-front');
  const back = $('wwi-study-back');
  const kicker = `<p class="wwi-study-kicker">Enunciation and Communication · ${escapeHtml(card.cardKicker)}</p>`;
  const flip = (label, side) => `<button type="button" class="${side === 'questions' ? 'primary-button' : 'secondary-button'}" data-wwi-study-side="${side}">${label}</button>`;
  $('wwi-study-card').setAttribute('aria-label', `${card.cardKicker} speaking exercise`);
  if (card.communication === 'enunciation') {
    front.innerHTML = `${kicker}<h2 tabindex="-1">Read each sentence aloud</h2><p>Take your time and give each word a clear sound.</p><div class="communication-sentences">${card.sentences.map(sentence => `<p>${escapeHtml(sentence)}</p>`).join('')}</div>${flip('SHOW PRONUNCIATION GUIDE', 'questions')}`;
    back.innerHTML = `${kicker}<h2 tabindex="-1">Pronunciation guide</h2><p>These are approximate UK-style guides. CAPITAL letters show the stressed syllable; pronunciations can vary by accent. Follow a word link to hear it in the dictionary.</p><ul class="communication-pronunciations">${card.words.map(([word, guide]) => `<li><strong>${escapeHtml(word)}</strong>: ${escapeHtml(guide)} <a href="https://dictionary.cambridge.org/pronunciation/english/${encodeURIComponent(word.toLowerCase())}" target="_blank" rel="noopener noreferrer" aria-label="Hear ${escapeHtml(word)} in Cambridge Dictionary">Listen to ${escapeHtml(word)}</a></li>`).join('')}</ul>${flip('BACK TO SENTENCES', 'overview')}`;
  } else if (card.communication === 'concept') {
    front.innerHTML = `${kicker}<h2 tabindex="-1">${escapeHtml(card.name)}</h2><p>${escapeHtml(card.explanation)}</p><p>Think about the idea, then reveal a question to answer aloud.</p>${flip('SHOW QUESTION', 'questions')}`;
    back.innerHTML = `${kicker}<h2 tabindex="-1">Speak your answer</h2><p class="communication-prompt">${escapeHtml(card.question)}</p><p>Explain your thinking in your own words. A short pause can help you organise your next thought.</p>${flip('BACK TO CONCEPT', 'overview')}`;
  } else {
    front.innerHTML = `${kicker}<h2 tabindex="-1">Answer aloud</h2><p class="communication-prompt">${escapeHtml(card.question)}</p><p>Try to make your point clearly and give a reason or example.</p>${flip('REFLECT ON YOUR ANSWER', 'questions')}`;
    back.innerHTML = `${kicker}<h2 tabindex="-1">Reflect on your answer</h2><p>Was your main point easy to follow? Did your reason or example support it? If you want, try again with a pause where you might otherwise use a filler word.</p><p>There is no single correct answer.</p>${flip('BACK TO QUESTION', 'overview')}`;
  }
  front.classList.remove('hidden');
  back.classList.add('hidden');
}

function renderWomenStemCard(card) {
  const info = womenStemLearning[card.name];
  const front = $('wwi-study-front');
  const back = $('wwi-study-back');
  const source = `<a href="${escapeHtml(card.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read more about ${escapeHtml(card.name)}</a>`;
  if (card.whoAmI) {
    $('wwi-study-card').setAttribute('aria-label', 'Who am I? Women in STEM');
    front.innerHTML = `<p class="wwi-study-kicker">Women in STEM · Who am I?</p>
      <h2 tabindex="-1">Who am I?</h2>
      <p>Reveal the clues in order, and see if you can identify the person. You can reveal the answer whenever you are ready.</p>
      <p id="who-clue-status" class="person-sr-status" role="status" aria-live="polite"></p>
      <ol class="who-clues">${info.clues.map((_, index) => `<li><button type="button" class="who-clue" data-who-clue="${index}" aria-label="${index ? `Clue ${index + 1} locked; reveal the previous clue first` : 'Reveal clue 1'}"${index ? ' disabled' : ''}>${index ? 'Locked' : 'Reveal clue'}</button></li>`).join('')}</ol>
      <button type="button" class="primary-button" data-wwi-study-side="questions">SHOW ANSWER</button>`;
    back.innerHTML = `<p class="wwi-study-kicker">Women in STEM · Answer</p>
      <h2 tabindex="-1">${escapeHtml(card.name)}</h2>
      ${womenStemPortraitMarkup(card)}
      <p>${source}</p>
      <button type="button" class="secondary-button" data-wwi-study-side="overview">BACK TO CLUES</button>`;
  } else {
    $('wwi-study-card').setAttribute('aria-label', 'Women in STEM study card');
    const factsFirst = card.stemDirection === 'facts-first';
    const [era, field = 'science', location = ''] = card.context.split(' · ');
    const questions = shuffle([
      ['What was her main contribution?', `Think about her work in ${field}.`, card.achievement],
      ['What field did she work in?', `Her work is associated with ${location || era}.`, field],
      ['What context is important to understanding her story?', 'Consider the evidence, opportunities or recognition described on the card.', card.perspective],
      ['Why does her work matter?', 'Think about what her work helped others understand or do.', info.impact]
    ]).slice(0, 3);
    front.innerHTML = `<p class="wwi-study-kicker">Women in STEM · Study</p>
      <h2 tabindex="-1">${factsFirst ? 'Whose work is this?' : escapeHtml(card.name)}</h2>
      ${factsFirst ? '' : womenStemPortraitMarkup(card)}
      <section><h3>Overview</h3><p>${escapeHtml(card.context)}</p></section>
      <section><h3>Key points</h3><ul><li>${escapeHtml(card.achievement)}</li><li>${escapeHtml(card.perspective)}</li></ul></section>
      <section><h3>Big picture</h3><p>${escapeHtml(info.impact)}</p></section>
      ${factsFirst ? '' : `<div class="wwi-study-resources">${source}</div>`}
      <button type="button" class="primary-button" data-wwi-study-side="questions">SHOW QUESTIONS</button>`;
    back.innerHTML = `<p class="wwi-study-kicker">Women in STEM · Recall</p>
      <h2 tabindex="-1">Questions: ${escapeHtml(card.name)}</h2>
      ${factsFirst ? `${womenStemPortraitMarkup(card)}<div class="wwi-study-resources">${source}</div>` : ''}
      <p>Try to answer each question, then reveal the answer. Use a hint if you need one.</p>
      <ol class="wwi-study-questions">${questions.map(([question, hint, answer]) => `<li>
        <p class="wwi-study-question">${escapeHtml(question)}</p>
        <div class="wwi-study-reveals">
          <details class="wwi-study-answer"><summary>Reveal answer</summary><p>${escapeHtml(answer)}</p></details>
          <details class="wwi-study-hint"><summary>Hint</summary><p>${escapeHtml(hint)}</p></details>
        </div></li>`).join('')}</ol>
      <button type="button" class="secondary-button" data-wwi-study-side="overview">BACK TO OVERVIEW</button>`;
  }
  front.classList.remove('hidden');
  back.classList.add('hidden');
}

$('wwi-study-card').addEventListener('click', event => {
  const button = event.target.closest('[data-wwi-study-side]');
  if (!button) return;
  isFlipped = button.dataset.wwiStudySide === 'questions';
  $('wwi-study-front').classList.toggle('hidden', isFlipped);
  $('wwi-study-back').classList.toggle('hidden', !isFlipped);
  $('answer-controls').classList.toggle('hidden', !isFlipped);
  (isFlipped ? $('wwi-study-back') : $('wwi-study-front')).querySelector('h2')?.focus();
});

$('wwi-study-card').addEventListener('click', event => {
  const portrait = event.target.closest('.person-portrait-button');
  if (portrait) {
    openFlagPreview(portrait.querySelector('img'));
    return;
  }
  const clue = event.target.closest('[data-who-clue]');
  if (!clue || !currentCard?.whoAmI || clue.disabled) return;
  const index = Number(clue.dataset.whoClue);
  const text = womenStemLearning[currentCard.name].clues[index];
  if (!text) return;
  clue.textContent = text;
  clue.setAttribute('aria-label', `Clue ${index + 1}: ${text}`);
  clue.classList.add('revealed');
  clue.disabled = true;
  $('who-clue-status').textContent = `Clue ${index + 1}: ${text}`;
  const next = $('wwi-study-front').querySelector(`[data-who-clue="${index + 1}"]`);
  if (next) {
    next.disabled = false;
    next.textContent = 'Reveal clue';
    next.setAttribute('aria-label', `Reveal clue ${index + 2}`);
    next.focus();
  } else $('wwi-study-front').querySelector('[data-wwi-study-side="questions"]')?.focus();
});

$('wwi-study-card').addEventListener('error', event => {
  if (!event.target.closest('.person-portrait-button')) return;
  const figure = event.target.closest('.person-portrait');
  if (figure) figure.textContent = 'Portrait could not be loaded.';
}, true);

function renderCard() {
  if (!currentCard) {
    renderResults();
    return;
  }
  isFlipped = false;
  const isRichStudy = Boolean(currentCard.wwiStudy || currentCard.stemStudy || currentCard.whoAmI || currentCard.communication);
  document.querySelector('.card-stage').classList.toggle('hidden', isRichStudy);
  $('wwi-study-card').classList.toggle('hidden', !isRichStudy);
  if (isRichStudy) {
    $('answer-controls').classList.add('hidden');
    if (currentCard.communication) renderCommunicationCard(currentCard);
    else if (currentCard.stemStudy || currentCard.whoAmI) renderWomenStemCard(currentCard);
    else renderWwiStudyCard(currentCard);
    updateStudyStatus();
    return;
  }
  const flashcard = $('flashcard');
  flashcard.classList.remove('flipped');
  // Ensure the browser commits the front face before a first user-triggered flip.
  void flashcard.offsetWidth;
  $('answer-controls').classList.add('hidden');
  renderFront(currentCard);
  renderBack(currentCard);
  appendReferenceLink(currentCard);
  sizeFlashcardToAnswer();
  updateStudyStatus();
}

function drawNextCard() {
  currentCard = remaining.shift() || null;
  renderCard();
}

function startSession(cards = deck, revision = false, keepPiles = false) {
  sessionDeck = cards;
  remaining = cards[0]?.wwiOrder === 'chronological'
    ? [...cards].sort((a, b) => a.wwiDate.localeCompare(b.wwiDate))
    : shuffle(cards);
  sessionTotal = remaining.length;
  revisionMode = revision;
  reviewingPile = false;
  heldDeckCard = null;
  isAnimating = false;
  if (!keepPiles) {
    knownCards = [];
    needsWork = [];
  }
  $('revision-badge').classList.toggle('hidden', !revision);
  $('study-mode').textContent = revision ? 'Revision round' : (cards[0]?.deckName || 'Countries');
  const firstCard = cards[0];
  const isSpeakingPractice = Boolean(firstCard?.communication);
  $('needs-work').textContent = isSpeakingPractice ? 'Practise again' : 'Needs work';
  $('correct').textContent = isSpeakingPractice ? 'Done' : '✓ I knew it';
  $('needs-work-label').textContent = isSpeakingPractice ? 'Practise again' : 'Needs work';
  $('known-label').textContent = isSpeakingPractice ? 'Done' : 'I knew it';
  $('known-result-label').textContent = isSpeakingPractice ? 'Done' : 'Knew it';
  $('review-result-label').textContent = isSpeakingPractice ? 'Practise again' : 'Needs work';
  $('revise-button').textContent = isSpeakingPractice ? 'Practise again' : 'Revise needs-work cards';
  let exitScreen = 'library';
  if (firstCard?.communication) exitScreen = 'communication-setup';
  else if (firstCard?.whoAmI) exitScreen = 'women-stem-mode';
  else if (firstCard?.womenHistory) exitScreen = firstCard.womenHistory === 'stem' ? 'women-stem-setup' : 'female-leaders-setup';
  else if (firstCard?.wwiStudy) exitScreen = firstCard.wwiDate ? 'wwi-events-order' : 'wwi-flash-selection';
  else if (firstCard?.worldWarFlashcard) exitScreen = 'wwi-mode';
  else if (firstCard?.symbology) exitScreen = 'symbology-setup';
  else if (firstCard?.worldGeographyFeature) exitScreen = 'world-geography-features-setup';
  else if (firstCard?.island) exitScreen = 'islands-setup';
  else if (firstCard?.countryBorders) exitScreen = 'country-borders-setup';
  else if (firstCard?.element) exitScreen = 'elements-setup';
  else if (firstCard?.dinosaur) exitScreen = 'dinosaurs-setup';
  else if (firstCard?.bodyPart) exitScreen = 'body-parts-setup';
  else if (firstCard?.vocabulary) exitScreen = 'vocabulary-setup';
  else if (firstCard?.usPresident) exitScreen = 'us-presidents-setup';
  else if (firstCard?.australianPrimeMinister) exitScreen = 'australian-prime-ministers-setup';
  else if (firstCard?.worldCapital) exitScreen = 'capitals-selection';
  else if (firstCard?.flag) exitScreen = 'flags-selection';
  else if (isCountryCard(firstCard)) exitScreen = 'setup';
  document.querySelector('#study-screen .exit-button').dataset.go = exitScreen;
  renderPiles();
  show('study');
  drawNextCard();
}

function finishCurrentCard(outcome) {
  if (!isFlipped || isAnimating) return;
  if (currentCard.wwiStudy || currentCard.stemStudy || currentCard.whoAmI || currentCard.communication) {
    moveToPile(currentCard, outcome === 'needs' ? needsWork : knownCards);
    renderPiles();
    const nextCard = reviewingPile ? heldDeckCard : remaining.shift() || null;
    reviewingPile = false;
    heldDeckCard = null;
    currentCard = nextCard;
    if (currentCard) {
      renderCard();
      $('wwi-study-front').querySelector('h2')?.focus();
    } else renderResults();
    return;
  }
  isAnimating = true;
  $('answer-controls').classList.add('hidden');
  const nextCard = reviewingPile ? heldDeckCard : remaining.shift() || null;
  if (nextCard) renderFront(nextCard);
  isFlipped = false;
  $('flashcard').classList.remove('flipped');

  window.setTimeout(() => {
    moveToPile(currentCard, outcome === 'needs' ? needsWork : knownCards);
    renderPiles();
    if (reviewingPile) {
      reviewingPile = false;
      heldDeckCard = null;
    }
    currentCard = nextCard;
    if (currentCard) {
      renderBack(currentCard);
      appendReferenceLink(currentCard);
      sizeFlashcardToAnswer();
      updateStudyStatus();
    } else {
      renderResults();
    }
    isAnimating = false;
  }, 460);
}

function openPileCard(kind, name) {
  if (isAnimating) return;
  const pile = kind === 'needs' ? needsWork : knownCards;
  const card = pile.find(item => item.name === name);
  if (!card) return;
  if (!reviewingPile) heldDeckCard = currentCard;
  currentCard = card;
  reviewingPile = true;
  renderCard();
}

function resumeDeck() {
  reviewingPile = false;
  currentCard = heldDeckCard;
  heldDeckCard = null;
  renderCard();
}

function renderResults() {
  $('progress-bar').style.width = '100%';
  $('known-count').textContent = knownCards.length;
  $('review-count').textContent = needsWork.length;
  $('result-summary').textContent = needsWork.length
    ? `You have ${needsWork.length} card${needsWork.length === 1 ? '' : 's'} ready for another review round.`
    : (sessionDeck[0]?.communication ? 'You have finished this round of speaking practice.' : 'Every card in this round is in your known pile.');
  $('revise-button').disabled = !needsWork.length;
  show('results');
}

async function loadDeck() {
  const geographyRequest = fetchWithTimeout(countryGeographyDataUrl, 20000);
  try {
    const [countriesResponse, populationResponse] = await Promise.all([
      fetchWithTimeout('https://api.worldbank.org/v2/country?format=json&per_page=400'),
      fetchWithTimeout('https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=400&MRV=1')
    ]);
    const [countriesData, populationData] = await Promise.all([countriesResponse.json(), populationResponse.json()]);
    if (!Array.isArray(countriesData) || !Array.isArray(populationData)) throw new Error('Invalid API response');
    const populations = new Map(populationData[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, { value: row.value, year: row.date }]));
    const freshDeck = countriesData[1].filter(country => country.region?.id !== 'NA' && country.capitalCity && populations.has(country.id)).map(country => ({ id: country.id, iso2: country.iso2Code, name: country.name, capital: country.capitalCity, population: populations.get(country.id).value, year: populations.get(country.id).year, region: country.region.value }));
    if (freshDeck.length > 100) deck = freshDeck;
    try {
      const geographyResponse = await geographyRequest;
      if (!geographyResponse.ok) throw new Error('Geographic region request failed');
      const geographyData = await geographyResponse.json();
      const countriesWithGeography = geographyData.filter(country => country.cca3);
      const countryNamesByCode = new Map(countriesWithGeography.map(country => [country.cca3, country.name?.common || country.cca3]));
      const rawBordersByCode = new Map(countriesWithGeography.map(country => [country.cca3, Array.isArray(country.borders) ? country.borders : []]));
      const geographyByCode = new Map(countriesWithGeography.map(country => {
        // A land border must be mutual. This filters out one-sided source entries
        // (for example, Sri Lanka → India) rather than treating nearby countries
        // or maritime boundaries as a shared land border.
        const borders = (rawBordersByCode.get(country.cca3) || []).filter(code => rawBordersByCode.get(code)?.includes(country.cca3));
        return [country.cca3, {
          region: country.subregion || country.region,
          continent: continentForGeography(country),
          latitude: country.latlng?.[0],
          independent: country.independent,
          unMember: country.unMember,
          borders,
          borderNames: Object.fromEntries(borders.map(code => [code, countryNamesByCode.get(code) || code]))
        }];
      }));
      deck = deck.map(card => {
        const geography = geographyByCode.get(card.id);
        return {
          ...card,
          region: geography?.region || card.region,
          continent: geography?.continent || card.continent || continentForIso3(card.id),
          latitude: geography?.latitude ?? card.latitude,
          independent: geography?.independent ?? card.independent,
          unMember: geography?.unMember ?? card.unMember,
          borders: geography?.borders || card.borders || [],
          borderNames: geography?.borderNames || card.borderNames || {}
        };
      });
      countryBorderDataReady = true;
    } catch (_) {
      countryBorderDataReady = true;
      /* The broad World Bank region remains as a fallback. */
    }
    finishCountryBordersLoading();
    const [areaResult, densityResult] = await Promise.allSettled([
      fetchWithTimeout('https://api.worldbank.org/v2/country/all/indicator/AG.LND.TOTL.K2?format=json&per_page=400&MRV=1').then(response => response.json()),
      fetchWithTimeout('https://api.worldbank.org/v2/country/all/indicator/EN.POP.DNST?format=json&per_page=400&MRV=1').then(response => response.json())
    ]);
    const areas = areaResult.status === 'fulfilled' && Array.isArray(areaResult.value) ? new Map(areaResult.value[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, row.value])) : new Map();
    const densities = densityResult.status === 'fulfilled' && Array.isArray(densityResult.value) ? new Map(densityResult.value[1].filter(row => row.countryiso3code && row.value).map(row => [row.countryiso3code, row.value])) : new Map();
    deck = deck.map(card => {
      const area = areas.get(card.id) || card.area;
      const density = densities.get(card.id) || card.density || (area ? card.population / area : null);
      return { ...card, area, density };
    });
  } catch (_) {
    geographyRequest.catch(() => undefined);
    countryBorderDataReady = true;
    finishCountryBordersLoading();
    /* The offline starter deck remains available. */
  }
  try {
    const query = `SELECT ?iso3 ?currencyLabel ?governmentLabel WHERE {
      ?country wdt:P298 ?iso3 .
      OPTIONAL { ?country wdt:P38 ?currency . }
      OPTIONAL { ?country wdt:P122 ?government . }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }`;
    const response = await fetchWithTimeout(`https://query.wikidata.org/sparql?${new URLSearchParams({ query, format: 'json' })}`);
    const data = await response.json();
    const factsByCode = new Map();
    data.results.bindings.forEach(row => {
      const code = row.iso3?.value;
      if (!code) return;
      const facts = factsByCode.get(code) || {};
      if (!facts.currency && row.currencyLabel?.value) facts.currency = row.currencyLabel.value;
      if (!facts.government && row.governmentLabel?.value) facts.government = row.governmentLabel.value;
      factsByCode.set(code, facts);
    });
    deck = deck.map(card => ({ ...card, ...factsByCode.get(card.id) }));
  } catch (_) { /* Built-in answers cover the compact offline deck. */ }
  deck = deck.map(card => ({ ...card, continent: card.continent || continentForIso3(card.id) }));
  cacheCountryDeck();
  setMedianPopulation(deck);
  buildFlagsDeck();
  buildWorldCapitalsDeck();
  buildCountryBordersDeck();
  renderCountryBordersMode();
  renderCountryBordersSetup();
  rebuildPoliticalDecks();
  updatePoliticalDeckLabels();
  updateCountryScopeCounts();
}

$('world-deck').addEventListener('click', async () => {
  await deckLoaded;
  openWorldCountriesDeck();
});
$('political-terms-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(politicalGeographyTermsDeck);
});
$('world-capitals-deck').addEventListener('click', async () => {
  await deckLoaded;
  buildWorldCapitalsDeck();
  selectedCapitalGroups = new Set(politicalGroupOrder);
  selectedCapitalScopes = new Set(countryContinents);
  renderCapitalGroupSelection();
  show('capitals-prompt-selection');
});
$('country-borders-deck').addEventListener('click', () => {
  renderCountryBordersMode();
  show('country-borders-mode');
  countryBordersLoaded.then(() => {
    renderCountryBordersMode();
    renderCountryBordersSetup();
  });
});
$('country-borders-basic').addEventListener('click', () => {
  renderCountryBordersSetup();
  show('country-borders-setup');
});
$('country-borders-input').addEventListener('click', () => {
  if (countryBordersDeck.length) startBorderInputSession();
});
$('world-geography-features-deck').addEventListener('click', () => {
  show('world-geography-features-setup');
});
$('largest-islands-deck').addEventListener('click', () => show('islands-setup'));
$('deck-search-input').addEventListener('input', updateDeckSearch);
$('clear-deck-search').addEventListener('click', () => {
  clearDeckSearch();
  $('deck-search-input').focus();
});
document.querySelector('.brand').addEventListener('click', event => {
  event.preventDefault();
  show('library');
});
$('flags-deck').addEventListener('click', async () => {
  await deckLoaded;
  buildFlagsDeck();
  renderFlagScopeSelection();
  show('flags-selection');
  loadFlagDetails();
});
document.querySelectorAll('[data-country-scope]').forEach(button => button.addEventListener('click', () => {
  const continent = button.dataset.countryScope;
  if (selectedCountryScopes.has(continent)) selectedCountryScopes.delete(continent);
  else selectedCountryScopes.add(continent);
  renderCountryScopeSelection();
}));
$('select-all-countries').addEventListener('click', () => {
  selectedCountryScopes = new Set(countryContinents);
  renderCountryScopeSelection();
});
$('select-none-countries').addEventListener('click', () => {
  selectedCountryScopes.clear();
  renderCountryScopeSelection();
});
$('continue-country-selection').addEventListener('click', () => {
  if (!countryDeckForScope().length) return;
  show('setup');
});
document.querySelectorAll('[data-country-group]').forEach(button => button.addEventListener('click', () => {
  const group = button.dataset.countryGroup;
  if (selectedCountryGroups.has(group)) selectedCountryGroups.delete(group);
  else selectedCountryGroups.add(group);
  renderCountryGroupSelection();
}));
$('select-all-country-groups').addEventListener('click', () => {
  selectedCountryGroups = new Set(politicalGroupOrder);
  renderCountryGroupSelection();
});
$('select-none-country-groups').addEventListener('click', () => {
  selectedCountryGroups.clear();
  renderCountryGroupSelection();
});
$('continue-country-groups').addEventListener('click', () => {
  if (!countryDeckForGroups().length) return;
  selectedCountryScopes = new Set(countryContinents);
  updateCountryScopeCounts();
  show('country-selection');
});
$('country-prompt-country-first').addEventListener('click', () => {
  countryPromptMode = 'country-first';
  renderCountryGroupSelection();
  show('country-group-selection');
});
$('country-prompt-capital-first').addEventListener('click', () => {
  countryPromptMode = 'capital-first';
  renderCountryGroupSelection();
  show('country-group-selection');
});
document.querySelectorAll('[data-capital-scope]').forEach(button => button.addEventListener('click', () => {
  const continent = button.dataset.capitalScope;
  if (selectedCapitalScopes.has(continent)) selectedCapitalScopes.delete(continent);
  else selectedCapitalScopes.add(continent);
  renderCapitalScopeSelection();
}));
$('select-all-capitals').addEventListener('click', () => {
  selectedCapitalScopes = new Set(countryContinents);
  renderCapitalScopeSelection();
});
$('select-none-capitals').addEventListener('click', () => {
  selectedCapitalScopes.clear();
  renderCapitalScopeSelection();
});
$('continue-capitals-selection').addEventListener('click', () => {
  if (!capitalsDeckForScope().length) return;
  show('capitals-setup');
});
document.querySelectorAll('[data-capital-group]').forEach(button => button.addEventListener('click', () => {
  const group = button.dataset.capitalGroup;
  if (selectedCapitalGroups.has(group)) selectedCapitalGroups.delete(group);
  else selectedCapitalGroups.add(group);
  renderCapitalGroupSelection();
}));
$('select-all-capital-groups').addEventListener('click', () => {
  selectedCapitalGroups = new Set(politicalGroupOrder);
  renderCapitalGroupSelection();
});
$('select-none-capital-groups').addEventListener('click', () => {
  selectedCapitalGroups.clear();
  renderCapitalGroupSelection();
});
$('continue-capital-groups').addEventListener('click', () => {
  if (!capitalsDeckForGroups().length) return;
  selectedCapitalScopes = new Set(countryContinents);
  updateCapitalScopeCounts();
  show('capitals-selection');
});
$('capital-prompt-capital-first').addEventListener('click', () => {
  capitalPromptMode = 'capital-first';
  renderCapitalGroupSelection();
  show('capitals-group-selection');
});
$('capital-prompt-country-first').addEventListener('click', () => {
  capitalPromptMode = 'country-first';
  renderCapitalGroupSelection();
  show('capitals-group-selection');
});
document.querySelectorAll('[data-flag-scope]').forEach(button => button.addEventListener('click', () => {
  const continent = button.dataset.flagScope;
  if (selectedFlagScopes.has(continent)) selectedFlagScopes.delete(continent);
  else selectedFlagScopes.add(continent);
  renderFlagScopeSelection();
}));
$('select-all-flags').addEventListener('click', () => {
  selectedFlagScopes = new Set(countryContinents);
  renderFlagScopeSelection();
});
$('select-none-flags').addEventListener('click', () => {
  selectedFlagScopes.clear();
  renderFlagScopeSelection();
});
$('continue-flags-selection').addEventListener('click', () => {
  if (!selectedFlagScopes.size) return;
  $('flags-begin').disabled = flagsDeckForScope().length === 0;
  show('flags-setup');
});
$('governments-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(governmentDeck);
});
$('famous-quotes-deck').addEventListener('click', () => showCultureEraSelection('quotes'));
$('classic-literature-deck').addEventListener('click', () => showCultureEraSelection('literature'));
$('select-all-culture-eras').addEventListener('click', () => {
  setSelectedCultureEras(activeCultureDeck, cultureEraOrder);
  renderCultureEraSelection();
});
$('select-none-culture-eras').addEventListener('click', () => {
  setSelectedCultureEras(activeCultureDeck, []);
  renderCultureEraSelection();
});
document.querySelectorAll('[data-culture-era]').forEach(button => button.addEventListener('click', () => {
  const eras = new Set(selectedCultureErasForType());
  const era = button.dataset.cultureEra;
  if (eras.has(era)) eras.delete(era);
  else eras.add(era);
  setSelectedCultureEras(activeCultureDeck, eras);
  renderCultureEraSelection();
}));
$('continue-culture-era-selection').addEventListener('click', () => {
  const selectedEras = selectedCultureErasForType();
  const selectedDeck = cultureDeckForType().filter(card => selectedEras.has(card.era));
  if (!selectedDeck.length) return;
  selectedFacts = [];
  startSession(selectedDeck);
});
$('visual-art-deck').addEventListener('click', async () => { selectedFacts = []; const cards = await loadVisualArtDeck(); startSession(cards); });
$('us-presidents-deck').addEventListener('click', () => show('us-presidents-setup'));
$('women-stem-count').textContent = `${womenStemDeck.length} scientists and innovators`;
$('female-leaders-count').textContent = `${femaleLeadersDeck.length} leaders`;
$('women-stem-deck').addEventListener('click', () => show('women-stem-mode'));
$('women-stem-flash-mode').addEventListener('click', () => show('women-stem-setup'));
$('who-am-i-stem-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(womenStemDeck.map(card => ({ ...card, whoAmI: true, deckName: 'Who am I? · Women in STEM' })));
});
$('female-leaders-deck').addEventListener('click', () => show('female-leaders-setup'));
$('australian-prime-ministers-deck').addEventListener('click', () => show('australian-prime-ministers-setup'));
$('linguistics-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(linguisticsDeck);
});
$('communication-count').textContent = `${communicationDeck.length} speaking exercises`;
$('communication-deck').addEventListener('click', () => show('communication-setup'));
['all', 'none'].forEach(choice => $('communication-select-' + choice).addEventListener('click', () => {
  document.querySelectorAll('#communication-setup-form input[type="checkbox"]').forEach(input => { input.checked = choice === 'all'; });
  $('communication-selection-warning').classList.add('hidden');
}));
$('nutrition-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(nutritionDeck);
});
$('human-body-deck').addEventListener('click', () => show('body-parts-setup'));
$('ology-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(ologyDeck);
});
$('vocabulary-deck').addEventListener('click', () => show('vocabulary-setup'));
$('elements-deck').addEventListener('click', () => {
  renderElementPeriodSelection();
  show('elements-setup');
});
$('dinosaurs-deck').addEventListener('click', () => {
  show('dinosaurs-setup');
  loadDinosaurImages();
});
$('dinosaur-terminology-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(dinosaurTerminologyDeck);
});
document.querySelectorAll('[data-element-period]').forEach(button => button.addEventListener('click', () => {
  const period = Number(button.dataset.elementPeriod);
  if (selectedElementPeriods.has(period)) selectedElementPeriods.delete(period);
  else selectedElementPeriods.add(period);
  renderElementPeriodSelection();
}));
$('select-all-periods').addEventListener('click', () => {
  selectedElementPeriods = new Set(elementPeriods);
  renderElementPeriodSelection();
});
$('time-periods-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(timePeriodsDeck);
});
$('logic-deck').addEventListener('click', () => show('logic-setup'));
$('symbology-deck').addEventListener('click', () => show('symbology-setup'));
$('religions-deck').addEventListener('click', () => show('religions-setup'));
$('networking-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(networkingDeck);
});
$('technology-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(technologicalAdvancementsDeck);
});
$('industry-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(industrialAdvancementsDeck);
});
$('basic-physics-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(basicPhysicsDeck);
});
$('intermediate-physics-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(intermediatePhysicsDeck);
});
$('maths-concepts-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(mathsConceptsDeck);
});
$('arithmetic-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(intermediateArithmeticDeck);
});
$('mental-arithmetic-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(mentalArithmeticSessionDeck());
});
$('us-states-deck').addEventListener('click', () => show('us-states-setup'));
$('isms-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(ismsDeck);
});
$('philosophy-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(philosophyDeck);
});
$('economics-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(economicsDeck);
});
$('organisations-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(organisationsDeck);
});
$('climate-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(climateDeck);
});
$('statistics-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(statisticsDeck);
});
$('movements-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(movementsDeck);
});
$('battles-wars-deck').addEventListener('click', () => {
  selectedFacts = [];
  startSession(battlesWarsDeck);
});
document.querySelectorAll('[data-go]').forEach(element => element.addEventListener('click', () => show(element.dataset.go)));
$('select-all-country-facts').addEventListener('click', () => {
  document.querySelectorAll('#setup-form input[type="checkbox"]').forEach(input => { input.checked = true; });
});
$('select-none-country-facts').addEventListener('click', () => {
  document.querySelectorAll('#setup-form input[type="checkbox"]').forEach(input => { input.checked = false; });
});
$('select-all-capital-facts').addEventListener('click', () => {
  document.querySelectorAll('#capitals-setup-form input[type="checkbox"]').forEach(input => { input.checked = true; });
});
$('select-none-capital-facts').addEventListener('click', () => {
  document.querySelectorAll('#capitals-setup-form input[type="checkbox"]').forEach(input => { input.checked = false; });
});
$('setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  countryPronunciationEnabled = formData.has('pronunciation');
  selectedFacts = [...formData.keys()].filter(name => name !== 'pronunciation');
  $('selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  const countryDeck = countryDeckForScope();
  const usesCuratedFacts = selectedFacts.includes('history') || selectedFacts.includes('empires') || selectedFacts.includes('fun');
  const curatedDeck = usesCuratedFacts ? countryDeck.filter(factsFor) : countryDeck;
  const sessionDeck = countryPromptMode === 'capital-first'
    ? curatedDeck.filter(card => capitalFact(card).value !== 'Not available')
    : curatedDeck;
  if (selectedFacts.length && sessionDeck.length) startSession(sessionDeck);
});
$('capitals-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  capitalPronunciationEnabled = formData.has('pronunciation');
  capitalWikipediaEnabled = formData.has('wikipedia');
  selectedFacts = ['population', 'nationalShare', 'density', 'formerCapitals', 'history', 'fun'].filter(fact => formData.has(fact));
  const selectedDeck = capitalsDeckForScope();
  const hasSelection = [...formData.keys()].length > 0;
  $('capitals-selection-warning').classList.toggle('hidden', hasSelection && selectedDeck.length > 0);
  if (hasSelection && selectedDeck.length) startSession(selectedDeck);
});
$('flags-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  flagPromptMode = formData.get('flagPrompt');
  flagPoliticalStatusUrlEnabled = formData.has('politicalStatusUrl');
  flagWikipediaEnabled = formData.has('wikipedia');
  selectedFacts = ['image', 'description', 'symbology'].filter(fact => formData.has(fact));
  $('flags-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  const selectedFlagDeck = flagsDeckForScope();
  if (selectedFacts.length && selectedFlagDeck.length) startSession(selectedFlagDeck);
});
$('elements-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = [...new FormData(event.currentTarget).keys()];
  $('elements-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  const selectedElements = elementsDeckForPeriods();
  $('elements-selection-warning').classList.toggle('hidden', selectedFacts.length > 0 && selectedElements.length > 0);
  if (selectedFacts.length && selectedElements.length) startSession(selectedElements);
});
$('dinosaurs-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  dinosaurPromptMode = formData.get('dinosaurPrompt');
  selectedFacts = ['image', 'diet', 'bodyType', 'period', 'size', 'location', 'feature'].filter(fact => formData.has(fact));
  $('dinosaurs-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(dinosaurDeck);
});
$('body-parts-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  bodyPartPromptMode = new FormData(event.currentTarget).get('bodyPartPrompt');
  selectedFacts = [];
  startSession(humanBodyDeck);
});
$('country-borders-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  countryBordersPromptMode = formData.get('countryBordersPrompt');
  countryBordersPronunciationEnabled = formData.has('pronunciation');
  borderPoliticalStatusUrlEnabled = formData.has('politicalStatusUrl');
  borderWikipediaEnabled = formData.has('wikipedia');
  selectedFacts = [];
  if (countryBordersDeck.length) startSession(countryBordersDeck);
});
$('border-input-form').addEventListener('submit', event => {
  event.preventDefault();
  if (event.submitter) addBorderInputAnswer();
  else addBorderInputAnswerFromEnter();
});
$('border-input-search').addEventListener('keydown', event => {
  if (borderInputLocked) return;
  if (event.key === 'Enter') {
    event.preventDefault();
    addBorderInputAnswerFromEnter();
    return;
  }
  if (event.key === 'Tab') {
    const suggestion = event.currentTarget.dataset.ghostSuggestion;
    if (!suggestion) return;
    event.preventDefault();
    setBorderInputSearchValue(suggestion, true);
    return;
  }
  if (event.key === 'Backspace') {
    event.preventDefault();
    setBorderInputSearchValue(borderInputSearchValue().slice(0, -1), true);
    return;
  }
  if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    setBorderInputSearchValue(`${borderInputSearchValue()}${event.key}`, true);
  }
});
$('border-input-search').addEventListener('beforeinput', event => {
  if (borderInputLocked) {
    event.preventDefault();
    return;
  }
  if (event.inputType === 'deleteContentBackward') {
    event.preventDefault();
    setBorderInputSearchValue(borderInputSearchValue().slice(0, -1), true);
  } else if (event.inputType.startsWith('insert') && event.data) {
    event.preventDefault();
    setBorderInputSearchValue(`${borderInputSearchValue()}${event.data}`, true);
  }
});
$('border-input-search').addEventListener('paste', event => {
  if (borderInputLocked) return;
  event.preventDefault();
  const text = event.clipboardData?.getData('text') || '';
  if (text) setBorderInputSearchValue(`${borderInputSearchValue()}${text.replace(/[\r\n]+/g, ' ')}`, true);
});
$('border-input-answer-list').addEventListener('click', event => {
  const button = event.target.closest('[data-border-answer-key]');
  if (button) removeBorderInputAnswer(button.dataset.borderAnswerKey);
});
$('border-input-submit').addEventListener('click', checkBorderInputAnswers);
$('border-input-skip').addEventListener('click', skipBorderInputQuestion);
$('border-input-next').addEventListener('click', drawBorderInputQuestion);
$('restart-border-input').addEventListener('click', startBorderInputSession);
$('restart-border-input-results').addEventListener('click', startBorderInputSession);
$('symbology-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = new FormData(event.currentTarget).has('description') ? ['description'] : [];
  startSession(symbologyDeck);
});
$('world-geography-features-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  worldGeographyFeaturePronunciationEnabled = formData.has('pronunciation');
  worldGeographyFeatureMapEnabled = formData.has('map');
  selectedFacts = [];
  startSession(worldGeographyFeaturesDeck);
});
$('islands-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  islandsPronunciationEnabled = formData.has('pronunciation');
  islandsMapEnabled = formData.has('map');
  islandsWikipediaEnabled = formData.has('wikipedia');
  selectedFacts = ['rank', 'area', 'location', 'countries', 'facts'].filter(fact => formData.has(fact));
  $('islands-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(largestIslandsDeck);
});
$('vocabulary-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const promptTypes = [...new FormData(event.currentTarget).keys()];
  $('vocabulary-selection-warning').classList.toggle('hidden', promptTypes.length > 0);
  if (promptTypes.length) {
    selectedFacts = [];
    startSession(vocabularyDeckForPrompts(promptTypes));
  }
});
$('communication-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const types = [...new FormData(event.currentTarget).keys()];
  $('communication-selection-warning').classList.toggle('hidden', types.length > 0);
  if (!types.length) return;
  selectedFacts = [];
  startSession(communicationDeck.filter(card => types.includes(card.communication)));
});
$('us-presidents-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  presidentPromptMode = formData.get('presidentPrompt');
  selectedFacts = ['number', 'affiliation', 'term', 'lifespan', 'facts'].filter(fact => formData.has(fact));
  $('us-presidents-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(usPresidentsDeck);
});
$('women-stem-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const direction = new FormData(event.currentTarget).get('direction');
  if (!['name-first', 'facts-first'].includes(direction)) return;
  selectedFacts = [];
  startSession(womenStemDeck.map(card => ({ ...card, stemStudy: true, stemDirection: direction })));
});
[['female-leaders-setup-form', femaleLeadersDeck]].forEach(([id, cards]) => {
  $(id).addEventListener('submit', event => {
    event.preventDefault();
    const direction = new FormData(event.currentTarget).get('direction');
    if (!['name-first', 'facts-first'].includes(direction)) return;
    womenHistoryPromptMode = direction;
    selectedFacts = [];
    startSession(cards);
  });
});
$('australian-prime-ministers-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  primeMinisterPromptMode = formData.get('primeMinisterPrompt');
  selectedFacts = ['number', 'affiliation', 'term', 'lifespan', 'facts'].filter(fact => formData.has(fact));
  $('australian-prime-ministers-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(australianPrimeMinistersDeck);
});
$('logic-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = [...new FormData(event.currentTarget).keys()];
  $('logic-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(logicDeck);
});
$('religions-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  selectedFacts = [...new FormData(event.currentTarget).keys()];
  $('religions-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(religionDeck);
});
$('us-states-setup-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  usStatePromptMode = formData.get('usStatePrompt');
  selectedFacts = ['capital', 'abbreviation', 'region', 'largestCity', 'statehood', 'nickname', 'area'].filter(fact => formData.has(fact));
  $('us-states-selection-warning').classList.toggle('hidden', selectedFacts.length > 0);
  if (selectedFacts.length) startSession(usStatesDeck);
});
$('flashcard').addEventListener('click', event => {
  if (event.target.closest('.world-war-map-links a')) return;
  if (isAnimating) return;
  isFlipped = !isFlipped;
  $('flashcard').classList.toggle('flipped', isFlipped);
  $('answer-controls').classList.toggle('hidden', !isFlipped);
});

if ('ResizeObserver' in window) {
  const flashcardContentObserver = new ResizeObserver(queueFlashcardResize);
  ['country-name', 'country-pronunciation', 'front-flag-content', 'fact-list'].forEach(id => flashcardContentObserver.observe($(id)));
}
window.addEventListener('resize', queueFlashcardResize, { passive: true });
window.addEventListener('load', queueFlashcardResize, { once: true });

function previewFlagFromEvent(event) {
  const image = event.target.closest('.flag-image, .artwork-image, .book-cover');
  if (!image) return false;
  event.preventDefault();
  event.stopPropagation();
  openFlagPreview(image);
  return true;
}

function previewSymbolFromEvent(event) {
  const symbol = event.target.closest('.symbol-visual');
  if (!symbol) return false;
  event.preventDefault();
  event.stopPropagation();
  openSymbolPreview(symbol);
  return true;
}

['fact-list', 'front-flag-content'].forEach(id => $(id).addEventListener('click', event => previewSymbolFromEvent(event) || previewFlagFromEvent(event)));
['fact-list', 'front-flag-content'].forEach(id => $(id).addEventListener('keydown', event => {
  const visual = event.target.closest('.symbol-visual, .flag-image, .artwork-image, .book-cover');
  if (!visual || (event.key !== 'Enter' && event.key !== ' ')) return;
  if (!previewSymbolFromEvent(event)) previewFlagFromEvent(event);
}));
$('close-flag-preview').addEventListener('click', () => $('flag-preview').close());
$('flag-preview').addEventListener('click', event => {
  if (event.target === $('flag-preview')) $('flag-preview').close();
});
$('close-symbol-preview').addEventListener('click', () => $('symbol-preview').close());
$('symbol-preview').addEventListener('click', event => {
  if (event.target === $('symbol-preview')) $('symbol-preview').close();
});
$('correct').addEventListener('click', () => finishCurrentCard('known'));
$('needs-work').addEventListener('click', () => finishCurrentCard('needs'));
$('resume-deck').addEventListener('click', resumeDeck);
$('needs-work-list').addEventListener('click', event => {
  const button = event.target.closest('.pile-card');
  if (button) openPileCard('needs', button.dataset.card);
});
$('known-list').addEventListener('click', event => {
  const button = event.target.closest('.pile-card');
  if (button) openPileCard('known', button.dataset.card);
});
$('restart-button').addEventListener('click', () => startSession(revisionMode ? [...remaining, currentCard].filter(Boolean) : sessionDeck, revisionMode));
$('revise-button').addEventListener('click', () => startSession(needsWork, true, true));
$('new-session-button').addEventListener('click', () => startSession(sessionDeck));

restoreCachedCountryDeck();
setMedianPopulation(deck);
buildFlagsDeck();
buildWorldCapitalsDeck();
buildCountryBordersDeck();
if (countryBorderDataReady) finishCountryBordersLoading();
rebuildPoliticalDecks();
updatePoliticalDeckLabels();
updateCountryScopeCounts();
updateCultureDeckLabels();
organiseDeckLibrary();
updateDeckSearch();
const deckLoaded = loadDeck();
const capitalStudyDataLoaded = loadCapitalStudyData();
