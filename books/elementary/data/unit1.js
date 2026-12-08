window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 1,
  title: 'Your world',
  subtitle: 'Multicultural cities, family, regular and irregular plurals & personal profiles',
  lessons: [
    // ==================== 1.1 ====================
    {
      code: '1.1',
      title: 'Multicultural cities',
      pages: '4-5',
      desc: 'Vocabulary (countries, nationalities and languages) & Grammar (present simple to be)',
      ican: [
        'talk about countries, nationalities and languages.',
        'describe people using the verb to be.'
      ],
      exercises: [
        {
          type: 'table_fill',
          shortTitle: 'Xarita (1a)',
          category: 'Vocabulary · countries and nationalities',
          title: '1a. Look at the map. Match the numbers (1-12) to the countries in the box, then write the nationality.',
          hint: 'Davlatlar qutisi: the UK, China, France, Greece, Italy, Mexico, Pakistan, Poland, Turkey, the UAE, the USA, Vietnam. Xaritadagi 1-12 raqamlariga mos davlat va millatni yozing.',
          figureImg: 'assets/p4_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 4-bet · Dunyo xaritasi (1-12)',
          headers: ['#', 'Country', 'Nationality'],
          rows: [
            ['1', { example: 'the USA' }, { example: 'American' }],
            ['2', { ans: 'Mexico' }, { ans: 'Mexican' }],
            ['3', { ans: ['the UK', 'UK'] }, { ans: 'British' }],
            ['4', { ans: 'France' }, { ans: 'French' }],
            ['5', { ans: 'Italy' }, { ans: 'Italian' }],
            ['6', { ans: ['Greece', 'Poland'] }, { ans: ['Greek', 'Polish'] }],
            ['7', { ans: ['Poland', 'Greece'] }, { ans: ['Polish', 'Greek'] }],
            ['8', { ans: 'Turkey' }, { ans: 'Turkish' }],
            ['9', { ans: ['the UAE', 'UAE'] }, { ans: 'Emirati' }],
            ['10', { ans: 'Pakistan' }, { ans: 'Pakistani' }],
            ['11', { ans: 'China' }, { ans: 'Chinese' }],
            ['12', { ans: 'Vietnam' }, { ans: 'Vietnamese' }]
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Tillar (2)',
          category: 'Vocabulary · languages',
          title: '2. Look at the countries from exercise 1a. What is the main language in each country?',
          hint: 'Har bir davlatda asosiy so‘zlashiladigan til nomini yozing.',
          headers: ['Country', 'Main language'],
          rows: [
            ['1. the USA', { example: 'English' }],
            ['2. Mexico', { ans: 'Spanish' }],
            ['3. the UK', { ans: 'English' }],
            ['4. France', { ans: 'French' }],
            ['5. Italy', { ans: 'Italian' }],
            ['6. Poland', { ans: 'Polish' }],
            ['7. Greece', { ans: 'Greek' }],
            ['8. Turkey', { ans: 'Turkish' }],
            ['9. the UAE', { ans: 'Arabic' }],
            ['10. Pakistan', { ans: 'Urdu' }],
            ['11. China', { ans: 'Chinese' }],
            ['12. Vietnam', { ans: 'Vietnamese' }]
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'So‘z urg‘usi (3a)',
          category: 'Pronunciation · word stress',
          title: '3a. Put the languages from exercise 2 into the correct word-stress columns.',
          hint: 'Har bir til nomini bo‘g‘in soni va urg‘u tushadigan bo‘g‘iniga qarab mos ustunga joylashtiring (O = urg‘uli bo‘g‘in).',
          buckets: [
            'O (1 bo‘g‘in)',
            'Oo (2 bo‘g‘in, 1-urg‘u)',
            'oO (2 bo‘g‘in, 2-urg‘u)',
            'Ooo (3 bo‘g‘in, 1-urg‘u)',
            'oOoo (4 bo‘g‘in, 2-urg‘u)',
            'ooOo (4 bo‘g‘in, 3-urg‘u)'
          ],
          words: [
            { word: 'English', bucket: 1, example: true },
            { word: 'French', bucket: 0 },
            { word: 'Greek', bucket: 0 },
            { word: 'Spanish', bucket: 1 },
            { word: 'Polish', bucket: 1 },
            { word: 'Turkish', bucket: 1 },
            { word: 'Urdu', bucket: 1 },
            { word: 'Chinese', bucket: 2 },
            { word: 'Arabic', bucket: 3 },
            { word: 'Italian', bucket: 4 },
            { word: 'Vietnamese', bucket: 5 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: '3 ta matn (4)',
          category: 'Vocabulary · countries, nationalities and languages',
          title: '4. Complete the texts about Hong Kong, Senegal and Jamaica using words from each box. One word in each box is NOT needed.',
          hint: 'Har bir matn uchun berilgan qutidan mos so‘zlarni yozing (har qutida bitta ortiqcha so‘z bor).',
          tip: 'Box 1 (Hong Kong): China, Chinese (x2), England, English  |  Box 2 (Senegal): Africa, French, Senegal, Senegalese  |  Box 3 (Jamaica): city, country, language, nationality, village',
          items: [
            {
              head: '1. Hong Kong (China / Chinese x2 / England / English)',
              blanks: [
                { before: 'Hong Kong is a city in', example: 'China', after: '.' },
                { before: 'The people from Hong Kong are', ans: 'Chinese', after: 'and the main languages in the city are', width: 110 },
                { before: '', ans: ['Chinese', 'English'], after: 'and', width: 110 },
                { before: '', ans: ['English', 'Chinese'], after: '.', width: 110 }
              ]
            },
            {
              head: '2. Senegal (Africa / French / Senegal / Senegalese)',
              blanks: [
                { before: 'The main city in', ans: 'Senegal', after: 'is Dakar and the main language in the city is', width: 115 },
                { before: '', ans: 'French', after: '. People from Senegal are', width: 105 },
                { before: '', ans: 'Senegalese', after: '.', width: 120 }
              ]
            },
            {
              head: '3. Jamaica (city / country / language / nationality / village)',
              blanks: [
                { before: 'Jamaica is a', ans: 'country', after: 'in the Caribbean. The main', width: 105 },
                { before: '', ans: 'city', after: 'in Jamaica is Kingston, which has 600,000 people. The', width: 95 },
                { before: '', ans: 'nationality', after: 'of people from Jamaica is Jamaican and their main', width: 120 },
                { before: '', ans: 'language', after: 'is Jamaican English.', width: 115 }
              ]
            }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'To be (+ / -) (5)',
          category: 'Grammar · present simple to be',
          title: '5. Make positive (+) and negative (-) sentences with the verb to be.',
          hint: 'Belgisiga (+) yoki (-) hamda egasiga qarab to‘g‘ri to be shaklini tanlang yoki yozing.',
          options: ['am', "'m", 'is', "isn't", 'are', "aren't"],
          items: [
            { before: '(-) They', example: "aren't", after: 'students.' },
            { before: '(+) I', ans: ['am', "'m"], after: 'Moroccan.' },
            { before: "(-) Jorge's wife", ans: ["isn't", 'is not'], after: 'a teacher.' },
            { before: '(+) Sara and Mahmud', ans: ['are'], after: 'our neighbours.' },
            { before: '(-) Henry', ans: ["isn't", 'is not'], after: 'happy in his job.' },
            { before: '(+) The main language in Brazil', ans: ['is'], after: 'Portuguese.' },
            { before: '(+) We', ans: ['are', "'re"], after: 'from Genoa, in Italy.' },
            { before: '(-) You', ans: ["aren't", 'are not'], after: 'in my class.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Savol-javob (6)',
          category: 'Grammar · present simple to be questions',
          title: '6. Make questions and short answers using the prompts.',
          hint: 'Har bir topshiriq uchun to be bilan savol va (Yes)/(No) ishorasiga ko‘ra qisqa javob yozing.',
          layout: 'grid',
          items: [
            {
              head: '1. you / from Thailand? (Yes)',
              blanks: [
                { speaker: 'Q', before: '', example: 'Are you from Thailand?', after: '' },
                { speaker: 'A', before: '', example: 'Yes, I am.', after: '' }
              ]
            },
            {
              head: '2. Mary / a student? (No)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Is Mary a student?', after: '', wide: true },
                { speaker: 'A', before: '', ans: ["No, she isn't.", 'No, she is not.'], after: '', width: 150 }
              ]
            },
            {
              head: '3. Lily and Sergei / married? (Yes)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Are Lily and Sergei married?', after: '', wide: true },
                { speaker: 'A', before: '', ans: 'Yes, they are.', after: '', width: 150 }
              ]
            },
            {
              head: '4. your house / near a supermarket? (Yes)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Is your house near a supermarket?', after: '', wide: true },
                { speaker: 'A', before: '', ans: 'Yes, it is.', after: '', width: 150 }
              ]
            },
            {
              head: '5. the children / at school? (No)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Are the children at school?', after: '', wide: true },
                { speaker: 'A', before: '', ans: ["No, they aren't.", 'No, they are not.'], after: '', width: 150 }
              ]
            },
            {
              head: '6. you and Tony / Irish? (No)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Are you and Tony Irish?', after: '', wide: true },
                { speaker: 'A', before: '', ans: ["No, we aren't.", 'No, we are not.'], after: '', width: 150 }
              ]
            },
            {
              head: "7. Naila's husband / from Iraq? (Yes)",
              blanks: [
                { speaker: 'Q', before: '', ans: "Is Naila's husband from Iraq?", after: '', wide: true },
                { speaker: 'A', before: '', ans: 'Yes, he is.', after: '', width: 150 }
              ]
            },
            {
              head: '8. we / late? (Yes)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Are we late?', after: '', wide: true },
                { speaker: 'A', before: '', ans: ['Yes, you are.', 'Yes, we are.'], after: '', width: 150 }
              ]
            },
            {
              head: '9. you / our new teacher? (No)',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Are you our new teacher?', after: '', wide: true },
                { speaker: 'A', before: '', ans: ["No, I'm not.", 'No, I am not.'], after: '', width: 150 }
              ]
            }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Josh & Amelie (7a)',
          category: 'Grammar · present simple to be',
          title: '7a. Complete the conversation between Josh (J) and Amelie (A) with the questions in the box.',
          hint: 'Savollar qutisidan mos savolni tanlab suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          figureImg: 'assets/p5_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 5-bet · Amelie (shifokor)',
          bank: [
            { text: "What's your name?", example: true },
            'Are you a teacher?',
            'Are you French?',
            'Are you married?',
            'Are your neighbours French-Canadian?',
            "What's your nationality?",
            'Where is your home?'
          ],
          lines: [
            { speaker: 'Josh', side: 'a', text: "{{ex:What's your name?}}" },
            { speaker: 'Amelie', side: 'b', text: 'Amelie.' },
            { speaker: 'Josh', side: 'a', text: "That's a French name. {{2}}" },
            { speaker: 'Amelie', side: 'b', text: "No, I'm not French." },
            { speaker: 'Josh', side: 'a', text: '{{3}}' },
            { speaker: 'Amelie', side: 'b', text: "I'm from Quebec, in Canada. The main language in Quebec isn't English, it's French, so I'm French-Canadian." },
            { speaker: 'Josh', side: 'a', text: '{{4}}' },
            { speaker: 'Amelie', side: 'b', text: "My home is in Montreal — it's a big city in Quebec." },
            { speaker: 'Josh', side: 'a', text: '{{5}}' },
            { speaker: 'Amelie', side: 'b', text: "No, they aren't French-Canadian. My neighbours are from the USA." },
            { speaker: 'Josh', side: 'a', text: '{{6}}' },
            { speaker: 'Amelie', side: 'b', text: "Yes, I am. My husband's a teacher at the university." },
            { speaker: 'Josh', side: 'a', text: '{{7}}' },
            { speaker: 'Amelie', side: 'b', text: "No, I'm not a teacher. I'm a doctor at the hospital." }
          ],
          key: {
            '2': 'Are you French?',
            '3': "What's your nationality?",
            '4': 'Where is your home?',
            '5': 'Are your neighbours French-Canadian?',
            '6': 'Are you married?',
            '7': 'Are you a teacher?'
          }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Millatlar (8)',
          category: 'Grammar & Vocabulary · to be + nationalities',
          title: '8. Match the photos to the nationalities in the box and complete the sentences with is/are + nationality.',
          hint: 'Millatlar: German, Italian, Japanese, Pakistani, South Korean, Spanish. Ega birlik/ko‘pligiga qarab is yoki are + millat yozing.',
          figureImg: 'assets/p5_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 5-bet · Millatlar va suratlar',
          items: [
            { before: 'The airline (PIA — Pakistan International)', example: 'is Pakistani', after: '.' },
            { before: 'The dancers (flamenco dancers)', ans: 'are Spanish', after: '.', width: 150 },
            { before: 'The video games (Nintendo Wii)', ans: 'are Japanese', after: '.', width: 150 },
            { before: 'The car (Volkswagen Beetle)', ans: 'is German', after: '.', width: 150 },
            { before: 'The food (pizza and pasta)', ans: 'is Italian', after: '.', width: 150 },
            { before: 'The phones (Samsung)', ans: 'are South Korean', after: '.', width: 165 }
          ]
        }
      ]
    },

    // ==================== 1.2 ====================
    {
      code: '1.2',
      title: 'Family',
      pages: '6-7',
      desc: "Grammar (possessive determiners & possessive 's) & Vocabulary (family)",
      ican: [
        'talk about my family.',
        "use possessive 's and possessive determiners."
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Olmoshlar (1a)',
          category: 'Grammar · possessive determiners',
          title: '1a. Match the subject pronouns in column 1 to the possessive determiners in column 2.',
          hint: 'Chapdagi shaxs olmoshi (I, you, he...) ni o‘ngdagi mos egalik olmoshi (my, your, his...) bilan bog‘lang.',
          left: [
            { n: 1, text: 'I', example: true },
            { n: 2, text: 'you' },
            { n: 3, text: 'he' },
            { n: 4, text: 'she' },
            { n: 5, text: 'it' },
            { n: 6, text: 'we' },
            { n: 7, text: 'they' }
          ],
          right: [
            { l: 'a', text: 'your' },
            { l: 'b', text: 'its' },
            { l: 'c', text: 'their' },
            { l: 'd', text: 'our' },
            { l: 'e', text: 'my', example: true },
            { l: 'f', text: 'her' },
            { l: 'g', text: 'his' }
          ],
          key: { 1: 'e', 2: 'a', 3: 'g', 4: 'f', 5: 'b', 6: 'd', 7: 'c' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Tanlov (2)',
          category: 'Grammar · possessive determiners',
          title: '2. Choose the correct options.',
          hint: 'Har bir gapda shaxs olmoshi yoki egalik olmoshidan to‘g‘risini aylana ichiga oling.',
          items: [
            { before: '', options: ['I', 'My'], after: 'husband and I have a new house.', ans: 'My', example: true },
            { before: 'My husband and', options: ['I', 'my'], after: 'have a new house.', ans: 'I' },
            { before: '', options: ['We', 'Our'], after: 'office is near the train station.', ans: 'Our' },
            { before: 'Latif and Rana are from Turkey.', options: ['They', 'Their'], after: 'are our neighbours.', ans: 'They' },
            { before: 'A: Excuse me, are', options: ['you', 'your'], after: 'Samir?', ans: 'you' },
            { before: "B: Yes, I am. What's", options: ['you', 'your'], after: 'name?', ans: 'your' },
            { before: "We're from a small town in Greece.", options: ["It's", 'Its'], after: 'name is Nafplio.', ans: 'Its' },
            { before: '', options: ["It's", 'Its'], after: 'a very nice town.', ans: "It's" },
            { before: '', options: ['She', 'Her'], after: "is Amy's teacher.", ans: 'She' },
            { before: '', options: ['She', 'Her'], after: 'husband is my doctor.', ans: 'Her' },
            { before: "Gino's car is a Fiat, but", options: ['his', "he's"], after: 'wife has a Toyota.', ans: 'his' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Oddiy oila (3)',
          category: 'Grammar · possessive determiners',
          title: '3. Complete the text "A typical family". Use the words in the box.',
          hint: 'Matndagi har bir bo‘sh o‘ringa egalik olmoshini (her, his, its, my, our, their, your) joylashtiring.',
          bank: [
            { text: 'your', example: true },
            'her', 'his', 'its', 'my', 'our', 'their'
          ],
          items: [
            { before: "What's a typical family in", example: 'your', after: 'country? In the UK, a typical family is a mother, a father and two children — plus a dog or a cat!' },
            { before: "We're a typical family from a village in the west of England. There's me and", ans: 'my', after: 'husband —' },
            { before: '', ans: 'his', after: "name's David — and" },
            { before: '', ans: 'our', after: 'two children.' },
            { before: '', ans: ['Their', 'their'], after: 'names are Rosemary and Harry.' },
            { before: 'We also have a cat —', ans: 'its', after: 'name is Ezzie.' },
            { before: "David's mum lives in the village, too —", ans: 'her', after: 'house is across the road.' }
          ]
        },
        {
          type: 'reading_qa',
          shortTitle: 'Oila biznesi (4 & 6)',
          category: 'Reading & Vocabulary · family',
          title: '4 & 6. Read about two family businesses. What is the relationship between these people?',
          hint: 'Matnlarni o‘qing va har bir juftlik o‘rtasidagi qarindoshlikni ingliz tilida yozing (masalan: wife and husband).',
          figures: [
            { src: 'assets/p6_1.jpg', caption: 'Oxford Navigate A2 · 6-bet · 1. Biagioni oilasining restorani' },
            { src: 'assets/p6_2.jpg', caption: 'Oxford Navigate A2 · 6-bet · 2. All Cargo transport kompaniyasi' }
          ],
          passageTitle: 'FAMILY BUSINESSES',
          passage: [
            "1. Laura Biagioni and her Italian husband, Carlo, have a fish and chip restaurant. Their daughter, Sonia, and son-in-law, Adam, work in the restaurant. Fish and chips are popular with the Biagioni family — Sonia's grandfather, Joe, was the owner of a fish and chip shop and her cousin, Andrew, and his wife, Abbie, also have a fish and chip shop.",
            "2. All Cargo is a multinational transport company. Its main office is in Mumbai, India, but it has 200 offices in ninety countries. All Cargo is Shashi Kiran Shetty's company and it's a family company. Mr Shetty's wife, Arathi, his brother, Umesh, and his brother-in-law, Adarsh, also have jobs with All Cargo."
          ],
          items: [
            { q: '1. Laura and Andrew?', input: true, example: true, ans: 'aunt and nephew' },
            { q: '2. Laura and Carlo?', input: true, ans: ['wife and husband', 'husband and wife'] },
            { q: '3. Sonia and Joe?', input: true, ans: ['granddaughter and grandfather', 'grandfather and granddaughter'] },
            { q: '4. Carlo and Andrew?', input: true, ans: ['uncle and nephew', 'nephew and uncle'] },
            { q: '5. Carlo and Sonia?', input: true, ans: ['father and daughter', 'daughter and father', 'parent and child'] },
            { q: '6. Shashi and Umesh?', input: true, ans: ['brothers', 'brother and brother'] },
            { q: '7. Arathi and Umesh?', input: true, ans: ['sister-in-law and brother-in-law', 'brother-in-law and sister-in-law'] }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Oila jadvali (5a-b)',
          category: 'Vocabulary · family',
          title: '5a-b. Put the family words into the correct column: Male, Female, or Male or female.',
          hint: 'Oila a‘zolari nomlarini erkak, ayol yoki har ikki jinsga tegishli ustunlarga ajrating.',
          buckets: ['Male (Erkak)', 'Female (Ayol)', 'Male or female (Ikkalasi ham)'],
          words: [
            { word: 'husband', bucket: 0, example: true },
            { word: 'daughter', bucket: 1 },
            { word: 'son-in-law', bucket: 0 },
            { word: 'grandfather', bucket: 0 },
            { word: 'cousin', bucket: 2 },
            { word: 'wife', bucket: 1 },
            { word: 'brother', bucket: 0 },
            { word: 'brother-in-law', bucket: 0 },
            { word: 'aunt', bucket: 1 },
            { word: 'child', bucket: 2 },
            { word: 'father', bucket: 0 },
            { word: 'granddaughter', bucket: 1 },
            { word: 'grandmother', bucket: 1 },
            { word: 'grandparent', bucket: 2 },
            { word: 'grandson', bucket: 0 },
            { word: 'half-brother', bucket: 0 },
            { word: 'mother', bucket: 1 },
            { word: 'nephew', bucket: 0 },
            { word: 'niece', bucket: 1 },
            { word: 'parent', bucket: 2 },
            { word: 'son', bucket: 0 },
            { word: 'step-father', bucket: 0 },
            { word: 'uncle', bucket: 0 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: "Possessive 's (7)",
          category: "Grammar · possessive 's",
          title: "7. Look at the 's in each sentence. Choose P for possessive 's or is for the verb to be.",
          hint: "Har bir gapdagi 's egalik (P) yoki to be fe‘li (is) ekanligini aniqlang.",
          options: ['P', 'is'],
          items: [
            { before: "Carlo's restaurant is in Alnwick. ->", example: 'P', after: '' },
            { before: "Margot's a teacher. ->", ans: 'is', after: '' },
            { before: "Our daughter's name is Miriam. ->", ans: 'P', after: '' },
            { before: "His wife's from Jamaica. ->", ans: 'is', after: '' },
            { before: "This book's my English dictionary. ->", ans: 'is', after: '' },
            { before: "The park is near my uncle's house. ->", ans: 'P', after: '' },
            { before: "Where's your friend from? ->", ans: 'is', after: '' },
            { before: "I'm Emily's grandmother. ->", ans: 'P', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Sancho oilasi (8)',
          category: "Grammar · possessive 's",
          title: '8. Look at the photo and complete the sentences about Sancho and his family.',
          hint: "Suratdagi ism va oilaviy rollarga qarab egalik qo‘shimchasi ('s) bilan bo‘sh o‘rinlarni to‘ldiring.",
          figureImg: 'assets/p7_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 7-bet · Sancho va uning oilasi',
          items: [
            { before: 'Alfredo and Maria are', example: "Sancho's", after: 'parents.' },
            { before: 'Ana is Alfredo and', ans: "Maria's", after: 'daughter-in-law.', width: 120 },
            { before: 'Manuel is', ans: "Isabel's", after: 'brother.', width: 120 },
            { before: "Maria's", ans: "son's", after: 'name is Sancho.', width: 110 },
            { before: "Isabel and Manuel's", ans: "grandfather's", after: 'name is Alfredo.', width: 145 },
            { before: "Manuel's", ans: ["mother's", "mum's"], after: 'name is Ana.', width: 125 },
            { before: 'Isabel and Manuel are Ana and', ans: "Sancho's", after: 'children.', width: 125 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'O‘xshash so‘zlar (9a)',
          category: 'Pronunciation & Grammar · similar sounding words',
          title: '9a. Complete the sentences. Use the words in the box.',
          hint: "Qutidagi so‘zlar: are, he's, his, our, 's (x2), their, they're, your, you're.",
          tip: "Word box: are | he's | his | our | 's (x2) | their | they're | your | you're",
          items: [
            {
              blanks: [
                { before: 'My wife and I', example: 'are', after: 'from Egypt.' },
                { before: '', ans: 'Our', after: 'first language is Arabic.', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'Our neighbours are very nice.', ans: "They're", after: 'from India.', width: 95 },
                { before: '', ans: 'Their', after: 'names are Sanjay and Mira.', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'Jean-Paul is from France.', ans: "He's", after: 'a restaurant owner.', width: 85 },
                { before: '', ans: 'His', after: 'wife, Annie, is a teacher.', width: 80 }
              ]
            },
            {
              blanks: [
                { before: 'Hi.', ans: "You're", after: "the new student. What's", width: 95 },
                { before: '', ans: 'your', after: 'name?', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'Angela', ans: "'s", after: 'parents are doctors. Angela', width: 65 },
                { before: '', ans: "'s", after: 'a doctor, too.', width: 65 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 1.3 ====================
    {
      code: '1.3',
      title: 'Vocabulary development',
      pages: '8',
      desc: 'Vocabulary development (regular and irregular plurals) & Vocabulary review',
      ican: [
        'use regular and irregular plurals.',
        'review countries, nationalities, languages and family words.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Ko‘plik shakli (1)',
          category: 'Vocabulary · regular and irregular plurals',
          title: '1. Look at photos 1-6 and write the plural form of each word.',
          hint: 'Har bir birlik otning to‘g‘ri ko‘plik shaklini yozing (-s, -es, -ies, -ves).',
          figureImg: 'assets/p8_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 8-bet · 1-6 rasmlar',
          items: [
            { prompt: 'dictionary ->', before: '', example: 'dictionaries', after: '' },
            { prompt: 'bookshelf ->', before: '', ans: 'bookshelves', after: '', width: 165 },
            { prompt: 'box of chocolates ->', before: '', ans: 'boxes of chocolates', after: '', width: 200 },
            { prompt: 'brush ->', before: '', ans: 'brushes', after: '', width: 150 },
            { prompt: 'football pitch ->', before: '', ans: 'football pitches', after: '', width: 185 },
            { prompt: 'bus ->', before: '', ans: 'buses', after: '', width: 140 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'AQSH faktlari (2)',
          category: 'Vocabulary · regular and irregular plurals',
          title: '2. Complete "FACTS ABOUT THE USA" with the plural form of a noun from the box.',
          hint: 'Qutidagi birlik otlarni ko‘plik shaklga o‘girib bo‘sh o‘rinlarga yozing.',
          tip: 'Word box: adult | baby | car | child | city | class | man | neighbour | person | president | road | woman',
          figureImg: 'assets/p8_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 8-bet · Facts about the USA',
          items: [
            { before: 'Washington D.C. and New York are', example: 'cities', after: 'on the east coast of America.' },
            { before: "The White House, at 1600 Pennsylvania Ave, Washington D.C. 20500, is the home of America's", ans: 'presidents', after: '.', width: 130 },
            { before: 'The USA has two', ans: 'neighbours', after: '— Canada in the north and Mexico in the south.', width: 130 },
            { before: 'Over 1 million Americans have foreign language', ans: 'classes', after: '.', width: 115 },
            {
              blanks: [
                { before: 'There are 317 million people in the USA. 6.4% are', ans: 'children', after: 'under the age of five. 13.7% are', width: 115 },
                { before: '', ans: 'adults', after: 'aged over sixty-five.', width: 110 }
              ]
            },
            { before: 'Around 4 million', ans: 'babies', after: 'are born every year.', width: 115 },
            {
              blanks: [
                { before: 'The most popular names for', ans: 'men', after: 'are James and John. For', width: 95 },
                { before: '', ans: 'women', after: ', they are Mary and Patricia.', width: 105 }
              ]
            },
            { before: 'The main language is English, but 66.75% of', ans: 'people', after: 'in Miami, Florida speak Spanish as their first language.', width: 110 },
            {
              blanks: [
                { before: 'There are 254.4 million', ans: 'cars', after: 'on American', width: 95 },
                { before: '', ans: 'roads', after: '.', width: 100 }
              ]
            }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Davlat-til (3)',
          category: 'Vocabulary review · countries, nationalities and languages',
          title: '3. Complete the table with a nationality and a language for each country.',
          hint: '1.1 mavzuda o‘rganilgan barcha 12 ta davlat uchun millat va til nomlarini jadvalga kiriting.',
          headers: ['Country', 'Nationality', 'Language'],
          rows: [
            ['the UK', { example: 'British' }, { example: 'English' }],
            ['China', { ans: 'Chinese' }, { ans: 'Chinese' }],
            ['France', { ans: 'French' }, { ans: 'French' }],
            ['Germany', { ans: 'German' }, { ans: 'German' }],
            ['Italy', { ans: 'Italian' }, { ans: 'Italian' }],
            ['Mexico', { ans: 'Mexican' }, { ans: 'Spanish' }],
            ['Pakistan', { ans: 'Pakistani' }, { ans: 'Urdu' }],
            ['Poland', { ans: 'Polish' }, { ans: 'Polish' }],
            ['Turkey', { ans: 'Turkish' }, { ans: 'Turkish' }],
            ['the UAE', { ans: 'Emirati' }, { ans: 'Arabic' }],
            ['the USA', { ans: 'American' }, { ans: 'English' }],
            ['Vietnam', { ans: 'Vietnamese' }, { ans: 'Vietnamese' }]
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Oila juftliklari (4)',
          category: 'Vocabulary review · family',
          title: '4. Complete the table of female and male family members.',
          hint: 'Quti: father, granddaughter, grandfather, half-brother, niece, sister, sister-in-law, son, step-brother, uncle, wife.',
          headers: ['Female', 'Male'],
          rows: [
            ['mother', { example: 'father' }],
            [{ ans: 'wife' }, 'husband'],
            ['grandmother', { ans: 'grandfather' }],
            [{ ans: 'granddaughter' }, 'grandson'],
            ['daughter', { ans: 'son' }],
            [{ ans: 'sister' }, 'brother'],
            ['aunt', { ans: 'uncle' }],
            [{ ans: 'niece' }, 'nephew'],
            [{ ans: 'sister-in-law' }, 'brother-in-law'],
            ['half-sister', { ans: 'half-brother' }],
            ['step-sister', { ans: 'step-brother' }]
          ]
        }
      ]
    },

    // ==================== 1.4 ====================
    {
      code: '1.4',
      title: 'Speaking and writing',
      pages: '9',
      desc: 'Speaking (asking for personal information and checking you understand) & Writing (a personal profile)',
      ican: [
        'use regular and irregular plurals.',
        'ask for personal information.',
        'write a personal profile.'
      ],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Savol tuzish (2a)',
          category: 'Speaking · asking for personal information',
          title: '2a. Put the words in order to make questions.',
          hint: 'So‘zlarni ketma-ket bosib shaxsiy ma‘lumot so‘rash savollarini tuzing.',
          figureImg: 'assets/p9_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 9-bet · Til kolleji qabulxonasida',
          items: [
            { words: ["What's", 'your', 'name'], example: "What's your name?" },
            { words: ['your', 'spell', 'you', 'do', 'How', 'surname'], ans: 'How do you spell your surname?' },
            { words: ["What's", 'nationality', 'your'], ans: "What's your nationality?" },
            { words: ['job', "What's", 'your'], ans: "What's your job?" },
            { words: ['your', "What's", 'address', 'email'], ans: "What's your email address?" },
            { words: ['repeat', 'can', 'your', 'first name,', 'you', 'please', 'Sorry,'], ans: 'Sorry, can you repeat your first name, please?' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Savol va javob (3)',
          category: 'Speaking · personal information',
          title: '3. Read answers a-f and match them to questions 1-6 from exercise 2a.',
          hint: 'Har bir savolni unga mos javob bilan chiziq orqali bog‘lang.',
          left: [
            { n: 1, text: "What's your name?", example: true },
            { n: 2, text: 'How do you spell your surname?' },
            { n: 3, text: "What's your nationality?" },
            { n: 4, text: "What's your job?" },
            { n: 5, text: "What's your email address?" },
            { n: 6, text: 'Sorry, can you repeat your first name, please?' }
          ],
          right: [
            { l: 'a', text: "It's Michael Hodges.", example: true },
            { l: 'b', text: "I'm the owner of a website business." },
            { l: 'c', text: "It's mike@hodges.co.ca." },
            { l: 'd', text: 'Hodges is H-O-D-G-E-S.' },
            { l: 'e', text: "Yes, of course. It's Michael." },
            { l: 'f', text: "I'm Canadian." }
          ],
          key: { 1: 'a', 2: 'd', 3: 'f', 4: 'b', 5: 'c', 6: 'e' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Bosh harflar (4a)',
          category: 'Writing · a personal profile (capital letters)',
          title: '4a. Correct the eight mistakes with capital letters in Maria Martinez’s profile.',
          hint: 'Asl matnda 8 ta bosh/kichik harf xatosi bor. Har bir juftlikdan to‘g‘ri yozilgan variantni tanlang.',
          items: [
            { before: 'My', options: ['name', 'Name'], after: 'is Maria Martinez.', ans: 'name', example: true },
            { before: 'My name is', options: ['maria', 'Maria'], after: 'Martinez.', ans: 'Maria' },
            { before: '', options: ['my', 'My'], after: 'parents are Mexican, ...', ans: 'My' },
            { before: 'My', options: ['parents', 'Parents'], after: 'are Mexican, ...', ans: 'parents' },
            { before: '... but', options: ['i', 'I'], after: 'am American.', ans: 'I' },
            { before: '... but I am', options: ['american', 'American'], after: '.', ans: 'American' },
            { before: "I'm fluent in", options: ['spanish', 'Spanish'], after: 'and English.', ans: 'Spanish' },
            { before: 'I live in Los', options: ['angeles', 'Angeles'], after: '.', ans: 'Angeles' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Birinchi harf (4b)',
          category: 'Writing · capital letters',
          title: '4b. Choose the correct capital or lowercase first letter to complete the profile.',
          hint: 'Gap boshida, hafta kunlari, universitet nomlari va millat/til nomlarida bosh harf ishlatiladi.',
          items: [
            { before: 'I am a', options: ['student', 'Student'], after: 'at the ...', ans: 'student' },
            { before: '... at the', options: ['university', 'University'], after: 'of California.', ans: 'University' },
            { before: '', options: ['on', 'On'], after: 'Fridays, ...', ans: 'On' },
            { before: 'On', options: ['fridays', 'Fridays'], after: ', I ...', ans: 'Fridays' },
            { before: '... I', options: ['work', 'Work'], after: 'at an ...', ans: 'work' },
            { before: '... at an', options: ['italian', 'Italian'], after: 'restaurant called Arrivederci.', ans: 'Italian' }
          ]
        }
      ]
    }
  ]
};
