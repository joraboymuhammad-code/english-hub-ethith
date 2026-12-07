window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 7,
  title: 'Health and fitness',
  subtitle: 'Healthy lifestyle, past simple irregular verbs, sports & workouts, past simple negative, easily confused words & expressing opinions',
  lessons: [
    // ==================== 7.1 ====================
    {
      code: '7.1',
      title: 'Staying healthy',
      pages: '46-47',
      desc: 'Vocabulary (a healthy lifestyle) & Grammar (past simple irregular verbs)',
      ican: ['talk about healthy lifestyle habits.', 'use irregular verbs in the past simple.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Sog‘lom hayot',
          category: 'Vocabulary · a healthy lifestyle',
          title: '1. Complete the healthy lifestyle advice with the words in the box.',
          hint: 'Sog‘lom turmush tarziga oid so‘zlarni mos bo‘sh joylarga tortib qo‘ying.',
          bank: [
            { text: 'exercise', example: true }, 'water', 'sleep', 'stress',
            'vegetables', 'fit', 'sugar'
          ],
          items: [
            { before: 'Try to do at least thirty minutes of', example: 'exercise', after: 'every day.' },
            { before: 'Drink plenty of', ans: 'water', after: 'especially when the weather is hot.' },
            { before: 'Most adults need seven to eight hours of', ans: 'sleep', after: 'each night.' },
            { before: 'Walking in a quiet park is a great way to reduce', ans: 'stress', after: 'after work.' },
            { before: 'Eat fresh fruit and', ans: 'vegetables', after: 'with every main meal.' },
            { before: 'Cycling to the office helps you keep', ans: 'fit', after: 'and save money.' },
            { before: 'Doctors recommend cutting down on', ans: 'sugar', after: 'and fizzy drinks.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Noto‘g‘ri fe’llar',
          category: 'Grammar · past simple irregular verbs',
          title: '2. Complete the sentences with the irregular past simple form of the verb in (brackets).',
          hint: 'Qavs ichidagi noto‘g‘ri fe’llarning 2-shaklini (V2: went, ate, drank, slept...) yozing.',
          items: [
            { before: 'Yesterday I', example: 'went', after: '(go) for a long walk before breakfast.' },
            { before: 'She', ans: 'ate', after: '(eat) a bowl of oats and berries this morning.' },
            { before: 'We', ans: 'drank', after: '(drink) two litres of water during the hike.' },
            { before: 'He', ans: 'slept', after: '(sleep) for nine hours and woke up full of energy.' },
            { before: 'After one month of swimming, I', ans: 'felt', after: '(feel) much stronger.' },
            { before: 'Marco', ans: 'ran', after: '(run) five kilometres in the park last Sunday.' },
            { before: 'They', ans: 'bought', after: '(buy) fresh spinach and apples at the farmers\' market.' },
            { before: 'Nora', ans: 'made', after: '(make) a healthy green smoothie for lunch.' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'To‘g‘ri / Noto‘g‘ri',
          category: 'Grammar · regular vs irregular past verbs',
          title: '3. Sort the verbs into Regular past (-ed) and Irregular past.',
          hint: 'Fe’llarni to‘g‘ri (-ed qo‘shiladigan) va noto‘g‘ri (shakli o‘zgaradigan) guruhlarga ajrating.',
          buckets: ['Regular past (-ed)', 'Irregular past'],
          words: [
            { word: 'walk', bucket: 0, example: true },
            { word: 'cycle', bucket: 0 },
            { word: 'cook', bucket: 0 },
            { word: 'stretch', bucket: 0 },
            { word: 'swim', bucket: 1 },
            { word: 'drink', bucket: 1 },
            { word: 'sleep', bucket: 1 },
            { word: 'take', bucket: 1 },
            { word: 'eat', bucket: 1 },
            { word: 'give', bucket: 1 },
            { word: 'relax', bucket: 0 },
            { word: 'have', bucket: 1 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: '30 kunlik reja',
          category: 'Grammar · past simple irregular verbs in context',
          title: '4. Complete Hana\'s health blog with the past simple form of the verbs in (brackets).',
          hint: 'Blogdagi qavs ichidagi fe’llarning o‘tgan zamon (Past Simple) shaklini yozing.',
          lines: [
            { speaker: 'Hana (Week 1)', side: 'a', text: "Last month I decided to change my habits. On Day 1, I {{ex:got}} (get) up at 6.30 a.m. and {{1}} (go) to the swimming pool." },
            { speaker: 'Hana (Week 2)', side: 'b', text: "I {{2}} (have) fruit instead of biscuits at work, and I {{3}} (drink) herbal tea instead of sweet coffee." },
            { speaker: 'Hana (Week 3)', side: 'a', text: "On Saturday I {{4}} (meet) my friend Leo in the park and we {{5}} (run) together for thirty minutes." },
            { speaker: 'Hana (Week 4)', side: 'b', text: "At the end of the month, I {{6}} (feel) fantastic and I {{7}} (sleep) better than ever before!" }
          ],
          key: {
            '1': 'went',
            '2': 'had',
            '3': 'drank',
            '4': 'met',
            '5': 'ran',
            '6': 'felt',
            '7': 'slept'
          }
        }
      ]
    },

    // ==================== 7.2 ====================
    {
      code: '7.2',
      title: 'Sports and workouts',
      pages: '48-49',
      desc: 'Vocabulary (sports and fitness) & Grammar (past simple negative)',
      ican: ['use play, go and do with sports and fitness activities.', 'make negative sentences in the past simple.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Play / Go / Do',
          category: 'Vocabulary · sports collocations',
          title: '1. Sort the sports and activities under play, go or do.',
          hint: 'Jamoaviy/to‘pli o‘yinlar bilan PLAY, -ing bilan tugaydigan mashg‘ulotlar bilan GO, yakka mashqlar bilan DO ishlatiladi.',
          buckets: ['play', 'go', 'do'],
          words: [
            { word: 'football', bucket: 0, example: true },
            { word: 'tennis', bucket: 0 },
            { word: 'basketball', bucket: 0 },
            { word: 'volleyball', bucket: 0 },
            { word: 'swimming', bucket: 1 },
            { word: 'cycling', bucket: 1 },
            { word: 'running', bucket: 1 },
            { word: 'skiing', bucket: 1 },
            { word: 'yoga', bucket: 2 },
            { word: 'judo', bucket: 2 },
            { word: 'aerobics', bucket: 2 },
            { word: 'gymnastics', bucket: 2 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Inkor gaplar',
          category: 'Grammar · past simple negative',
          title: '2. Complete the negative past simple sentences using the verb in (brackets).',
          hint: 'Past Simple inkor shaklida didn\'t + fe’lning 1-shakli (didn\'t go, didn\'t play) ishlatiladi.',
          items: [
            { before: 'I was tired on Friday, so I', example: "didn't go", after: '(not go) to the gym.' },
            { before: 'They', ans: ["didn't play", 'did not play'], after: '(not play) tennis because of the heavy rain.' },
            { before: 'Omar', ans: ["didn't win", 'did not win'], after: '(not win) the race, but he beat his personal record.' },
            { before: 'We', ans: ["didn't have", 'did not have'], after: '(not have) time to warm up before the match.' },
            { before: 'Clara', ans: ["didn't enjoy", 'did not enjoy'], after: '(not enjoy) lifting weights, so she tried yoga instead.' },
            { before: 'You', ans: ["didn't bring", 'did not bring'], after: '(not bring) your running shoes to the club.' },
            { before: 'He', ans: ["didn't finish", 'did not finish'], after: '(not finish) the marathon because he hurt his knee.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri shaklni toping',
          category: 'Grammar · past simple negative & be',
          title: '3. Circle the correct negative verb form in each sentence.',
          hint: 'didn\'t dan keyin asosiy fe’l oddiy shaklda keladi (didn\'t go). be fe’lining inkori esa wasn\'t / weren\'t.',
          items: [
            { before: 'She', options: ["didn't went", "didn't go"], after: 'cycling yesterday morning.', ans: "didn't go", example: true },
            { before: 'The fitness class', options: ["wasn't", "didn't be"], after: 'very crowded today.', ans: "wasn't" },
            { before: 'We', options: ["didn't do", "didn't did"], after: 'any stretching after the workout.', ans: "didn't do" },
            { before: 'My knees', options: ["weren't", "didn't"], after: 'sore after the 10k run.', ans: "weren't" },
            { before: 'David', options: ["didn't ate", "didn't eat"], after: 'fast food during his training.', ans: "didn't eat" },
            { before: 'I', options: ["didn't buy", "didn't bought"], after: 'a gym membership this year.', ans: "didn't buy" },
            { before: 'They', options: ["didn't saw", "didn't see"], after: 'the coach at the sports centre.', ans: "didn't see" }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni o‘chiring',
          category: 'Grammar & Vocabulary · sports and past negative',
          title: '4. Tap the INCORRECT word in each sentence to cross it out.',
          hint: 'Har bir gapdagi grammatik yoki lug‘aviy xato so‘zni bosib o‘chiring.',
          items: [
            { before: 'I usually', pair: ['do', 'play'], after: 'yoga on Tuesday mornings.', wrongIdx: 1, example: true },
            { before: 'We didn\'t', pair: ['swam', 'swim'], after: 'in the sea because it was too cold.', wrongIdx: 0 },
            { before: 'My brother loves to', pair: ['go', 'play'], after: 'running along the river.', wrongIdx: 1 },
            { before: 'She', pair: ["wasn't", "didn't"], after: 'ready for the half marathon.', wrongIdx: 1 },
            { before: 'They didn\'t', pair: ['had', 'have'], after: 'a football match last weekend.', wrongIdx: 0 },
            { before: 'Do you', pair: ['do', 'go'], after: 'aerobics at the local sports centre?', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 7.3 ====================
    {
      code: '7.3',
      title: 'Vocabulary development',
      pages: '50',
      desc: 'Vocabulary development (easily confused words: lend/borrow, win/earn, remember/remind, miss/lose, say/tell)',
      ican: ['distinguish and use easily confused word pairs accurately.'],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Chalkash so‘zlar',
          category: 'Vocabulary · easily confused words',
          title: '1. Choose the correct word from each easily confused pair.',
          hint: 'Ma’nosi o‘xshash juftliklarga e’tibor bering: lend (qarz bermoq) / borrow (qarz olmoq), win (yutmoq) / earn (ishlab topmoq).',
          items: [
            { stem: 'Could I ___ your yoga mat for tonight\'s class?', options: ['lend', 'borrow'], ans: 'b', example: true },
            { stem: 'Please ___ me to take my water bottle before we leave.', options: ['remember', 'remind'], ans: 'b' },
            { stem: 'She works at a fitness studio to ___ extra money.', options: ['win', 'earn'], ans: 'b' },
            { stem: 'Hurry up or we will ___ the start of the match!', options: ['miss', 'lose'], ans: 'a' },
            { stem: 'Can you ___ me your bike helmet until tomorrow?', options: ['lend', 'borrow'], ans: 'a' },
            { stem: 'Did he ___ you about the new swimming pool?', options: ['say', 'tell'], ans: 'b' },
            { stem: 'Our team hopes to ___ the championship this season.', options: ['win', 'earn'], ans: 'a' },
            { stem: 'Be careful not to ___ your locker key in the gym.', options: ['miss', 'lose'], ans: 'b' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'To‘g‘ri so‘zni qo‘ying',
          category: 'Vocabulary · easily confused words',
          title: '2. Complete the sentences with the words in the box.',
          hint: 'Tepadagi so‘zlarni ma’nosiga mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'remember', example: true }, 'remind', 'borrow', 'lend',
            'earn', 'win', 'lose', 'miss'
          ],
          items: [
            { before: 'I can\'t', example: 'remember', after: 'the name of my first swimming coach.' },
            { before: 'Don\'t forget to set an alarm to', ans: 'remind', after: 'you to stretch every hour.' },
            { before: 'I forgot my trainers — can I', ans: 'borrow', after: 'a pair from the club?' },
            { before: 'Sure, I can', ans: 'lend', after: 'you my spare water bottle.' },
            { before: 'Professional athletes can', ans: 'earn', after: 'a high salary.' },
            { before: 'You don\'t have to', ans: 'win', after: 'every game to enjoy playing sport.' },
            { before: 'If we leave late, we might', ans: 'miss', after: 'the 6 p.m. pilates class.' },
            { before: 'I always', ans: 'lose', after: 'my hair bands in my sports bag.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni o‘chiring',
          category: 'Vocabulary · easily confused words',
          title: '3. Tap the INCORRECT word in each sentence to cross it out.',
          hint: 'Chalkash juftliklar ichidan gap ma’nosiga to‘g‘ri KELMAYDIGAN so‘zni bosib o‘chiring.',
          items: [
            { before: 'He', pair: ['said', 'told'], after: 'me that he runs five days a week.', wrongIdx: 0, example: true },
            { before: 'Could you', pair: ['lend', 'borrow'], after: 'me £10 for the gym entry fee?', wrongIdx: 1 },
            { before: 'She', pair: ['won', 'earned'], after: 'a gold medal in the 400-metre race.', wrongIdx: 1 },
            { before: 'This song always', pair: ['remembers', 'reminds'], after: 'me of our summer camp.', wrongIdx: 0 },
            { before: 'We', pair: ['missed', 'lost'], after: 'the train because the taxi was late.', wrongIdx: 1 },
            { before: 'Did she', pair: ['say', 'tell'], after: 'anything about the health check?', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 7.4 ====================
    {
      code: '7.4',
      title: 'Speaking and writing',
      pages: '51',
      desc: 'Speaking (opinions, agreeing and disagreeing) & Writing (a comment)',
      ican: ['give opinions and agree or disagree politely.', 'write a clear comment responding to an online article.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Fikr bildirish',
          category: 'Speaking · opinions, agreeing and disagreeing',
          title: '1. Sort the expressions into Giving an opinion, Agreeing and Disagreeing.',
          hint: 'Iboralarni Fikr bildirish, Qo‘shilish (Agreeing) va Qo‘shilmaslik (Disagreeing) guruhlariga ajrating.',
          buckets: ['Giving an opinion', 'Agreeing', 'Disagreeing'],
          words: [
            { word: 'In my opinion, ...', bucket: 0, example: true },
            { word: 'I think that ...', bucket: 0 },
            { word: 'For me, ...', bucket: 0 },
            { word: 'I completely agree.', bucket: 1 },
            { word: 'You\'re right.', bucket: 1 },
            { word: 'That\'s true.', bucket: 1 },
            { word: 'I\'m not sure about that.', bucket: 2 },
            { word: 'I don\'t really agree.', bucket: 2 },
            { word: 'I disagree.', bucket: 2 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Sport zali bahsi',
          category: 'Speaking · agreeing and disagreeing',
          title: '2. Complete the discussion about exercise with the phrases in the box.',
          hint: 'Fikr bildirish, qo‘shilish va e’tiroz iboralarini suhbatga joylashtiring.',
          bank: [
            { text: 'In my opinion', example: true }, 'I agree', 'not sure about that',
            'You\'re right', 'don\'t really agree', 'That\'s true'
          ],
          lines: [
            { speaker: 'Klara', side: 'a', text: "{{ex:In my opinion}}, running outdoors is much better than going to a gym." },
            { speaker: 'Tariq', side: 'b', text: "{{1}} with you when the weather is sunny! Fresh air feels great." },
            { speaker: 'Klara', side: 'a', text: "Plus, outdoor running is completely free. Gyms are a waste of money." },
            { speaker: 'Tariq', side: 'b', text: "Hmm, I'm {{2}}. In winter it gets dark early and the roads are icy." },
            { speaker: 'Klara', side: 'a', text: "{{3}}, winter mornings can be difficult. Still, you can do home workouts." },
            { speaker: 'Tariq', side: 'b', text: "I {{4}} — at home I get distracted easily, whereas the gym has proper weights and classes." },
            { speaker: 'Klara', side: 'a', text: "Actually, {{5}} about the classes. A group class really keeps you motivated!" }
          ],
          key: {
            '1': 'I agree',
            '2': 'not sure about that',
            '3': "That's true",
            '4': "don't really agree",
            '5': "You're right"
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Maqolaga izoh',
          category: 'Writing · an online comment',
          title: '3. Choose the best sentence to complete comments on a health blog article.',
          hint: 'Onlayn sog‘liq maqolasiga yozilgan izohlar uchun eng mos va madaniyatli jumlani tanlang.',
          items: [
            {
              q: 'An article says: "Everyone should walk 10,000 steps a day." How do you agree politely in a comment?',
              options: [
                'Great article! I completely agree that daily walking makes a big difference.',
                'Walking is stupid and nobody reads your blog.',
                'Yesterday I bought a blue coat at the shopping centre.'
              ],
              ans: 'Great article! I completely agree that daily walking makes a big difference.'
            },
            {
              q: 'How can you disagree politely in an online comment about early morning workouts?',
              options: [
                'Thanks for sharing, but I don\'t really agree — evening workouts work much better for me.',
                'You are completely wrong and you know nothing about sport.',
                'I didn\'t went to the gym yesterday.'
              ],
              ans: "Thanks for sharing, but I don't really agree — evening workouts work much better for me."
            },
            {
              q: 'Which linking phrase introduces a personal example in a comment?',
              options: [
                'For example, I started cycling to work last month and I feel much fitter.',
                'Because of I started cycling to work last month.',
                'Remind me to cycling to work last month.'
              ],
              ans: 'For example, I started cycling to work last month and I feel much fitter.'
            },
            {
              q: 'Which sentence clearly states an opinion at the start of a comment?',
              options: [
                'In my view, getting enough sleep is just as important as doing exercise.',
                'Sleep is when you were in the past yesterday.',
                'What time does the next train arrive?'
              ],
              ans: 'In my view, getting enough sleep is just as important as doing exercise.'
            },
            {
              q: 'Which closing sentence invites other readers to reply to your comment?',
              options: [
                'What do other readers think about exercising before breakfast?',
                'Yours sincerely, The Management.',
                'Please send me a receipt by email.'
              ],
              ans: 'What do other readers think about exercising before breakfast?'
            }
          ]
        }
      ]
    }
  ]
};
