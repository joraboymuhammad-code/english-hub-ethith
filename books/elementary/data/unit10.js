window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 10,
  title: 'The world around us',
  subtitle: 'The weather, comparative & superlative adjectives, nature & geography, adjective collocations, reasons & preferences, and Review: Units 9 & 10',
  lessons: [
    // ==================== 10.1 ====================
    {
      code: '10.1',
      title: 'Extremes of nature',
      pages: '66-67',
      desc: 'Vocabulary (the weather) & Grammar (comparative adjectives)',
      ican: ['describe different kinds of weather.', 'compare places and weather using comparative adjectives.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ob-havo so‘zlari',
          category: 'Vocabulary · the weather',
          title: '1. Complete the weather reports with the adjectives from the box.',
          hint: 'Tepadagi ob-havo sifatlarini mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'freezing', example: true },
            'foggy', 'stormy', 'humid', 'windy', 'icy', 'dry', 'cloudy'
          ],
          items: [
            { before: 'Wear a thick coat and gloves today — it is minus 12 degrees and', example: 'freezing', after: 'outside.' },
            { before: 'Drive very slowly because it is extremely', ans: 'foggy', after: 'and you cannot see the road ahead.' },
            { before: 'The sea is too rough for swimming today because the weather is very', ans: 'stormy', after: '.' },
            { before: 'In August, the air in Singapore is hot and', ans: 'humid', after: ', so you feel sticky very quickly.' },
            { before: 'Be careful on the pavement — it rained last night and now the ground is', ans: 'icy', after: '.' },
            { before: 'It is a great afternoon for flying a kite because it is quite', ans: 'windy', after: 'on the hill.' },
            { before: 'The Atacama Desert is so', ans: 'dry', after: 'that some parts get almost no rain for years.' },
            { before: 'The sky is grey and', ans: 'cloudy', after: ', so I think it might rain later.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qiyosiy daraja',
          category: 'Grammar · comparative adjectives',
          title: '2. Complete the sentences with the comparative form of the adjective in (brackets) + than.',
          hint: 'Qavs ichidagi sifatning qiyosiy darajasini va than so‘zini yozing (masalan: hotter than, more dangerous than).',
          items: [
            { prompt: '(hot)', before: 'July in Cairo is', example: 'hotter than', after: 'July in London.' },
            { prompt: '(wet)', before: 'The west coast of Ireland is', ans: 'wetter than', after: 'the east coast.' },
            { prompt: '(dry)', before: 'The Sahara Desert is', ans: 'drier than', after: 'the Amazon rainforest.' },
            { prompt: '(dangerous)', before: 'Driving in thick fog is', ans: 'more dangerous than', after: 'driving in light rain.', wide: true },
            { prompt: '(sunny)', before: 'Spain is usually much', ans: 'sunnier than', after: 'Scotland in summer.' },
            { prompt: '(bad)', before: 'The storm last night was', ans: 'worse than', after: 'the storm we had in March.' },
            { prompt: '(good)', before: 'The weather today is', ans: 'better than', after: 'yesterday.' },
            { prompt: '(far)', before: 'Sydney is', ans: ['further than', 'farther than'], after: 'Bangkok from Europe.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri qiyoslash',
          category: 'Grammar · comparative adjectives in context',
          title: '3. Circle the correct comparative form in each sentence.',
          hint: 'Qisqa sifatlar (-er), uzun sifatlar (more ...) va noto‘g‘ri sifatlar (better/worse) qoidasiga e’tibor bering.',
          items: [
            { before: 'Winters in Canada are much', options: ['colder', 'more cold'], after: 'than in Italy.', ans: 'colder', example: true },
            { before: 'A hurricane is', options: ['powerfuller', 'more powerful'], after: 'than a normal summer storm.', ans: 'more powerful' },
            { before: 'Today feels', options: ['windier', 'more windy'], after: 'than yesterday afternoon.', ans: 'windier' },
            { before: 'Living near the sea is', options: ['more relaxing', 'relaxinger'], after: 'than living in a noisy city.', ans: 'more relaxing' },
            { before: 'Antarctica is', options: ['bigger', 'biger'], after: 'than Europe.', ans: 'bigger' },
            { before: 'The air in the mountains is', options: ['fresher', 'more fresh'], after: 'than in the valley.', ans: 'fresher' },
            { before: 'Heavy snow is', options: ['badder', 'worse'], after: 'for traffic than light rain.', ans: 'worse' }
          ]
        }
      ]
    },

    // ==================== 10.2 ====================
    {
      code: '10.2',
      title: 'Wonderful world',
      pages: '68-69',
      desc: 'Vocabulary (nature and geography) & Grammar (superlative adjectives)',
      ican: ['name geographical features and landscapes.', 'use superlative adjectives to talk about world records and nature.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Suv va Quruqlik',
          category: 'Vocabulary · nature and geography',
          title: '1. Sort the geographical features into Water & Coast or Land & Mountains.',
          hint: 'Suv va qirg‘oqqa oid tabiat obyektlarini chap qutiga, quruqlik va tog‘larga oidlarini o‘ng qutiga joylashtiring.',
          buckets: ['Water & Coast (suv va sohil)', 'Land & Mountains (quruqlik va tog‘)'],
          words: [
            { word: 'waterfall', bucket: 0, example: true },
            { word: 'mountain', bucket: 1, example: true },
            { word: 'ocean', bucket: 0 },
            { word: 'desert', bucket: 1 },
            { word: 'river', bucket: 0 },
            { word: 'valley', bucket: 1 },
            { word: 'lake', bucket: 0 },
            { word: 'forest', bucket: 1 },
            { word: 'coast', bucket: 0 },
            { word: 'volcano', bucket: 1 },
            { word: 'island', bucket: 0 },
            { word: 'cliff', bucket: 1 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Orttirma daraja',
          category: 'Grammar · superlative adjectives',
          title: '2. Complete the world geography facts with the superlative form of the adjective in (brackets).',
          hint: 'Orttirma darajada the + -est yoki the most + sifat yozing (masalan: the highest, the most famous).',
          items: [
            { prompt: '(high)', before: 'Mount Everest is', example: 'the highest', after: 'mountain in the world.' },
            { prompt: '(deep)', before: 'Lake Baikal in Russia is', ans: 'the deepest', after: 'lake on Earth.' },
            { prompt: '(large)', before: 'The Pacific is', ans: 'the largest', after: 'ocean in the world.' },
            { prompt: '(dry)', before: 'The Atacama is one of', ans: 'the driest', after: 'places on the planet.' },
            { prompt: '(famous)', before: 'Victoria Falls is one of', ans: 'the most famous', after: 'waterfalls in Africa.', wide: true },
            { prompt: '(long)', before: 'The Nile and the Amazon are', ans: 'the longest', after: 'rivers in the world.' },
            { prompt: '(beautiful)', before: 'Many travellers say Milford Sound is', ans: 'the most beautiful', after: 'fjord in New Zealand.', wide: true },
            { prompt: '(good)', before: 'Spring is', ans: 'the best', after: 'season to visit the national park.' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Orttirma savollar',
          category: 'Grammar · superlative questions and facts',
          title: '3. Put the words in order to make superlative sentences and questions.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtirib, orttirma darajali gaplar va savollar tuzing.',
          items: [
            { words: ['the', 'What', 'is', 'highest', 'country?', 'in', 'mountain', 'your'], example: 'What is the highest mountain in your country?' },
            { words: ['is', 'the', 'biggest', 'Australia', 'world.', 'island', 'in', 'the'], ans: 'Australia is the biggest island in the world.' },
            { words: ['place', 'the', 'What', 'is', 'you', 'visited?', 'most', 'amazing'], ans: 'What is the most amazing place you visited?' },
            { words: ['is', 'the', 'month', 'August', 'hottest', 'of', 'the', 'year.'], ans: 'August is the hottest month of the year.' },
            { words: ['is', 'Which', 'longest', 'the', 'river', 'in', 'Asia?'], ans: 'Which is the longest river in Asia?' },
            { words: ['the', 'worst', 'That', 'was', 'storm', 'in', 'ten', 'years.'], ans: 'That was the worst storm in ten years.' },
            { words: ['the', 'Where', 'is', 'nearest', 'beach?'], ans: 'Where is the nearest beach?' }
          ]
        }
      ]
    },

    // ==================== 10.3 ====================
    {
      code: '10.3',
      title: 'Vocabulary development',
      pages: '70',
      desc: 'Vocabulary development (collocations: high/tall, deep/shallow, wide/narrow) & vocabulary review',
      ican: ['use natural adjective + noun collocations to describe size and depth.', 'distinguish between easily confused adjectives like high and tall.'],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'High / Tall / Deep',
          category: 'Vocabulary · adjective + noun collocations',
          title: '1. Circle the correct adjective to complete each collocation.',
          hint: 'Ingliz tilida qaysi sifat qaysi ot bilan tabiiy birikishini tanlang (masalan: tall person/building, high mountain/temperature).',
          items: [
            { stem: 'We climbed a very ___ mountain in the Alps last summer.', options: ['high', 'tall'], ans: 'a', example: true },
            { stem: 'The Burj Khalifa in Dubai is the world’s ___ building.', options: ['high', 'tall'], ans: 'b' },
            { stem: 'Be careful! The water is very ___ at this end of the swimming pool.', options: ['deep', 'tall'], ans: 'a' },
            { stem: 'The old streets in the historic centre are too ___ for large buses.', options: ['shallow', 'narrow'], ans: 'b' },
            { stem: 'Children can safely paddle here because the river is very ___.', options: ['shallow', 'low'], ans: 'a' },
            { stem: 'They built a ___ motorway with six lanes between the two cities.', options: ['wide', 'deep'], ans: 'a' },
            { stem: 'In winter, the village often has very ___ temperatures at night.', options: ['short', 'low'], ans: 'b' },
            { stem: 'My uncle is a very ___ man — he is almost two metres.', options: ['high', 'tall'], ans: 'b' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Qarama-qarshi sifatlar',
          category: 'Vocabulary · opposites',
          title: '2. Match each adjective (1-6) with its opposite (a-f).',
          hint: 'Chapdagi sifatni o‘ngdagi antonimi bilan bog‘lang.',
          left: [
            { n: 1, text: 'deep', example: true },
            { n: 2, text: 'wide' },
            { n: 3, text: 'high' },
            { n: 4, text: 'dry' },
            { n: 5, text: 'long' },
            { n: 6, text: 'freezing' }
          ],
          right: [
            { l: 'a', text: 'narrow' },
            { l: 'b', text: 'wet' },
            { l: 'c', text: 'shallow', example: true },
            { l: 'd', text: 'boiling' },
            { l: 'e', text: 'low' },
            { l: 'f', text: 'short' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'b', 5: 'f', 6: 'd' }
        },
        {
          type: 'cross_out',
          shortTitle: 'Mos kelmaydigan so‘z',
          category: 'Vocabulary · collocation check',
          title: '3. Cross out the ONE noun that does NOT collocate with the adjective.',
          hint: 'Berilgan sifat bilan birga ishlatilmaydigan bitta otni ustiga bosib o‘chiring.',
          items: [
            { before: 'tall:', pair: ['building', 'tree', 'mountain'], after: '', wrongIdx: 2, example: true },
            { before: 'deep:', pair: ['street', 'lake', 'ocean'], after: '', wrongIdx: 0 },
            { before: 'narrow:', pair: ['path', 'temperature', 'bridge'], after: '', wrongIdx: 1 },
            { before: 'high:', pair: ['mountain', 'person', 'wall'], after: '', wrongIdx: 1 },
            { before: 'wide:', pair: ['river', 'road', 'cloud'], after: '', wrongIdx: 2 },
            { before: 'shallow:', pair: ['cliff', 'water', 'river'], after: '', wrongIdx: 0 },
            { before: 'low:', pair: ['hill', 'temperature', 'ocean'], after: '', wrongIdx: 2 }
          ]
        }
      ]
    },

    // ==================== 10.4 ====================
    {
      code: '10.4',
      title: 'Speaking and writing',
      pages: '71',
      desc: 'Speaking (giving reasons and preferences) & Writing (describing a place)',
      ican: ['express preferences and give clear reasons.', 'write a short description of a place using linkers.'],
      exercises: [
        {
          type: 'quick_choice',
          shortTitle: 'because / so / but',
          category: 'Writing · linkers for reasons and contrast',
          title: '1. Complete the place description with because, so or but.',
          hint: 'Sabab uchun because, natija uchun so, qarama-qarshilik uchun but tanlang.',
          options: ['because', 'so', 'but'],
          items: [
            { before: 'I love visiting the mountains in summer', example: 'because', after: 'the air is cool and clean.' },
            { before: 'It rained heavily all morning,', ans: 'so', after: 'we stayed inside the museum.' },
            { before: 'The beach looks beautiful,', ans: 'but', after: 'the water is too cold for swimming.' },
            { before: 'Tourists travel to Samarkand', ans: 'because', after: 'it has amazing historic architecture.' },
            { before: 'The hotel is near the train station,', ans: 'so', after: 'it is very easy to get there.' },
            { before: 'The desert is very hot during the day,', ans: 'but', after: 'it gets surprisingly cold at night.' },
            { before: 'We chose the lakeside cabin', ans: 'because', after: 'we wanted a quiet, peaceful holiday.' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Dam olish tanlovi',
          category: 'Speaking · giving reasons and preferences',
          title: '2. Complete the conversation about choosing a holiday destination.',
          hint: 'Tepadagi afzallik va sabab bildirish iboralarini mos bo‘sh joylarga qo‘ying.',
          bank: [
            { text: 'prefer to go', example: true },
            'Why do you',
            'much more peaceful',
            'good point',
            'I would rather',
            'because there are',
            'What about',
            'sounds great'
          ],
          lines: [
            { speaker: 'Sara', side: 'a', text: 'Where should we go for our summer break? I {{ex:prefer to go}} to the mountains.' },
            { speaker: 'Omar', side: 'b', text: 'Really? {{1}} prefer the mountains to the beach?' },
            { speaker: 'Sara', side: 'a', text: 'Well, the mountains are {{2}} than the coast in July, and it is cooler for hiking.' },
            { speaker: 'Omar', side: 'b', text: 'That is a {{3}}, but {{4}} stay somewhere near the water so we can swim.' },
            { speaker: 'Sara', side: 'a', text: '{{5}} Lake Como in northern Italy? It has both mountains and water!' },
            { speaker: 'Omar', side: 'b', text: 'I love that idea, {{6}} lovely small towns around the lake too.' },
            { speaker: 'Sara', side: 'a', text: 'And we can take boat trips every afternoon.' },
            { speaker: 'Omar', side: 'b', text: 'That {{7}}! Let us check the train times.' }
          ],
          key: {
            1: 'Why do you',
            2: 'much more peaceful',
            3: 'good point',
            4: 'I would rather',
            5: 'What about',
            6: 'because there are',
            7: 'sounds great'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Joyni tasvirlash',
          category: 'Writing · describing a place',
          title: '3. Complete the travel guide paragraph about Queenstown with words from the box.',
          hint: 'Tepadagi tasviriy so‘zlarni sayohat matnidagi mos joylarga qo‘ying.',
          bank: [
            { text: 'located', example: true },
            'surrounded', 'scenery', 'climate', 'popular', 'views', 'peaceful'
          ],
          items: [
            { before: 'Queenstown is a lively town', example: 'located', after: 'on the South Island of New Zealand.' },
            { before: 'It sits next to Lake Wakatipu and is', ans: 'surrounded', after: 'by dramatic snow-covered mountains.' },
            { before: 'Visitors come from all over the world to admire the stunning natural', ans: 'scenery', after: '.' },
            { before: 'The town has a mild', ans: 'climate', after: 'with warm, sunny summers and snowy winters.' },
            { before: 'It is very', ans: 'popular', after: 'with people who enjoy hiking, cycling and winter sports.' },
            { before: 'If you take the cable car up the hill, you get incredible', ans: 'views', after: 'across the lake.' },
            { before: 'Early in the morning, the lakeside walk is completely quiet and', ans: 'peaceful', after: '.' }
          ]
        }
      ]
    },

    // ==================== 10.5 ====================
    {
      code: '10.5',
      title: 'Review & Reading',
      pages: '72-73',
      desc: 'Reading (A TV cookery programme) & Review: Units 9 & 10',
      ican: ['read an article about a TV cookery programme for main ideas and details.', 'review grammar and vocabulary from Units 9 and 10.'],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'TV oshpazlik dasturi',
          category: 'Reading · A TV cookery programme',
          title: '1. Read the article about a TV cookery programme and decide if the sentences are True or False.',
          hint: 'Matnni diqqat bilan o‘qing (muhim faktlarni marker bilan belgilashingiz mumkin) va True yoki False ni tanlang.',
          passageTitle: 'Cooking at the Edge of the World',
          passage: [
            'Most TV cookery programmes take place in a bright, modern studio with spotless ovens and neatly chopped ingredients. However, a new six-part documentary series called Kitchens of the Wild does something much more adventurous. Chef Nadia Karim travels to some of the most extreme environments on Earth to learn how local families cook with whatever nature provides.',
            'In the first episode, Nadia visits a small village high in the Andes Mountains in Peru, where the air is thinner and water boils at a lower temperature than at sea level. Local cooks show her how they roast potatoes and herbs underground using hot stones — a traditional method called pachamanca. There are not many supermarkets in the valley, so every meal uses fresh ingredients from nearby farms.',
            'In episode three, she travels to one of the hottest and driest parts of Morocco, on the edge of the Sahara Desert. There, she learns how nomadic families bake flat bread directly in the hot sand and make sweet mint tea with very little water. Nadia says the series taught her that the best food does not need expensive kitchen equipment — it only needs patience, skill and respect for the environment.'
          ],
          items: [
            { q: 'Kitchens of the Wild is filmed inside a modern TV studio.', options: ['True', 'False'], ans: 'False', example: true },
            { q: 'The documentary series has six episodes.', options: ['True', 'False'], ans: 'True' },
            { q: 'In the first episode, Nadia travels to a mountain village in Peru.', options: ['True', 'False'], ans: 'True' },
            { q: 'Water boils at a higher temperature in the Andes than at sea level.', options: ['True', 'False'], ans: 'False' },
            { q: 'Pachamanca is a method of cooking food underground with hot stones.', options: ['True', 'False'], ans: 'True' },
            { q: 'In Morocco, nomadic families bake flat bread in hot sand.', options: ['True', 'False'], ans: 'True' },
            { q: 'Nadia thinks great cooking always requires expensive kitchen equipment.', options: ['True', 'False'], ans: 'False' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: '9-10 bo‘lim grammatikasi',
          category: 'Grammar · Review Units 9 & 10',
          title: '2. Review Units 9 & 10: Circle the correct option in each sentence.',
          hint: '9 va 10-bo‘limlardagi sanaladigan otlar, miqdor ravishlari, qiyosiy va orttirma darajalarni mustahkamlang.',
          items: [
            { before: 'There is not', options: ['much', 'many'], after: 'rice left in the packet.', ans: 'much', example: true },
            { before: 'Have we got', options: ['some', 'any'], after: 'fresh lemons for the fish?', ans: 'any' },
            { before: 'August is usually', options: ['hotter', 'hottest'], after: 'than May in Uzbekistan.', ans: 'hotter' },
            { before: 'This is', options: ['the more delicious', 'the most delicious'], after: 'soup on the whole menu.', ans: 'the most delicious' },
            { before: 'I only put', options: ['a little', 'a few'], after: 'mushrooms in the omelette.', ans: 'a few' },
            { before: 'Today the wind is', options: ['worse', 'badder'], after: 'than it was yesterday.', ans: 'worse' },
            { before: 'Could I have', options: ['a', 'an'], after: 'orange juice and some toast, please?', ans: 'an' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: '9-10 bo‘lim lug‘ati',
          category: 'Vocabulary · Review Units 9 & 10',
          title: '3. Review Units 9 & 10: Choose the correct answer.',
          hint: '9 va 10-bo‘limlarda o‘tilgan so‘zlar va iboralardan to‘g‘risini tanlang.',
          items: [
            { q: 'How do we say the fraction 3/4 in English?', options: ['three fourth', 'three quarters', 'three points four'], ans: 'three quarters' },
            { q: 'Which verb means to cook a cake inside an oven?', options: ['boil', 'fry', 'bake'], ans: 'bake' },
            { q: 'Which adjective goes naturally with "building" and "person"?', options: ['tall', 'deep', 'shallow'], ans: 'tall' },
            { q: 'What is the weather like when you cannot see far because of thick white mist?', options: ['dry', 'foggy', 'sunny'], ans: 'foggy' },
            { q: 'Which phrase do you use to ask a waiter to suggest a good dish?', options: ['What do you recommend?', 'Could we have the bill?', 'Still or sparkling?'], ans: 'What do you recommend?' },
            { q: 'Which geographical feature is a high area of rock next to the sea?', options: ['valley', 'cliff', 'lake'], ans: 'cliff' }
          ]
        }
      ]
    }
  ]
};
