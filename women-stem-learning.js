// Each entry contains ten ordered clues and a brief explanation of significance.
// The early-history clues distinguish documented details from historical context.
const womenStemLearning = {
  'Tapputi-Belatekallim': {
    impact: 'Her recorded recipe preserves early technical knowledge and evidence of a woman’s expertise in ancient perfumery.',
    clues: ['I worked long before modern laboratories existed.', 'My story survives in an ancient written record.', 'I lived around 1200 BCE.', 'My work is associated with ancient Assyria in Mesopotamia.', 'I prepared aromatic materials.', 'A surviving record is written in cuneiform on a clay tablet.', 'The recipe describes processing aromatic cane oil.', 'Filtering is among the techniques recorded.', 'The tablet attributes the recipe to a woman with expertise in perfumery.', 'The resulting aromatic oil was described as fit for a king.']
  },
  'Aglaonice': {
    impact: 'Her story preserves an early account of a woman associated with astronomical knowledge, though surviving sources also include legends.',
    clues: ['My story comes from accounts written in antiquity.', 'The surviving evidence about my life is limited.', 'I am traditionally associated with around the second century BCE.', 'I am linked with ancient Greece.', 'My interests concerned the sky.', 'I am especially associated with the Moon.', 'Ancient writers described me as a woman with astronomical knowledge.', 'Their accounts also included stories about supposed magic.', 'They credited me with understanding lunar eclipses.', 'Some accounts say I could anticipate when those eclipses would occur.']
  },
  'Hypatia': {
    impact: 'Her teaching and scholarship connect her to the transmission of mathematical and astronomical ideas in the ancient world.',
    clues: ['I lived in late antiquity.', 'My work combined teaching and scholarship.', 'I lived across the fourth and fifth centuries CE.', 'I worked in a major city in Egypt.', 'I taught philosophy as well as mathematical subjects.', 'My city was Alexandria.', 'I worked with mathematics and astronomy.', 'I edited or commented on mathematical works.', 'I was killed by a Christian mob in 415.', 'My death occurred amid political and religious conflict in Alexandria.']
  },
  'Al-ʿIjliyyah': {
    impact: 'Her surviving mention preserves evidence of a woman working in the skilled craft of astronomical instruments.',
    clues: ['Only a brief historical reference to my work survives.', 'I lived around the tenth century.', 'My work required specialised technical skill.', 'I worked in a city in present-day Syria.', 'That city was Aleppo.', 'I am associated with the court of Sayf al-Dawla.', 'My family was connected with instrument-making.', 'The instrument associated with my work was used in astronomy.', 'I am recorded as an astrolabe maker.', 'The scholar Ibn al-Nadim recorded my work; a first name often assigned to me is not documented in his surviving reference.']
  },
  'Wang Zhenyi': {
    impact: 'Her explanations and writings show how astronomical and mathematical knowledge could be shared beyond formal institutions.',
    clues: ['I worked in the eighteenth century.', 'I lived from 1768 to 1797.', 'I worked in Qing China.', 'My interests included mathematics.', 'I also studied the sky.', 'I wrote for a wider audience.', 'Women faced restrictions on formal opportunities in my society.', 'I explained events involving the Moon and Earth.', 'One subject I explained was the lunar eclipse.', 'My surviving writing challenges the idea that women were absent from scientific inquiry in imperial China.']
  },
  'Maria Sibylla Merian': {
    impact: 'Her close observation and illustrations helped communicate how insects develop and interact with plants.',
    clues: ['I worked across the seventeenth and eighteenth centuries.', 'I combined scientific observation with art.', 'My interests included the natural world.', 'I worked in Europe and travelled to Suriname.', 'I studied insects.', 'I recorded what I observed through detailed illustrations.', 'My work followed insects through their life cycles.', 'I also documented relationships between insects and plants.', 'My Suriname work drew partly on Indigenous and enslaved people’s knowledge.', 'Those contributors were rarely credited individually in accounts of my expedition.']
  },
  'Caroline Herschel': {
    impact: 'Her discoveries and catalogues expanded astronomical knowledge and supported the work of later observers.',
    clues: ['I worked in the eighteenth and nineteenth centuries.', 'I lived from 1750 to 1848.', 'I worked in Germany and Britain.', 'My field involved observing the night sky.', 'I compiled and organised astronomical observations.', 'I worked as an astronomical assistant.', 'I was paid for my astronomical work.', 'I discovered comets.', 'I also compiled catalogues used by later astronomers.', 'My contributions were often described primarily through my association with my brother.']
  },
  'Sophie Germain': {
    impact: 'Her work contributed to number theory and the mathematical study of elasticity despite barriers to women’s education.',
    clues: ['I worked across the eighteenth and nineteenth centuries.', 'I lived from 1776 to 1831.', 'I worked in France.', 'My field was mathematics.', 'I studied properties of numbers.', 'I also investigated vibrating elastic surfaces.', 'I was excluded from the École Polytechnique because I was a woman.', 'I communicated with mathematicians using a male pseudonym.', 'My research contributed to number theory.', 'My work also addressed the mathematics of elasticity.']
  },
  'Mary Anning': {
    impact: 'The fossils she found helped change scientific understanding of prehistoric marine life.',
    clues: ['I worked in the nineteenth century.', 'I lived from 1799 to 1847.', 'I worked in England.', 'My work involved evidence preserved in rock.', 'I found and prepared fossils.', 'Some of my important finds were marine reptiles.', 'My work helped researchers study prehistoric life.', 'My working-class background limited my access to scientific institutions.', 'My gender also restricted my opportunities.', 'Other researchers published studies using fossils I had discovered.']
  },
  'Ada Lovelace': {
    impact: 'Her notes imagined how a proposed calculating machine could manipulate symbols as well as perform arithmetic.',
    clues: ['I worked in the nineteenth century.', 'I lived from 1815 to 1852.', 'I worked in Britain.', 'My interests included mathematics.', 'I wrote notes about a proposed machine.', 'The machine was designed to perform calculations.', 'It was known as the Analytical Engine.', 'It was not completed during my lifetime.', 'My notes included an algorithm for Bernoulli numbers.', 'I also described possibilities for computation beyond arithmetic.']
  },
  'Maryam Mirzakhani': {
    impact: 'Her research advanced the geometry and dynamics of mathematical surfaces and their spaces.',
    clues: ['I was a mathematician of the twentieth and twenty-first centuries.', 'I lived from 1977 to 2017.', 'My life and career connected Iran and the United States.', 'My research concerned geometry.', 'I studied mathematical surfaces.', 'My work also involved dynamical systems.', 'I investigated spaces that describe families of geometric objects.', 'These are called moduli spaces.', 'In 2014 I received a major international mathematics award.', 'I was the first woman awarded the Fields Medal.']
  },
  'Marie Skłodowska Curie': {
    impact: 'Her research with collaborators helped establish radioactivity as a field and identified two chemical elements.',
    clues: ['I worked across the nineteenth and twentieth centuries.', 'I lived from 1867 to 1934.', 'My life and research connected Poland and France.', 'My fields included physics and chemistry.', 'I studied radioactivity with collaborators.', 'I faced hostility directed at women and immigrants.', 'My work contributed to the discovery of two elements.', 'Those elements were polonium and radium.', 'I shared the 1903 Nobel Prize in Physics.', 'I also received the 1911 Nobel Prize in Chemistry.']
  },
  'Henrietta Swan Leavitt': {
    impact: 'Her discovery gave astronomers a way to estimate cosmic distances using variable stars.',
    clues: ['I worked in astronomy around the turn of the twentieth century.', 'I lived from 1868 to 1921.', 'I worked in the United States.', 'My work involved careful measurement of stars.', 'I worked at Harvard when women’s professional opportunities in astronomy were limited.', 'My job was described as that of a human “computer”.', 'I studied stars whose brightness changes.', 'I identified a relationship involving their brightness and pulsation period.', 'The stars are called Cepheid variables.', 'The relationship became a tool for measuring distances in space.']
  },
  'Emmy Noether': {
    impact: 'Her mathematics influenced abstract algebra and connected physical symmetries with conservation laws.',
    clues: ['I worked in the late nineteenth and early twentieth centuries.', 'I lived from 1882 to 1935.', 'My career was connected with Germany.', 'My work spanned mathematics and theoretical physics.', 'I made important contributions to abstract algebra.', 'German universities restricted women’s academic careers.', 'I lost my position after the Nazis came to power because of my Jewish background.', 'One of my theorems links a mathematical property to physical laws.', 'The property is symmetry.', 'The laws in that connection are conservation laws.']
  },
  'Lise Meitner': {
    impact: 'Her interpretation with Otto Frisch helped explain nuclear fission after related chemical experiments.',
    clues: ['I worked in physics in the twentieth century.', 'I lived from 1878 to 1968.', 'My career connected Austria and Sweden.', 'My field was nuclear physics.', 'I fled Nazi persecution in 1938.', 'I collaborated with Otto Frisch on a physical explanation.', 'The explanation followed experiments by Otto Hahn and Fritz Strassmann.', 'The process involved the splitting of an atomic nucleus.', 'That process is called nuclear fission.', 'Hahn alone received the 1944 Nobel Prize in Chemistry for its discovery.']
  },
  'Cecilia Payne-Gaposchkin': {
    impact: 'Her analysis of starlight changed understanding of what stars are made of.',
    clues: ['I worked in the twentieth century.', 'I lived from 1900 to 1979.', 'My career connected Britain and the United States.', 'My field was astrophysics.', 'I studied light from stars.', 'I used stellar spectra as evidence.', 'My conclusion concerned the composition of stars.', 'An influential astronomer initially discouraged that conclusion.', 'Later evidence supported it.', 'I concluded that hydrogen and helium are the dominant constituents of stars.']
  },
  'Alice Ball': {
    impact: 'Her chemistry helped make a treatment for Hansen’s disease more practical to administer at the time.',
    clues: ['I worked in the early twentieth century.', 'I lived from 1892 to 1916.', 'I worked in the United States.', 'My field was chemistry.', 'My work had a medical application.', 'I studied compounds from an oil.', 'The oil came from chaulmoogra.', 'I developed a way to make its compounds injectable.', 'The method improved a treatment then used for Hansen’s disease.', 'After my early death another researcher published the work without initially crediting me.']
  },
  'Chien-Shiung Wu': {
    impact: 'Her team’s experiment showed that a supposed symmetry is not conserved in certain weak nuclear interactions.',
    clues: ['I worked in twentieth-century science.', 'I lived from 1912 to 1997.', 'My life and career connected China and the United States.', 'I was an experimental physicist.', 'My work tested a proposed idea about a symmetry in nature.', 'The symmetry concerned parity.', 'The experiment examined weak nuclear interactions.', 'It showed that parity is not always conserved in those interactions.', 'The proposal had been made by theoretical physicists.', 'The 1957 Nobel Prize recognised the theorists but did not include me.']
  },
  'Rosalind Franklin': {
    impact: 'Her diffraction research supplied important evidence about molecular structures, and her work extended beyond DNA.',
    clues: ['I worked in twentieth-century science.', 'I lived from 1920 to 1958.', 'I worked in Britain.', 'My research included chemistry and molecular biology.', 'I used X-ray diffraction to study structure.', 'I investigated carbon and viruses as well as another molecule.', 'That molecule carries genetic information.', 'My DNA research provided evidence relevant to its structure.', 'My data were important to the development of the double-helix model.', 'The sharing and crediting of my work remain subjects of historical discussion.']
  },
  'Jocelyn Bell Burnell': {
    impact: 'Her discovery opened a new way of studying rapidly rotating neutron stars through radio signals.',
    clues: ['I worked in modern science.', 'My field is astrophysics.', 'My background is in Northern Ireland.', 'I was born in 1943.', 'I made a major discovery while I was a graduate student.', 'I analysed radio telescope data.', 'I noticed unusual repeating signals.', 'Those signals came from objects called pulsars.', 'The 1974 Nobel Prize for the discovery went to my supervisor and another astronomer.', 'I have discussed how gender and academic status affect recognition.']
  },
  'Vera Rubin': {
    impact: 'Her measurements with collaborators provided important evidence that galaxies contain large amounts of unseen matter.',
    clues: ['I was a twentieth-century astronomer.', 'I lived from 1928 to 2016.', 'I worked in the United States.', 'I studied galaxies.', 'I measured how stars move within them.', 'My measurements concerned galaxy rotation.', 'I worked with collaborators on those observations.', 'The results supported the presence of unseen matter.', 'I encountered restrictions on women’s access to astronomical facilities.', 'I also advocated for women in science.']
  },
  'Katherine Johnson': {
    impact: 'Her calculations and checks supported the safety and planning of early human spaceflight.',
    clues: ['I worked in twentieth-century mathematics.', 'I lived from 1918 to 2020.', 'I worked in the United States.', 'My calculations were used in spaceflight.', 'I worked at a federal research laboratory.', 'The laboratory was racially segregated during part of my career.', 'I faced barriers related to race and gender.', 'I calculated and checked flight trajectories.', 'My work supported early U.S. human space missions.', 'I checked calculations for John Glenn’s orbital flight.']
  },
  'Dorothy Vaughan': {
    impact: 'Her leadership and programming expertise helped a team of mathematicians adapt to electronic computing.',
    clues: ['I worked in twentieth-century mathematics and computing.', 'I lived from 1910 to 2008.', 'I worked in the United States.', 'I led a group of women mathematicians.', 'My team worked at a federal research laboratory.', 'The workplace used racially segregated facilities during part of my career.', 'The group I led was the West Area Computing unit.', 'Its members included Black women mathematicians.', 'I later became skilled in computer programming.', 'One programming language I learned was FORTRAN.']
  },
  'Mary W. Jackson': {
    impact: 'Her research contributed to aeronautics, and she later worked to improve professional opportunities for women.',
    clues: ['I worked in twentieth-century engineering.', 'I lived from 1921 to 2005.', 'I worked in the United States.', 'My research concerned the science of flight.', 'I studied airflow.', 'I worked at NASA.', 'Racial segregation affected my access to education.', 'I had to obtain permission to attend engineering classes.', 'I later worked to improve opportunities for women.', 'I became NASA’s first Black female engineer.']
  },
  'Gladys West': {
    impact: 'Her work modelling Earth’s shape contributed to the foundations of satellite positioning.',
    clues: ['I worked in modern science.', 'I worked in the United States.', 'My work combined mathematics and geodesy.', 'Geodesy includes studying the shape of Earth.', 'I was born in 1930.', 'I used observations gathered from satellites.', 'My work helped build models of Earth’s shape.', 'I helped process measurements from the SEASAT satellite.', 'I worked as a Black woman in a field shaped by segregation.', 'My work contributed to the development of technology used for satellite navigation.']
  },
  'Margaret Hamilton': {
    impact: 'Her team’s software helped the Apollo spacecraft prioritise essential tasks during demanding flight conditions.',
    clues: ['I worked in modern technology.', 'I worked in the United States.', 'My field was software engineering.', 'I was born in 1936.', 'My work was connected with human spaceflight.', 'I led a team developing software used aboard spacecraft.', 'The programme was NASA’s Apollo programme.', 'Our software could prioritise essential tasks.', 'That priority handling helped during a demanding lunar landing.', 'The landing was Apollo 11’s descent to the Moon.']
  },
  'Hedy Lamarr': {
    impact: 'Her patented work with George Antheil is part of the history of approaches to reliable radio communication.',
    clues: ['My life connected Austria and the United States.', 'I lived from 1914 to 2000.', 'I was known for work outside science as well as invention.', 'My technical work concerned radio communication.', 'I worked with the composer George Antheil.', 'Together we received a patent.', 'The invention used changes in radio frequency.', 'It was intended to make radio-controlled torpedoes harder to jam.', 'The patent was not used as intended during World War II.', 'I was also a well-known film actor.']
  },
  'Tu Youyou': {
    impact: 'Her team’s research led to artemisinin, an important treatment for malaria.',
    clues: ['I worked in modern medical research.', 'I worked in China.', 'My field was pharmaceutical chemistry.', 'I was born in 1930.', 'I led a research effort with many collaborators.', 'We investigated a disease called malaria.', 'The researchers consulted historical Chinese medical texts.', 'They investigated a plant called sweet wormwood.', 'The team identified the antimalarial compound artemisinin.', 'I received the 2015 Nobel Prize in Physiology or Medicine.']
  },
  'Barbara McClintock': {
    impact: 'Her research changed understanding of how genetic material can move within chromosomes.',
    clues: ['I was a twentieth-century scientist.', 'I lived from 1902 to 1992.', 'I worked in the United States.', 'My field was genetics.', 'I studied how hereditary material behaves.', 'Some of my findings initially met scepticism.', 'I discovered that parts of genetic material can change position.', 'Those parts are called mobile genetic elements.', 'Their movement can occur within chromosomes.', 'I received the 1983 Nobel Prize in Physiology or Medicine.']
  },
  'Patricia Bath': {
    impact: 'Her invention and advocacy contributed to cataract treatment and efforts to reduce preventable blindness.',
    clues: ['I worked in twentieth-century medicine.', 'I lived from 1942 to 2019.', 'I worked in the United States.', 'My speciality concerned eye health.', 'I also worked on medical technology.', 'I faced racism and sexism in education and employment.', 'I advocated for community-based eye care.', 'My invention was designed for cataract treatment.', 'It used a laser-based probe.', 'The device is known as the Laserphaco Probe.']
  },
  'Jane Goodall': {
    impact: 'Her long-term observations changed understanding of chimpanzee behaviour and social life.',
    clues: ['I studied animals.', 'My life and work connect Britain and Tanzania.', 'My field involves studying primates.', 'I was born in 1934.', 'I carried out long-term field studies.', 'I began the research without a university degree.', 'That challenged expectations about who could do field science.', 'My observations included tool use.', 'I also documented social relationships.', 'The animals I studied were chimpanzees.']
  },
  'Rachel Carson': {
    impact: 'Her writing brought ecological risks associated with pesticide use into public debate.',
    clues: ['I worked in twentieth-century science and writing.', 'I lived from 1907 to 1964.', 'I worked in the United States.', 'My background included marine biology.', 'My writing also addressed environmental science.', 'I examined how human actions affect ecosystems.', 'I wrote about the risks of indiscriminate pesticide use.', 'My work drew criticism from chemical industry representatives.', 'It helped stimulate environmental debate and policy.', 'My best-known book on this subject is Silent Spring.']
  },
  'Jennifer Doudna': {
    impact: 'Her work with collaborators helped turn a bacterial defence system into a programmable gene-editing tool.',
    clues: ['I work in modern science.', 'I work in the United States.', 'My fields include biochemistry and molecular biology.', 'I was born in 1964.', 'I worked with colleagues on a programmable tool.', 'The tool can edit genetic material.', 'It drew on a bacterial defence system.', 'I have called for public discussion of the technology’s ethical implications.', 'The tool is CRISPR-Cas9, and I shared the 2020 Nobel Prize in Chemistry.', 'My key collaborator was Emmanuelle Charpentier.']
  },
  'Emmanuelle Charpentier': {
    impact: 'Her research on bacterial defence helped make a programmable gene-editing tool possible.',
    clues: ['I work in modern science.', 'My background is in France.', 'My field is microbiology.', 'I was born in 1968.', 'I studied how a bacterial defence mechanism works.', 'The research helped make a programmable tool possible.', 'That tool can edit genetic material.', 'The tool is known as CRISPR-Cas9.', 'I shared the 2020 Nobel Prize in Chemistry.', 'My key collaborator was Jennifer Doudna.']
  }
};
