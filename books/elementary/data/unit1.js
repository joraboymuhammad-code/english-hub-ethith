window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 1,
  title: 'Your world',
  subtitle: 'Countries, nationalities, present simple to be, family, possessives, plurals & personal profiles',
  lessons: [
    // ==================== 1.1 ====================
    {
      code: '1.1',
      title: 'Where are you from?',
      pages: '4-5',
      desc: 'Vocabulary (countries and nationalities) & Grammar (present simple to be)',
      ican: [
        'talk about countries, nationalities and languages.',
        'use the present simple of to be in positive, negative and question forms.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Davlatlar',
          category: 'Vocabulary · countries and nationalities',
          title: '1. Match countries 1-8 to nationalities a-h.',
          hint: 'Har bir davlat nomini unga mos millat bilan chiziq orqali bog‘lang.',
          left: [
            { n: 1, text: 'Turkey', example: true },
            { n: 2, text: 'Brazil' },
            { n: 3, text: 'Japan' },
            { n: 4, text: 'Poland' },
            { n: 5, text: 'Egypt' },
            { n: 6, text: 'Spain' },
            { n: 7, text: 'France' },
            { n: 8, text: 'Italy' }
          ],
          right: [
            { l: 'a', text: 'Polish' },
            { l: 'b', text: 'French' },
            { l: 'c', text: 'Turkish', example: true },
            { l: 'd', text: 'Italian' },
            { l: 'e', text: 'Brazilian' },
            { l: 'f', text: 'Spanish' },
            { l: 'g', text: 'Japanese' },
            { l: 'h', text: 'Egyptian' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'g', 4: 'a', 5: 'h', 6: 'f', 7: 'b', 8: 'd' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'To be shakli',
          category: 'Grammar · present simple to be',
          title: '2. Circle the correct form of to be in each sentence.',
          hint: 'Ega birlik yoki ko‘plik ekanligiga qarab to‘g‘ri to be shaklini aylana ichiga oling.',
          items: [
            { before: 'Hello! I', options: ["'m", "'s"], after: 'from Ankara in Turkey.', ans: "'m", example: true },
            { before: 'My friends', options: ['is', 'are'], after: 'Spanish, from Valencia.', ans: 'are' },
            { before: 'Carlos', options: ["isn't", "aren't"], after: 'Mexican; he is from Colombia.', ans: "isn't" },
            { before: 'We', options: ["'s", "'re"], after: 'in the same English class.', ans: "'re" },
            { before: 'Tokyo and Osaka', options: ['is', 'are'], after: 'big cities in Japan.', ans: 'are' },
            { before: 'Amina', options: ["'m", "'s"], after: 'a student at Cairo University.', ans: "'s" },
            { before: 'You and Lukas', options: ["isn't", "aren't"], after: 'late today.', ans: "aren't" }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qisqa javoblar',
          category: 'Grammar · to be questions & short answers',
          title: '3. Complete the mini conversations with am, is, are, isn’t or aren’t.',
          hint: 'Savol va qisqa javoblarni mos to be shakli bilan to‘ldiring.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: '', example: 'Are', after: 'you from Brazil?' },
                { speaker: 'B', before: 'Yes, I', ans: ['am'], after: '.', width: 70 }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: '', ans: ['Is'], after: 'Kenji from China?', width: 70 },
                { speaker: 'B', before: 'No, he', ans: ["isn't", 'is not'], after: '. He is Japanese.', width: 80 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: '', ans: ['Are'], after: 'Marta and Sofia Italian?', width: 75 },
                { speaker: 'B', before: 'Yes, they', ans: ['are'], after: '.', width: 75 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Where', ans: ['is', "'s"], after: 'your teacher from?', width: 70 },
                { speaker: 'B', before: 'She', ans: ['is', "'s"], after: 'from Canada.', width: 70 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: '', ans: ['Are'], after: 'we in Room 12?', width: 75 },
                { speaker: 'B', before: 'No, we', ans: ["aren't", 'are not'], after: '. We are in Room 14.', width: 85 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: '', ans: ['Is'], after: 'this your first time in London?', width: 70 },
                { speaker: 'B', before: 'Yes, it', ans: ['is'], after: '.', width: 70 }
              ]
            }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Gap tuzish',
          category: 'Grammar · word order with to be',
          title: '4. Put the words in the correct order to make sentences and questions.',
          hint: 'So‘zlarni ketma-ket bosib to‘g‘ri inglizcha gap yoki savol tuzing.',
          items: [
            { words: ['from', 'are', 'you', 'Where'], example: 'Where are you from?' },
            { words: ['is', 'nationality', 'What', 'your'], ans: 'What is your nationality?' },
            { words: ['not', 'from', 'am', 'I', 'Australia'], ans: 'I am not from Australia.' },
            { words: ['from', 'friends', 'Are', 'Germany', 'your'], ans: 'Are your friends from Germany?' },
            { words: ['of', 'is', 'capital', 'Cairo', 'Egypt', 'the'], ans: 'Cairo is the capital of Egypt.' },
            { words: ['here', 'business', 'They', 'on', 'are'], ans: 'They are here on business.' }
          ]
        }
      ]
    },

    // ==================== 1.2 ====================
    {
      code: '1.2',
      title: 'Family life',
      pages: '6-7',
      desc: "Vocabulary (family members) & Grammar (possessive determiners & possessive 's)",
      ican: [
        'talk about family members and relationships.',
        "use possessive determiners (my, your, his, her, its, our, their) and possessive 's."
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Oila a‘zolari',
          category: 'Vocabulary · family',
          title: '1. Put the family words into the correct group.',
          hint: 'Oila a‘zolarini erkak va ayol guruhlariga to‘g‘ri ajrating.',
          buckets: ['Male (Erkaklar)', 'Female (Ayollar)'],
          words: [
            { word: 'father', bucket: 0, example: true },
            { word: 'mother', bucket: 1 },
            { word: 'brother', bucket: 0 },
            { word: 'sister', bucket: 1 },
            { word: 'uncle', bucket: 0 },
            { word: 'aunt', bucket: 1 },
            { word: 'husband', bucket: 0 },
            { word: 'wife', bucket: 1 },
            { word: 'grandfather', bucket: 0 },
            { word: 'daughter', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Egalik olmoshlari',
          category: 'Grammar · possessive determiners',
          title: '2. Complete the sentences with the possessive determiners in the box.',
          hint: 'Ega olmoshiga mos keladigan egalik olmoshini (my, your, his, her, its, our, their) tanlang.',
          bank: [
            { text: 'my', example: true },
            'her', 'his', 'our', 'their', 'your', 'its'
          ],
          items: [
            { before: "I'm Daniel and this is", example: 'my', after: 'older brother, Sam.' },
            { before: 'Elena lives in Madrid with', after: 'parents and younger sister.', ans: 'her' },
            { before: 'We love', after: 'new flat near the park.', ans: 'our' },
            { before: 'Mr Novak is a teacher and', after: 'wife is an architect.', ans: 'his' },
            { before: 'Tom and Mia are twins.', after: 'birthday is on 14 May.', ans: 'their' },
            { before: 'Excuse me, is this', after: 'phone on the table?', ans: 'your' },
            { before: 'That is a nice dog. What is', after: 'name?', ans: 'its' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: "Possessive 's",
          category: "Grammar · possessive 's",
          title: "3. Choose the correct option with possessive 's or plural s'.",
          hint: "Birlik egalik uchun 's, ko‘plik s bilan tugasa s' ishlatiladi.",
          items: [
            { stem: "This is ___ sister. Her name is Clara.", options: ['David', "David's", "Davids'"], ans: 'b', example: true },
            { stem: "My ___ house is in a small village near Oxford.", options: ['parents', "parent's", "parents'"], ans: 'c' },
            { stem: "What is your ___ job?", options: ["mother's", 'mothers', "mothers's"], ans: 'a' },
            { stem: "The ___ toys are all over the living room floor.", options: ["childrens'", "children's", 'childrens'], ans: 'b' },
            { stem: "That red car is ___.", options: ["Ben and Anna's", "Ben's and Anna", 'Ben and Anna'], ans: 'a' },
            { stem: "My ___ names are Karim and Timur.", options: ["brother's", 'brothers', "brothers'"], ans: 'c' },
            { stem: "Where is ___ notebook?", options: ["Sara's", 'Saras', "Sara'"], ans: 'a' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni o‘chirish',
          category: 'Grammar · possessives review',
          title: '4. Cross out the INCORRECT word in each sentence.',
          hint: 'Har bir gapdagi noto‘g‘ri so‘z ustiga bosib uni o‘chirib tashlang.',
          items: [
            { before: 'She lives with', pair: ['her', 'his', 'our'], after: 'mother. (for Anna)', wrongIdx: 1, example: true },
            { before: 'My', pair: ["father's", "mother's", 'fathers'], after: 'brother is my uncle.', wrongIdx: 2 },
            { before: 'They are', pair: ['my', 'I', 'our'], after: 'cousins from Canada.', wrongIdx: 1 },
            { before: 'Is that', pair: ['you', 'your', 'his'], after: 'family photo?', wrongIdx: 0 },
            { before: 'We visit', pair: ['our', 'us', 'my'], after: 'grandparents every Sunday.', wrongIdx: 1 },
            { before: 'He is married and', pair: ['his', 'he', 'my'], after: 'wife is a doctor.', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 1.3 ====================
    {
      code: '1.3',
      title: 'Vocabulary development',
      pages: '8',
      desc: 'Vocabulary development (regular and irregular plurals) & Unit 1 vocabulary review',
      ican: [
        'form regular and irregular plural nouns accurately.',
        'review everyday objects, family and country vocabulary.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ko‘plik guruhi',
          category: 'Vocabulary · regular and irregular plurals',
          title: '1. Classify the plural nouns by their spelling rule.',
          hint: 'Ko‘plik otlarni qoidasiga qarab uch guruhga ajrating.',
          buckets: ['Regular (-s / -es)', '-y -> -ies', 'Irregular (Noto‘g‘ri)'],
          words: [
            { word: 'watches', bucket: 0, example: true },
            { word: 'countries', bucket: 1 },
            { word: 'children', bucket: 2 },
            { word: 'buses', bucket: 0 },
            { word: 'families', bucket: 1 },
            { word: 'people', bucket: 2 },
            { word: 'laptops', bucket: 0 },
            { word: 'dictionaries', bucket: 1 },
            { word: 'women', bucket: 2 },
            { word: 'men', bucket: 2 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ko‘plik yozish',
          category: 'Vocabulary · plural spelling',
          title: '2. Write the plural form of the singular noun in brackets.',
          hint: 'Qavs ichidagi birlik otni to‘g‘ri ko‘plik shaklida yozing.',
          items: [
            { before: 'There are three', example: 'children', after: '(child) in the garden.' },
            { before: 'Two', ans: ['women'], after: '(woman) are waiting at the reception desk.', width: 110 },
            { before: 'How many', ans: ['people'], after: '(person) are in your English class?', width: 110 },
            { before: 'We have two English', ans: ['dictionaries'], after: '(dictionary) on the shelf.', width: 130 },
            { before: 'All the', ans: ['buses'], after: '(bus) to the airport leave from Stand 4.', width: 100 },
            { before: 'I visit three different', ans: ['countries'], after: '(country) every year.', width: 120 },
            { before: 'Those Swiss', ans: ['watches'], after: '(watch) are very expensive.', width: 110 },
            { before: 'Both', ans: ['men'], after: '(man) in the photo are my uncles.', width: 90 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Birlik / Ko‘plik',
          category: 'Vocabulary · nouns in context',
          title: '3. Choose the correct singular or plural noun.',
          hint: 'Gapdagi son va fe‘lga qarab birlik yoki ko‘plik shaklini tanlang.',
          items: [
            { before: 'There is one', after: 'on the desk.', options: ['key', 'keys'], example: 'key' },
            { before: 'My two', after: 'live in Istanbul.', options: ['cousin', 'cousins'], ans: 'cousins' },
            { before: 'Are those your', after: 'in the bag?', options: ['glasses', 'glass'], ans: 'glasses' },
            { before: 'We have four', after: 'every morning.', options: ['class', 'classes'], ans: 'classes' },
            { before: 'Only one', after: 'is open at 10 p.m.', options: ['pharmacy', 'pharmacies'], ans: 'pharmacy' },
            { before: 'Many', after: 'visit Paris in summer.', options: ['tourist', 'tourists'], ans: 'tourists' },
            { before: 'These', after: 'are very comfortable.', options: ['chair', 'chairs'], ans: 'chairs' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Ortiqcha so‘z',
          category: 'Vocabulary · Unit 1 review',
          title: '4. Cross out the ODD word in each group.',
          hint: 'Ma‘no jihatidan boshqalariga mos kelmaydigan ortiqcha so‘zni o‘chiring.',
          items: [
            { before: 'Countries:', pair: ['Spain', 'French', 'Brazil'], after: '', wrongIdx: 1, example: true },
            { before: 'Nationalities:', pair: ['Polish', 'Japanese', 'Egypt'], after: '', wrongIdx: 2 },
            { before: 'Family:', pair: ['aunt', 'nephew', 'wallet'], after: '', wrongIdx: 2 },
            { before: 'Irregular plurals:', pair: ['people', 'children', 'books'], after: '', wrongIdx: 2 },
            { before: 'Languages:', pair: ['Arabic', 'Italy', 'German'], after: '', wrongIdx: 1 },
            { before: 'Classroom objects:', pair: ['notepad', 'dictionary', 'husband'], after: '', wrongIdx: 2 }
          ]
        }
      ]
    },

    // ==================== 1.4 ====================
    {
      code: '1.4',
      title: 'Speaking and writing',
      pages: '9',
      desc: 'Speaking (asking for personal information) & Writing (a personal profile)',
      ican: [
        'ask for and give personal information clearly.',
        'write a short personal profile using capital letters and basic linkers.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Shaxsiy savollar',
          category: 'Speaking · personal information',
          title: '1. Match personal information questions 1-7 to answers a-g.',
          hint: 'Shaxsiy ma‘lumot so‘rash savollarini mos javoblar bilan bog‘lang.',
          left: [
            { n: 1, text: "What's your first name?", example: true },
            { n: 2, text: 'How do you spell your surname?' },
            { n: 3, text: "What's your nationality?" },
            { n: 4, text: "What's your email address?" },
            { n: 5, text: "What's your mobile number?" },
            { n: 6, text: "What's your postcode?" },
            { n: 7, text: 'Are you married or single?' }
          ],
          right: [
            { l: 'a', text: 'I am Polish.' },
            { l: 'b', text: 'It is 07700 900412.' },
            { l: 'c', text: 'K-O-W-A-L-S-K-I.' },
            { l: 'd', text: 'Marek.', example: true },
            { l: 'e', text: "I'm single." },
            { l: 'f', text: 'SW4 8PT.' },
            { l: 'g', text: 'marek.k@mail.com.' }
          ],
          key: { 1: 'd', 2: 'c', 3: 'a', 4: 'g', 5: 'b', 6: 'f', 7: 'e' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Ro‘yxatdan o‘tish',
          category: 'Speaking · at a language school',
          title: '2. Complete the conversation at the language school reception.',
          hint: 'Qabulxonadagi suhbatni so‘zlar qutisidan foydalanib to‘ldiring.',
          bank: [
            { text: 'surname', example: true },
            'spell', 'from', 'address', 'email', 'number', 'thanks', 'welcome'
          ],
          lines: [
            { speaker: 'Receptionist', side: 'a', text: 'Good morning! Can I take your details? What is your {{ex:surname}}, please?' },
            { speaker: 'Nadia', side: 'b', text: "It's Al-Mansoor." },
            { speaker: 'Receptionist', side: 'a', text: 'How do you {{2}} that?' },
            { speaker: 'Nadia', side: 'b', text: 'A-L hyphen M-A-N-S-O-O-R.' },
            { speaker: 'Receptionist', side: 'a', text: 'Thank you. And where are you {{3}}?' },
            { speaker: 'Nadia', side: 'b', text: "I'm from Jordan." },
            { speaker: 'Receptionist', side: 'a', text: "What's your local {{4}} in Oxford?" },
            { speaker: 'Nadia', side: 'b', text: '18 Park Road, OX1 4AB.' },
            { speaker: 'Receptionist', side: 'a', text: "Great. What's your {{5}} address and phone {{6}}?" },
            { speaker: 'Nadia', side: 'b', text: "It's nadia.m@fastmail.org and 07412 883210." },
            { speaker: 'Receptionist', side: 'a', text: 'All done! {{7}} very much.' },
            { speaker: 'Nadia', side: 'b', text: "You're {{8}}." }
          ],
          key: {
            2: 'spell',
            3: 'from',
            4: 'address',
            5: 'email',
            6: 'number',
            7: ['Thanks', 'thanks'],
            8: 'welcome'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Profil yozish',
          category: 'Writing · a personal profile',
          title: '3. Complete Mateo’s personal profile for the class website.',
          hint: 'Profil matnidagi bo‘sh joylarga mos so‘zlarni qo‘ying.',
          bank: [
            { text: 'name', example: true },
            'years', 'city', 'languages', 'family', 'married', 'free'
          ],
          items: [
            { before: 'Hi everyone! My', example: 'name', after: 'is Mateo Silva.' },
            { before: 'I am 24', after: 'old and I am from Lima in Peru.', ans: 'years' },
            { before: 'Lima is a very big', after: 'on the coast.', ans: 'city' },
            { before: 'I speak two', after: ': Spanish and English.', ans: 'languages' },
            { before: 'I have a small', after: '— my parents and one younger sister.', ans: 'family' },
            { before: 'My sister is', after: 'and her husband is a chef.', ans: 'married' },
            { before: 'In my', after: 'time, I like photography and football.', ans: 'free' }
          ]
        },
        {
          type: 'reading_qa',
          shortTitle: 'Profil o‘qish',
          category: 'Reading · personal profiles',
          title: '4. Read the two student profiles and answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing va savollarga to‘g‘ri javob bering.',
          passageTitle: 'Meet Our New Students',
          passage: [
            'Hana Sato is 21 years old and she is from Kyoto, a historic city in Japan. She is an architecture student in Manchester for one year. Hana speaks Japanese and English, and she is also learning French. Her parents are both teachers in Kyoto, and her brother, Ren, is a software designer in Tokyo. Hana lives in a shared flat with two Spanish students.',
            'Tomasz Nowak is 29 and he is from Gdansk in northern Poland. He is an engineer at an international energy company in Bristol. Tomasz is married to Marta, who is a nurse at a local hospital. They have one son, Filip, who is three years old. On Saturdays, Tomasz plays chess at a community club and helps Marta in their small garden.'
          ],
          items: [
            { q: 'Hana is from Tokyo in Japan.', options: ['True', 'False'], ans: 'False', example: true },
            { q: 'Hana is studying architecture in Manchester.', options: ['True', 'False'], ans: 'True' },
            { q: 'Hana lives with two students from Spain.', options: ['True', 'False'], ans: 'True' },
            { q: 'Tomasz works as a nurse in Bristol.', options: ['True', 'False'], ans: 'False' },
            { q: 'Tomasz and Marta have a three-year-old son.', options: ['True', 'False'], ans: 'True' },
            { q: 'What is Ren’s job? (two words)', input: true, ans: ['software designer', 'a software designer'] },
            { q: 'Which city in Poland is Tomasz from?', input: true, ans: ['Gdansk'] }
          ]
        }
      ]
    }
  ]
};
