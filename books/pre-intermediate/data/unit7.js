window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 7,
  title: 'Travel',
  subtitle: 'Transport, prediction (will, might), holidays, indefinite pronouns (something, anyone, etc.), -ed/-ing adjectives, checking into a hotel & short notes',
  lessons: [
    // ==================== 7.1 ====================
    {
      code: '7.1',
      title: 'On the move',
      pages: '46-47',
      desc: 'Vocabulary (transport) & Grammar (prediction: will, might)',
      ican: [
        'talk about transport.',
        'make predictions.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Gap qismlarini moslang',
          category: 'Vocabulary · transport',
          title: '1. Match the two halves of the sentences.',
          hint: 'Chap tarafdagi gap boshlanishini o‘ng tarafdagi mos davomi bilan bog‘lang.',
          left: [
            { n: 1, text: 'It\'s safer to cross the main', example: true },
            { n: 2, text: 'I can only use my bus' },
            { n: 3, text: 'Do you go to work by public' },
            { n: 4, text: 'We bought our tickets in' },
            { n: 5, text: 'I got caught in a huge traffic' }
          ],
          right: [
            { l: 'a', text: 'advance so they were less expensive.' },
            { l: 'b', text: 'jam on the way to work.' },
            { l: 'c', text: 'road at the lights.', example: true },
            { l: 'd', text: 'pass to travel in the city centre.' },
            { l: 'e', text: 'transport or by car?' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'e', 4: 'a', 5: 'b' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'So‘zlarni almashtiring',
          category: 'Vocabulary · transport',
          title: '2. Replace the words in [brackets] with the words in the box.',
          hint: 'Qavs ichidagi izohlar o‘rniga qutidagi bitta aniq transport so‘zini qo‘ying.',
          bank: [
            'convenient', 'crowded', 'fare', 'fuel',
            { text: 'greener', example: true },
            'pollution', 'reliable'
          ],
          items: [
            { before: 'Riding a bike is [better for the environment] than going by car. ->', example: 'greener', after: '' },
            { before: 'The [dirty air] in the city centre is quite bad this morning. ->', ans: 'pollution', after: '' },
            { before: 'The station was [full of people] because the train was late. ->', ans: 'crowded', after: '' },
            { before: 'What [petrol or diesel] does your car use? ->', ans: 'fuel', after: '' },
            { before: 'The bus service in my town isn\'t very [regular and efficient]. ->', ans: 'reliable', after: '' },
            { before: 'If you live near a station, the metro is very [easy and quick to use]. ->', ans: 'convenient', after: '' },
            { before: 'How much is the [money you pay to travel] from Paris to London by train? ->', ans: 'fare', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Moskva metrosi (3)',
          category: 'Vocabulary · transport',
          title: '3. Complete the article "Getting around in Moscow" with the words in the box.',
          hint: 'Maqoladagi bo‘sh o‘rinlarni transportga oid mos so‘z va iboralar bilan to‘ldiring.',
          figureImg: 'assets/p46_2.jpg',
          figureCaption: 'Oxford Navigate B1 · 46-bet · Moscow Metro',
          bank: [
            'convenient', 'crowded', 'fare', 'greener', 'main roads',
            'public transport', 'reliable', { text: 'traffic jams', example: true }
          ],
          items: [
            { before: 'Moscow is one of the worst cities in the world for driving and drivers sit for more than twenty days a year in', example: 'traffic jams', after: 'in the Russian capital.' },
            { before: 'The', ans: 'main roads', after: 'of the city centre are busiest during the early morning rush hour, which lasts from 8 a.m. to 11 a.m.,' },
            { before: 'so many residents leave their cars at home and use', ans: 'public transport', after: 'instead.' },
            { before: 'The Moscow metro is the most', ans: 'convenient', after: 'way to get around the city because it is quick, cheap and easy to use.' },
            { before: 'Metro entrances are marked with a large red letter \'M\' and the', ans: 'fare', after: 'is cheaper if you buy a ticket for ten or twenty rides.' },
            { before: 'Some of the stations are beautiful, such as Mayakovskaya Station, to the north of the green line. The trains are generally', ans: 'reliable', after: 'and passengers hardly ever have to wait for more than three minutes.' },
            { before: 'However, up to nine million people a day use the metro so it can get very', ans: 'crowded', after: 'when people are travelling to and from work.' },
            { before: 'There are also buses in Moscow, but the metro is much faster — and', ans: 'greener', after: '— than the bus.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'will qisqartmasi (4)',
          category: 'Grammar · prediction (will)',
          title: '4. Complete the conversations with the contraction of will (\'ll) + the verbs in the box.',
          hint: 'Qutidagi fe’llar oldiga \'ll (yoki will) qo‘shib suhbatlarni to‘ldiring.',
          tip: 'Verbs: <code>be</code> <code>have</code> <code>park</code> <code>pass</code> <code>rain</code> <code>win</code>',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Will you be home for dinner? — B: No, I', example: '\'ll be', after: 'late.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'My wife is taking her driving test today. — B: I\'m sure she', ans: ['\'ll pass', 'will pass'], after: '.', width: 115 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'We\'re going to a party tonight. — B: I know you', ans: ['\'ll have', 'will have'], after: 'a good time.', width: 115 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'What will we do if we can\'t find a parking space? — B: We', ans: ['\'ll park', 'will park'], after: 'in the car park.', width: 115 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Why have you got an umbrella? — B: Because I think it', ans: ['\'ll rain', 'will rain'], after: '.', width: 115 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Is your team good? — B: Yes, but I don\'t think they', ans: ['\'ll win', 'will win'], after: '.', width: 115 }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'will yoki might (6)',
          category: 'Grammar · prediction (will, might)',
          title: '6. Choose the correct option to complete the sentences.',
          hint: 'Aniqroq bashorat uchun \'ll/won\'t, ehtimol (noaniq) holatlar uchun might/might not tanlang.',
          items: [
            { before: 'I told him it\'s my birthday next week, but I know he', options: ['might', '\'ll'], after: 'forget.', ans: '\'ll', example: true },
            { before: 'Let\'s take a map. We', options: ['might', '\'ll'], after: 'get lost.', ans: 'might' },
            { before: 'I\'m not sure about that film. You', options: ['might not', 'won\'t'], after: 'like it.', ans: 'might not' },
            { before: 'The flight is too expensive. I probably', options: ['might not', 'won\'t'], after: 'have enough money.', ans: 'won\'t' },
            { before: 'We\'re not sure how we\'re getting home. We', options: ['might', '\'ll'], after: 'take a taxi.', ans: 'might' },
            { before: 'We invited my grandparents to the party, but I don\'t think they', options: ['might', '\'ll'], after: 'come.', ans: '\'ll' },
            { before: 'It\'s very late. We probably', options: ['might not', 'won\'t'], after: 'arrive on time.', ans: 'won\'t' },
            { before: 'I don\'t know what to do tonight. I', options: ['might not', 'won\'t'], after: 'go out.', ans: 'might not' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mars One loyihasi (7)',
          category: 'Grammar · prediction (will, might)',
          title: '7. Complete the text "Mars One" with will or might (positive or negative) and the verbs in brackets.',
          hint: 'Qavsdagi fe’lni matn mazmuniga ko‘ra will / will not (won\'t) yoki might / might not bilan yozing.',
          items: [
            { before: 'Mars One is an amazing project that is sending a group of people to live on the planet Mars. The first four astronauts', example: 'will leave', after: '(leave) Earth in April 2024 to start the 210-day journey to the Red Planet.' },
            { before: 'They', ans: ['will not see', 'won\'t see'], after: '(not see) their family and friends again because the trip is only one way.', width: 145 },
            { before: 'Everybody knows that the journey', ans: 'will be', after: '(be) dangerous', width: 110 },
            { before: 'and the astronauts', ans: 'might not arrive', after: '(not arrive) on Mars safely. Let\'s hope they are lucky and they land without any problems.', width: 165 },
            { before: 'Living on Mars will be very different from living on Earth because they', ans: 'will spend', after: '(spend) all of their time inside.', width: 130 },
            { before: 'They', ans: ['will not meet', 'won\'t meet'], after: '(not meet) any different people for the next two years,', width: 145 },
            { before: 'so it\'s possible they', ans: ['will feel', 'might feel'], after: '(feel) bored.', width: 125 },
            { before: 'However, a second group of astronauts', ans: 'will join', after: '(join) the first group in 2026 so they will have more people to talk to.', width: 120 },
            { before: 'Mars One is planning to make a reality show about the project, and the organizers are sure that everybody on Earth', ans: 'will watch', after: '(watch) the astronauts land on Mars.', width: 130 },
            { before: 'It', ans: ['will be', 'might be'], after: '(be) interesting to see what they think about their new home and their new lives.', width: 115 }
          ]
        }
      ]
    },

    // ==================== 7.2 ====================
    {
      code: '7.2',
      title: 'Getting away',
      pages: '48-49',
      desc: 'Vocabulary (holidays) & Grammar (something, anyone, everybody, nowhere, etc.)',
      ican: [
        'talk about holidays.',
        'use something, anyone, everybody, nowhere, etc.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ta’til so‘zlari (1)',
          category: 'Vocabulary · holidays',
          title: '1. Match definitions 1-8 to words in the box.',
          hint: 'Tepadagi ta’til so‘zlarini mos ta’riflar yoniga joylashtiring.',
          bank: [
            'accommodation', 'culture', { text: 'flight', example: true }, 'guidebook',
            'insurance', 'research', 'reviews', 'souvenir'
          ],
          items: [
            { before: 'a journey by air ->', example: 'flight', after: '' },
            { before: 'a place to live or stay ->', ans: 'accommodation', after: '' },
            { before: 'a thing that you buy to remind you of your holiday ->', ans: 'souvenir', after: '' },
            { before: 'an agreement with a company that will pay your costs if you have an accident, etc. ->', ans: 'insurance', after: '' },
            { before: 'pages full of information for tourists ->', ans: 'guidebook', after: '' },
            { before: 'the study of something to find out more information ->', ans: 'research', after: '' },
            { before: 'the customs and ideas of a country ->', ans: 'culture', after: '' },
            { before: 'opinions about hotels and restaurants, etc. ->', ans: 'reviews', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ta’til iboralari (2)',
          category: 'Vocabulary · holidays',
          title: '2. Complete the phrases with the correct verbs in the box. What can you do ...?',
          hint: 'Ta’til paytida bajariladigan ishlar uchun mos fe’llarni joylashtiring.',
          figureImg: 'assets/p48_2.jpg',
          figureCaption: 'Oxford Navigate B1 · 48-bet · Buying souvenirs on holiday',
          bank: [
            { text: 'buy', example: true }, 'experience', 'explore', 'get',
            'go', 'lie', 'read', 'try'
          ],
          items: [
            { before: 'in a shop the day before you go home? ->', example: 'buy', after: 'souvenirs' },
            { before: 'on a nice day in a hotel? ->', ans: 'lie', after: 'by the pool' },
            { before: 'in a bank before you travel? ->', ans: 'get', after: 'foreign currency' },
            { before: 'in a restaurant or at a street stall? ->', ans: 'try', after: 'the local food' },
            { before: 'in the airport or on the plane? ->', ans: 'read', after: 'a guidebook' },
            { before: 'in a very beautiful city? ->', ans: 'go', after: 'sightseeing' },
            { before: 'at a market or a festival? ->', ans: 'experience', after: 'the local culture' },
            { before: 'in a car you hire for a few days? ->', ans: 'explore', after: 'the area' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Onlayn ta’tillar (3)',
          category: 'Vocabulary · holiday verb phrases',
          title: '3. Complete the article "Online holidays" with the verb phrases.',
          hint: 'Fe’l birikmalarini onlayn sayohat rejalashtirish haqidagi maqolaga joylashtiring.',
          bank: [
            'apply for a visa',
            { text: 'book your flight', example: true },
            'buy travel insurance',
            'choose your accommodation',
            'hire a car',
            'read online reviews'
          ],
          items: [
            { before: 'Technology has changed the way we do everything, especially when it comes to organizing a summer holiday. Many airlines have websites where you can', example: 'book your flight', after: 'and these companies usually offer extra services, too.' },
            { before: 'If you are worried about losing your possessions, you can often', ans: 'buy travel insurance', after: 'from the company you fly with.' },
            { before: 'If the place you are staying in is far from the airport, you might want to', ans: 'hire a car', after: 'to get there.' },
            { before: 'When you have got your flight, you need to', ans: 'choose your accommodation', after: '.' },
            { before: 'The best way to do this is to', ans: 'read online reviews', after: 'for each of the hotels you are interested in. These will give you an idea of the location and quality of the hotel.' },
            { before: 'The internet will also tell you if you need anything special for your trip, like a visa. While it might not be possible to', ans: 'apply for a visa', after: 'online, there are websites that will tell you which documents you need and where to go to get one.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Gumon olmoshlari (5)',
          category: 'Grammar · something, anyone, everybody, nowhere, etc.',
          title: '5. Complete definitions 1-8 with something, anyone, everybody, nowhere, etc. for the words in bold.',
          hint: 'Ta’riflarga mos gumon olmoshini (somewhere, something, everywhere, everybody/everyone, nothing, anything, anybody/anyone, nobody/no one) yozing.',
          items: [
            { before: 'It\'s', example: 'somewhere', after: 'you go to relax in the summer. (pool)' },
            { before: 'It\'s how you feel when you\'ve learned', ans: 'something', after: 'quickly. (clever)', width: 135 },
            { before: 'It\'s a thing you use on public transport to go', ans: 'everywhere', after: 'more cheaply. (bus pass)', width: 135 },
            { before: 'It\'s an adjective for a seat where', ans: ['everybody', 'everyone'], after: 'wants to sit. (comfortable)', width: 135 },
            { before: 'It\'s a thing you use when', ans: 'nothing', after: 'is clean. (cloth)', width: 120 },
            { before: 'It\'s an adjective for a person who doesn\'t say', ans: 'anything', after: '. (quiet)', width: 125 },
            { before: 'It\'s how you feel when you haven\'t got', ans: ['anybody', 'anyone'], after: 'to talk to. (lonely)', width: 125 },
            { before: 'It\'s an adjective to describe a place where', ans: ['nobody', 'no one'], after: 'can move because there are too many people. (crowded)', width: 125 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Krakovga sayohat (6)',
          category: 'Grammar · something, anyone, everybody, nowhere, etc.',
          title: '6. Choose the correct options to complete the text about Krakow.',
          hint: 'Krakov shahri haqidagi matnda har bir gapga mos keladigan gumon olmoshini tanlang.',
          figureImg: 'assets/p49_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 49-bet · Krakow, Poland',
          items: [
            { before: 'If you\'re looking for', options: ['anywhere', 'everywhere', 'somewhere'], after: 'interesting to go for your next holiday, why not try Krakow in Poland?', ans: 'somewhere', example: true },
            { before: 'The city is more than 750 years old, and', options: ['anywhere', 'nowhere', 'somewhere'], after: 'in Poland is more historical.', ans: 'nowhere' },
            { before: 'The most famous attractions are the Wawel Castle and the beautiful Old Town, with its enormous market place. There isn\'t', options: ['anything', 'nothing', 'something'], after: 'more relaxing than sitting in the square, enjoying a cup of coffee.', ans: 'anything' },
            { before: 'Walking through the narrow streets of the city, you\'ll find', options: ['anything', 'everything', 'something'], after: 'old, strange or amazing around every corner.', ans: 'something' },
            { before: 'To see', options: ['anything', 'everything', 'nothing'], after: 'in the city you need to spend at least a week there, but you should choose your time to visit carefully.', ans: 'everything' },
            { before: '', options: ['Anybody', 'Everybody', 'Somebody'], after: 'goes to Krakow in the summer,', ans: 'Everybody' },
            { before: 'so from June to September, you might not find', options: ['anywhere', 'everywhere', 'somewhere'], after: 'to stay.', ans: 'anywhere' },
            { before: '', options: ['Anyone', 'No one', 'Someone'], after: 'who visits Krakow is disappointed with their holiday.', ans: 'No one' }
          ]
        }
      ]
    },

    // ==================== 7.3 ====================
    {
      code: '7.3',
      title: 'Vocabulary development',
      pages: '50',
      desc: 'Vocabulary development (-ed and -ing adjectives) & Unit 7 vocabulary review',
      ican: [
        'understand and use -ed and -ing adjectives.',
        'review transport and holiday vocabulary.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: '-ed yoki -ing (1)',
          category: 'Vocabulary · -ed and -ing adjectives',
          title: '1. Check the adjectives in sentences 1-8 and choose the correct -ed or -ing form.',
          hint: 'His-tuyg‘uni boshdan kechiruvchi inson uchun -ed, sababchi narsa/voqea uchun -ing sifatini tanlang.',
          items: [
            { before: 'Paris is one of my favourite cities. The Eiffel Tower is', options: ['amazed', 'amazing'], after: '.', ans: 'amazing', example: true },
            { before: 'I fell down the stairs. It was really', options: ['embarrassed', 'embarrassing'], after: '.', ans: 'embarrassing', example: true },
            { before: 'The film was really', options: ['disappointed', 'disappointing'], after: '. We didn\'t really enjoy it.', ans: 'disappointing' },
            { before: 'I\'m really', options: ['excited', 'exciting'], after: 'about my sister\'s news. She\'s getting engaged!', ans: 'excited' },
            { before: 'There was a terrible storm last night. I was really', options: ['frightened', 'frightening'], after: '.', ans: 'frightened' },
            { before: 'I heard some', options: ['surprised', 'surprising'], after: 'news. I didn\'t expect it.', ans: 'surprising' },
            { before: 'My neighbour called the police. He was', options: ['worried', 'worrying'], after: 'about his son.', ans: 'worried' },
            { before: 'You look very', options: ['relaxed', 'relaxing'], after: '. Have you been on holiday?', ans: 'relaxed' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Suhbatlarda -ed/-ing (2)',
          category: 'Vocabulary · -ed and -ing adjectives',
          title: '2. Complete the adjectives with -ed or -ing.',
          hint: 'Qavs ichidagi asosga -ed yoki -ing qo‘shib to‘liq sifatni yozing.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Why do you always go to the swimming pool? — B: Because I find it very', example: 'relaxing', after: '.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Why aren\'t you talking to your boyfriend? — B: Because I\'m (annoy...)', ans: 'annoyed', after: 'with him.', width: 120 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Why did your friends go to bed? — B: Because they were (tir...)', ans: 'tired', after: '.', width: 110 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Why are you watching that documentary again? — B: Because it\'s (fascinat...)', ans: 'fascinating', after: '.', width: 135 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Why did you run out of the room? — B: Because I was (embarrass...)', ans: 'embarrassed', after: '.', width: 145 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Why are you looking at me like that? — B: Because I\'m (amaz...)', ans: 'amazed', after: 'that you passed.', width: 115 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'Why won\'t your girlfriend watch the football? — B: Because she thinks it\'s (bor...)', ans: 'boring', after: '.', width: 110 }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'Why can\'t you do the homework? — B: Because I\'m (confus...)', ans: 'confused', after: '.', width: 120 }
              ]
            }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Transport birikmalari (3)',
          category: 'Vocabulary review · transport',
          title: '3. Complete the transport words in the table.',
          hint: 'Qutidagi so‘zlarni transport birikmalarini yakunlash uchun bo‘sh o‘rinlarga qo‘ying.',
          bank: [
            'advance', 'jams', 'pass', { text: 'road', example: true }, 'transport'
          ],
          items: [
            { before: 'Car: main', example: 'road', after: '' },
            { before: 'Car: traffic', ans: 'jams', after: '' },
            { before: 'Bus / Train: bus', ans: 'pass', after: '' },
            { before: 'Bus / Train: in', ans: 'advance', after: '' },
            { before: 'Bus / Train: public', ans: 'transport', after: '' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Fe’l iboralari (4)',
          category: 'Vocabulary review · holidays',
          title: '4. Match verbs 1-7 to words a-g to make verb phrases.',
          hint: 'Chapdagi fe’llarni o‘ngdagi mos so‘z birikmalari bilan bog‘lang.',
          left: [
            { n: 1, text: 'apply', example: true },
            { n: 2, text: 'buy' },
            { n: 3, text: 'choose' },
            { n: 4, text: 'explore' },
            { n: 5, text: 'go' },
            { n: 6, text: 'lie' },
            { n: 7, text: 'read' }
          ],
          right: [
            { l: 'a', text: 'the area' },
            { l: 'b', text: 'for a visa', example: true },
            { l: 'c', text: 'by the pool' },
            { l: 'd', text: 'your accommodation' },
            { l: 'e', text: 'online reviews' },
            { l: 'f', text: 'travel insurance' },
            { l: 'g', text: 'sightseeing' }
          ],
          key: { 1: 'b', 2: 'f', 3: 'd', 4: 'a', 5: 'g', 6: 'c', 7: 'e' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Sifatlarni to‘ldiring (5)',
          category: 'Vocabulary review · -ed and -ing adjectives',
          title: '5. Complete the -ed and -ing adjectives by adding the missing vowels (write the -ed form).',
          hint: 'Tushib qolgan unlilarni qo‘yib, har bir sifatning -ed (yoki -ing) shaklini to‘liq yozing.',
          items: [
            { before: '_m_zed / ing ->', example: 'amazed', after: '' },
            { before: 'b_red / ing ->', ans: ['bored', 'boring', 'bored / ing'], after: '', width: 130 },
            { before: 'd_s_pp__nted / ing ->', ans: ['disappointed', 'disappointing', 'disappointed / ing'], after: '', width: 150 },
            { before: '_xc_ted / ing ->', ans: ['excited', 'exciting', 'excited / ing'], after: '', width: 130 },
            { before: 'fr_ght_ned / ing ->', ans: ['frightened', 'frightening', 'frightened / ing'], after: '', width: 145 },
            { before: 's_rpr_sed / ing ->', ans: ['surprised', 'surprising', 'surprised / ing'], after: '', width: 140 },
            { before: 'w_rried / ying ->', ans: ['worried', 'worrying', 'worried / ying'], after: '', width: 135 },
            { before: '_nn_yed / ing ->', ans: ['annoyed', 'annoying', 'annoyed / ing'], after: '', width: 135 },
            { before: 'c_nf_sed / ing ->', ans: ['confused', 'confusing', 'confused / ing'], after: '', width: 135 },
            { before: '_mb_rrassed / ing ->', ans: ['embarrassed', 'embarrassing', 'embarrassed / ing'], after: '', width: 150 },
            { before: 'f_sc_nated / ing ->', ans: ['fascinated', 'fascinating', 'fascinated / ing'], after: '', width: 145 },
            { before: 'r_l_xed / ing ->', ans: ['relaxed', 'relaxing', 'relaxed / ing'], after: '', width: 130 }
          ]
        }
      ]
    },

    // ==================== 7.4 ====================
    {
      code: '7.4',
      title: 'Speaking and writing',
      pages: '51',
      desc: 'Speaking (checking into a hotel) & Writing (short notes and messages)',
      ican: [
        'understand and use -ed and -ing adjectives.',
        'check into a hotel.',
        'write short notes and messages.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Mehmonxona tartibi (1a)',
          category: 'Speaking · checking into a hotel',
          title: '1a. Put the conversation in the right order 1-11.',
          hint: 'Chap tarafdagi suhbat bosqichlarini (1-11) o‘ng tarafdagi mos qatorlar bilan bog‘lang.',
          figureImg: 'assets/p51_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 51-bet · Checking into a hotel',
          left: [
            { n: 1, text: 'Line 1 (Opening)', example: true },
            { n: 2, text: 'Line 2' },
            { n: 3, text: 'Line 3' },
            { n: 4, text: 'Line 4' },
            { n: 5, text: 'Line 5' },
            { n: 6, text: 'Line 6' },
            { n: 7, text: 'Line 7' },
            { n: 8, text: 'Line 8' },
            { n: 9, text: 'Line 9' },
            { n: 10, text: 'Line 10' },
            { n: 11, text: 'Line 11 (Closing)' }
          ],
          right: [
            { l: 'a', text: 'Thanks a lot.' },
            { l: 'b', text: 'You have to vacate your room by 10.30.' },
            { l: 'c', text: 'OK, Ms Genieva. So that\'s a single room just for one night.' },
            { l: 'd', text: 'Hi, I\'d like to check in, please.', example: true },
            { l: 'e', text: 'Right. Is there anywhere I can leave my luggage tomorrow?' },
            { l: 'f', text: 'Yeah, that\'s right.' },
            { l: 'g', text: 'Yes, my name\'s Tatiana Genieva.' },
            { l: 'h', text: 'Could you fill in the registration form, please?' },
            { l: 'i', text: 'Yes, of course. Do you have a reservation?' },
            { l: 'j', text: 'Yeah, sure. Just one question. What time is check-out?' },
            { l: 'k', text: 'Yes, you can leave it behind reception.' }
          ],
          key: { 1: 'd', 2: 'i', 3: 'g', 4: 'c', 5: 'f', 6: 'h', 7: 'j', 8: 'b', 9: 'e', 10: 'k', 11: 'a' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Ro‘yxatdan o‘tish (2)',
          category: 'Speaking · checking into a hotel',
          title: '2. Complete the conversation with the phrases in the box.',
          hint: 'Qutidagi mehmonxona iboralarini suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: 'Could we check in, please?', example: true },
            'I\'ll get someone to help you with your luggage.',
            'Is Wi-Fi available in the room?',
            'Is there a charge for it?',
            'What was the name again, please?'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Hi. {{ex:Could we check in, please?}}' },
            { speaker: 'B', side: 'b', text: 'Yes, of course. What\'s the name, please?' },
            { speaker: 'A', side: 'a', text: 'Anders. We have a reservation for four nights.' },
            { speaker: 'B', side: 'b', text: '{{2}}' },
            { speaker: 'A', side: 'a', text: 'Anders. That\'s A-N-D-E-R-S.' },
            { speaker: 'B', side: 'b', text: 'Right, Mr Anders. You\'re in Room 304. Here\'s your key card.' },
            { speaker: 'A', side: 'a', text: 'Thanks. Just a few questions. {{3}}' },
            { speaker: 'B', side: 'b', text: 'Yes, it is.' },
            { speaker: 'A', side: 'a', text: 'Right. {{4}}' },
            { speaker: 'B', side: 'b', text: 'No, it\'s free of charge to all our guests.' },
            { speaker: 'A', side: 'a', text: 'Thanks. Can you tell me where the lift is?' },
            { speaker: 'B', side: 'b', text: 'Yes, it\'s through those doors. {{5}}' },
            { speaker: 'A', side: 'a', text: 'Thank you.' }
          ],
          key: {
            '2': 'What was the name again, please?',
            '3': 'Is Wi-Fi available in the room?',
            '4': 'Is there a charge for it?',
            '5': 'I\'ll get someone to help you with your luggage.'
          }
        },
        {
          type: 'word_order',
          shortTitle: 'Qisqa xabarlar (3)',
          category: 'Writing · short notes and messages',
          title: '3. Put the words in the correct order to make short notes or messages.',
          hint: 'Qisqa eslatma va xabarlarni to‘g‘ri so‘z tartibida joylashtiring.',
          items: [
            { words: ['text', 'your', 'for', 'Thanks', 'feeling', 'Am', 'better', 'much'], example: 'Thanks for your text. Am feeling much better.' },
            { words: ['work', 'Just', 'left', 'pizzas', 'me', 'Want', 'to get', 'some', 'dinner', 'for'], ans: 'Just left work. Want me to get some pizzas for dinner?' },
            { words: ['traffic jam', 'in', 'Stuck', 'a', 'meeting', 'Will', 'late', 'be', 'for'], ans: 'Stuck in a traffic jam. Will be late for meeting.' },
            { words: ['order', 'out', 'Lift', 'of', 'stairs', 'Use'], ans: 'Lift out of order. Use stairs.' },
            { words: ['you', 'See', 'airport', 'at', 'Fri', 'on', '6.30', 'lands', 'at', 'Plane'], ans: 'See you at airport on Fri. Plane lands at 6.30.' },
            { words: ['client', 'Am', 'with', 'call', 'back', 'Will', 'mins', 'in', '15'], ans: 'Am with client. Will call back in 15 mins.' }
          ]
        }
      ]
    }
  ]
};
