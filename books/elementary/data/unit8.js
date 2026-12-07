window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 8,
  title: 'Travel and transport',
  subtitle: 'Holidays, past simple questions, transport, have to / should, expressions with get/take/have, at the train station & Reading: The Silent Brothers',
  lessons: [
    // ==================== 8.1 ====================
    {
      code: '8.1',
      title: 'Going places',
      pages: '52-53',
      desc: 'Vocabulary (holidays) & Grammar (past simple questions)',
      ican: ['talk about different types of holidays.', 'ask and answer questions in the past simple.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ta’til so‘zlari',
          category: 'Vocabulary · holidays',
          title: '1. Complete the sentences with the holiday words in the box.',
          hint: 'Sayohat va ta’tilga oid so‘zlarni mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'sightseeing', example: true }, 'city break', 'guidebook', 'souvenirs',
            'suitcase', 'sunbathing', 'camping', 'flight'
          ],
          items: [
            { before: 'We spent the whole afternoon', example: 'sightseeing', after: 'around the old squares and castles.' },
            { before: 'A weekend', ans: 'city break', after: 'in Prague is perfect if you only have three days free.' },
            { before: 'I bought a', ans: 'guidebook', after: 'so we could read about the local museums and restaurants.' },
            { before: 'She bought handmade ceramics as', ans: 'souvenirs', after: 'for her family.' },
            { before: 'My', ans: 'suitcase', after: 'was too heavy, so I had to move some clothes into my backpack.' },
            { before: 'After lunch, they relaxed on the beach', ans: 'sunbathing', after: 'and reading novels.' },
            { before: 'We went', ans: 'camping', after: 'in the mountains and slept in a tent under the stars.' },
            { before: 'Our morning', ans: 'flight', after: 'to Rome took just over two hours.' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'O‘tgan zamon savollari',
          category: 'Grammar · past simple questions',
          title: '2. Put the words in order to make past simple holiday questions.',
          hint: 'Savol tuzishda (Wh- so‘z) + did + ega + fe’lning 1-shakli tartibini qo‘llang.',
          items: [
            { words: ['go', 'did', 'Where', 'you', 'holiday', 'on?'], example: 'Where did you go on holiday?' },
            { words: ['enjoy', 'Did', 'trip', 'you', 'your?'], ans: 'Did you enjoy your trip?' },
            { words: ['stay', 'did', 'Where', 'you', 'in', 'Lisbon?'], ans: 'Where did you stay in Lisbon?' },
            { words: ['go', 'Who', 'you', 'with', 'did?'], ans: 'Who did you go with?' },
            { words: ['long', 'How', 'stay', 'did', 'there', 'they?'], ans: 'How long did they stay there?' },
            { words: ['did', 'What', 'eat', 'you', 'in', 'Italy?'], ans: 'What did you eat in Italy?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Italiya sayohati',
          category: 'Grammar · past simple questions & answers',
          title: '3. Complete the conversation about a holiday in Italy. Use one or two words in each gap.',
          hint: 'Savollarda did + fe’l, qisqa javoblarda did / didn\'t yoki be (was/were) ishlating.',
          lines: [
            { speaker: 'Emma', side: 'a', text: "Welcome back, Lucas! {{ex:Did}} you have a good holiday?" },
            { speaker: 'Lucas', side: 'b', text: "Yes, I {{1}}! It was brilliant." },
            { speaker: 'Emma', side: 'a', text: "Where {{2}} you go?" },
            { speaker: 'Lucas', side: 'b', text: "We went to Florence and Bologna in Italy." },
            { speaker: 'Emma', side: 'a', text: "How did you {{3}} there? Did you fly?" },
            { speaker: 'Lucas', side: 'b', text: "No, we {{4}}. We travelled by train through the Alps." },
            { speaker: 'Emma', side: 'a', text: "What {{5}} the weather like?" },
            { speaker: 'Lucas', side: 'b', text: "It {{6}} warm and sunny every single day." },
            { speaker: 'Emma', side: 'a', text: "Did you {{7}} any souvenirs?" },
            { speaker: 'Lucas', side: 'b', text: "Yes, I bought some olive oil and a small leather notebook." }
          ],
          key: {
            '1': 'did',
            '2': 'did',
            '3': ['get', 'travel'],
            '4': "didn't",
            '5': 'was',
            '6': 'was',
            '7': 'buy'
          }
        }
      ]
    },

    // ==================== 8.2 ====================
    {
      code: '8.2',
      title: 'Rules of the road',
      pages: '54-55',
      desc: 'Vocabulary (transport) & Grammar (have to / don\'t have to & should / shouldn\'t)',
      ican: ['talk about transport and road safety.', 'use have to / don\'t have to for rules and should / shouldn\'t for advice.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Transport turlari',
          category: 'Vocabulary · transport',
          title: '1. Match the transport words 1-7 to their definitions a-g.',
          hint: 'Transport atamalarini to‘g‘ri ta’riflarga chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'ferry', example: true },
            { n: 2, text: 'underground' },
            { n: 3, text: 'coach' },
            { n: 4, text: 'tram' },
            { n: 5, text: 'cycle lane' },
            { n: 6, text: 'traffic jam' },
            { n: 7, text: 'seatbelt' }
          ],
          right: [
            { l: 'a', text: 'a long line of cars moving very slowly or not moving' },
            { l: 'b', text: 'a boat that carries passengers and vehicles across water', example: true },
            { l: 'c', text: 'a comfortable bus used for long-distance journeys' },
            { l: 'd', text: 'a safety strap you wear inside a car or on a plane' },
            { l: 'e', text: 'a railway system that runs under a city' },
            { l: 'f', text: 'an electric vehicle that runs on tracks along city streets' },
            { l: 'g', text: 'a special part of the road painted for bicycles' }
          ],
          key: { 1: 'b', 2: 'e', 3: 'c', 4: 'f', 5: 'g', 6: 'a', 7: 'd' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Have to / Should',
          category: 'Grammar · have to / don\'t have to & should / shouldn\'t',
          title: '2. Circle the correct modal verb for each rule or piece of advice.',
          hint: 'Qonun/majburiyat uchun have to, majburiy emaslik uchun don\'t have to, maslahat uchun should/shouldn\'t tanlang.',
          items: [
            { before: 'In the UK, all car passengers', options: ['have to', "don't have to"], after: 'wear a seatbelt by law.', ans: 'have to', example: true },
            { before: 'You', options: ['should', "shouldn't"], after: 'check the weather forecast before cycling in the mountains.', ans: 'should' },
            { before: 'Children under five', options: ['have to', "don't have to"], after: 'buy a bus ticket here — they travel free.', ans: "don't have to" },
            { before: 'Drivers', options: ['should', "shouldn't"], after: 'look at their phones while driving.', ans: "shouldn't" },
            { before: 'Every motorbike rider', options: ['has to', "doesn't have to"], after: 'wear a helmet on public roads.', ans: 'has to' },
            { before: 'You', options: ['should', "shouldn't"], after: 'arrive at the airport at least two hours before an international flight.', ans: 'should' },
            { before: 'On Sundays, you', options: ['have to', "don't have to"], after: 'pay for street parking in this area.', ans: "don't have to" }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yo‘l qoidalari',
          category: 'Grammar · have to / don\'t have to / should / shouldn\'t',
          title: '3. Complete the sentences with have to, don\'t have to, should or shouldn\'t.',
          hint: 'Majburiyat (have to), ixtiyoriylik (don\'t have to) yoki maslahat (should / shouldn\'t) yozing.',
          items: [
            { before: 'You', example: 'have to', after: 'show your passport at border control.' },
            { before: 'You', ans: 'should', after: 'use the cycle lane — it is much safer than the main road.' },
            { before: 'Passengers', ans: ["don't have to", 'do not have to'], after: 'print their boarding pass; a mobile phone ticket is fine.' },
            { before: 'You', ans: ["shouldn't", 'should not'], after: 'ride a bicycle at night without front and back lights.' },
            { before: 'In England, drivers', ans: 'have to', after: 'drive on the left side of the road.' },
            { before: 'We', ans: 'should', after: 'book the train tickets early to get a cheaper fare.' },
            { before: 'You', ans: ["don't have to", 'do not have to'], after: 'take a taxi — the tram stops right outside our hotel.' }
          ]
        }
      ]
    },

    // ==================== 8.3 ====================
    {
      code: '8.3',
      title: 'Vocabulary development',
      pages: '56',
      desc: 'Vocabulary development (expressions with get, take and have)',
      ican: ['use common travel expressions with get, take and have.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Get / Take / Have',
          category: 'Vocabulary · expressions with get, take and have',
          title: '1. Sort the expressions under get, take or have.',
          hint: 'Har bir iborani to‘g‘ri fe’l (get, take yoki have) ostiga joylashtiring.',
          buckets: ['get', 'take', 'have'],
          words: [
            { word: 'lost', bucket: 0, example: true },
            { word: 'on a bus', bucket: 0 },
            { word: 'ready', bucket: 0 },
            { word: 'to the airport', bucket: 0 },
            { word: 'a taxi', bucket: 1 },
            { word: 'photos', bucket: 1 },
            { word: 'a long time', bucket: 1 },
            { word: 'a break', bucket: 1 },
            { word: 'a good time', bucket: 2 },
            { word: 'a meal', bucket: 2 },
            { word: 'a drink', bucket: 2 },
            { word: 'a rest', bucket: 2 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'To‘g‘ri fe’lni tanlang',
          category: 'Vocabulary · get, take and have',
          title: '2. Complete the travel tips with get, take or have.',
          hint: 'Gapdagi iboraga mos ravishda get, take yoki have fe’lini tanlang.',
          options: ['get', 'take', 'have'],
          items: [
            { before: 'Download an offline map so you don\'t', example: 'get', after: 'lost in the old town.' },
            { before: 'You can', ans: 'take', after: 'a taxi from outside Terminal 2.' },
            { before: 'After the long flight, let\'s', ans: 'have', after: 'a rest at the hotel before dinner.' },
            { before: 'What time do we need to', ans: 'get', after: 'to the train station?' },
            { before: 'Remember to', ans: 'take', after: 'lots of photos of the mountains!' },
            { before: 'I hope you', ans: 'have', after: 'a wonderful time on your holiday in Greece.' },
            { before: 'Does it', ans: 'take', after: 'a long time to travel from the port to the city centre?' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni o‘chiring',
          category: 'Vocabulary · get, take and have',
          title: '3. Tap the INCORRECT verb in each sentence to cross it out.',
          hint: 'Iboraga mos KELMAYDIGAN fe’lni bosib ustidan chizing.',
          items: [
            { before: 'We', pair: ['took', 'got'], after: 'hundreds of photos at the beach.', wrongIdx: 1, example: true },
            { before: 'Let\'s', pair: ['have', 'get'], after: 'a quick meal before the ferry leaves.', wrongIdx: 1 },
            { before: 'How did you', pair: ['get', 'have'], after: 'to the airport so fast?', wrongIdx: 1 },
            { before: 'You should', pair: ['take', 'get'], after: 'a break every two hours on a long drive.', wrongIdx: 1 },
            { before: 'We', pair: ['had', 'took'], after: 'a brilliant time on our city break.', wrongIdx: 1 },
            { before: 'I', pair: ['got', 'had'], after: 'off the tram two stops too early.', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 8.4 ====================
    {
      code: '8.4',
      title: 'Speaking and writing',
      pages: '57',
      desc: 'Speaking (at the train station) & Writing (an email about a holiday)',
      ican: ['buy train tickets and ask for travel information at a station.', 'write an informal email describing a holiday.'],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Vokzalda chipta',
          category: 'Speaking · at the train station',
          title: '1. Complete the conversation at the train station ticket office.',
          hint: 'Tepadagi vokzal iboralarini suhbatdagi bo‘sh o‘rinlarga tortib qo‘ying yoki yozing.',
          bank: [
            { text: 'return ticket', example: true }, 'next train', 'direct',
            'change trains', 'platform', 'How much'
          ],
          lines: [
            { speaker: 'Passenger', side: 'a', text: "Hello. I'd like a {{ex:return ticket}} to Oxford, please." },
            { speaker: 'Clerk', side: 'b', text: "Certainly. Are you coming back today?" },
            { speaker: 'Passenger', side: 'a', text: "Yes, this evening. What time is the {{1}}?" },
            { speaker: 'Clerk', side: 'b', text: "It leaves at 10.15 and arrives at 11.20." },
            { speaker: 'Passenger', side: 'a', text: "Is it a {{2}} train, or do I have to {{3}}?" },
            { speaker: 'Clerk', side: 'b', text: "It's direct — no need to change." },
            { speaker: 'Passenger', side: 'a', text: "{{4}} is that, please?" },
            { speaker: 'Clerk', side: 'b', text: "That's £24.50. Here are your tickets." },
            { speaker: 'Passenger', side: 'a', text: "Thank you. Which {{5}} does it leave from?" },
            { speaker: 'Clerk', side: 'b', text: "Platform 4, straight ahead through the barriers." }
          ],
          key: {
            '1': 'next train',
            '2': 'direct',
            '3': 'change trains',
            '4': 'How much',
            '5': 'platform'
          }
        },
        {
          type: 'match_lines',
          shortTitle: 'Vokzal savollari',
          category: 'Speaking · train station information',
          title: '2. Match the passenger questions 1-6 to the ticket clerk\'s answers a-f.',
          hint: 'Yo‘lovchi savollarini kassir javoblariga chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'Single or return?', example: true },
            { n: 2, text: 'How long does the journey take?' },
            { n: 3, text: 'Where do I have to change?' },
            { n: 4, text: 'Which platform is the York train?' },
            { n: 5, text: 'Is there a buffet car on board?' },
            { n: 6, text: 'Can I reserve a window seat?' }
          ],
          right: [
            { l: 'a', text: 'Platform 7, on the right.' },
            { l: 'b', text: 'About one hour and forty minutes.' },
            { l: 'c', text: 'A single to Manchester, please.', example: true },
            { l: 'd', text: 'Yes, Coach C has hot drinks and sandwiches.' },
            { l: 'e', text: 'At Reading — the connection is ten minutes later.' },
            { l: 'f', text: 'Of course, seat 14A in Coach B is free.' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'e', 4: 'a', 5: 'd', 6: 'f' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ta’til xati (Email)',
          category: 'Writing · an email about a holiday',
          title: '3. Complete Maya\'s holiday email to her friend Sam.',
          hint: 'Ta’til haqidagi elektron xatdagi bo‘sh o‘rinlarni tepadagi so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'Greetings', example: true }, 'stayed', 'took', 'weather',
            'visited', 'should', 'See you soon'
          ],
          items: [
            { before: 'Hi Sam,', example: 'Greetings', after: 'from sunny Lisbon!' },
            { before: 'We arrived on Friday and', ans: 'stayed', after: 'in a tiny guesthouse near the river.' },
            { before: 'On Saturday morning we', ans: 'took', after: 'the famous yellow tram up to the old castle.' },
            { before: 'The', ans: 'weather', after: 'was warm and bright all weekend, around 24 degrees.' },
            { before: 'Yesterday we', ans: 'visited', after: 'a traditional bakery and ate delicious warm pastries.' },
            { before: 'You really', ans: 'should', after: 'come here one day — you would love the music and street art.' },
            { before: 'I bought you a small souvenir.', ans: 'See you soon', after: ', Maya' }
          ]
        }
      ]
    },

    // ==================== 8.5 ====================
    {
      code: '8.5',
      title: 'Review & Reading',
      pages: '58-59',
      desc: 'Reading (The Silent Brothers) & Review: Units 7 & 8',
      ican: ['read and understand a narrative text about travel and adventure.', 'review grammar and vocabulary from Units 7 and 8.'],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'The Silent Brothers',
          category: 'Reading · The Silent Brothers',
          title: '1. Read the story "The Silent Brothers" and answer the questions.',
          hint: 'Hikoyani diqqat bilan o‘qing (notanish so‘zlarni marker bilan belgilashingiz mumkin) va savollarga javob bering.',
          passageTitle: 'The Silent Brothers',
          passage: [
            "Two brothers, Daniel and Tomas, lived in a quiet mountain village and worked together repairing bicycles. Although they were close friends as well as brothers, they rarely spoke during the day because they understood each other without words. Neighbours called them 'the silent brothers'. One spring, they decided to take a two-week cycling holiday across the northern coast — and they made an unusual rule: they couldn't use smartphones or GPS maps during the entire trip.",
            "On the first morning, they packed light suitcases, checked their helmets and set off early. Without GPS, they had to read paper maps and ask local people for directions. On Day 4, heavy rain forced them to stop in a small fishing port where they missed the last ferry. Instead of getting angry, they found a warm cafe, had a hot soup and met an elderly sailor who showed them a quiet coastal road that was not on their map.",
            "For the next ten days, Daniel and Tomas followed the sailor's route past cliffs, lighthouses and empty beaches. They swam in the cold sea, slept in small family guesthouses and talked with strangers every evening. When they finally returned to their village, everyone noticed something new: the silent brothers had dozens of stories to share, and they didn't stop talking about their journey for months!"
          ],
          items: [
            { q: 'What job did Daniel and Tomas do in their village?', options: ['They sailed fishing boats.', 'They repaired bicycles.', 'They ran a mountain cafe.'], ans: 'They repaired bicycles.' },
            { q: 'Neighbours called them "the silent brothers" because they argued all the time.', options: ['True', 'False'], ans: 'False' },
            { q: 'What rule did the brothers make for their cycling holiday?', options: ['They could only travel by ferry.', 'They had to cycle 100 kilometres every day.', "They couldn't use smartphones or GPS maps."], ans: "They couldn't use smartphones or GPS maps." },
            { q: 'Why did they miss the last ferry on Day 4?', options: ['Because of heavy rain', 'Because a bicycle broke', 'Because they lost their tickets'], ans: 'Because of heavy rain' },
            { q: 'Who told them about a quiet coastal road?', options: ['A bus driver', 'An elderly sailor', 'A hotel manager'], ans: 'An elderly sailor' },
            { q: 'The brothers stayed in large luxury hotels during the trip.', options: ['True', 'False'], ans: 'False' },
            { q: 'After the holiday, Daniel and Tomas shared many stories with their neighbours.', options: ['True', 'False'], ans: 'True' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Takrorlash (Grammatika)',
          category: 'Review · Units 7 & 8 Grammar',
          title: '2. Review of Units 7 & 8: Choose the correct option.',
          hint: '7 va 8-bo‘lim grammatikasini (past simple irregular/negative/questions, have to / should) takrorlang.',
          items: [
            { stem: 'Where ___ you go for your summer holiday last year?', options: ['did', 'were', 'do'], ans: 'a', example: true },
            { stem: 'She ___ to the gym yesterday because she had a cold.', options: ["didn't went", "didn't go", "wasn't go"], ans: 'b' },
            { stem: 'Passengers ___ wear a seatbelt during take-off and landing.', options: ['have to', "don't have to", "shouldn't"], ans: 'a' },
            { stem: 'We ___ fresh fruit and drank lots of water on the hike.', options: ['eat', 'eated', 'ate'], ans: 'c' },
            { stem: 'You ___ leave your bag unattended at the train station.', options: ['should', "shouldn't", 'have to'], ans: 'b' },
            { stem: 'Did they ___ the direct train from Platform 3?', options: ['catch', 'caught', 'catching'], ans: 'a' },
            { stem: 'You ___ buy a paper map — I already have one in my backpack.', options: ['have to', "don't have to", 'should'], ans: 'b' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Takrorlash (Lug‘at)',
          category: 'Review · Units 7 & 8 Vocabulary',
          title: '3. Review of Units 7 & 8: Complete each sentence with ONE word.',
          hint: '7 va 8-bo‘lim so‘zlari va fe’l birikmalarini (go/do/play, borrow/lend, get/take/have, past irregular) eslang.',
          items: [
            { before: 'I usually', example: 'do', after: 'yoga twice a week to stay flexible.' },
            { before: 'Can I', ans: 'borrow', after: 'your guidebook for the weekend? I\'ll give it back on Monday.' },
            { before: 'We', ans: 'took', after: 'a taxi from the station because our suitcases were very heavy.' },
            { before: 'Last night I', ans: 'slept', after: 'for eight hours and felt great this morning.' },
            { before: 'Please', ans: 'remind', after: 'me to check the departure time before we leave.' },
            { before: 'They', ans: 'got', after: 'lost in the old market because they forgot their map.' },
            { before: 'Did you', ans: 'have', after: 'a good time on your city break in Vienna?' }
          ]
        }
      ]
    }
  ]
};
