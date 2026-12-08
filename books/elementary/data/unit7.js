window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 7,
  title: 'Health and fitness',
  subtitle: 'A healthy lifestyle, past simple irregular verbs, sports and fitness, past simple negative, easily confused words, opinions & website comments',
  lessons: [
    // ==================== 7.1 ====================
    {
      code: '7.1',
      title: 'My health, my business',
      pages: '46-47',
      desc: 'Vocabulary (a healthy lifestyle) & Grammar (past simple irregular verbs)',
      ican: [
        'use collocations for a healthy lifestyle.',
        'use past simple irregular verbs.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Sog‘lom hayot',
          category: 'Vocabulary · a healthy lifestyle',
          title: '1. Choose the correct verb to complete the healthy living phrases.',
          hint: 'Sog‘lom turmush tarzi iboralarini to‘g‘ri fe’l bilan to‘ldiring.',
          items: [
            { before: '', options: ['sleep', 'take'], after: 'seven to eight hours a night', ans: 'sleep', example: true },
            { before: '', options: ['put', 'do'], after: 'physical jobs around the house', ans: 'do' },
            { before: '', options: ['ride', 'drive'], after: 'a bicycle', ans: 'ride' },
            { before: '', options: ['have', 'walk'], after: 'to work', ans: 'walk' },
            { before: '', options: ['go', 'take'], after: 'the stairs, not the lift', ans: 'take' },
            { before: '', options: ['eat', 'take'], after: 'lots of fruit and vegetables', ans: 'eat' },
            { before: '', options: ['do', 'be'], after: 'an hour of exercise each day', ans: 'do' },
            { before: '', options: ['put', 'drink'], after: 'eight glasses of water a day', ans: 'drink' },
            { before: '', options: ['see', 'go'], after: 'to the gym', ans: 'go' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Sog‘lom odatlar',
          category: 'Vocabulary · a healthy lifestyle',
          title: '3. Complete the article "Small changes for a healthier life" with seven phrases from exercise 1.',
          hint: 'Tepadagi 7 ta iborani maqoladagi mos bo‘sh joylarga tortib qo‘ying.',
          bank: [
            { text: 'eat lots of fruit and vegetables', example: true },
            'drink eight glasses of water a day',
            'do an hour of exercise each day',
            'walk to work',
            'take the stairs, not the lift',
            'do physical jobs around the house',
            'sleep seven to eight hours a night'
          ],
          items: [
            { before: 'FOOD: Try to eat more healthily, for example', example: 'eat lots of fruit and vegetables', after: '– doctors say that seven a day is a good number.' },
            { before: 'And', ans: 'drink eight glasses of water a day', after: '– that\'s about two litres a day.' },
            { before: 'EXERCISE: It can be expensive to go to the gym and sometimes it\'s difficult to', ans: 'do an hour of exercise each day', after: ', but there are other types of exercise you can do.' },
            { before: 'On work days you can leave your car at home and', ans: 'walk to work', after: 'or ride a bike – you save money and you feel good.' },
            { before: 'When you arrive at the office,', ans: 'take the stairs, not the lift', after: 'to your floor. Walking up and down stairs for an hour uses over 500 calories!' },
            { before: 'After work, don\'t sit in front of the TV,', ans: 'do physical jobs around the house', after: 'or in the garden.' },
            { before: 'RELAXING: You don\'t feel healthy when you\'re tired.', ans: 'sleep seven to eight hours a night', after: '– go to bed early and don\'t eat a big meal late in the evening.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Noto‘g‘ri fe’llar',
          category: 'Grammar · past simple irregular verbs',
          title: '4a. Complete the sentences. Use the past simple form of a verb from the box.',
          hint: 'Qutidagi fe’llardan mosini tanlab, Past Simple shaklida yozing.',
          tip: 'Verbs: <code>borrow</code> <code>live</code> <code>pay</code> <code>play</code> <code>ride</code> <code>sleep</code> <code>spend</code> <code>stop</code>',
          items: [
            { before: 'We', example: 'rode', after: 'our bikes to school when we were children.' },
            { before: 'She', ans: 'borrowed', after: 'money from the bank for her university fees.', width: 120 },
            { before: 'When my parents were young, they', ans: 'lived', after: 'in South Africa.', width: 100 },
            { before: 'Phil', ans: 'played', after: 'football with his friends on Saturday.', width: 105 },
            { before: 'They', ans: 'paid', after: 'for the meal with a credit card.', width: 95 },
            { before: 'John', ans: 'stopped', after: 'work at half past five and went home.', width: 110 },
            { before: 'I don\'t know why you\'re tired – you', ans: 'slept', after: 'for ten hours last night.', width: 100 },
            { before: 'I don\'t have any money – I', ans: 'spent', after: 'it all yesterday.', width: 100 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'To‘g‘ri / Noto‘g‘ri',
          category: 'Grammar · regular vs irregular past forms',
          title: '4b. Look at the verbs from exercise 4a. Sort them into regular or irregular past forms.',
          hint: '4a-mashqdagi fe’llarni to‘g‘ri (-ed) va noto‘g‘ri (irregular) guruhlariga ajrating.',
          buckets: ['Regular past simple', 'Irregular past simple'],
          words: [
            { word: 'rode', bucket: 1, example: true },
            { word: 'borrowed', bucket: 0 },
            { word: 'lived', bucket: 0 },
            { word: 'played', bucket: 0 },
            { word: 'paid', bucket: 1 },
            { word: 'stopped', bucket: 0 },
            { word: 'slept', bucket: 1 },
            { word: 'spent', bucket: 1 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: '24 ta fe’l jadvali',
          category: 'Grammar · regular and irregular past simple forms',
          title: '5. Complete the table with the past simple form of these 12 regular verbs and 12 irregular verbs.',
          hint: 'Chap ustunga 12 ta to‘g‘ri fe’l, o‘ng ustunga 12 ta noto‘g‘ri fe’lning Past Simple shaklini yozing.',
          headers: ['Regular verb', 'Past simple', 'Irregular verb', 'Past simple'],
          rows: [
            ['believe', { example: 'believed' }, 'buy', { example: 'bought' }],
            ['change', { ans: 'changed' }, 'catch', { ans: 'caught' }],
            ['copy', { ans: 'copied' }, 'come', { ans: 'came' }],
            ['like', { ans: 'liked' }, 'drink', { ans: 'drank' }],
            ['look', { ans: 'looked' }, 'fly', { ans: 'flew' }],
            ['reduce', { ans: 'reduced' }, 'get', { ans: 'got' }],
            ['show', { ans: 'showed' }, 'hear', { ans: 'heard' }],
            ['study', { ans: 'studied' }, 'leave', { ans: 'left' }],
            ['tidy', { ans: 'tidied' }, 'put', { ans: 'put' }],
            ['use', { ans: 'used' }, 'sit', { ans: 'sat' }],
            ['want', { ans: 'wanted' }, 'take', { ans: 'took' }],
            ['watch', { ans: 'watched' }, 'write', { ans: 'wrote' }]
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Unli tovushlar',
          category: 'Pronunciation · past simple irregular verbs',
          title: '6a. Cross out the verb in each group with a different vowel sound.',
          hint: 'Har bir uchlikda unli tovushi boshqacha talaffuz qilinadigan fe’lni bosib o‘chiring.',
          items: [
            { before: 'Group 1:', pair: ['taught', 'bought', 'rode'], after: '', wrongIdx: 2, example: true },
            { before: 'Group 2:', pair: ['chose', 'put', 'wrote'], after: '', wrongIdx: 1 },
            { before: 'Group 3:', pair: ['said', 'felt', 'heard'], after: '', wrongIdx: 2 },
            { before: 'Group 4:', pair: ['came', 'drank', 'sang'], after: '', wrongIdx: 0 },
            { before: 'Group 5:', pair: ['took', 'flew', 'put'], after: '', wrongIdx: 1 },
            { before: 'Group 6:', pair: ['made', 'ate', 'caught'], after: '', wrongIdx: 2 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Couch to 5K blogi',
          category: 'Grammar · past simple irregular verbs',
          title: '7. Complete the blog "From this ... to this in nine weeks!". Use the past simple form of the verbs in (brackets).',
          hint: 'Qavs ichidagi noto‘g‘ri fe’llarni Past Simple shaklida yozing.',
          figureImg: 'assets/p47_1.jpg',
          figureCaption: 'From this ... to this in nine weeks! (Workbook p.47)',
          items: [
            { before: 'My parents', example: 'had', after: '(have) a house near the beach when I was a child' },
            { before: 'and my brother and I', ans: 'swam', after: '(swim) every day.', width: 95 },
            { before: 'We also played tennis and we even', ans: 'won', after: '(win) some tennis competitions.', width: 90 },
            { before: 'However, when I', ans: 'left', after: '(leave) home, this all changed!', width: 90 },
            { before: 'I joined a gym to keep fit, but I never', ans: 'went', after: '(go).', width: 95 },
            { before: 'I', ans: 'drove', after: '(drive) everywhere', width: 95 },
            { before: 'and I', ans: 'ate', after: '(eat) a lot of the wrong food. I was very unfit.', width: 85 },
            { before: 'My best friend, James,', ans: 'told', after: '(tell) me about a nine-week running plan called Couch to 5K.', width: 90 },
            { before: 'He', ans: 'said', after: '(say) that the plan was the idea of a runner called Josh Clark –', width: 90 },
            { before: 'Josh', ans: 'thought', after: '(think) running was a good way to help his mum.', width: 110 },
            { before: 'I', ans: 'found', after: '(find) more information about Couch to 5K on the internet and decided to try it.', width: 100 },
            { before: 'In the first week I walked for five minutes, then I', ans: 'did', after: '(do) twenty minutes of walking and running.', width: 85 },
            { before: 'In week 9, I', ans: 'ran', after: '(run) for thirty minutes without stopping three times a week', width: 85 },
            { before: 'and I', ans: 'felt', after: '(feel) great!', width: 85 },
            { before: 'Now I love running – last week I', ans: 'did', after: '(do) a ten-kilometre race! Read my blog to find out more!', width: 85 }
          ]
        }
      ]
    },

    // ==================== 7.2 ====================
    {
      code: '7.2',
      title: 'Sporting heroes',
      pages: '48-49',
      desc: 'Vocabulary (sports and fitness) & Grammar (past simple negative)',
      ican: [
        'talk about sports and fitness.',
        'use the past simple negative.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Sport turlari',
          category: 'Vocabulary · sports and fitness',
          title: '1a. Write the sports and fitness words in the correct column: Verb, Go +, Play + or Do +.',
          hint: 'Sport va mashg‘ulotlarni o‘zi mustaqil fe’l, Go +, Play + yoki Do + ustunlariga ajrating.',
          figureImg: 'assets/p48_2.jpg',
          figureCaption: 'Sports and fitness (Workbook p.48)',
          buckets: ['Verb (alone)', 'Go +', 'Play +', 'Do +'],
          words: [
            { word: 'jog', bucket: 0, example: true },
            { word: 'basketball', bucket: 2 },
            { word: 'cycle', bucket: 0 },
            { word: 'fishing', bucket: 1 },
            { word: 'football', bucket: 2 },
            { word: 'to the gym', bucket: 1 },
            { word: 'judo', bucket: 3 },
            { word: 'run', bucket: 0 },
            { word: 'ski', bucket: 0 },
            { word: 'swim', bucket: 0 },
            { word: 'tennis', bucket: 2 },
            { word: 'yoga', bucket: 3 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Sport maqsadlari',
          category: 'Vocabulary · sports and fitness collocations',
          title: '3. Match the beginnings 1-6 and endings a-f of the sentences.',
          hint: 'Gap boshlarini mos yakunlar bilan bog‘lang (learn something new, have fun, keep fit ...).',
          figureImg: 'assets/p48_1.jpg',
          figureCaption: 'Evening classes — learn something new (Workbook p.48)',
          left: [
            { n: 1, text: 'Evening classes are a good idea if you want to learn', example: true },
            { n: 2, text: 'For me, the best reason to do sport is to have' },
            { n: 3, text: 'We don\'t play football for fun – we play to' },
            { n: 4, text: 'Exercise is the best way to lose' },
            { n: 5, text: 'I cycle to work every day to keep' },
            { n: 6, text: 'I joined a tennis club to make new' }
          ],
          right: [
            { l: 'a', text: 'fit.' },
            { l: 'b', text: 'weight.' },
            { l: 'c', text: 'friends.' },
            { l: 'd', text: 'something new.', example: true },
            { l: 'e', text: 'win.' },
            { l: 'f', text: 'fun.' }
          ],
          key: { 1: 'd', 2: 'f', 3: 'e', 4: 'b', 5: 'a', 6: 'c' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Past simple inkor',
          category: 'Grammar · past simple negative',
          title: '4. Circle the correct answer: a, b or c.',
          hint: 'Past Simple inkorda didn\'t + fe’lning asosiy (infinitive) shakli ishlatilishini unutmang.',
          items: [
            { stem: 'The train didn\'t ___ on time this morning.', options: ['arrived', 'to arrive', 'arrive'], ans: 'c', example: true },
            { stem: 'They did ___ play football last weekend.', options: ['no', 'not', 'not to'], ans: 'b' },
            { stem: 'It was cold here last week, but it ___.', options: ["didn't rained", "didn't rain", "didn't to rain"], ans: 'b' },
            { stem: 'Nigel didn\'t ___ to work yesterday.', options: ['go', 'went', 'goes'], ans: 'a' },
            { stem: 'We ___ yoga yesterday.', options: ["didn't", 'did do not', "didn't do"], ans: 'c' },
            { stem: 'I ___ Sammy at the basketball game.', options: ["didn't see", "didn't saw", 'saw not'], ans: 'a' },
            { stem: 'You didn\'t ___ to the meeting this afternoon.', options: ['to come', 'came', 'come'], ans: 'c' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Inkor gap tuzish',
          category: 'Grammar · past simple negative',
          title: '5. Make the sentences negative.',
          hint: 'Darak gaplarni inkor shaklga o‘tkazing (didn\'t + verb, yoki was/were -> wasn\'t/weren\'t).',
          items: [
            { prompt: 'They went to Mexico.', example: "They didn't go to Mexico." },
            { prompt: 'We stayed in a hotel.', full: true, ans: ["We didn't stay in a hotel.", 'We did not stay in a hotel.'] },
            { prompt: 'The weather was very good.', full: true, ans: ["The weather wasn't very good.", 'The weather was not very good.'] },
            { prompt: 'He won the competition.', full: true, ans: ["He didn't win the competition.", 'He did not win the competition.'] },
            { prompt: 'You were late for work.', full: true, ans: ["You weren't late for work.", 'You were not late for work.'] },
            { prompt: 'I skied at the weekend.', full: true, ans: ["I didn't ski at the weekend.", 'I did not ski at the weekend.'] }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Juft gaplar',
          category: 'Grammar · past simple positive and negative',
          title: '6. Complete the pairs of sentences. Use one positive form and one negative form.',
          hint: 'Har bir juftlikda bitta darak (Yes) va bitta inkor (No) Past Simple shaklini yozing.',
          layout: 'grid',
          items: [
            {
              head: '1. buy a hat (YES) / buy designer shoes (NO)',
              blanks: [
                { before: 'She', example: 'bought', after: 'a hat for the wedding.' },
                { before: 'She', example: "didn't buy", after: 'designer shoes for the wedding.' }
              ]
            },
            {
              head: '2. go shopping (NO) / go fishing (YES)',
              blanks: [
                { before: 'Dan', ans: ["didn't go", 'did not go'], after: 'shopping.', width: 120 },
                { before: 'He', ans: 'went', after: 'fishing.', width: 95 }
              ]
            },
            {
              head: '3. do judo (NO) / do karate (YES)',
              blanks: [
                { before: 'They', ans: ["didn't do", 'did not do'], after: 'judo last night.', width: 120 },
                { before: 'They', ans: 'did', after: 'karate.', width: 85 }
              ]
            },
            {
              head: '4. take the bus (YES) / take the train (NO)',
              blanks: [
                { before: 'We', ans: 'took', after: 'the bus to Manchester.', width: 95 },
                { before: 'We', ans: ["didn't take", 'did not take'], after: 'the train.', width: 125 }
              ]
            },
            {
              head: '5. lend me £20 (NO) / lend me £10 (YES)',
              blanks: [
                { before: 'You', ans: ["didn't lend", 'did not lend'], after: 'me £20.', width: 125 },
                { before: 'You', ans: 'lent', after: 'me £10.', width: 95 }
              ]
            },
            {
              head: '6. start at half past two (NO) / start at two o\'clock (YES)',
              blanks: [
                { before: 'The staff meeting', ans: ["didn't start", 'did not start'], after: 'at half past two.', width: 130 },
                { before: 'It', ans: 'started', after: 'at two o\'clock.', width: 105 }
              ]
            },
            {
              head: '7. play basketball (YES) / play football (NO)',
              blanks: [
                { before: 'They', ans: 'played', after: 'basketball.', width: 105 },
                { before: 'They', ans: ["didn't play", 'did not play'], after: 'football.', width: 125 }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Tegla Loroupe',
          category: 'Grammar · past simple positive & negative',
          title: '7. Complete the article "Tegla Loroupe: Olympic runner" with the correct form of the verbs in (brackets).',
          hint: 'Qavs ichidagi fe’llarni darak yoki inkor Past Simple shaklida yozing.',
          figureImg: 'assets/p49_1.jpg',
          figureCaption: 'Tegla Loroupe — Olympic runner (Workbook p.49)',
          items: [
            { before: 'Tegla Loroupe was born in Kenya in 1973. She', example: 'started', after: '(start) school when she was seven.' },
            { before: 'Her family', ans: ["didn't live", 'did not live'], after: '(not live) near the school,', width: 125 },
            { before: 'so Tegla', ans: 'ran', after: '(run) ten kilometres every morning to get to the school.', width: 90 },
            { before: 'Tegla', ans: 'wanted', after: '(want) to be a runner,', width: 105 },
            { before: 'but her father', ans: ["didn't think", 'did not think'], after: '(not think) it was a good thing for a girl to do.', width: 130 },
            { before: 'Tegla', ans: ["didn't agree", 'did not agree'], after: '(not agree)', width: 130 },
            { before: 'and she', ans: ["didn't stop", 'did not stop'], after: '(not stop) running.', width: 125 },
            { before: 'Tegla was very successful in races all around the world during the 1990s and she', ans: 'began', after: '(begin) to be very famous.', width: 100 },
            { before: 'In 2000, Tegla', ans: 'entered', after: '(enter) the marathon at the Sydney Olympics,', width: 105 },
            { before: 'but she wasn\'t well the night before the race and she', ans: ["didn't win", 'did not win'], after: '(not win) a medal.', width: 125 },
            { before: 'Tegla', ans: ["didn't want", 'did not want'], after: '(not want) to be just a runner.', width: 130 },
            { before: 'She', ans: 'decided', after: '(decide) to help people in her part of Africa.', width: 105 },
            { before: 'In 2003, Tegla', ans: 'started', after: '(start) an organization called the Tegla Loroupe Peace Foundation.', width: 105 },
            { before: 'She also', ans: 'opened', after: '(open) a school (the Tegla Loroupe Peace Academy)', width: 105 },
            { before: 'and a home for children who', ans: ["don't have", "didn't have", 'do not have', 'did not have'], after: '(not have) parents. Today she continues to work to help people around the world to have better lives.', width: 130 }
          ]
        }
      ]
    },

    // ==================== 7.3 ====================
    {
      code: '7.3',
      title: 'Vocabulary development',
      pages: '50',
      desc: 'Vocabulary development (easily confused words) & Unit 7 vocabulary review',
      ican: [
        'use easily confused words (look at/watch, bring/take, say/tell, borrow/lend, come/go) correctly.',
        'review healthy lifestyle and sports vocabulary.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri gap',
          category: 'Vocabulary · easily confused words',
          title: '1. Which sentence is correct? Choose a or b.',
          hint: 'Chalkashib ketadigan fe’llar (look at/watch, bring/take, say/tell, borrow/lend, come/go) to‘g‘ri ishlatilgan gapni tanlang.',
          items: [
            { stem: '1. Choose the correct sentence:', options: ['Do you enjoy looking at photos?', 'Do you enjoy watching photos?'], ans: 'a', example: true },
            { stem: '2. Choose the correct sentence:', options: ["It's raining. Bring an umbrella when you go out.", "It's raining. Take an umbrella when you go out."], ans: 'b' },
            { stem: '3. Choose the correct sentence:', options: ['Jeff went to bed early. He said that he was tired.', 'Jeff went to bed early. He told that he was tired.'], ans: 'a' },
            { stem: '4. Choose the correct sentence:', options: ['Can you borrow me some money for a taxi?', 'Can you lend me some money for a taxi?'], ans: 'b' },
            { stem: '5. Choose the correct sentence:', options: ['We stayed at home and looked at TV last night.', 'We stayed at home and watched TV last night.'], ans: 'b' },
            { stem: '6. Choose the correct sentence:', options: ['Can you take me that newspaper?', 'Can you bring me that newspaper?'], ans: 'b' },
            { stem: '7. Choose the correct sentence:', options: ['We lent money from the bank to buy our house.', 'We borrowed money from the bank to buy our house.'], ans: 'b' },
            { stem: '8. Choose the correct sentence:', options: ['Come over here and look at this picture.', 'Go over here and look at this picture.'], ans: 'a' },
            { stem: '9. Choose the correct sentence:', options: ["You didn't tell me about your new job.", "You didn't say me about your new job."], ans: 'a' },
            { stem: '10. Choose the correct sentence:', options: ["I'm going home – it's five o'clock. See you tomorrow.", "I'm coming home – it's five o'clock. See you tomorrow."], ans: 'a' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Chalkash fe’llar',
          category: 'Vocabulary · easily confused words',
          title: '2. Complete the sentences. Use one word from each pair of words in the box.',
          hint: 'Har bir juftlikdan bitta to‘g‘ri fe’lni tanlab gapni to‘ldiring.',
          tip: 'Pairs: <code>borrowed / lent</code> <code>brought / took</code> <code>looked at / watched</code> <code>said / told</code> <code>went / came</code>',
          items: [
            { before: 'Jack', example: 'told', after: 'me that he didn\'t like his new boss.' },
            { before: 'We', ans: 'went', after: 'to Thailand last year. We had a great time there.', width: 95 },
            { before: 'They didn\'t have any money for food so I', ans: 'lent', after: 'them $10.', width: 95 },
            { before: 'She', ans: 'looked at', after: 'a lot of clothes in the shop, but she didn\'t buy anything.', width: 120 },
            { before: 'My grandchildren', ans: 'took', after: 'me to the theatre last week.', width: 95 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Sog‘lom hayot takrori',
          category: 'Vocabulary review · healthy living',
          title: '3. Complete the phrases about healthy living.',
          hint: 'Har bir sog‘lom odat iborasi uchun mos fe’lni tanlang (do ikki marta ishlatiladi).',
          options: ['do', 'drink', 'eat', 'go', 'ride', 'sleep', 'take', 'walk'],
          items: [
            { before: '', example: 'walk', after: 'to work' },
            { before: '', ans: 'take', after: 'the stairs, not the lift' },
            { before: '', ans: 'ride', after: 'a bicycle' },
            { before: '', ans: 'do', after: 'an hour of exercise each day' },
            { before: '', ans: 'sleep', after: 'seven to eight hours a night' },
            { before: '', ans: 'eat', after: 'lots of fruit and vegetables' },
            { before: '', ans: 'drink', after: 'eight glasses of water a day' },
            { before: '', ans: 'go', after: 'to the gym or an evening class' },
            { before: '', ans: 'do', after: 'physical jobs around the house' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'do / play / go / -',
          category: 'Vocabulary review · sports and fitness',
          title: '4. Add do, play, go or (-) to each group of activities.',
          hint: 'Har bir sport guruhi oldidan qaysi fe’l (yoki fe’lsiz "-") ishlatilishini tanlang.',
          options: ['play', 'do', 'go', '-'],
          items: [
            { before: '', ans: 'play', after: 'basketball, football, tennis' },
            { before: '', ans: 'do', after: 'athletics, judo, yoga' },
            { before: '', ans: 'go', after: 'fishing, to the gym' },
            { before: '', ans: '-', after: 'cycle, jog, run, ski, swim' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Fe’l tanlash',
          category: 'Vocabulary review · sport collocations',
          title: '5. Choose the correct verb to complete the phrases.',
          hint: 'Har bir ibora uchun to‘g‘ri fe’lni aylana ichiga oling.',
          items: [
            { before: 'to', options: ['have', 'keep'], after: 'fun', ans: 'have', example: true },
            { before: 'to', options: ['win', 'keep'], after: 'fit', ans: 'keep' },
            { before: 'to', options: ['meet', 'learn'], after: 'something new', ans: 'learn' },
            { before: 'to', options: ['lose', 'win'], after: 'weight', ans: 'lose' },
            { before: 'to', options: ['meet', 'win'], after: 'friends', ans: 'meet' },
            { before: 'to', options: ['win', 'have'], after: 'a competition', ans: 'win' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Chalkash juftlar',
          category: 'Vocabulary review · easily confused words',
          title: '6. Match the pairs of easily confused words.',
          hint: 'Bir-biri bilan tez-tez chalkashtiriladigan qarama-qarshi/yaqin fe’l juftliklarini bog‘lang.',
          left: [
            { n: 1, text: 'bring', example: true },
            { n: 2, text: 'borrow' },
            { n: 3, text: 'come' },
            { n: 4, text: 'look at' },
            { n: 5, text: 'say' }
          ],
          right: [
            { l: 'a', text: 'go' },
            { l: 'b', text: 'lend' },
            { l: 'c', text: 'take', example: true },
            { l: 'd', text: 'tell' },
            { l: 'e', text: 'watch' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'a', 4: 'e', 5: 'd' }
        }
      ]
    },

    // ==================== 7.4 ====================
    {
      code: '7.4',
      title: 'Speaking and writing',
      pages: '51',
      desc: 'Speaking (opinions, agreeing and disagreeing) & Writing (post a website comment)',
      ican: [
        'ask for and give opinions.',
        'agree and disagree.',
        'post a comment on a website.'
      ],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Fikr bildirish 1',
          category: 'Speaking · opinions, agreeing and disagreeing',
          title: '1a. Complete Conversation 1 using the phrases in the box.',
          hint: 'Qutidagi fikr so‘rash, qo‘shilish va qo‘shilmaslik iboralarini suhbatga joylashtiring.',
          bank: [
            'I agree', "I don't know about that", 'I think',
            { text: "What's your opinion", example: true }, 'Yes, but'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: '{{ex:What\'s your opinion}} of video exercise games?' },
            { speaker: 'B', side: 'b', text: 'They\'re OK. I\'ve got a dance video that I use sometimes.' },
            { speaker: 'A', side: 'a', text: 'My kids want one of those tennis games – they say the games are a good way to keep fit, but {{2}}. They can play tennis in the park.' },
            { speaker: 'B', side: 'b', text: '{{3}} only in the summer! With a video game you can exercise inside all year.' },
            { speaker: 'A', side: 'a', text: 'That\'s true, but {{4}} children today spend a lot of time in front of computer and TV screens and they need to do more things outside. Things were different when we were kids.' },
            { speaker: 'B', side: 'b', text: '{{5}} with you. But the world is a different place now.' }
          ],
          key: {
            '2': "I don't know about that",
            '3': 'Yes, but',
            '4': 'I think',
            '5': 'I agree'
          }
        },
        {
          type: 'dialogue',
          shortTitle: 'Fikr bildirish 2',
          category: 'Speaking · opinions, agreeing and disagreeing',
          title: '1b. Complete Conversation 2 using the phrases in the box.',
          hint: 'Ikkinchi suhbatni qutidagi iboralar bilan to‘ldiring.',
          bank: [
            "I don't agree", "I don't know about that", 'for me',
            "That's right", 'What do you think'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: '{{1}} of this company in London? They use mobile phone technology to check what their workers eat, when they exercise and how they sleep. And they also give them an exercise plan. I think it\'s a great idea.' },
            { speaker: 'B', side: 'b', text: '{{2}} with you.' },
            { speaker: 'A', side: 'a', text: 'Why not?' },
            { speaker: 'B', side: 'b', text: 'Well, {{3}}, people\'s health is their business.' },
            { speaker: 'A', side: 'a', text: '{{4}}. When people aren\'t healthy, they can\'t work and companies lose money.' },
            { speaker: 'B', side: 'b', text: '{{5}}, of course. But do people really want their bosses to tell them what to eat and when to exercise?' },
            { speaker: 'A', side: 'a', text: 'Maybe not.' }
          ],
          key: {
            '1': 'What do you think',
            '2': "I don't agree",
            '3': 'for me',
            '4': "I don't know about that",
            '5': "That's right"
          }
        },
        {
          type: 'word_classify',
          shortTitle: 'Iboralar tasnifi',
          category: 'Speaking · classifying opinion phrases',
          title: '2. Put the phrases in the box under the correct heading.',
          hint: 'Har bir iborani Fikr so‘rash, Fikr bildirish, Qo‘shilish yoki Qo‘shilmaslik guruhiga joylashtiring.',
          buckets: ['1. Asking for opinions', '2. Giving opinions', '3. Agreeing', '4. Disagreeing'],
          words: [
            { word: 'What do you think (of ...)?', bucket: 0, example: true },
            { word: 'For me, ...', bucket: 1 },
            { word: 'I agree (with that).', bucket: 2 },
            { word: "I don't know about that.", bucket: 3 },
            { word: 'I think ...', bucket: 1 },
            { word: "That's right.", bucket: 2 },
            { word: "What's your opinion (of ...)?", bucket: 0 },
            { word: 'Yes, but ...', bucket: 3 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Veb-sayt izohi',
          category: 'Writing · post a website comment',
          title: '3. Read the online discussion ("Do we live in a virtual world?") and choose the correct options.',
          hint: 'Izohlardagi fikr bildirish iboralari hamda also / too so‘zlarining to‘g‘risini tanlang.',
          items: [
            { before: 'RS, Wales: I', options: ['think', 'agree'], after: '. People don\'t talk to each other anymore.', ans: 'agree', example: true },
            { before: 'They work with computers and they', options: ['too', 'also'], after: 'relax with them.', ans: 'also' },
            { before: 'Agata, Poland: You\'re', options: ['right', 'agree'], after: '. I don\'t think we live in the real world. We look at computer screens at work, then watch TV in the evening, too.', ans: 'right' },
            { before: 'We are', options: ['too', 'also'], after: 'always on our phones. But we don\'t talk on them – we play with them!', ans: 'also' },
            { before: 'Paolo, Italy: I don\'t', options: ['know', 'agree'], after: 'about that. People communicate in different ways! Some people chat online, others chat on their phones.', ans: 'know' },
            { before: 'And sometimes we also have conversations with real people. I\'m afraid I don\'t really', options: ['think', 'agree'], after: 'with these opinions.', ans: 'agree' },
            { before: 'Meg, Australia: That\'s', options: ['true', 'agree'], after: ', Paolo. What\'s the problem?', ans: 'true' },
            { before: 'For me, computers are fun, but I spend time with friends,', options: ['too', 'now'], after: '.', ans: 'too' }
          ]
        }
      ]
    }
  ]
};
