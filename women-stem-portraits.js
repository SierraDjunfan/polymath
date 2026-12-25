// Portraits and attribution metadata sourced from Wikimedia Commons.
const womenStemPortraits = {
  "Maria Sibylla Merian": {
    "src": "assets/stem-portraits/portrait-01.jpg",
    "creator": "Jacob Marrel",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Bildnis_der_Maria_Sibylla_Merian,_1679.jpg",
    "resized": true
  },
  "Caroline Herschel": {
    "src": "assets/stem-portraits/portrait-02.jpg",
    "creator": "Melchior Gommar Tieleman",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:1829_Melchior_Gommar_Tieleman,_%C3%96lgem%C3%A4lde_Caroline_Herschel_Hannover.tif",
    "resized": true
  },
  "Mary Anning": {
    "src": "assets/stem-portraits/portrait-03.jpg",
    "creator": "Attributed to Mr Grey",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Mary_Anning_painting.jpg",
    "resized": true
  },
  "Ada Lovelace": {
    "src": "assets/stem-portraits/portrait-04.png",
    "creator": "Antoine Claudet",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png",
    "resized": false
  },
  "Marie Skłodowska Curie": {
    "src": "assets/stem-portraits/portrait-05.jpg",
    "creator": "Henri Manuel",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Marie_Curie_c._1920s.jpg",
    "resized": true
  },
  "Henrietta Swan Leavitt": {
    "src": "assets/stem-portraits/portrait-06.jpg",
    "creator": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Henrietta_Swan_Leavitt.jpg",
    "resized": true
  },
  "Emmy Noether": {
    "src": "assets/stem-portraits/portrait-07.jpg",
    "creator": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Emmy_Noether_(3x4_cropped).jpg",
    "resized": true
  },
  "Lise Meitner": {
    "src": "assets/stem-portraits/portrait-08.jpg",
    "creator": "Harris & Ewing",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Lise_Meitner_NatGeo.jpg",
    "resized": true
  },
  "Cecilia Payne-Gaposchkin": {
    "src": "assets/stem-portraits/portrait-09.jpg",
    "creator": "Smithsonian Institution/Science Service, restored by Adam Cuerden",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Cecilia_Helena_Payne-Gaposchkin_(1900-1979)_-_Science_Service.jpg",
    "resized": true
  },
  "Alice Ball": {
    "src": "assets/stem-portraits/portrait-10.jpg",
    "creator": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Alice_Augusta_Ball.jpg",
    "resized": false
  },
  "Chien-Shiung Wu": {
    "src": "assets/stem-portraits/portrait-11.jpg",
    "creator": "Smithsonian Institution",
    "license": "No known restrictions",
    "licenseUrl": "https://www.flickr.com/commons/usage/",
    "source": "https://commons.wikimedia.org/wiki/File:Chien-shiung_Wu_(1912-1997)_C.jpg",
    "resized": true
  },
  "Rosalind Franklin": {
    "src": "assets/stem-portraits/portrait-12.jpg",
    "creator": "MRC Laboratory of Molecular Biology",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Rosalind_Franklin_(retouched).jpg",
    "resized": false,
    "modification": "Retouched version"
  },
  "Jocelyn Bell Burnell": {
    "src": "assets/stem-portraits/portrait-13.jpg",
    "creator": "Astronomical Institute, Czech Academy of Sciences; crop by Anrie",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Launch_of_IYA_2009,_Paris_-_Grygar,_Bell_Burnell_cropped.jpg",
    "resized": false,
    "modification": "Cropped from original"
  },
  "Katherine Johnson": {
    "src": "assets/stem-portraits/portrait-14.jpg",
    "creator": "NASA",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Katherine_Johnson_1983.jpg",
    "resized": true
  },
  "Dorothy Vaughan": {
    "src": "assets/stem-portraits/portrait-15.jpg",
    "creator": "NASA on The Commons",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Dorothy_Vaughan_2.jpg",
    "resized": true
  },
  "Mary W. Jackson": {
    "src": "assets/stem-portraits/portrait-16.jpg",
    "creator": "NASA Langley Research Center, Bob Nye",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Mary_Jackson_1979_Portrait_(LRC-1979-B701_P_F002-07086).jpg",
    "resized": true
  },
  "Gladys West": {
    "src": "assets/stem-portraits/portrait-17.jpg",
    "creator": "Adrian Cadiz",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:181206-F-DT527-087_(cropped).jpg",
    "resized": true
  },
  "Margaret Hamilton": {
    "src": "assets/stem-portraits/portrait-18.jpg",
    "creator": "Daphne Weld Nichols",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_1995.jpg",
    "resized": true
  },
  "Hedy Lamarr": {
    "src": "assets/stem-portraits/portrait-19.jpg",
    "creator": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Hedy_Lamarr_Publicity_Photo_for_The_Heavenly_Body_1944.jpg",
    "resized": false
  },
  "Tu Youyou": {
    "src": "assets/stem-portraits/portrait-20.jpg",
    "creator": "Bengt Nyman from Vaxholm, Sweden",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:D810_4987_Tu_Youyou,_medicine_(22945001843)_(cropped).jpg",
    "resized": true,
    "modification": "Cropped from original"
  },
  "Barbara McClintock": {
    "src": "assets/stem-portraits/portrait-21.jpg",
    "creator": "Smithsonian Institution /Science Service; Restored by Adam Cuerden",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Barbara_McClintock_(1902-1992)_shown_in_her_laboratory_in_1947.jpg",
    "resized": true
  },
  "Patricia Bath": {
    "src": "assets/stem-portraits/portrait-22.jpg",
    "creator": "National Library of Medicine",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Patriciabath.jpg",
    "resized": false
  },
  "Jane Goodall": {
    "src": "assets/stem-portraits/portrait-23.jpg",
    "creator": "U.S. Department of State from United States",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Deputy_Secretary_Higginbottom_Poses_for_a_Photo_With_Dr._Jane_Goodall_and_the_State_Department%27s_Global_Health_Diplomacy_Director_Jordan_in_Washington_(22365513310)_(2)_(cropped_2).jpg",
    "resized": false
  },
  "Rachel Carson": {
    "src": "assets/stem-portraits/portrait-24.jpg",
    "creator": "U.S. Fish and Wildlife Service",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Rachel-Carson.jpg",
    "resized": true
  },
  "Jennifer Doudna": {
    "src": "assets/stem-portraits/portrait-25.jpg",
    "creator": "Christopher Michel",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Jennifer_Doudna_by_Christopher_Michel_in_2023_01.jpg",
    "resized": true
  },
  "Emmanuelle Charpentier": {
    "src": "assets/stem-portraits/portrait-26.jpg",
    "creator": "Bianca Fioretti, Hallbauer & Fioretti",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier.jpg",
    "resized": true
  },
  "Maryam Mirzakhani": {
    "src": "assets/stem-portraits/portrait-27.jpg",
    "creator": "Gert-Martin Greuel / Archives of the Mathematisches Forschungsinstitut Oberwolfach",
    "license": "CC BY-SA 2.0 de",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Maryam_Mirzakhani_in_Seoul_2014.jpg",
    "resized": false
  },
  "Vera Rubin": {
    "src": "assets/stem-portraits/portrait-28.jpg",
    "creator": "NASA",
    "license": "Public domain",
    "licenseUrl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Vera_Rubin_(cropped).jpg",
    "resized": false
  }
};
