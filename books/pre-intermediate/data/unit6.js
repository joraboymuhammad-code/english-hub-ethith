window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 6,
  title: 'People',
  subtitle: 'Character adjectives, making comparisons, family, present perfect simple & past simple, adjective prefixes, giving/responding to news, Little Rock & Review 5-6',
  lessons: [
    // ==================== 6.1 ====================
    {
      code: '6.1',
      title: 'The quiet revolution',
      pages: '38-39',
      desc: 'Vocabulary (adjectives for describing character) & Grammar (making comparisons)',
      ican: [
        'describe character.',
        'talk about similarities and differences.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Xarakter krossvordi',
          category: 'Vocabulary · adjectives for describing character',
          title: '1. Complete the puzzle to discover the hidden adjective (creative).',
          hint: 'Har bir ta’rifga mos xarakter sifatini yozing (1-8).',
          figureImg: 'assets/p38_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 38-bet · Describing character',
          items: [
            { before: 'not shy about speaking with people ->', example: 'sociable', after: '' },
            { before: 'very intelligent ->', ans: 'smart', after: '', width: 120 },
            { before: 'not talking much ->', ans: 'quiet', after: '', width: 120 },
            { before: 'not wanting to work ->', ans: 'lazy', after: '', width: 120 },
            { before: 'not putting things in the right place ->', ans: 'untidy', after: '', width: 120 },
            { before: 'very sure about what you are doing ->', ans: 'confident', after: '', width: 130 },
            { before: 'not stupid ->', ans: 'clever', after: '', width: 120 },
            { before: 'not telling lies ->', ans: 'honest', after: '', width: 120 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Xarakter sifatlari',
          category: 'Vocabulary · adjectives for describing character',
          title: '2. Choose the correct option to complete the sentences.',
          hint: 'Gap mazmuniga mos keladigan xarakter sifatini tanlang.',
          items: [
            { before: 'You\'re really', options: ['clever', 'sociable'], after: '. You always get good marks in exams.', ans: 'clever', example: true },
            { before: 'My sister gets nervous when she meets new people. She\'s quite', options: ['shy', 'tidy'], after: '.', ans: 'shy' },
            { before: 'I don\'t usually mind waiting. I\'m quite', options: ['patient', 'confident'], after: '.', ans: 'patient' },
            { before: 'We\'re a bit', options: ['lazy', 'unsociable'], after: '. We prefer to be on our own.', ans: 'unsociable' },
            { before: 'Most people think my brother is', options: ['untidy', 'stupid'], after: ', but actually, he\'s really smart.', ans: 'stupid' },
            { before: 'My partner enjoys her job and does it well. She\'s very', options: ['hard-working', 'honest'], after: '.', ans: 'hard-working' },
            { before: 'My husband likes having things in the right place. He\'s very', options: ['tidy', 'smart'], after: '.', ans: 'tidy' },
            { before: 'Most of my friends are artists. They are all very', options: ['creative', 'quiet'], after: '.', ans: 'creative' }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Qiyosiy va orttirma',
          category: 'Grammar · making comparisons',
          title: '4. Complete the table with the comparative and superlative forms of the adjectives.',
          hint: 'Sifatlarning qiyosiy (comparative) va orttirma (superlative) darajalarini jadvalga yozing.',
          headers: ['Adjective', 'Comparative adjective', 'Superlative adjective'],
          rows: [
            ['1. bad', { example: 'worse' }, { ans: ['worst', 'the worst'], before: 'the' }],
            ['2. good', { ans: 'better' }, { ans: ['best', 'the best'], before: 'the' }],
            ['3. honest', { ans: 'more honest' }, { ans: ['most honest', 'the most honest'], before: 'the' }],
            ['4. lazy', { ans: 'lazier' }, { ans: ['laziest', 'the laziest'], before: 'the' }],
            ['5. old', { ans: 'older' }, { ans: ['oldest', 'the oldest'], before: 'the' }],
            ['6. smart', { ans: 'smarter' }, { ans: ['smartest', 'the smartest'], before: 'the' }],
            ['7. sociable', { ans: 'more sociable' }, { ans: ['most sociable', 'the most sociable'], before: 'the' }],
            ['8. tidy', { ans: 'tidier' }, { ans: ['tidiest', 'the tidiest'], before: 'the' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qiyosiy gaplar (5)',
          category: 'Grammar · comparative & superlative sentences',
          title: '5. Write sentences using comparative or superlative adjectives.',
          hint: 'Berilgan so‘zlardan qiyosiy (-er/more ... than) yoki orttirma (the -est/the most ...) darajada to‘liq gap tuzing.',
          figureImg: 'assets/p39_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 39-bet · Fruit is healthier than chocolate',
          items: [
            { prompt: 'fruit / healthy / chocolate', example: 'Fruit is healthier than chocolate.' },
            { prompt: 'rugs / small / carpets', full: true, ans: 'Rugs are smaller than carpets.' },
            { prompt: 'Monday / bad / day of the week', full: true, ans: 'Monday is the worst day of the week.' },
            { prompt: 'gold / expensive / plastic', full: true, ans: 'Gold is more expensive than plastic.' },
            { prompt: 'I think / skiing / exciting / sport', full: true, ans: 'I think skiing is the most exciting sport.' },
            { prompt: 'they say flying / safe / way to travel', full: true, ans: 'They say flying is the safest way to travel.' },
            { prompt: 'your English / good / mine', full: true, ans: 'Your English is better than mine.' },
            { prompt: 'my hometown / lively / place I know', full: true, ans: 'My hometown is the liveliest place I know.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: '(not) as ... as',
          category: 'Grammar · (not) as ... as',
          title: '6. Rewrite the comparative sentences with (not) as ... as. Use the adjectives in the box.',
          hint: 'Qutidagi qarama-qarshi ma’noli sifatlardan foydalanib gaplarni (not) as ... as tuzilmasida davom ettiring.',
          tip: 'Adjectives: <code>big</code> <code>dangerous</code> <code>dark</code> <code>difficult</code> <code>hard-working</code> <code>old</code> <code>thin</code> <code>wet</code>',
          items: [
            { prompt: 'English is easier than Chinese.', before: 'English', example: 'isn\'t as difficult as Chinese.', after: '' },
            { prompt: 'Today is drier than yesterday.', before: 'Today', ans: ['isn\'t as wet as yesterday', 'is not as wet as yesterday'], after: '.', wide: true },
            { prompt: 'A duvet is thicker than a sheet.', before: 'A duvet', ans: ['isn\'t as thin as a sheet', 'is not as thin as a sheet'], after: '.', wide: true },
            { prompt: 'My brother is lazier than me.', before: 'He', ans: ['isn\'t as hard-working as me', 'is not as hard-working as me', 'isn\'t as hard working as me'], after: '.', wide: true },
            { prompt: 'Your hair is lighter than mine.', before: 'Your hair', ans: ['isn\'t as dark as mine', 'is not as dark as mine'], after: '.', wide: true },
            { prompt: 'I\'m younger than my wife.', before: 'I\'m', ans: 'not as old as my wife', after: '.', wide: true },
            { prompt: 'My office is smaller than yours.', before: 'My office', ans: ['isn\'t as big as yours', 'is not as big as yours'], after: '.', wide: true },
            { prompt: 'Cars are safer than motorbikes.', before: 'Cars', ans: ['aren\'t as dangerous as motorbikes', 'are not as dangerous as motorbikes'], after: '.', wide: true }
          ]
        }
      ]
    },

    // ==================== 6.2 ====================
    {
      code: '6.2',
      title: 'A long way home',
      pages: '40-41',
      desc: 'Vocabulary (family) & Grammar (present perfect simple and past simple)',
      ican: [
        'talk about family.',
        'talk about experiences.'
      ],
      exercises: [
        {
          type: 'table_fill',
          shortTitle: 'Oila jadvali (1)',
          category: 'Vocabulary · family',
          title: '1. Complete the table with the correct family words.',
          hint: 'Ayollar (Females) va erkaklar (Males) ustunlariga mos qarindoshlik so‘zlarini yozing.',
          figures: [
            { src: 'assets/p40_1.jpg', caption: 'Oxford Navigate B1 · 40-bet · Females' },
            { src: 'assets/p40_2.jpg', caption: 'Oxford Navigate B1 · 40-bet · Males' }
          ],
          headers: ['Females', 'Males'],
          rows: [
            ['aunt', { example: 'uncle' }],
            [{ ans: 'cousin' }, 'cousin'],
            ['daughter', { ans: 'son' }],
            [{ ans: 'grandmother' }, 'grandfather'],
            ['great-grandmother', { ans: 'great-grandfather' }],
            [{ ans: 'half-sister' }, 'half-brother'],
            ['mother-in-law', { ans: 'father-in-law' }],
            [{ ans: 'niece' }, 'nephew'],
            ['stepmother', { ans: 'stepfather' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Oila suhbatlari (2)',
          category: 'Vocabulary · family',
          title: '2. Complete the words in the conversations.',
          hint: 'Qavs ichidagi bosh harflarga qarab oilaga oid to‘g‘ri so‘z yoki iborani to‘liq yozing.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Is that your boyfriend? — B: Yes, his name\'s Rashid. We\'re a', example: 'couple', after: '.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Have you got any brothers or sisters? — B: No, I haven\'t. I\'m an (o... ch...)', ans: 'only child', after: '.', width: 130 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Have you got a large family? — B: Yes, but I only see my (r...)', ans: 'relatives', after: 'at weddings.', width: 125 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Has your friend left her husband? — B: Yes. They\'re going to (g... d...)', ans: 'get divorced', after: '.', width: 140 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'You look exactly like your sister. — B: Yes, we\'re (tw...)', ans: 'twins', after: '.', width: 105 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Are you married? — B: No, I\'m a (s... p...)', ans: 'single parent', after: '.', width: 145 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'How many children would you like? — B: Two or three. But I\'d also like to (a...)', ans: 'adopt', after: 'one.', width: 110 }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'Is your sister going out with Matt? — B: Yes. They\'re going to (g... e...)', ans: 'get engaged', after: 'next month.', width: 140 }
              ]
            }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Dunyo oilalari (3)',
          category: 'Vocabulary · family',
          title: '3. Complete the article "Family facts around the world" with the words in the box.',
          hint: 'Qutidagi oilaga oid so‘zlarni maqoladagi bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            'couples', 'daughters', 'get divorced', 'grandfathers',
            'only child', 'relatives', { text: 'single parent', example: true }, 'uncles'
          ],
          items: [
            { before: 'However, more children live with a', example: 'single parent', after: 'in the Americas, Europe, Oceania and Africa than in the rest of the world.' },
            { before: 'In these families, it is the oldest relatives, such as grandmothers and', ans: 'grandfathers', after: ', who help to look after the younger children.' },
            { before: 'Sharing a house with other', ans: 'relatives', after: 'is more common in Asia, the Middle East, South America and Africa.' },
            { before: 'People in these areas often live with grandparents and great-grandparents, but some live with aunts and', ans: 'uncles', after: ', too.' },
            { before: '', ans: ['Couples', 'couples'], after: 'are more likely to be married in Africa, Asia and the Middle East.' },
            { before: 'In the Americas, Europe and Oceania more people', ans: 'get divorced', after: 'than in other places.' },
            { before: 'It is unusual for African families to have an', ans: 'only child', after: '.' },
            { before: 'In Nigeria, women usually have five or six sons and', ans: 'daughters', after: '.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Present perfect (5)',
          category: 'Grammar · present perfect simple',
          title: '5. Use the words to write present perfect simple sentences and questions.',
          hint: 'Berilgan so‘zlardan Present Perfect Simple (have/has + V3) zamonida darak, inkor yoki so‘roq gap yozing.',
          items: [
            { prompt: 'my grandfather / give me / his old car', example: 'My grandfather has given me his old car.' },
            { prompt: 'they / not hear / from their son this week', full: true, ans: ['They haven\'t heard from their son this week.', 'They have not heard from their son this week.'] },
            { prompt: 'your friend / ever / speak / to her stepbrother?', full: true, ans: 'Has your friend ever spoken to her stepbrother?' },
            { prompt: 'I / never / meet / my cousins in Australia', full: true, ans: ['I\'ve never met my cousins in Australia.', 'I have never met my cousins in Australia.'] },
            { prompt: 'my sister / find / a new boyfriend', full: true, ans: ['My sister has found a new boyfriend.', 'My sister\'s found a new boyfriend.'] },
            { prompt: 'we / not see / our great-grandparents recently', full: true, ans: ['We haven\'t seen our great-grandparents recently.', 'We have not seen our great-grandparents recently.'] },
            { prompt: 'my mother-in-law / never / invite us / for a meal', full: true, ans: ['My mother-in-law has never invited us for a meal.', 'My mother-in-law\'s never invited us for a meal.'] },
            { prompt: 'you / ever / fall / down the stairs?', full: true, ans: 'Have you ever fallen down the stairs?' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Perfect vs Past (6)',
          category: 'Grammar · present perfect simple and past simple',
          title: '6. Choose the correct option to complete the sentences.',
          hint: 'Aniq o‘tgan vaqt (last week, yesterday, when I was young) uchun Past Simple, umumiy tajriba uchun Present Perfect tanlang.',
          items: [
            { before: 'Have you ever lent money to your family? — No, but I', options: ['\'ve lent', 'lent'], after: 'money to a friend last week.', ans: 'lent', example: true },
            { before: 'Have you ever been camping? — Yes, but we', options: ['haven\'t enjoyed', 'didn\'t enjoy'], after: 'it last time.', ans: 'didn\'t enjoy' },
            { before: 'Have you been on a plane? — No, I', options: ['haven\'t flown', 'didn\'t fly'], after: 'before.', ans: 'haven\'t flown' },
            { before: 'Have you ever seen the Eiffel Tower? — Yes, I', options: ['\'ve lived', 'lived'], after: 'in Paris when I was young.', ans: 'lived' },
            { before: 'Have you ever done yoga? — Yes, I', options: ['\'ve had', 'had'], after: 'a yoga class yesterday.', ans: 'had' },
            { before: 'Have you ever driven on the motorway? — Yes, I', options: ['\'ve done', 'did'], after: 'it lots of times.', ans: '\'ve done' },
            { before: 'Have you ever been to China? — No, but I', options: ['\'ve been', 'went'], after: 'to Japan a few years ago.', ans: 'went' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Ferrari suhbati (7)',
          category: 'Grammar · present perfect simple and past simple',
          title: '7. Complete the conversation with the correct present perfect simple or past simple form of the verb in brackets.',
          hint: 'Qavsdagi ega va fe’lni suhbat mazmuniga ko‘ra Present Perfect Simple yoki Past Simple shaklida yozing.',
          figureImg: 'assets/p41_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 41-bet · Driving a Ferrari',
          lines: [
            { speaker: 'A', side: 'a', text: '{{ex:Have you ever done}} (you/ever/do) anything really exciting?' },
            { speaker: 'B', side: 'b', text: 'Well, {{2}} (I/not/travel) into space, if that\'s what you mean! But, yes, {{3}} (I/drive) a Ferrari.' },
            { speaker: 'A', side: 'a', text: 'Really? When {{4}} (you/do) that?' },
            { speaker: 'B', side: 'b', text: 'Last year. {{5}} (my girlfriend/give) me 30 minutes in a Ferrari as a present.' },
            { speaker: 'A', side: 'a', text: 'How far {{6}} (you/go)?' },
            { speaker: 'B', side: 'b', text: '{{7}} (I/not/drive) very far — about 50 km.' },
            { speaker: 'A', side: 'a', text: '{{8}} (you/enjoy) it?' },
            { speaker: 'B', side: 'b', text: 'Yes, it was fun.' },
            { speaker: 'A', side: 'a', text: 'What about your girlfriend? {{9}} (she/ever/do) anything similar?' },
            { speaker: 'B', side: 'b', text: 'Yes, she loves exciting sports and she often goes skiing and surfing. {{10}} (she/climb) Everest too, and {{11}} (she/fly) a helicopter. But {{12}} (she/not/jump) out of a plane. I\'m going to give her a parachute jump for her next birthday!' }
          ],
          key: {
            '2': ['I haven\'t travelled', 'I have not travelled', 'I haven\'t traveled', 'I have not traveled'],
            '3': ['I\'ve driven', 'I have driven'],
            '4': 'did you do',
            '5': 'My girlfriend gave',
            '6': 'did you go',
            '7': ['I didn\'t drive', 'I did not drive'],
            '8': 'Did you enjoy',
            '9': 'Has she ever done',
            '10': ['She\'s climbed', 'She has climbed'],
            '11': ['she\'s flown', 'she has flown'],
            '12': ['she hasn\'t jumped', 'she has not jumped']
          }
        }
      ]
    },

    // ==================== 6.3 ====================
    {
      code: '6.3',
      title: 'Vocabulary development',
      pages: '42',
      desc: 'Vocabulary development (adjective prefixes) & Unit 6 vocabulary review',
      ican: [
        'understand and use adjective prefixes.',
        'review character and family vocabulary.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Old qo‘shimchalar (1)',
          category: 'Vocabulary · adjective prefixes',
          title: '1. Sort the adjectives into the correct negative prefix column: dis-, un- or im-.',
          hint: 'Har bir sifatning zid ma’nosini yasaydigan old qo‘shimchani (dis-, un-, im-) tanlang.',
          buckets: ['dis-', 'un-', 'im-'],
          words: [
            { word: 'fair', bucket: 1, example: true },
            { word: 'friendly', bucket: 1 },
            { word: 'happy', bucket: 1 },
            { word: 'healthy', bucket: 1 },
            { word: 'honest', bucket: 0 },
            { word: 'kind', bucket: 1 },
            { word: 'lucky', bucket: 1 },
            { word: 'necessary', bucket: 1 },
            { word: 'organized', bucket: 0 },
            { word: 'patient', bucket: 2 },
            { word: 'pleasant', bucket: 1 },
            { word: 'polite', bucket: 2 },
            { word: 'possible', bucket: 2 },
            { word: 'usual', bucket: 1 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Prefiksli suhbatlar (2)',
          category: 'Vocabulary · adjective prefixes',
          title: '2. Complete the conversations with eight negative adjectives from exercise 1.',
          hint: '1-mashqdagi zid ma’noli sifatlardan (unusual, impossible, unhealthy, dishonest, impolite, unpleasant, disorganized, unhappy) mosini yozing.',
          figureImg: 'assets/p42_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 42-bet · Unusual hats',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Does anyone in your family wear strange clothes? — B: Yes, I\'ve got an aunt who wears', example: 'unusual', after: 'hats.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Did you find the homework difficult? — B: I couldn\'t do it. It was', ans: 'impossible', after: '.', width: 130 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'What do you do to keep fit? — B: Nothing. I\'m really', ans: 'unhealthy', after: 'at the moment.', width: 125 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Does your niece tell lies? — B: Yes, she\'s a bit', ans: 'dishonest', after: '.', width: 125 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Why are those children rude? — B: They\'re always', ans: 'impolite', after: '.', width: 120 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'What\'s that horrible smell? — B: I don\'t know, but it\'s very', ans: 'unpleasant', after: '.', width: 130 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'Is your husband tidy? — B: No, he\'s a bit', ans: ['disorganized', 'disorganised'], after: '.', width: 140 }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'Why is your brother sad? — B: He\'s', ans: 'unhappy', after: 'because he\'s getting divorced.', width: 120 }
              ]
            }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Zid sifatlar (3)',
          category: 'Vocabulary review · character adjectives',
          title: '3. Complete the table with the opposite adjectives for describing character: confident, lazy, sociable, stupid, untidy.',
          hint: 'Berilgan 5 ta so‘zdan jadvaldagi bo‘sh o‘rinlarni to‘ldiring.',
          headers: ['Adjective', 'Opposite'],
          rows: [
            ['clever / smart', { example: 'stupid' }],
            [{ ans: 'confident' }, 'shy'],
            ['hard-working', { ans: 'lazy' }],
            [{ ans: 'sociable' }, 'unsociable'],
            ['tidy', { ans: 'untidy' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Oila so‘zlari (4)',
          category: 'Vocabulary review · family',
          title: '4. Complete the family words.',
          hint: 'Tushib qolgan unlilarni qo‘yib, oila so‘zlarini to‘liq shaklda yozing.',
          items: [
            { before: 'c _ _ s _ n ->', example: 'cousin', after: '' },
            { before: 'gr _ _ t-gr _ ndm _ th _ r ->', ans: 'great-grandmother', after: '', width: 180 },
            { before: 'h _ lf-s _ st _ r ->', ans: 'half-sister', after: '', width: 140 },
            { before: 'n _ ph _ w ->', ans: 'nephew', after: '', width: 120 },
            { before: 'c _ _ pl _ ->', ans: 'couple', after: '', width: 120 },
            { before: 'g _ t _ ng _ g _ d ->', ans: 'get engaged', after: '', width: 140 },
            { before: 'r _ l _ t _ v _ s ->', ans: 'relatives', after: '', width: 130 },
            { before: 'tw _ ns ->', ans: 'twins', after: '', width: 110 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Prefikslar jadvali (5)',
          category: 'Vocabulary review · adjective prefixes',
          title: '5. Complete the table with the opposite form of the adjectives in the box: friendly, healthy, lucky, organized, pleasant, polite.',
          hint: 'Qutidagi sifatlarga mos dis-, im-, un- old qo‘shimchasini qo‘shib jadvalni to‘ldiring.',
          headers: ['Prefix', 'Root adjective', 'Opposite form'],
          rows: [
            ['dis-', 'organized', { example: 'disorganized' }],
            ['im-', 'polite', { ans: 'impolite' }],
            ['un-', 'friendly', { ans: 'unfriendly' }],
            ['un-', 'healthy', { ans: 'unhealthy' }],
            ['un-', 'lucky', { ans: 'unlucky' }],
            ['un-', 'pleasant', { ans: 'unpleasant' }]
          ]
        }
      ]
    },

    // ==================== 6.4 ====================
    {
      code: '6.4',
      title: 'Speaking and writing',
      pages: '43',
      desc: 'Writing (responding to news on social media; just, already, yet) & Speaking (giving and responding to news)',
      ican: [
        'understand and use adjective prefixes.',
        'give and respond to news.',
        'use the present perfect simple with just, already and yet.'
      ],
      exercises: [
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri javobni o‘chiring',
          category: 'Writing · responding to news on social media',
          title: '1. Cross out the INCORRECT response to each social media post.',
          hint: 'Har bir postga mantiqan mos KELMAYDIGAN bitta javob ustiga bosing.',
          items: [
            { before: 'Tony: "Holiday cancelled. Not happy!" — Kristine:', words: ['Bad luck!', 'I\'m SO jealous!', 'Sorry to hear that.'], after: '', wrongIdx: 1, example: true },
            { before: 'Marta: "Just arrived at the airport. Barbados here we come!" — Sarah:', words: ['You lucky thing!', 'Have a fab time!', 'Get well soon.'], after: '', wrongIdx: 2 },
            { before: 'Mary: "Great news — won my tennis match!" — John:', words: ['Congratulations!', 'Thinking of you.', 'Well done!'], after: '', wrongIdx: 1 },
            { before: 'Jill: "Bad back — can\'t move!" — Stuart:', words: ['Get well soon.', 'Good luck!', 'Hope you feel better soon.'], after: '', wrongIdx: 1 },
            { before: 'Doris: "My new niece — isn\'t she beautiful!" — Dominique:', words: ['You\'ll be fine.', 'Great pic.', 'Love the pic!'], after: '', wrongIdx: 0 },
            { before: 'Eldon: "Driving test tomorrow ..." — Ania:', words: ['Best of luck!', 'Fingers crossed!', 'Well done!'], after: '', wrongIdx: 2 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'just, already, yet',
          category: 'Writing · present perfect with just, already, yet',
          title: '2. Complete the sentences with just, already or yet.',
          hint: 'Hozirgina (just), allaqachon (already) va hali/savolda (yet) so‘zlaridan mosini tanlang.',
          options: ['just', 'already', 'yet'],
          items: [
            { before: 'He\'s', ans: 'just', after: 'left the office — if you run, you might see him in the car park.' },
            { before: 'They\'ve', ans: 'already', after: 'booked their flights to Goa in September, so you don\'t need to do it for them.' },
            { before: 'Have you seen the new Scarlet Johansson film', ans: 'yet', after: '?' },
            { before: 'He\'s', ans: 'already', after: 'seen his exam results online, he doesn\'t need to go to the school.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Yangiliklarga munosabat',
          category: 'Speaking · giving and responding to news',
          title: '3. Choose the correct options to complete the conversations.',
          hint: 'Yaxshi va yomon yangiliklarga mos keladigan javob iboralarini tanlang.',
          items: [
            { before: 'Conv. 1 — A: Hey, Becky.', options: ['Guess what?', 'Never mind.'], after: 'B: What? A: I\'m getting engaged!', ans: 'Guess what?', example: true },
            { before: 'B: Congratulations!', options: ['That\'s great news!', 'What a pity!'], after: 'A: We\'re having a party on May 1st. Can you come?', ans: 'That\'s great news!' },
            { before: 'B: Yes, I\'d love to.', options: ['Oh dear. I\'m sorry.', 'I\'m really happy for you.'], after: '', ans: 'I\'m really happy for you.' },
            { before: 'Conv. 2 — B: My grandfather\'s in hospital. — A:', options: ['Oh no!', 'Oh wow!'], after: 'What\'s the problem?', ans: 'Oh no!' },
            { before: 'B: He fell over last night. — A:', options: ['Oh dear. I\'m sorry.', 'How amazing!'], after: '', ans: 'Oh dear. I\'m sorry.' },
            { before: 'B: He spent all night on the floor of the bathroom. — A:', options: ['That\'s wonderful!', 'What a shame!'], after: 'What have the doctors said?', ans: 'What a shame!' },
            { before: 'B: I don\'t know yet. I\'m going to visit him this evening. — A:', options: ['Never mind.', 'Guess what?'], after: 'I\'m sure he\'ll be OK.', ans: 'Never mind.' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Ikki suhbatni ajrating',
          category: 'Speaking · giving and responding to news',
          title: '4. Read the lines from two conversations. Decide if they belong to Conversation 1 or Conversation 2.',
          hint: 'Qatorlarni 1-suhbat (yaxshi yangilik — bola asrab olish) va 2-suhbat (yomon yangilik — ajrashish) guruhlariga ajrating.',
          buckets: ['Conversation 1 (Good news)', 'Conversation 2 (Bad news)'],
          words: [
            { word: 'A: Have you heard the news? About my sister and her husband?', bucket: 0, example: true },
            { word: 'A: I\'ve got some bad news for you, Danny.', bucket: 1, example: true },
            { word: 'B: What?', bucket: 1 },
            { word: 'B: No. What?', bucket: 0 },
            { word: 'A: Tom and Alice are getting divorced.', bucket: 1 },
            { word: 'A: They\'re adopting a baby.', bucket: 0 },
            { word: 'B: That\'s terrible! What happened?', bucket: 1 },
            { word: 'B: How exciting! When are they getting him?', bucket: 0 },
            { word: 'A: They\'re going to get him next month.', bucket: 0 },
            { word: 'A: Tom moved out last week.', bucket: 1 },
            { word: 'B: Oh wow! I can\'t wait to see him!', bucket: 0 },
            { word: 'B: How awful! I\'ll call Alice tonight.', bucket: 1 }
          ]
        }
      ]
    },

    // ==================== 6.5 ====================
    {
      code: '6.5',
      title: 'Reading for pleasure & Review 5-6',
      pages: '44-45',
      desc: 'Reading for pleasure (Little Rock) & Review: Units 5 and 6 (Grammar, Vocabulary & Speaking)',
      ican: [
        'read and understand a biographical extract (Little Rock).',
        'review grammar, vocabulary and speaking from Units 5 and 6.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Little Rock (o‘qish)',
          category: 'Reading for pleasure · Little Rock',
          title: '1-3. Look at the photo and read the extract from the biography of Martin Luther King. Then answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing va rasm hamda qisqacha xulosa bo‘yicha to‘g‘ri variantlarni tanlang.',
          figureImg: 'assets/p44_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 44-bet · Little Rock Central High School (1957)',
          passageTitle: 'Big trouble in Little Rock',
          passage: [
            'The story so far: Martin Luther King Junior (January 15th, 1929 – April 4th, 1968) was the leader of the African-American Civil Rights Movement. The incident in the extract took place just after he and his new wife moved back to the South of the United States.',
            'There were many other things in the South that needed to change. Schools were segregated: white children went to all-white schools, black children went to all-black schools. Although there were more black children than white children in the South, much more money was spent on white schools than on black schools.',
            'But in 1954 the law was changed. Now it was against the law to have different schools for black children and white children. The new law said that all schools had to take both black children and white children.',
            'Change came slowly to the South. Many white people hated the new law, and in many Southern states, they refused to obey it. Arkansas was one of these states. In the state capital, Little Rock, nine black students tried to enter the Central High School at the start of the 1957–58 school year. Little Rock soon became one of the most famous places in the story of the fight for civil rights.',
            'On 2 September, the night before the start of the new school year, the leader of the Arkansas government, Orval Faubus, ordered the National Guard to stand outside Central High School. He told them to stop any black student from entering the school, because he was afraid of trouble from protesters. The school was closed. But a judge said that Faubus could not use the National Guard to do something that was against the law. On 23 September the Little Rock police took the nine black students into Central High. A crowd of more than a thousand white people tried to stop the black students from entering. The crowd rioted and attacked the police. The pictures of the riot were seen all over the world, and many Americans were shocked to see such ugly attacks in their own country. Next day, the President of the United States, Dwight D. Eisenhower, ordered the army to Little Rock. A thousand soldiers entered Little Rock Central High School. Every morning the nine black children walked to the school, and every morning the soldiers protected them as they walked through crowds of angry whites.'
          ],
          items: [
            { q: 'Ex 1. Look at the photo. What kind of discrimination does it show?', options: ['age', 'racial', 'religious', 'sex'], ans: 'racial' },
            { q: 'Ex 3 (1). There were problems in the South because the local population wanted the schools to be ...', options: ['mixed', 'segregated'], ans: 'segregated', example: true },
            { q: 'Ex 3 (2). Change started to come in the 1950s when the law changed ...', options: ['and black children wanted to go to Central High School', 'and white children wanted to go to another school'], ans: 'and black children wanted to go to Central High School' },
            { q: 'Ex 3 (3). On 2nd September Orval Faubus tried to ...', options: ['break the law', 'enforce the law'], ans: 'break the law' },
            { q: 'Ex 3 (4). Later in the same month ...', options: ['there were more protests outside Central High', 'everything calmed down'], ans: 'there were more protests outside Central High' },
            { q: 'Ex 3 (5). The president ...', options: ['reacted to the situation', 'ignored the situation'], ans: 'reacted to the situation' },
            { q: 'Ex 3 (6). From then on the black children were protected ...', options: ['by soldiers', 'by police'], ans: 'by soldiers' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Takrorlash: Grammatika 1',
          category: 'Grammar · Review Units 5 and 6',
          title: 'Review 1. Choose the correct option to complete the sentences.',
          hint: '5- va 6-bo‘lim grammatikasi asosida to‘g‘ri variantni tanlang.',
          items: [
            { before: 'Alaska is the', options: ['larger', 'largest', 'most large', 'least large'], after: 'state in the USA.', ans: 'largest', example: true },
            { before: 'There weren\'t', options: ['any', 'little', 'much', 'some'], after: 'black US presidents before Barack Obama.', ans: 'any' },
            { before: 'We', options: ['go', 'has been', 'have been', 'went'], after: 'to Disneyland last year.', ans: 'went' },
            { before: 'You\'ll need', options: ['any', 'some', 'much', 'a little'], after: 'American dollars if you\'re going to the US.', ans: 'some' },
            { before: 'The United States was', options: ['a', 'an', '-', 'the'], after: 'country with problems in the 1950s and 1960s.', ans: 'a' },
            { before: '', options: ['Are', 'Did', 'Do', 'Have'], after: 'you ever been to San Francisco?', ans: 'Have' },
            { before: 'New York is', options: ['more', 'most', 'as', 'less'], after: 'important than Little Rock.', ans: 'more' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mahatma Gandi matni',
          category: 'Grammar · Review Units 5 and 6',
          title: 'Review 2. Complete the text about Mahatma Gandhi. Write one word in each space.',
          hint: 'Har bir bo‘sh joyga faqat bitta grammatik so‘z (artikl, miqdor so‘zi, yordamchi fe’l yoki qiyos so‘zi) yozing.',
          items: [
            { before: 'Mahatma Gandhi is one of the', example: 'most', after: 'famous human rights leaders who has ever lived.' },
            { before: 'There are few people who', ans: 'have', after: 'never heard of him.', width: 95 },
            { before: 'Gandhi was born in India in 1869, but after university he went to London to become', ans: 'a', after: 'lawyer.', width: 75 },
            { before: 'From there he went to South Africa, where he tried to help', ans: 'the', after: 'Indian immigrants who lived there.', width: 85 },
            { before: 'During his twenty years in South Africa, he went to prison', ans: 'many', after: 'times, but in the end conditions got better.', width: 95 },
            { before: 'Gandhi returned home in 1915, but the situation in India was almost as bad', ans: 'as', after: 'in South Africa because India had a British government.', width: 80 },
            { before: 'Gandhi protested against the British, but he was never violent. Soon', ans: 'lots', after: 'of people were following him.', width: 90 },
            { before: 'The British left India in 1947, but Gandhi was assassinated the following year. Since then, his birthday has', ans: 'been', after: 'a national holiday in India.', width: 95 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Farqli so‘z (Review 3)',
          category: 'Vocabulary · Review Units 5 and 6',
          title: 'Review 3. Cross out the word that is different in each group.',
          hint: 'Har bir qatordagi mavzuga mos kelmaydigan bitta ortiqcha so‘zni tanlang.',
          items: [
            { before: '', words: ['metal', 'cash', 'leather', 'plastic'], after: '', wrongIdx: 1, example: true },
            { before: '', words: ['lend', 'owe', 'adopt', 'borrow'], after: '', wrongIdx: 2 },
            { before: '', words: ['antique', 'confident', 'lazy', 'sociable'], after: '', wrongIdx: 0 },
            { before: '', words: ['only child', 'bank account', 'half-sister', 'single'], after: '', wrongIdx: 1 },
            { before: '', words: ['engaged', 'special', 'useful', 'valuable'], after: '', wrongIdx: 0 },
            { before: '', words: ['balance', 'change', 'uncle', 'rent'], after: '', wrongIdx: 2 },
            { before: '', words: ['smart', 'tidy', 'creative', 'divorced'], after: '', wrongIdx: 3 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Aung San Suu Kyi',
          category: 'Vocabulary · Review Units 5 and 6',
          title: 'Review 4. Complete the text with the words in the box.',
          hint: 'Qutidagi so‘zlarni Aung San Suu Kyi haqidagi matnga joylashtiring.',
          bank: [
            'amount', 'comfortable', 'couple',
            { text: 'ordinary', example: true },
            'patient', 'quiet', 'son'
          ],
          items: [
            { before: 'Aung San Suu Kyi is no', example: 'ordinary', after: 'woman. Because of her ideas, she spent more than twenty years of her life under house arrest at her home in Myanmar.' },
            { before: 'Towards the end, her house was not very', ans: 'comfortable', after: 'because she had no electricity.' },
            { before: 'But Ms Suu Kyi was', ans: 'patient', after: 'and today she is free.' },
            { before: 'She was born in Myanmar in 1945, but she went to university in Oxford, England, where she met her husband. The', ans: 'couple', after: 'got married in 1972' },
            { before: 'and had their first', ans: 'son', after: 'in 1973.' },
            { before: 'Ms Suu Kyi returned to Myanmar in 1988 to look after her mother, who was ill, and she stayed to protest against the government. The country\'s leaders put her under house arrest because they wanted her to be', ans: 'quiet', after: '.' },
            { before: 'In 1991, Ms Suu Kyi received the Nobel Peace Prize for her work, which came with a large', ans: 'amount', after: 'of money.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'So‘z yasash (Review 5)',
          category: 'Vocabulary · Review Units 5 and 6',
          title: 'Review 5. Complete the sentences with the correct form of the words in brackets.',
          hint: 'Qavs ichidagi so‘zlarga mos old yoki orqa qo‘shimcha qo‘shib yozing.',
          items: [
            { before: 'The staff in that shop are very', example: 'unfriendly', after: '. (friendly)' },
            { before: 'Moving house can be very', ans: 'stressful', after: '. (stress)', width: 125 },
            { before: 'That was very', ans: 'dishonest', after: 'of you to take that money without asking. (honest)', width: 125 },
            { before: 'Is this film', ans: 'suitable', after: 'for children to watch? (suit)', width: 120 },
            { before: 'The party was a', ans: 'disappointment', after: '— nobody enjoyed it. (disappoint)', width: 160 },
            { before: 'I keep all my most valuable', ans: 'possessions', after: 'on my chest of drawers. (possess)', width: 145 }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'So‘z tartibi (Review 6)',
          category: 'Speaking · Review Units 5 and 6',
          title: 'Review 6. Put the words in the correct order to make sentences.',
          hint: '5- va 6-bo‘lim og‘zaki nutq iboralarini to‘g‘ri tartibda tering.',
          items: [
            { words: ['forgotten', 'English', 'the', 'in', 'I\'ve', 'word'], example: 'I\'ve forgotten the word in English.' },
            { words: ['really', 'you', 'happy', 'I\'m', 'for'], ans: 'I\'m really happy for you.' },
            { words: ['you', 'news', 'heard', 'Have', 'the'], ans: 'Have you heard the news?' },
            { words: ['what', 'for', 'I\'m', 'That\'s', 'looking'], ans: 'That\'s what I\'m looking for.' },
            { words: ['open', 'use', 'doors', 'it', 'You', 'to'], ans: 'You use it to open doors.' }
          ]
        }
      ]
    }
  ]
};
