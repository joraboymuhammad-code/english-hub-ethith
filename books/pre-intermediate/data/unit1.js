window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 1,
  title: 'Time',
  subtitle: 'Daily life, question forms, free-time activities, present simple & adverbs of frequency, nouns/verbs with the same form & weather',
  lessons: [
    // ==================== 1.1 ====================
    {
      code: '1.1',
      title: 'Making time',
      pages: '4-5',
      desc: 'Vocabulary (daily life) & Grammar (question forms)',
      ican: [
        'talk about daily routines and everyday lifestyle habits.',
        'ask accurate questions in the present and past simple using auxiliaries and question words.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Kundalik ishlar',
          category: 'Vocabulary · daily life',
          title: '1. Match verbs 1-8 to phrases a-h to make daily life expressions.',
          hint: 'Har bir fe‘lni unga mos keladigan kundalik faoliyat iborasi bilan bog‘lang.',
          left: [
            { n: 1, text: 'spend', example: true },
            { n: 2, text: 'have' },
            { n: 3, text: 'do' },
            { n: 4, text: 'make' },
            { n: 5, text: 'chat' },
            { n: 6, text: 'stay' },
            { n: 7, text: 'go out' },
            { n: 8, text: 'check' }
          ],
          right: [
            { l: 'a', text: 'in on a Friday evening' },
            { l: 'b', text: 'with friends online' },
            { l: 'c', text: 'time with relatives', example: true },
            { l: 'd', text: 'a to-do list for the week' },
            { l: 'e', text: 'for a meal at a restaurant' },
            { l: 'f', text: 'your emails before breakfast' },
            { l: 'g', text: 'a lie-in on Sunday morning' },
            { l: 'h', text: 'some exercise after work' }
          ],
          key: { 1: 'c', 2: 'g', 3: 'h', 4: 'd', 5: 'b', 6: 'a', 7: 'e', 8: 'f' }
        },
        {
          type: 'word_order',
          shortTitle: 'Savol tartibi',
          category: 'Grammar · question forms',
          title: '2. Put the words in the correct order to make questions.',
          hint: 'So‘roq so‘zi + yordamchi fe‘l + ega + asosiy fe‘l tartibiga e‘tibor bering.',
          items: [
            { words: ['do', 'time', 'get', 'What', 'up', 'you'], example: 'What time do you get up?' },
            { words: ['spend', 'you', 'How', 'do', 'weekends', 'your'], ans: 'How do you spend your weekends?' },
            { words: ['have', 'yesterday', 'Did', 'a', 'lunch', 'you', 'good'], ans: 'Did you have a good lunch yesterday?' },
            { words: ['often', 'does', 'How', 'exercise', 'brother', 'your', 'do'], ans: 'How often does your brother do exercise?' },
            { words: ['you', 'Are', 'doing', 'anything', 'tonight', 'special'], ans: 'Are you doing anything special tonight?' },
            { words: ['live', 'with', 'you', 'Who', 'do'], ans: 'Who do you live with?' },
            { words: ['last', 'Where', 'go', 'you', 'did', 'summer'], ans: 'Where did you go last summer?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Savol tuzish',
          category: 'Grammar · auxiliary verbs in questions',
          title: '3. Complete the mini conversations with one word in each gap.',
          hint: 'Savollarni mos yordamchi fe‘l (do, does, did, are, is) yoki so‘roq so‘zi bilan to‘ldiring.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'How much time', example: 'do', after: 'you spend commuting?' },
                { speaker: 'B', before: 'About forty minutes', ans: ['each', 'every', 'a'], after: 'morning.', width: 80 }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: '', ans: ['Did'], after: 'you have an early night yesterday?', width: 75 },
                { speaker: 'B', before: 'No, I', ans: ["didn't", 'did not'], after: '. I stayed up until midnight.', width: 85 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'What', ans: ['does'], after: 'your sister do in the evenings?', width: 80 },
                { speaker: 'B', before: 'She usually', ans: ['goes'], after: 'to a dance class.', width: 80 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: '', ans: ['Are'], after: 'you good at managing your time?', width: 75 },
                { speaker: 'B', before: 'Yes, I', ans: ['am'], after: '. I always write a to-do list.', width: 75 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: '', ans: ['Who'], after: 'cooks dinner in your house?', width: 75 },
                { speaker: 'B', before: 'My husband', ans: ['does'], after: '. He loves cooking.', width: 80 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Where', ans: ['did'], after: 'they go out for a meal last night?', width: 75 },
                { speaker: 'B', before: 'They', ans: ['went'], after: 'to a small Italian place near the station.', width: 85 }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri savol',
          category: 'Grammar · question forms in context',
          title: '4. Circle the correct option in each question.',
          hint: 'Zamon va egaga qarab savol shaklini to‘g‘ri tanlang.',
          items: [
            { before: 'How many hours a night', options: ['do you sleep', 'are you sleep'], after: 'during the week?', ans: 'do you sleep', example: true },
            { before: 'Why', options: ['did you arrived', 'did you arrive'], after: 'late for the meeting this morning?', ans: 'did you arrive' },
            { before: '', options: ['Does your boss', 'Is your boss'], after: 'often work on Saturdays?', ans: 'Does your boss' },
            { before: 'Who', options: ['did call', 'called'], after: 'you while you were on the train?', ans: 'called' },
            { before: 'What kind of music', options: ['you listen to', 'do you listen to'], after: 'when you study?', ans: 'do you listen to' },
            { before: '', options: ['Were you', 'Did you'], after: 'tired after the long flight?', ans: 'Were you' },
            { before: 'Which bus', options: ['takes', 'does take'], after: 'you directly to the city centre?', ans: 'takes' }
          ]
        }
      ]
    },

    // ==================== 1.2 ====================
    {
      code: '1.2',
      title: 'Modern life',
      pages: '6-7',
      desc: 'Vocabulary (free-time activities) & Grammar (present simple and adverbs of frequency)',
      ican: [
        'use play, go and do accurately with free-time activities.',
        'describe habits using the present simple and adverbs of frequency in the right position.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Bo‘sh vaqt fe‘llari',
          category: 'Vocabulary · play, go and do',
          title: '1. Put each free-time activity into the correct verb group.',
          hint: 'Sport va hordiq turlarini play, go yoki do guruhiga to‘g‘ri ajrating.',
          buckets: ['play', 'go', 'do'],
          words: [
            { word: 'computer games', bucket: 0, example: true },
            { word: 'cycling', bucket: 1 },
            { word: 'aerobics', bucket: 2 },
            { word: 'board games', bucket: 0 },
            { word: 'clubbing', bucket: 1 },
            { word: 'yoga', bucket: 2 },
            { word: 'tennis', bucket: 0 },
            { word: 'for a walk', bucket: 1 },
            { word: 'puzzles', bucket: 2 },
            { word: 'swimming', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Zamonaviy hayot',
          category: 'Vocabulary · free-time activities',
          title: '2. Complete the sentences with the words in the box.',
          hint: 'Bo‘sh vaqt va zamonaviy hayot haqidagi gaplarni so‘zlar qutisidan to‘ldiring.',
          bank: [
            { text: 'social', example: true },
            'screen', 'hobby', 'outdoors', 'membership', 'relax', 'active'
          ],
          items: [
            { before: 'Many teenagers spend two hours a day on', example: 'social', after: 'media.' },
            { before: 'Doctors advise us to limit our', after: 'time before going to sleep.', ans: 'screen' },
            { before: 'Layla took up pottery as a creative', after: 'last autumn.', ans: 'hobby' },
            { before: 'Because I work in an office all week, I love spending Sunday', after: 'in the hills.', ans: 'outdoors' },
            { before: 'I cancelled my gym', after: 'because I prefer running in the park.', ans: 'membership' },
            { before: 'Listening to classical guitar helps me', after: 'after a stressful day.', ans: 'relax' },
            { before: 'My grandfather is 78, but he stays very', after: 'by swimming three times a week.', ans: 'active' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Chastota ravishlari',
          category: 'Grammar · present simple & adverbs of frequency',
          title: '3. Choose the correct sentence in each item.',
          hint: 'Chastota ravishlari asosiy fe‘ldan oldin, to be fe‘lidan keyin kelishini unutmang.',
          items: [
            { stem: 'Which sentence has the correct word order?', options: ['I always check my messages at 7 a.m.', 'I check always my messages at 7 a.m.', 'Always I check my messages at 7 a.m.'], ans: 'a', example: true },
            { stem: 'My colleagues ___ late for Monday meetings.', options: ['never are', 'are never', 'do never be'], ans: 'b' },
            { stem: 'We ___ go to the cinema on weeknights.', options: ['hardly ever', 'ever hardly', 'hardly never'], ans: 'a' },
            { stem: 'Samira visits her grandparents ___.', options: ['every two week', 'twice a month', 'two times in month'], ans: 'b' },
            { stem: 'He ___ his laptop when he goes on holiday.', options: ["doesn't usually take", "usually doesn't takes", "isn't usually take"], ans: 'a' },
            { stem: 'How often ___ you go cycling in the park?', options: ['are', 'does', 'do'], ans: 'c' },
            { stem: 'The local library ___ open on Sunday afternoons.', options: ['seldom is', 'is rarely', 'rarely does'], ans: 'b' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni toping',
          category: 'Grammar · present simple & frequency errors',
          title: '4. Cross out the INCORRECT word in each sentence.',
          hint: 'Har bir gapda grammatik jihatdan xato bo‘lgan so‘z ustiga bosing.',
          items: [
            { before: 'She', pair: ['always', 'often', 'every'], after: 'goes jogging before work.', wrongIdx: 2, example: true },
            { before: 'My flatmate', pair: ["doesn't", "don't", 'never'], after: 'watch much television.', wrongIdx: 1 },
            { before: 'We go to a yoga class', pair: ['once', 'twice', 'every'], after: 'a week.', wrongIdx: 2 },
            { before: 'Are you', pair: ['usually', 'often', 'never'], after: 'free on Thursday evenings? (positive frequency)', wrongIdx: 2 },
            { before: 'Tom', pair: ['plays', 'does', 'goes'], after: 'chess with his uncle on Sundays.', wrongIdx: 2 },
            { before: 'They are', pair: ['nearly', 'almost', 'hardly'], after: 'always on time for class.', wrongIdx: 2 }
          ]
        }
      ]
    },

    // ==================== 1.3 ====================
    {
      code: '1.3',
      title: 'Vocabulary development',
      pages: '8',
      desc: 'Vocabulary development (nouns and verbs with the same form)',
      ican: [
        'recognize words that can function as both nouns and verbs without changing form.',
        'use context clues to identify whether a word is a noun or a verb.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ot yoki fe‘l',
          category: 'Vocabulary · nouns and verbs with the same form',
          title: '1. Classify each phrase according to whether the key word is used as a noun or a verb.',
          hint: 'Iboradagi asosiy so‘z (dream, text, plan, photograph, experience) ot yoki fe‘l vazifasida kelganini aniqlang.',
          buckets: ['Used as a Noun (Ot)', 'Used as a Verb (Fe‘l)'],
          words: [
            { word: 'have a strange dream', bucket: 0, example: true },
            { word: 'dream about travelling', bucket: 1 },
            { word: 'send a short text', bucket: 0 },
            { word: 'text your colleague', bucket: 1 },
            { word: 'make a careful plan', bucket: 0 },
            { word: 'plan a weekend trip', bucket: 1 },
            { word: 'take a clear photograph', bucket: 0 },
            { word: 'photograph rare birds', bucket: 1 },
            { word: 'an unforgettable experience', bucket: 0 },
            { word: 'experience a new culture', bucket: 1 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'So‘z turkumi',
          category: 'Vocabulary · identifying nouns and verbs',
          title: '2. Decide whether the word in CAPITALS is a noun or a verb.',
          hint: 'Katta harflar bilan yozilgan so‘z gapda ot (noun) yoki fe‘l (verb) ekanligini belgilang.',
          options: ['noun', 'verb'],
          items: [
            { before: 'I usually EMAIL my tutor when I have a question. ->', after: '', example: 'verb' },
            { before: 'Did you receive my EMAIL about the schedule? ->', after: '', ans: 'noun' },
            { before: 'We always PLAN our budget at the start of the month. ->', after: '', ans: 'verb' },
            { before: 'Living abroad was a brilliant EXPERIENCE for me. ->', after: '', ans: 'noun' },
            { before: 'Please TEXT me as soon as your train arrives. ->', after: '', ans: 'verb' },
            { before: 'She broke her own swimming RECORD last week. ->', after: '', ans: 'noun' },
            { before: 'They PROMISE to finish the report before Friday. ->', after: '', ans: 'verb' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Bir xil shaklli so‘zlar',
          category: 'Vocabulary · nouns and verbs in context',
          title: '3. Complete the sentences with words from the box.',
          hint: 'Har bir gap mazmuniga mos keladigan ot/fe‘l so‘zni qutidan tanlang.',
          bank: [
            { text: 'dream', example: true },
            'photograph', 'text', 'experience', 'plan', 'promise', 'email'
          ],
          items: [
            { before: 'Last night I had a very realistic', example: 'dream', after: 'about flying over mountains.' },
            { before: 'Could you', after: 'me the address of the restaurant?', ans: 'text' },
            { before: 'My cousin wants to', after: 'street life in Istanbul for his portfolio.', ans: 'photograph' },
            { before: 'Do you have any previous', after: 'of working in customer service?', ans: 'experience' },
            { before: 'Let’s', after: 'our route carefully before we leave.', ans: 'plan' },
            { before: 'He kept his', after: 'and helped me move house on Saturday.', ans: 'promise' },
            { before: 'I will', after: 'you the attached PDF after lunch.', ans: 'email' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ikki xil vazifa',
          category: 'Vocabulary · using the same word as noun and verb',
          title: '4. Complete each pair of sentences with ONE word that works as both a noun and a verb.',
          hint: 'Har bir juftlikdagi ikkala bo‘sh joyga bitta umumiy so‘z yozing (dream, text, plan, email, experience, photograph).',
          items: [
            {
              blanks: [
                { before: 'I had a vivid', example: 'dream', after: 'last night. / I often' },
                { before: '', example: 'dream', after: 'about living near the sea.' }
              ]
            },
            {
              blanks: [
                { before: 'Did you get my', ans: ['text'], after: '? / I will', width: 85 },
                { before: '', ans: ['text'], after: 'you when I leave the office.', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'That sounds like a great', ans: ['plan'], after: '! / Let’s', width: 85 },
                { before: '', ans: ['plan'], after: 'the whole trip tonight.', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'She sent a polite', ans: ['email'], after: 'to the manager. / Please', width: 90 },
                { before: '', ans: ['email'], after: 'me the updated file.', width: 90 }
              ]
            },
            {
              blanks: [
                { before: 'There is an old', ans: ['photograph'], after: 'on the wall. / Tourists love to', width: 115 },
                { before: '', ans: ['photograph'], after: 'this historic bridge.', width: 115 }
              ]
            },
            {
              blanks: [
                { before: 'Volunteering was a valuable', ans: ['experience'], after: '. / Travellers can', width: 115 },
                { before: '', ans: ['experience'], after: 'local traditions first-hand.', width: 115 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 1.4 ====================
    {
      code: '1.4',
      title: 'Speaking and writing',
      pages: '9',
      desc: 'Speaking (talking about the weather) & Writing (a web post about your country)',
      ican: [
        'describe different weather conditions and react naturally in small talk.',
        'write and understand a short web post giving seasonal advice about a country.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Ob-havo so‘zlari',
          category: 'Vocabulary · weather expressions',
          title: '1. Match weather words 1-7 to their meanings a-g.',
          hint: 'Ob-havo sifatlarini ularning aniq ta‘rifi bilan moslang.',
          left: [
            { n: 1, text: 'freezing', example: true },
            { n: 2, text: 'humid' },
            { n: 3, text: 'mild' },
            { n: 4, text: 'pouring' },
            { n: 5, text: 'pleasant' },
            { n: 6, text: 'boiling' },
            { n: 7, text: 'breezy' }
          ],
          right: [
            { l: 'a', text: 'raining very heavily' },
            { l: 'b', text: 'warm and comfortable, not too hot or cold' },
            { l: 'c', text: 'extremely cold, below zero', example: true },
            { l: 'd', text: 'hot and wet in the air, making you feel sticky' },
            { l: 'e', text: 'with a light, fresh wind' },
            { l: 'f', text: 'not as cold as usual for winter' },
            { l: 'g', text: 'extremely hot' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'f', 4: 'a', 5: 'b', 6: 'g', 7: 'e' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Ob-havo suhbati',
          category: 'Speaking · talking about the weather',
          title: '2. Complete the conversation between two colleagues talking about the weather.',
          hint: 'Ob-havo haqidagi suhbatni so‘zlar qutisidan mos so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'weather', example: true },
            'pouring', 'forecast', 'clear', 'freezing', 'humid', 'umbrella', 'mild'
          ],
          lines: [
            { speaker: 'Claire', side: 'a', text: 'Morning, Karim! What horrible {{ex:weather}} today!' },
            { speaker: 'Karim', side: 'b', text: 'I know! It was {{2}} with rain when I walked to the bus stop.' },
            { speaker: 'Claire', side: 'a', text: 'At least you remembered your {{3}}. I left mine at home!' },
            { speaker: 'Karim', side: 'b', text: 'Did you check the {{4}} for the afternoon?' },
            { speaker: 'Claire', side: 'a', text: 'Yes, it said the sky should {{5}} up around two o’clock.' },
            { speaker: 'Karim', side: 'b', text: 'That’s good news. It feels quite {{6}} for November, though — not cold at all.' },
            { speaker: 'Claire', side: 'a', text: 'True! Last November it was absolutely {{7}} and there was ice on the roads.' },
            { speaker: 'Karim', side: 'b', text: 'I still prefer cool autumn days to August when it gets so hot and {{8}}.' }
          ],
          key: {
            2: 'pouring',
            3: 'umbrella',
            4: 'forecast',
            5: 'clear',
            6: 'mild',
            7: 'freezing',
            8: 'humid'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Veb-post yozish',
          category: 'Writing · a web post about your country',
          title: '3. Complete the travel web post about visiting Portugal.',
          hint: 'Sayohat haqidagi veb-postni bo‘sh joylarga mos so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'season', example: true },
            'temperatures', 'pack', 'coast', 'crowded', 'sunshine', 'autumn'
          ],
          items: [
            { before: 'Many travellers ask me which', example: 'season', after: 'is best for visiting Portugal.' },
            { before: 'In July and August, daytime', after: 'in the south often reach 35 degrees.', ans: 'temperatures' },
            { before: 'The beaches along the Atlantic', after: 'are beautiful, but the water stays cool.', ans: 'coast' },
            { before: 'August is also the most', after: 'month, so hotels cost much more.', ans: 'crowded' },
            { before: 'In my opinion, late spring and early', after: 'are the ideal times to visit.', ans: 'autumn' },
            { before: 'In May and September you still get plenty of warm', after: 'for sightseeing.', ans: 'sunshine' },
            { before: 'However, always', after: 'a light jacket because evenings can be breezy.', ans: 'pack' }
          ]
        },
        {
          type: 'reading_qa',
          shortTitle: 'Mamlakat haqida',
          category: 'Reading · a web post about South Korea',
          title: '4. Read the web post about South Korea’s seasons and answer the questions.',
          hint: 'Veb-postni o‘qing, True/False belgilang va oxirgi savollarga qisqa javob yozing.',
          passageTitle: 'When Should You Visit South Korea?',
          passage: [
            'South Korea has four very distinct seasons, and each one gives visitors a completely different experience. Spring, from April to early June, is probably the most popular time to visit. Temperatures are mild, usually between 15 and 22 degrees, and parks across Seoul and Gyeongju turn pink with cherry blossoms. Because the weather is dry and pleasant, it is great for walking tours and hiking.',
            'Summer begins in late June and brings the monsoon season, when heavy rain falls almost every day for several weeks. After the rain stops in late July, August becomes extremely hot and humid, with temperatures regularly rising above 32 degrees. Many locals head to the east coast beaches or cool mountain valleys to escape the city heat.',
            'Autumn, from September to November, is my personal favourite. The sky is bright blue, the humidity disappears, and mountain forests turn brilliant shades of red and gold. Winter, from December to February, is dry, sunny and freezing, with temperatures often dropping below zero. It is a fantastic season for skiing in the north-eastern mountains, as long as you bring a heavy coat.'
          ],
          items: [
            { q: 'Spring in South Korea is usually wet and cold.', options: ['True', 'False'], ans: 'False', example: true },
            { q: 'Cherry blossoms appear in parks during spring.', options: ['True', 'False'], ans: 'True' },
            { q: 'The monsoon season brings heavy rain in late June and July.', options: ['True', 'False'], ans: 'True' },
            { q: 'August is cool and comfortable in the cities.', options: ['True', 'False'], ans: 'False' },
            { q: 'The writer’s favourite season in South Korea is autumn.', options: ['True', 'False'], ans: 'True' },
            { q: 'What outdoor sport is popular in the north-eastern mountains in winter?', input: true, ans: ['skiing'] },
            { q: 'Which two colours do mountain forests turn in autumn? (e.g. X and Y)', input: true, ans: ['red and gold', 'gold and red'] }
          ]
        }
      ]
    }
  ]
};
