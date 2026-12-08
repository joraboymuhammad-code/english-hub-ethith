window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 10,
  title: 'The world around us',
  subtitle: 'The weather, comparative adjectives, nature & geography, superlatives, collocations, reasons & preferences, and Review: Units 9 and 10',
  lessons: [
    // ==================== 10.1 ====================
    {
      code: '10.1',
      title: 'The weather',
      pages: '66-67',
      desc: 'Vocabulary (the weather) & Grammar (comparative adjectives)',
      ican: [
        'describe the weather.',
        'use comparative adjectives.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ob-havo rasmlari',
          category: 'Vocabulary · the weather',
          title: '1. Match the weather words in the box to photos a-c.',
          hint: 'Ob-havo sifatlarini mos rasm guruhiga ajrating (a: qorli muzli tog‘lar, b: quyoshli ko‘cha, c: yomg‘irli shamolli bo‘ron).',
          figureImg: 'assets/p66_1.jpg',
          figureCaption: 'Page 66 · Exercise 1: Weather words & photo a',
          buckets: ['Photo a (Cold, snowy mountains)', 'Photo b (Warm, sunny street)', 'Photo c (Windy, rainy storm)'],
          words: [
            { word: 'foggy', bucket: 0, example: true },
            { word: 'cloudy', bucket: 2 },
            { word: 'dry', bucket: 1 },
            { word: 'freezing', bucket: 0 },
            { word: 'icy', bucket: 0 },
            { word: 'rainy', bucket: 2 },
            { word: 'snowy', bucket: 0 },
            { word: 'sunny', bucket: 1 },
            { word: 'warm', bucket: 1 },
            { word: 'wet', bucket: 2 },
            { word: 'windy', bucket: 2 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ob-havo fe’llari',
          category: 'Vocabulary · the weather',
          title: '2. Complete the sentences with a verb from the box.',
          hint: 'O‘tgan zamondagi mos ob-havo fe’lini gaplarga tortib qo‘ying.',
          bank: [
            { text: 'rained', example: true },
            'blew', 'froze', 'shone', 'snowed'
          ],
          items: [
            { before: 'The ground was wet after it', example: 'rained', after: 'during the night.' },
            { before: 'The high winds', ans: 'blew', after: 'down one of the trees in my garden.' },
            { before: 'They went skiing after it', ans: 'snowed', after: '.' },
            { before: 'We had a great day at the beach – the sun', ans: 'shone', after: 'all day.' },
            { before: 'The rainwater', ans: 'froze', after: 'and turned to ice.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Buyuk Britaniya ob-havosi',
          category: 'Vocabulary · the weather',
          title: '3. Look at the UK weather map and circle the best words to complete the weather forecast.',
          hint: 'Xaritadagi belgilarga qarab ob-havo ma’lumotiga mos so‘zlarni aylana ichiga oling.',
          figureImg: 'assets/p66_2.jpg',
          figureCaption: 'Page 66 · Exercise 3: UK weather forecast map',
          items: [
            { before: 'In Scotland, temperatures went down to minus 6°C last night. There is a lot of', options: ['ice', 'cloud'], after: 'on the roads today', ans: 'ice', example: true },
            { before: 'and you can see some', options: ['snow', 'thunder'], after: 'on the mountains.', ans: 'snow' },
            { before: 'Northern Ireland and the north of England are going to have more', options: ['ice', 'rain'], after: '.', ans: 'rain' },
            { before: "In Wales, it's a good idea to stay indoors today because there's a very big", options: ['storm', 'fog'], after: 'with lots of thunder and lightning', ans: 'storm' },
            { before: 'and very high', options: ['winds', 'rain'], after: '.', ans: 'winds' },
            { before: 'The east of England is dry, but it is difficult to see in some places because there is heavy', options: ['sun', 'fog'], after: '.', ans: 'fog' },
            { before: 'There are some', options: ['clouds', 'rain'], after: 'in the south of England,', ans: 'clouds' },
            { before: 'but it is warm and sunny and there is more', options: ['sun', 'lightning'], after: 'to come later.', ans: 'sun' }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Qiyosiy daraja',
          category: 'Grammar · comparative adjectives',
          title: '4. Write the comparative form of these adjectives.',
          hint: 'Berilgan sifatlarning qiyosiy darajasini (-er, -ier, more ...) jadvalga yozing.',
          headers: ['Adjective', 'Comparative', 'Adjective', 'Comparative'],
          rows: [
            ['1. low', { example: 'lower' }, '6. expensive', { ans: 'more expensive' }],
            ['2. big', { ans: 'bigger' }, '7. tall', { ans: 'taller' }],
            ['3. early', { ans: 'earlier' }, '8. late', { ans: 'later' }],
            ['4. bad', { ans: 'worse' }, '9. dry', { ans: 'drier' }],
            ['5. interesting', { ans: 'more interesting' }, '10. fat', { ans: 'fatter' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Pokiston ob-havosi',
          category: 'Grammar · comparative adjectives',
          title: '5. Complete the text about the weather in different parts of Pakistan with the comparative form of the adjective in (brackets).',
          hint: 'Qavs ichidagi sifatlarning qiyosiy darajasini yozing.',
          figureImg: 'assets/p67_2.jpg',
          figureCaption: 'Page 67 · Exercise 5: Facts about Pakistan',
          items: [
            { before: 'Some of the highest mountains in the world are in northern Pakistan. It is much', example: 'higher', after: '(high) and' },
            { before: '', ans: 'colder', after: '(cold) there than the rest of the country during the winter.' },
            { before: 'The capital city, Islamabad, is in the north-east. Winter and spring in Islamabad are', ans: 'cooler', after: '(cool) than summer and autumn.' },
            { before: 'Summer is from May to September. These months are', ans: 'hotter', after: '(hot) and' },
            { before: '', ans: 'sunnier', after: '(sunny) than the other months of the year.' },
            { before: 'The second half of summer is the rainy season, so it is', ans: 'wetter', after: '(wet) than the first half.' },
            { before: "Karachi is Pakistan's largest city. It is on the southern coast. Like Islamabad, Karachi is very hot in summer, but it has", ans: 'lower', after: '(low) rainfall than Islamabad.' },
            { before: "It's probably", ans: 'better', after: '(good) to visit Karachi in winter or spring than in summer' },
            { before: 'because the temperatures are', ans: 'more comfortable', after: '(comfortable).' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Xatolarni tuzatish',
          category: 'Grammar · comparative adjectives',
          title: '6. Write "Correct" if the sentence is right, or write the corrected sentence.',
          hint: 'Gap to‘g‘ri bo‘lsa "Correct" deb yozing, xato bo‘lsa to‘g‘rilab qayta yozing.',
          figureImg: 'assets/p67_1.jpg',
          figureCaption: 'Page 67 · Exercise 6: New York and Sydney',
          items: [
            { prompt: 'New York is old than Sydney.', example: 'New York is older than Sydney.', full: true },
            { prompt: 'Is life in the city more expensive than life in the country?', ans: ['Correct', 'OK', 'Right', 'Is life in the city more expensive than life in the country?'], full: true },
            { prompt: 'The weather is more bad today than it was yesterday.', ans: 'The weather is worse today than it was yesterday.', full: true },
            { prompt: 'My new job is interesting than my old job.', ans: 'My new job is more interesting than my old job.', full: true },
            { prompt: 'I think spring and autumn are nicer summer or winter.', ans: 'I think spring and autumn are nicer than summer or winter.', full: true },
            { prompt: 'Karachi is more big than Islamabad.', ans: 'Karachi is bigger than Islamabad.', full: true },
            { prompt: 'Is French easier to learn than German?', ans: ['Correct', 'OK', 'Right', 'Is French easier to learn than German?'], full: true }
          ]
        }
      ]
    },

    // ==================== 10.2 ====================
    {
      code: '10.2',
      title: 'Natural wonders',
      pages: '68-69',
      desc: 'Vocabulary (nature and geography) & Grammar (superlatives)',
      ican: [
        'describe nature and geography.',
        'use superlative adjectives.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Tabiat rasmlari',
          category: 'Vocabulary · nature and geography',
          title: '1. Look at the photos (1-8) and write the nature and geography words. What is number 9?',
          hint: 'Rasmlarga (1-8) qarab tabiat va geografiya atamalarini yozing. 9-so‘z — balanddan tushuvchi suv.',
          figureImg: 'assets/p68_1.jpg',
          figureCaption: 'Page 68 · Exercise 1: Natural wonders (photos 1-8)',
          items: [
            { prompt: 'Photo 1:', before: '', example: 'beach', after: '' },
            { prompt: 'Photo 2:', before: '', ans: 'mountain', after: '' },
            { prompt: 'Photo 3:', before: '', ans: 'desert', after: '' },
            { prompt: 'Photo 4:', before: '', ans: 'river', after: '' },
            { prompt: 'Photo 5:', before: '', ans: 'rainforest', after: '' },
            { prompt: 'Photo 6:', before: '', ans: 'coast', after: '' },
            { prompt: 'Photo 7:', before: '', ans: 'lake', after: '' },
            { prompt: 'Photo 8:', before: '', ans: 'island', after: '' },
            { prompt: '9 (water falling from a high place):', before: '', ans: 'waterfall', after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Gavayi haqida',
          category: 'Vocabulary · nature and geography',
          title: '2. Choose the correct words to complete the text about Hawaii.',
          hint: 'Gavayi orollari haqidagi matndan to‘g‘ri geografik so‘zlarni tanlang.',
          items: [
            { before: 'Hawaii is a group of', options: ['islands', 'deserts'], after: 'in the middle of the Pacific Ocean.', ans: 'islands', example: true },
            { before: 'The biggest', options: ['island', 'mountain'], after: "in the group is Hawai'i (also called The Big One)", ans: 'island' },
            { before: 'but the state capital, Honolulu, is on the south', options: ['rainforest', 'coast'], after: "of the third largest island, O'ahu.", ans: 'coast' },
            { before: "Go for a walk in the Ka'ū", options: ['Desert', 'Lake'], after: "(take plenty of water with you as it's very hot and dry there).", ans: 'Desert' },
            { before: 'Spend a day lying on the world famous', options: ['waterfall', 'beach'], after: 'in Waikiki or learn to surf there.', ans: 'beach' },
            { before: 'Trek through the beautiful Hawaiian', options: ['lake', 'rainforest'], after: '. Wear good walking boots and take a camera to photograph the birds and animals that live there.', ans: 'rainforest' },
            { before: 'Visit Mauna Kea – the highest', options: ['mountain', 'beach'], after: 'in Hawaii.', ans: 'mountain' },
            { before: 'You can drive to the top of Mauna Kea in about two hours and near the top you can visit', options: ['Lake', 'Coast'], after: "Waiau – but don't go into the water or drink it.", ans: 'Lake' },
            { before: 'Relax on a boat trip along the Wailua', options: ['Mountain', 'River'], after: '.', ans: 'River' },
            { before: "Take a trip to the Waimea Falls Park on O'ahu. There you can swim in the pool underneath the fifteen-metre high", options: ['waterfall', 'mountain'], after: '.', ans: 'waterfall' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kompas yo‘nalishlari',
          category: 'Vocabulary · compass points',
          title: '3. Label the compass clockwise (1-8) with words from the box.',
          hint: 'Soat strelkasi bo‘yicha (1-shimoldan boshlab) kompas tomonlarini joylashtiring.',
          bank: [
            { text: 'north', example: true },
            'east', 'north-east', 'north-west', 'south', 'south-east', 'south-west', 'west'
          ],
          items: [
            { before: '1 (top / 12 o’clock):', example: 'north', after: '' },
            { before: '2 (top-right):', ans: 'north-east', after: '' },
            { before: '3 (right / 3 o’clock):', ans: 'east', after: '' },
            { before: '4 (bottom-right):', ans: 'south-east', after: '' },
            { before: '5 (bottom / 6 o’clock):', ans: 'south', after: '' },
            { before: '6 (bottom-left):', ans: 'south-west', after: '' },
            { before: '7 (left / 9 o’clock):', ans: 'west', after: '' },
            { before: '8 (top-left):', ans: 'north-west', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Oahu sayohat tavsiyalari',
          category: 'Grammar · superlatives',
          title: '4. Complete the travel tips with the superlative form of the adjectives in (brackets).',
          hint: 'Qavs ichidagi sifatlarning orttirma darajasini (-est, -iest, most ...) yozing.',
          items: [
            { before: "Honolulu International Airport is Hawaii's", example: 'largest', after: '(large) and' },
            { before: '', ans: 'busiest', after: '(busy) airport. Most visitors arrive here.' },
            { before: 'One of the', ans: 'best', after: '(good) ways to get around the capital, Honolulu, is by public transport,' },
            { before: 'but the', ans: 'easiest', after: '(easy) way to see the rest of the island is by car.' },
            { before: 'Any time of year is a good time to visit the island, but the', ans: 'warmest', after: '(warm) and' },
            { before: '', ans: 'driest', after: '(dry) part of the year is between April and November.' },
            { before: 'The', ans: 'most famous', after: "(famous) beaches on O'ahu are Waikiki and North Shore." },
            { before: 'North Shore is the', ans: 'most popular', after: '(popular) beach for surfing.' },
            { before: 'The', ans: 'biggest', after: '(big) hotels are in Waikiki,' },
            { before: 'but the hostels and campsites are probably the', ans: 'cheapest', after: '(cheap) places to stay.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Orttirma gaplar',
          category: 'Grammar · superlatives',
          title: '5. Make sentences (+) and questions (?) with superlatives.',
          hint: 'Berilgan so‘zlardan orttirma darajadagi to‘liq darak (+) yoki so‘roq (?) gap tuzing.',
          items: [
            { prompt: 'the Congo River / deep / river in the world (+)', example: 'The Congo River is the deepest river in the world.', full: true },
            { prompt: 'summer / usually / hot / time of the year (+)', ans: 'Summer is usually the hottest time of the year.', full: true },
            { prompt: 'what / old / city in the world (?)', ans: ['What is the oldest city in the world?', "What's the oldest city in the world?"], full: true },
            { prompt: 'Mount Kilimanjaro / high / mountain in Africa (?)', ans: 'Is Mount Kilimanjaro the highest mountain in Africa?', full: true },
            { prompt: 'which / interesting / museum in Rome (?)', ans: ['Which is the most interesting museum in Rome?', 'Which museum is the most interesting in Rome?'], full: true },
            { prompt: 'that / bad / hotel in the town (+)', ans: ["That's the worst hotel in the town.", 'That is the worst hotel in the town.'], full: true },
            { prompt: 'yesterday / sunny / day of the week (+)', ans: 'Yesterday was the sunniest day of the week.', full: true }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Qiyosiy va orttirma',
          category: 'Grammar · comparatives and superlatives',
          title: '6. Choose the best way to complete the sentences.',
          hint: 'Ikki narsa taqqoslansa qiyosiy daraja (than), uch va undan ko‘p narsa ichidan eng ajralib turgani uchun orttirma daraja (the ...est / the most ...) tanlang.',
          figures: [
            { src: 'assets/p69_1.jpg', caption: 'Page 69 · Superlative example: the dirtiest' },
            { src: 'assets/p69_2.jpg', caption: 'Page 69 · Superlative example: the hottest' }
          ],
          items: [
            { before: 'It was', options: ['colder than', 'the coldest'], after: 'day of the year.', ans: 'the coldest', example: true },
            { before: 'The Himalayas are', options: ['higher than', 'the highest'], after: 'the Alps.', ans: 'higher than' },
            { before: 'Prague is one of', options: ['more beautiful', 'the most beautiful'], after: 'cities in Europe.', ans: 'the most beautiful' },
            { before: 'Are the Petronas Towers', options: ['taller than', 'the tallest'], after: 'buildings in Malaysia?', ans: 'the tallest' },
            { before: 'The weather is', options: ['worse', 'the worst'], after: 'now than it was last week.', ans: 'worse' },
            { before: 'Where are', options: ['the windier', 'the windiest'], after: 'places in the world?', ans: 'the windiest' }
          ]
        }
      ]
    },

    // ==================== 10.3 ====================
    {
      code: '10.3',
      title: 'Vocabulary development',
      pages: '70',
      desc: 'Vocabulary development (collocations) & Unit 10 vocabulary review',
      ican: [
        'use adjective + noun collocations.',
        'review weather, nature, geography and compass vocabulary.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'So‘z birikmalari',
          category: 'Vocabulary · collocations',
          title: '1. Choose the correct options to complete the collocations.',
          hint: 'Ingliz tilida tabiiy qo‘llaniladigan sifat + ot birikmasini tanlang.',
          items: [
            { before: 'India got a high', options: ['score', 'number'], after: 'in the hockey match and won the game.', ans: 'score', example: true },
            { before: 'The', options: ['high', 'deep'], after: 'price of houses in the UK makes it difficult for young people to buy their first home.', ans: 'high' },
            { before: 'We arrived late because there was', options: ['heavy', 'strong'], after: 'traffic on the motorway.', ans: 'heavy' },
            { before: "I'm a very", options: ['mild', 'light'], after: 'sleeper. Any small noise wakes me up.', ans: 'light' },
            { before: 'It was a very', options: ['bad', 'freezing'], after: 'storm – all of the buses and trains stopped running.', ans: 'bad' },
            { before: 'Australia has very', options: ['weak', 'mild'], after: 'winters – the average temperature is 15°C.', ans: 'mild' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri birikma',
          category: 'Vocabulary · collocations',
          title: '2. Cross out the incorrect collocation in each group.',
          hint: 'Har bir qatordagi noto‘g‘ri so‘z birikmasi ustiga bosib o‘chirib tashlang.',
          items: [
            { before: '', pair: ['a deep sleeper', 'a deep lake', 'a deep mountain'], after: '', wrongIdx: 2, example: true },
            { before: '', pair: ['a mild storm', 'a mild day', 'mild weather'], after: '', wrongIdx: 0 },
            { before: '', pair: ['strong winds', 'a strong accent', 'a strong sleeper'], after: '', wrongIdx: 2 },
            { before: '', pair: ['a hard worker', 'a hard coffee', 'a hard job'], after: '', wrongIdx: 1 },
            { before: '', pair: ['a close friend', 'a close relative', 'a close person'], after: '', wrongIdx: 2 },
            { before: '', pair: ['high traffic', 'high prices', 'a high salary'], after: '', wrongIdx: 0 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Qarama-qarshi sifatlar',
          category: 'Vocabulary · collocations',
          title: '3. Choose a noun to go with each pair of opposite adjectives.',
          hint: 'Har bir qarama-qarshi sifatlar juftiga mos otni tortib qo‘ying.',
          bank: [
            { text: 'winds', example: true },
            'coffee', 'sleepers', 'temperatures', 'traffic'
          ],
          items: [
            { before: 'strong / light', example: 'winds', after: '' },
            { before: 'deep / light', ans: 'sleepers', after: '' },
            { before: 'high / low', ans: 'temperatures', after: '' },
            { before: 'heavy / light', ans: 'traffic', after: '' },
            { before: 'weak / strong', ans: 'coffee', after: '' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Ob-havo so‘zlari',
          category: 'Vocabulary review · the weather',
          title: '4. Put the words under the correct heading.',
          hint: 'Ob-havo so‘zlarini sifat, ot va fe’l guruhlariga to‘g‘ri ajrating.',
          buckets: ['1. Weather adjectives', '2. Weather nouns', '3. Weather verbs'],
          words: [
            { word: 'cloudy', bucket: 0, example: true },
            { word: 'cloud', bucket: 1, example: true },
            { word: 'to blow', bucket: 2, example: true },
            { word: 'dry', bucket: 0 },
            { word: 'fog', bucket: 1 },
            { word: 'foggy', bucket: 0 },
            { word: 'to freeze', bucket: 2 },
            { word: 'freezing', bucket: 0 },
            { word: 'ice', bucket: 1 },
            { word: 'icy', bucket: 0 },
            { word: 'lightning', bucket: 1 },
            { word: 'rain', bucket: 1 },
            { word: 'to rain', bucket: 2 },
            { word: 'rainy', bucket: 0 },
            { word: 'to shine', bucket: 2 },
            { word: 'snow', bucket: 1 },
            { word: 'to snow', bucket: 2 },
            { word: 'snowy', bucket: 0 },
            { word: 'storm', bucket: 1 },
            { word: 'sun', bucket: 1 },
            { word: 'sunny', bucket: 0 },
            { word: 'thunder', bucket: 1 },
            { word: 'warm', bucket: 0 },
            { word: 'wet', bucket: 0 },
            { word: 'wind', bucket: 1 },
            { word: 'windy', bucket: 0 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Tabiat ta’riflari',
          category: 'Vocabulary review · nature and geography',
          title: '5. Match the words in the box to the definitions.',
          hint: 'Geografik ta’riflarga mos so‘zlarni qutidan tortib qo‘ying.',
          bank: [
            { text: 'waterfall', example: true },
            'beach', 'coast', 'desert', 'island', 'lake', 'mountain', 'rainforest', 'river'
          ],
          items: [
            { before: 'A place where water moves from a high place to a low place:', example: 'waterfall', after: '' },
            { before: 'A large hot and dry area with a lot of sand, e.g. the Sahara:', ans: 'desert', after: '' },
            { before: 'An area of sand next to the sea:', ans: 'beach', after: '' },
            { before: 'A very large hill, e.g. Everest:', ans: 'mountain', after: '' },
            { before: 'A large area of land with lots of trees and plants where it rains a lot:', ans: 'rainforest', after: '' },
            { before: 'A large area of water with land all around it, e.g. Baikal:', ans: 'lake', after: '' },
            { before: 'A long area of water that travels across land to a sea or a lake, e.g. the Nile:', ans: 'river', after: '' },
            { before: 'The land that is next to the sea. You often find beaches here:', ans: 'coast', after: '' },
            { before: 'An area of land with water all around it, e.g. Cuba:', ans: 'island', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Kompas va birikmalar',
          category: 'Vocabulary review · compass & collocations',
          title: '6 & 7. Unscramble the compass points (1-4), then complete the collocations (5-14) using words from the box.',
          hint: '1-4: harflardan kompas tomonlarini tuzing. 5-14: qutidagi so‘zlardan mosini yozing.',
          tip: 'Box for 5-14: accent · coffee · friend · prices · sleeper (x2) · storm · traffic · weather · worker',
          items: [
            { prompt: 'stea', before: '', example: 'east', after: '' },
            { prompt: 'hontr', before: '', ans: 'north', after: '' },
            { prompt: 'utosh', before: '', ans: 'south', after: '' },
            { prompt: 'stew', before: '', ans: 'west', after: '' },
            { before: 'bad', example: 'storm', after: '' },
            { before: 'close', ans: 'friend', after: '' },
            { before: 'deep', ans: 'sleeper', after: '' },
            { before: 'hard', ans: 'worker', after: '' },
            { before: 'heavy', ans: 'traffic', after: '' },
            { before: 'high score / salary / temperature /', ans: 'prices', after: '' },
            { before: 'light', ans: 'sleeper', after: '' },
            { before: 'mild', ans: 'weather', after: '' },
            { before: 'strong coffee / winds /', ans: 'accent', after: '' },
            { before: 'weak', ans: 'coffee', after: '' }
          ]
        }
      ]
    },

    // ==================== 10.4 ====================
    {
      code: '10.4',
      title: 'Speaking and writing',
      pages: '71',
      desc: 'Speaking (reasons and preferences) & Writing (describe places)',
      ican: [
        'use adjective + noun collocations.',
        'give preferences and reasons.',
        'write a description of a place.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Sayohat jihozlari',
          category: 'Speaking · camping equipment',
          title: '1. Match the camping equipment words from the box to their uses.',
          hint: 'Sayohat va lager uchun kerakli buyumlarni mos ta’riflariga tortib qo‘ying.',
          bank: [
            { text: 'compass', example: true },
            'cooking equipment', 'first aid kit', 'GPS', 'lighter',
            'map', 'sleeping bag', 'stove', 'tent', 'torch'
          ],
          items: [
            { before: 'An instrument that shows north, south, east and west:', example: 'compass', after: '' },
            { before: 'Pots, pans and utensils for making meals outdoors:', ans: 'cooking equipment', after: '' },
            { before: 'A box with bandages and medicine if someone gets hurt:', ans: 'first aid kit', after: '' },
            { before: 'An electronic satellite device that shows your exact location:', ans: 'GPS', after: '' },
            { before: 'A small tool that produces a flame to start a fire:', ans: 'lighter', after: '' },
            { before: 'A printed drawing of an area showing roads, paths and hills:', ans: 'map', after: '' },
            { before: 'A warm padded bag that you sleep inside when camping:', ans: 'sleeping bag', after: '' },
            { before: 'A small portable cooker for heating food or boiling water:', ans: 'stove', after: '' },
            { before: 'A portable shelter made of cloth and poles that you sleep in:', ans: 'tent', after: '' },
            { before: 'A small electric light you hold in your hand in the dark:', ans: 'torch', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Gaplarni tuzatish',
          category: 'Speaking · reasons and preferences',
          title: '2. Correct the sentences about a camping trip.',
          hint: 'Har bir gapdagi grammatik xatoni topib, to‘g‘ri shaklda qayta yozing.',
          items: [
            { prompt: 'I think we should to take a torch.', example: 'I think we should take a torch.', full: true },
            { prompt: "I'm prefer to take a first aid kit instead of a stove.", ans: ["I'd prefer to take a first aid kit instead of a stove.", 'I would prefer to take a first aid kit instead of a stove.', 'I prefer to take a first aid kit instead of a stove.'], full: true },
            { prompt: 'The most usefulest things to take are the sleeping bags.', ans: 'The most useful things to take are the sleeping bags.', full: true },
            { prompt: 'A map is more important a lighter.', ans: 'A map is more important than a lighter.', full: true },
            { prompt: 'Use a stove is a better idea than make a fire.', ans: 'Using a stove is a better idea than making a fire.', full: true }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Sabab keltirish',
          category: 'Speaking · reasons and preferences',
          title: '3a. Read the sentences in exercise 2 again and choose the best reason.',
          hint: 'Har bir taklifga mantiqan eng mos sababni tanlang.',
          items: [
            { before: 'I think we should take a torch because', options: ['it rains at night', "it's dark at night"], after: '.', ans: "it's dark at night", example: true },
            { before: "I'd prefer to take a first aid kit instead of a stove because", options: ['we can use wood to make a fire', 'we could get tired'], after: '.', ans: 'we can use wood to make a fire' },
            { before: 'The most useful things to take are the sleeping bags because', options: ["it's cold at night", "they're expensive"], after: '.', ans: "it's cold at night" },
            { before: 'A map is more important than a lighter because', options: ["it's difficult to sleep in the forest", "it's easy to get lost"], after: '.', ans: "it's easy to get lost" },
            { before: 'Using a stove is a better idea than making a fire because', options: ["it's difficult to make a fire in the rain", 'a stove is heavy to carry'], after: '.', ans: "it's difficult to make a fire in the rain" }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Ugandani tasvirlash',
          category: 'Writing · describe places',
          title: '4. Match the two halves of the sentences about Uganda ("Come to Uganda!").',
          hint: 'Chap tarafdagi gap boshlanishini o‘ng tarafdagi to‘g‘ri davomi bilan bog‘lang.',
          left: [
            { n: 1, text: 'We have many rivers and lakes including Lake Victoria,', example: true },
            { n: 2, text: 'You can fish, and take boat trips to visit the' },
            { n: 3, text: 'Uganda also has some of the best national parks' },
            { n: 4, text: 'Temperatures in Uganda are more comfortable than' },
            { n: 5, text: 'It is usually wet, but there are two dry seasons. It is nicer to' },
            { n: 6, text: 'Ugandans are friendly and welcoming and the country is one of' }
          ],
          right: [
            { l: 'a', text: 'in the world, where you can see a lot of wonderful birds and animals.' },
            { l: 'b', text: "the world's largest tropical lake.", example: true },
            { l: 'c', text: 'the most beautiful in Africa. Come and visit!' },
            { l: 'd', text: 'visit between December and February, and June and August.' },
            { l: 'e', text: 'islands and see many different birds and animals.' },
            { l: 'f', text: 'many tropical areas because of the height of the country.' }
          ],
          key: { 1: 'b', 2: 'e', 3: 'a', 4: 'f', 5: 'd', 6: 'c' }
        }
      ]
    },

    // ==================== 10.5 ====================
    {
      code: '10.5',
      title: 'Listening for pleasure & Review: Units 9 and 10',
      pages: '72-73',
      desc: 'A TV cookery programme (vocabulary & intonation) & Review: Units 9 and 10',
      ican: [
        'understand cookery vocabulary (recipes, ingredients, utensils).',
        'review grammar, vocabulary and speaking from Units 9 and 10.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Pazandachilik so‘zlari',
          category: 'Vocabulary · a TV cookery programme',
          title: '1a. Match the words in the box to the definitions.',
          hint: 'Ta’riflarga mos pazandachilik atamasini qutidan tortib qo‘ying.',
          figures: [
            { src: 'assets/p72_1.jpg', caption: 'Page 72 · Exercise 2: to boil' },
            { src: 'assets/p72_2.jpg', caption: 'Page 72 · Exercise 2: garlic' }
          ],
          bank: ['ingredients', 'recipes', 'utensils'],
          items: [
            { before: 'the instructions that you use to cook different meals:', ans: 'recipes', after: '' },
            { before: 'the different types of food that you need to make a meal:', ans: 'ingredients', after: '' },
            { before: 'the equipment that you use to cook a meal:', ans: 'utensils', after: '' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Retsept / Masalliq / Jihoz',
          category: 'Vocabulary · a TV cookery programme',
          title: '1b. Decide if the following are parts of a recipe (R), ingredients (I) or utensils (U).',
          hint: 'So‘zlarni retsept harakatlari (R), masalliqlar (I) va oshxona anjomlari (U) guruhlariga ajrating.',
          buckets: ['Parts of a recipe (R)', 'Ingredients (I)', 'Utensils (U)'],
          words: [
            { word: 'boil', bucket: 0, example: true },
            { word: 'saucepan', bucket: 2 },
            { word: 'roast', bucket: 0 },
            { word: 'knife', bucket: 2 },
            { word: 'garlic', bucket: 1 },
            { word: 'herbs', bucket: 1 },
            { word: 'wash', bucket: 0 },
            { word: 'grill', bucket: 0 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Intonatsiya qoidasi',
          category: 'Pronunciation · question intonation',
          title: '5b. Complete the sentences about question intonation.',
          hint: 'Yes/no savollari va so‘roq so‘zli savollarda ohang qanday o‘zgarishini tanlang.',
          items: [
            { before: "The speaker's voice goes", options: ['up', 'down'], after: 'at the end of yes/no questions that begin with do and be.', ans: 'up' },
            { before: "The speaker's voice goes", options: ['up', 'down'], after: 'at the end of questions that begin with a question word.', ans: 'down' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Review: Grammatika 1',
          category: 'Grammar · Review Units 9 and 10',
          title: 'Review 1. Choose the correct options in the shop conversation.',
          hint: 'Do‘kondagi suhbatda some, any, a, much, many va quite a lot so‘zlaridan to‘g‘risini tanlang.',
          items: [
            { before: "A: Hi, I'd like", options: ['some', 'much'], after: 'chicken, please. About 250 grams.', ans: 'some', example: true },
            { before: 'B: Sure. Anything else?  A: Yes,', options: ['a', '-'], after: 'bottle of olive oil', ans: 'a' },
            { before: 'and', options: ['any', 'some'], after: 'black olives.', ans: 'some' },
            { before: 'B: Here you are.  A: Er, do you have', options: ['much', 'any'], after: 'mangoes?', ans: 'any' },
            { before: "B: Yes, we've got", options: ['quite a lot', 'many'], after: 'of mangoes.', ans: 'quite a lot' },
            { before: 'How', options: ['many', 'much'], after: 'do you want?', ans: 'many' },
            { before: 'A: Just three. And can I have some', options: ['lemon', 'lemons'], after: '?', ans: 'lemons' },
            { before: "B: I'm sorry, we don't have", options: ['any', 'some'], after: 'today.', ans: 'any' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review: Mount Everest',
          category: 'Grammar · Review Units 9 and 10',
          title: 'Review 2. Complete the text "Mount Everest" with the comparative or superlative form of the adjective in (brackets).',
          hint: 'Qavs ichidagi sifatlarning qiyosiy yoki orttirma darajasini yozing.',
          items: [
            { before: 'Mount Everest is the', example: 'highest', after: '(high) mountain in the world.' },
            { before: 'It is also one of the', ans: 'most difficult', after: '(difficult) mountains to climb.' },
            { before: 'Climbers have to practise on', ans: 'smaller', after: '(small) mountains before they try to climb Everest and they have to be very fit.' },
            { before: 'Only the', ans: 'fittest', after: '(fit) people get to the top!' },
            { before: 'Climbers need quite a lot of money, too. Everest is one of the', ans: 'most expensive', after: '(expensive) mountains to climb because you need special equipment and guides.' },
            { before: 'There are lots of', ans: 'cheaper', after: '(cheap) places to go climbing!' },
            { before: 'There are often very strong winds in the mountains and it is', ans: 'more dangerous', after: '(dangerous) to climb when it is windy.' },
            { before: 'The', ans: 'best', after: '(good) time of the year to climb Everest is in the spring' },
            { before: 'when it is', ans: 'safer', after: '(safe) and there is more chance of success than at other times.' },
            { before: 'Summer is the', ans: 'worst', after: '(bad) time to climb because of the weather.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review: Oshxona ta’riflari',
          category: 'Vocabulary · Review Units 9 and 10',
          title: 'Review 3. Match the definitions to five of the words in the box.',
          hint: 'Qutidagi 14 ta so‘zdan quyidagi 5 ta ta’rifga mosini tanlab yozing.',
          tip: 'Box: bake · chop · a food-processor · a fork · a frying pan · honey · a kettle · a lemon · mix · a plate · roast · a saucepan · a spoon · toast',
          items: [
            { prompt: 'You mix different foods in it.', before: '', ans: ['a food-processor', 'food-processor'], after: '' },
            { prompt: 'You cook food in it.', before: '', ans: ['a saucepan', 'saucepan', 'a frying pan', 'frying pan'], after: '' },
            { prompt: 'You eat soup with it.', before: '', ans: ['a spoon', 'spoon'], after: '' },
            { prompt: 'Cook meat in the oven.', before: '', ans: 'roast', after: '' },
            { prompt: 'Cut into smaller pieces.', before: '', ans: 'chop', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Review: Mauritius',
          category: 'Vocabulary · Review Units 9 and 10',
          title: 'Review 4. Complete the text about Mauritius with the words/phrases from the box.',
          hint: 'Mavrikiy oroli haqidagi matnga mos so‘z va iboralarni tortib qo‘ying.',
          bank: [
            { text: 'island', example: true },
            '1.2 million', 'a tenth', 'coast', 'high winds',
            'hot', 'mild weather', 'mountain', 'rain', 'temperatures'
          ],
          items: [
            { before: 'Mauritius is a small', example: 'island', after: 'in the Indian Ocean' },
            { before: 'with a population of', ans: ['1.2 million', 'one point two million'], after: '.' },
            { before: 'Over', ans: 'a tenth', after: 'of the population (150,000 people) live in the capital city, Port Louis.' },
            { before: 'Mauritius is two thousand miles from south-east Africa. It has beautiful sandy beaches – the best ones are on the east', ans: 'coast', after: '.' },
            { before: 'The highest part of Mauritius is Pieter Both, an 823-metre high', ans: 'mountain', after: 'in the centre of the island.' },
            { before: "The weather in Mauritius doesn't change very much. Summer is from November to April and the weather can be quite", ans: 'hot', after: '.' },
            { before: 'This is also the wettest time of year, with 900 mm to 1,500 mm of', ans: 'rain', after: '.' },
            { before: 'There are sometimes storms with very', ans: 'high winds', after: '.' },
            { before: 'The country has', ans: 'mild weather', after: 'in winter' },
            { before: 'when the', ans: 'temperatures', after: 'are between 17°C and 23°C.' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Review: Restoran suhbati',
          category: 'Speaking · Review Units 9 and 10',
          title: 'Review 5. Complete the restaurant conversation between Jo (J), Lyn (L) and the waiter (W) with words/phrases from the box.',
          hint: 'Tepadagi so‘z va iboralarni restoran suhbatidagi bo‘sh joylarga joylashtiring.',
          bank: [
            { text: 'the menu', example: true },
            'Can I', 'course', 'have', 'instead', 'like', 'prefer', 'should', 'to order'
          ],
          lines: [
            { speaker: 'J', side: 'a', text: 'Can we see {{ex:the menu}}, please?' },
            { speaker: 'W', side: 'b', text: 'Certainly. Here you are.' },
            { speaker: 'L', side: 'a', text: "I think we {{2}} order quickly because there's a meeting at 2.30." },
            { speaker: 'J', side: 'a', text: 'OK. Er ... excuse me?' },
            { speaker: 'W', side: 'b', text: 'Would you like {{3}} now?' },
            { speaker: 'J', side: 'a', text: 'Yes. Could I {{4}} the tomato soup and a cheese salad, please?' },
            { speaker: 'W', side: 'b', text: 'Of {{5}}. And for you, madam?' },
            { speaker: 'L', side: 'a', text: '{{6}} have a mushroom omelette, please?' },
            { speaker: 'W', side: 'b', text: 'Would you {{7}} something to drink?' },
            { speaker: 'J', side: 'a', text: 'A small bottle of lemonade for me. Lyn?' },
            { speaker: 'L', side: 'a', text: "The same, please. Oh, sorry, no. I think I'd {{8}} to have a bottle of sparkling water {{9}}." }
          ],
          key: {
            2: 'should',
            3: 'to order',
            4: 'have',
            5: 'course',
            6: 'Can I',
            7: 'like',
            8: 'prefer',
            9: 'instead'
          }
        }
      ]
    }
  ]
};
