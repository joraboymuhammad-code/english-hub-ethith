window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 6,
  title: 'The past',
  subtitle: 'was/were, time expressions, past simple regular verbs, verb collocations, adverbs of degree, showing interest & Review (Units 5-6)',
  lessons: [
    // ==================== 6.1 ====================
    {
      code: '6.1',
      title: "Don't give up!",
      pages: '38-39',
      desc: 'Grammar (was and were) & Vocabulary (time expressions)',
      ican: [
        'use was/were to talk about the past.',
        'use time expressions (in, last, ago).'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'was / were',
          category: 'Grammar · was and were',
          title: '1. Make positive (+) or negative (-) sentences, or questions (?) using the past form of be.',
          hint: 'Berilgan so‘zlardan was / were / wasn\'t / weren\'t yordamida darak (+), inkor (-) yoki so‘roq (?) gap tuzing.',
          items: [
            { prompt: '(+) the co-founders of Microsoft / Bill Gates and Paul Allen', example: 'The co-founders of Microsoft were Bill Gates and Paul Allen.' },
            { prompt: '(?) the restaurant / expensive', full: true, ans: 'Was the restaurant expensive?' },
            { prompt: '(-) Harry\'s meal / very good', full: true, ans: ["Harry's meal wasn't very good.", "Harry's meal was not very good."] },
            { prompt: '(+) I / very tired last night', full: true, ans: 'I was very tired last night.' },
            { prompt: '(?) where / you / yesterday', full: true, ans: 'Where were you yesterday?' },
            { prompt: '(-) we / late for work this morning', full: true, ans: ["We weren't late for work this morning.", 'We were not late for work this morning.'] },
            { prompt: '(?) why / Vincent van Gogh / famous', full: true, ans: 'Why was Vincent van Gogh famous?' },
            { prompt: '(-) I / born in England', full: true, ans: ["I wasn't born in England.", 'I was not born in England.'] }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'IKEA tarixi',
          category: 'Grammar · was and were',
          title: '2. Choose the correct options to complete the article "IKEA is born".',
          hint: 'Birlik otlar uchun was/wasn\'t, ko‘plik otlar uchun were/weren\'t ni aylana ichiga oling.',
          figureImg: 'assets/p38_1.jpg',
          figureCaption: 'IKEA is born — Ingvar Kamprad (Workbook p.38)',
          items: [
            { before: 'Ingvar Kamprad', options: ['was', 'were'], after: 'the founder of the furniture company IKEA.', ans: 'was', example: true },
            { before: 'He', options: ['was', 'were'], after: 'born in 1926 in Sweden.', ans: 'was' },
            { before: 'His parents', options: ["wasn't", "weren't"], after: 'rich –', ans: "weren't" },
            { before: 'they', options: ['was', 'were'], after: 'farmers', ans: 'were' },
            { before: 'and the family home', options: ['was', 'were'], after: 'near a small village in the south of Sweden.', ans: 'was' },
            { before: 'Ingvar', options: ["wasn't", "weren't"], after: 'interested in farming. He started IKEA in his uncle\'s kitchen in 1943.', ans: "wasn't" },
            { before: 'His first products', options: ['was', 'were'], after: 'pencils and other small items.', ans: 'were' },
            { before: 'There', options: ["wasn't", "weren't"], after: 'any IKEA stores before 1958 –', ans: "weren't" },
            { before: 'it', options: ['was', 'were'], after: 'only possible to buy things from IKEA by mail.', ans: 'was' },
            { before: 'The first IKEA store', options: ['was', 'were'], after: 'in Sweden, but now there are stores around the world.', ans: 'was' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'IKEA savollari',
          category: 'Grammar · was/were questions & short answers',
          title: '3. Read the article in exercise 2 again. Complete the questions with Was or Were, then write short answers.',
          hint: 'Savol boshiga Was yoki Were yozing va matnga qarab qisqa javob bering.',
          figureImg: 'assets/p38_1.jpg',
          figureCaption: 'IKEA is born (Workbook p.38)',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'Q', before: '', example: 'Was', after: 'Ingvar Kamprad born in Sweden?' },
                { speaker: 'A', before: '', example: 'Yes, he was.', after: '' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Were', after: 'his parents rich?', width: 80 },
                { speaker: 'A', before: '', ans: ["No, they weren't.", 'No, they were not.'], after: '', wide: true }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Were', after: 'they farmers?', width: 80 },
                { speaker: 'A', before: '', ans: 'Yes, they were.', after: '', wide: true }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Was', after: 'Ingvar interested in farming?', width: 80 },
                { speaker: 'A', before: '', ans: ["No, he wasn't.", 'No, he was not.'], after: '', wide: true }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'Q', before: '', ans: 'Was', after: 'IKEA furniture on sale in 1950?', width: 80 },
                { speaker: 'A', before: '', ans: 'Yes, it was.', after: '', wide: true }
              ]
            }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'So‘z tartibi',
          category: 'Vocabulary · time expressions',
          title: '6. Put the words in the right order to make sentences.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtirib o‘tgan zamon gaplarini tuzing.',
          items: [
            { words: ['her', 'Jackie', 'in', 'hour', 'ago', 'was', 'office', 'an', 'half'], example: 'Jackie was in her office half an hour ago.' },
            { words: ['in', 'London', 'Olympics', 'The', '2012', 'were', 'last'], ans: 'The last London Olympics were in 2012.' },
            { words: ['There', 'night', 'was', 'match', 'an', 'last', 'football', 'important'], ans: 'There was an important football match last night.' },
            { words: ['year', 'Spain', 'We', 'in', 'were', 'last'], ans: 'We were in Spain last year.' },
            { words: ['morning', 'was', 'tired', 'I', 'this', 'very'], ans: 'I was very tired this morning.' },
            { words: ['Albert', 'Einstein', 'nineteenth', 'in', 'century', 'born', 'the', 'was'], ans: 'Albert Einstein was born in the nineteenth century.' },
            { words: ['a', 'staff', 'meeting', 'few', 'There', 'days', 'was', 'ago', 'a'], ans: 'There was a staff meeting a few days ago.' },
            { words: ['in', 'hospital', 'She', 'two', 'ago', 'was', 'months'], ans: 'She was in hospital two months ago.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Vaqt tartibi',
          category: 'Vocabulary · time expressions',
          title: '7. Look at the events in exercise 6. Put them in order, with the most recent event first (NOW -> oldest).',
          hint: 'Voqealarni eng yaqin vaqtdan (NOW) eng eski vaqtgacha ketma-ket joylashtiring.',
          bank: [
            { text: 'Jackie was in her office half an hour ago.', example: true },
            'I was very tired this morning.',
            'There was an important football match last night.',
            'There was a staff meeting a few days ago.',
            'She was in hospital two months ago.',
            'We were in Spain last year.',
            'The last London Olympics were in 2012.',
            'Albert Einstein was born in the nineteenth century.'
          ],
          items: [
            { before: 'NOW (most recent) ->', example: 'Jackie was in her office half an hour ago.', after: '' },
            { before: '2nd most recent ->', ans: 'I was very tired this morning.', after: '' },
            { before: '3rd ->', ans: 'There was an important football match last night.', after: '' },
            { before: '4th ->', ans: 'There was a staff meeting a few days ago.', after: '' },
            { before: '5th ->', ans: 'She was in hospital two months ago.', after: '' },
            { before: '6th ->', ans: 'We were in Spain last year.', after: '' },
            { before: '7th ->', ans: 'The last London Olympics were in 2012.', after: '' },
            { before: '8th (oldest) ->', ans: 'Albert Einstein was born in the nineteenth century.', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'in / last / ago',
          category: 'Vocabulary · time expressions',
          title: '8. Complete the text "Family History". Use the word/phrase/date in (brackets) and add in, last or ago.',
          hint: 'Qavs ichidagi so‘zga in, last yoki ago qo‘shib to‘g‘ri vaqt iborasini yozing.',
          items: [
            { before: 'My father-in-law, Glen, was a police officer, but he retired', example: 'in 2006', after: '(2006).' },
            { before: 'Now he enjoys researching his family history.', ans: ['Last month', 'last month'], after: '(month) he was in York and this week he\'s in Cambridge.', width: 135 },
            { before: '', ans: ['Two years ago', 'two years ago'], after: '(two years), he was in Wales.', width: 145 },
            { before: 'He was there because', ans: ['in the 19th century', 'in the nineteenth century'], after: '(the 19th century) his grandparents were farmers in Wales.', width: 175 },
            { before: 'It was', ans: 'a long time ago', after: '(a long time), but the farm is there today!', width: 155 },
            { before: '', ans: ['Last year', 'last year'], after: '(year) he was in Canada –', width: 120 },
            { before: 'Glen\'s aunt moved to Canada', ans: 'in 1935', after: '(1935) and Glen has some cousins in Toronto.', width: 110 },
            { before: 'He was really happy to meet them when he was there', ans: 'in the summer', after: '(the summer).', width: 145 },
            { before: 'My husband and I were at Glen\'s house', ans: 'last night', after: '(night) and he showed us his photos of Wales and Canada.', width: 125 }
          ]
        }
      ]
    },

    // ==================== 6.2 ====================
    {
      code: '6.2',
      title: 'Stories',
      pages: '40-41',
      desc: 'Grammar (past simple regular verbs) & Vocabulary (common regular verb collocations)',
      ican: [
        'use regular verbs to talk about what happened in the past.',
        'use common collocations.'
      ],
      exercises: [
        {
          type: 'table_fill',
          shortTitle: 'Past simple shakli',
          category: 'Grammar · past simple regular verbs',
          title: '1. Write the past simple for each of the verbs.',
          hint: 'Jadvaldagi to‘g‘ri fe’llarning Past Simple (-ed / -d / -ied) shaklini yozing.',
          headers: ['Infinitive', 'Past simple', 'Infinitive', 'Past simple'],
          rows: [
            ['1 carry', { example: 'carried' }, '7 look', { ans: 'looked' }],
            ['2 close', { ans: 'closed' }, '8 love', { ans: 'loved' }],
            ['3 collect', { ans: 'collected' }, '9 play', { ans: 'played' }],
            ['4 copy', { ans: 'copied' }, '10 relax', { ans: 'relaxed' }],
            ['5 earn', { ans: 'earned' }, '11 return', { ans: 'returned' }],
            ['6 enjoy', { ans: 'enjoyed' }, '12 try', { ans: 'tried' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Bankomat tarixi',
          category: 'Grammar · past simple regular verbs',
          title: '2. Complete the article "The story of the cashpoint". Use the past simple of the verbs in (brackets).',
          hint: 'Qavs ichidagi fe’llarni Past Simple shaklida yozing.',
          figureImg: 'assets/p40_1.jpg',
          figureCaption: 'The story of the cashpoint (Workbook p.40)',
          items: [
            { before: 'There weren\'t any cash machines (sometimes called \'cashpoints\') until the 1960s. When people', example: 'wanted', after: '(want) to take out money from their bank,' },
            { before: 'they usually', ans: 'visited', after: '(visit) the bank', width: 105 },
            { before: 'and', ans: 'waited', after: '(wait) in a line to speak to one of the bank workers.', width: 105 },
            { before: 'Banks', ans: 'opened', after: '(open) during the week and on Saturday mornings.', width: 105 },
            { before: 'This was a problem if you', ans: 'needed', after: '(need) money at any other time.', width: 105 },
            { before: 'John Shepherd-Barron', ans: 'studied', after: '(study) at the University of Cambridge', width: 110 },
            { before: 'and he', ans: 'worked', after: '(work) for De La Rue, a company that made banknotes for different countries.', width: 105 },
            { before: 'One day, John', ans: 'arrived', after: '(arrive) at his bank, but it was closed and he couldn\'t get any money.', width: 105 },
            { before: 'He', ans: 'noticed', after: '(notice) the vending machines', width: 105 },
            { before: 'that people', ans: 'used', after: '(use) to buy drinks and food', width: 95 },
            { before: 'and he', ans: 'decided', after: '(decide) that it was possible to have a \'money vending machine\'.', width: 110 },
            { before: 'He', ans: 'talked', after: '(talk) to Barclays – a British bank –', width: 105 },
            { before: 'and they', ans: 'liked', after: '(like) his idea. That was in 1965. Today there are over two million cash machines around the world.', width: 100 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Fe’l tanlab yozish',
          category: 'Grammar · past simple verbs',
          title: '3. Choose one word from each group to complete the sentence and write it in the past simple.',
          hint: 'Har bir gap tepasidagi 3 ta fe’ldan mosini tanlab, Past Simple shaklida yozing.',
          items: [
            { prompt: 'live / look / close:', before: 'I', example: 'lived', after: 'in Bangladesh when I was a child.' },
            { prompt: 'change / believe / prepare:', before: 'The Lobi people of ancient Ghana', ans: 'believed', after: 'snake money helped them to stay safe.', width: 115 },
            { prompt: 'watch / listen / enjoy:', before: 'We', ans: 'listened', after: 'to the radio when we were in the car.', width: 115 },
            { prompt: 'start / practise / collect:', before: 'Sally', ans: 'started', after: 'her new job last week.', width: 110 },
            { prompt: 'copy / hurry / carry:', before: 'Sam', ans: 'carried', after: 'the shopping to his car.', width: 110 },
            { prompt: 'retire / return / turn:', before: 'Dan doesn\'t work now – he', ans: 'retired', after: 'when he was sixty-five.', width: 110 },
            { prompt: 'use / turn / pay:', before: 'In the past, people', ans: 'paid', after: 'for things with salt.', width: 100 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: '-ed talaffuzi',
          category: 'Pronunciation · -ed ending in past simple verbs',
          title: '4a. Cross out the verb which doesn\'t have the same -ed sound.',
          hint: 'Har bir qatordagi -ed qo‘shimchasi boshqacha talaffuz qilinadigan fe’lni bosib ustidan chizing.',
          items: [
            { before: '/d/:', pair: ['changed', 'returned', 'started'], after: '', wrongIdx: 2, example: true },
            { before: '/t/:', pair: ['called', 'looked', 'thanked'], after: '', wrongIdx: 0 },
            { before: '/ɪd/:', pair: ['collected', 'finished', 'included'], after: '', wrongIdx: 1 },
            { before: '/t/:', pair: ['worked', 'liked', 'posted'], after: '', wrongIdx: 2 },
            { before: '/d/:', pair: ['believed', 'noticed', 'prepared'], after: '', wrongIdx: 1 },
            { before: '/ɪd/:', pair: ['wanted', 'needed', 'used'], after: '', wrongIdx: 2 },
            { before: '/d/:', pair: ['waited', 'received', 'moved'], after: '', wrongIdx: 0 },
            { before: '/ɪd/:', pair: ['responded', 'watched', 'shouted'], after: '', wrongIdx: 1 },
            { before: '/t/:', pair: ['noticed', 'practised', 'turned'], after: '', wrongIdx: 2 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Fe’l birikmalari',
          category: 'Vocabulary · common regular verb collocations',
          title: '5. Match the beginnings 1-8 and endings a-h of the collocations.',
          hint: 'Fe’llarni mos ot yoki iboralar bilan chiziq orqali bog‘lang.',
          figures: [
            { src: 'assets/p41_1.jpg', caption: 'Preparing a meal (Workbook p.41)' },
            { src: 'assets/p41_2.jpg', caption: 'Moving house (Workbook p.41)' }
          ],
          left: [
            { n: 1, text: 'prepare a', example: true },
            { n: 2, text: 'receive an' },
            { n: 3, text: 'move' },
            { n: 4, text: 'post a' },
            { n: 5, text: 'shout at' },
            { n: 6, text: 'visit a' },
            { n: 7, text: 'enter a' },
            { n: 8, text: 'wait' }
          ],
          right: [
            { l: 'a', text: 'for a long time' },
            { l: 'b', text: 'competition' },
            { l: 'c', text: 'relative' },
            { l: 'd', text: 'house' },
            { l: 'e', text: 'email' },
            { l: 'f', text: 'letter' },
            { l: 'g', text: 'meal', example: true },
            { l: 'h', text: 'someone' }
          ],
          key: { 1: 'g', 2: 'e', 3: 'd', 4: 'f', 5: 'h', 6: 'c', 7: 'b', 8: 'a' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Suhbatda birikmalar',
          category: 'Vocabulary · verb collocations in past simple',
          title: '6. Complete the conversations with a collocation from exercise 5. Use the past simple form.',
          hint: '5-mashqdagi birikmalarni Past Simple shaklida suhbatlarga joylashtiring.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Does Molly still live in Manchester? B: No, she', example: 'moved house', after: 'last year. She lives in Birmingham now.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'You\'re late again, Mary. B: I know, I\'m sorry. There were no buses this morning – I', ans: 'waited for a long time', after: ', then I decided to walk.', wide: true }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'How was your birthday? B: Great! We stayed at home and Daniel', ans: 'prepared a meal', after: '. It was very nice.', wide: true }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Tony', ans: 'entered a competition', after: 'for a new car last week. B: Really? I hope he wins!', wide: true }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'How\'s Rim? B: She\'s fine. I', ans: 'received an email', after: 'from her yesterday. She\'s living in Saudi Arabia now.', wide: true }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'I can\'t remember the last time I', ans: 'shouted at someone', after: '. B: I can! It was a few weeks ago when Jamie showed you his pet snake.', wide: true }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'How long does it take for a postcard to get from here to Australia? B: About seven days, I think. My cousin', ans: 'posted a letter', after: 'to me from Sydney last week and it arrived here yesterday.', wide: true }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'When was the last time you', ans: 'visited a relative', after: '? B: Two months ago – all of my family live in Poland.', wide: true }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 6.3 ====================
    {
      code: '6.3',
      title: 'Vocabulary development',
      pages: '42',
      desc: 'Vocabulary development (adverbs of degree) & Unit 6 vocabulary review',
      ican: [
        'use adverbs of degree (a bit, quite, very, really).',
        'review time expressions and common regular verb collocations.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Daraja ravishlari',
          category: 'Vocabulary · adverbs of degree',
          title: '1. Put the adverbs of degree in (brackets) into the sentences.',
          hint: 'Qavs ichidagi daraja ravishini (very, quite, really, a bit) sifatdan OLDIN qo‘yib gapni qayta yozing.',
          items: [
            { prompt: 'There are a lot of old buildings in the city. (very)', example: 'There are a lot of very old buildings in the city.' },
            { prompt: 'It\'s common to see tourists in my town. (quite)', full: true, ans: "It's quite common to see tourists in my town." },
            { prompt: 'The palace that we visited was interesting. (really)', full: true, ans: 'The palace that we visited was really interesting.' },
            { prompt: 'The tour guide\'s talk was boring. (a bit)', full: true, ans: "The tour guide's talk was a bit boring." },
            { prompt: 'The people in the hotel were unfriendly. (very)', full: true, ans: 'The people in the hotel were very unfriendly.' },
            { prompt: 'The seats on the bus were uncomfortable. (a bit)', full: true, ans: 'The seats on the bus were a bit uncomfortable.' },
            { prompt: 'It\'s cold here in winter. (really)', full: true, ans: "It's really cold here in winter." },
            { prompt: 'It\'s expensive to have a holiday in England. (quite)', full: true, ans: "It's quite expensive to have a holiday in England." }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri daraja',
          category: 'Vocabulary · adverbs of degree',
          title: '2. Choose the best options to complete the sentences.',
          hint: 'Gapning umumiy ma’nosiga mos keladigan daraja ravishini tanlang (a bit salbiy sifatlar bilan ishlatiladi).',
          items: [
            { before: 'The museum was', options: ['a bit', 'very'], after: 'boring, but it was OK – I saw some interesting things there.', ans: 'a bit', example: true },
            { before: 'His French is', options: ['a bit', 'quite'], after: 'good, but he doesn\'t understand everything.', ans: 'quite' },
            { before: 'I think tourism is', options: ['really', 'a bit'], after: 'important for our town.', ans: 'really' },
            { before: 'Steve Jobs, the founder of Apple computers, was a', options: ['a bit', 'very'], after: 'successful businessman.', ans: 'very' },
            { before: 'The tickets for the art exhibition were', options: ['a bit', 'quite'], after: 'cheap.', ans: 'quite' },
            { before: 'I like my new boss. She\'s', options: ['very', 'quite'], after: 'friendly.', ans: 'very' },
            { before: 'It\'s', options: ['really', 'a bit'], after: 'hot today – the temperature is 39°C.', ans: 'really' },
            { before: 'We were', options: ['a bit', 'really'], after: 'late – we arrived five minutes after the start of the film.', ans: 'a bit' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'in / last / ago',
          category: 'Vocabulary review · time expressions',
          title: '4. Write the time expressions in the correct column: in, last or ago.',
          hint: 'Vaqt iboralarini in, last yoki ago ustunlariga to‘g‘ri ajrating.',
          buckets: ['in ...', 'last ...', '... ago'],
          words: [
            { word: 'the sixteenth century', bucket: 0, example: true },
            { word: '1974', bucket: 0 },
            { word: '2011', bucket: 0 },
            { word: 'a long time', bucket: 2 },
            { word: 'night', bucket: 1 },
            { word: 'the summer', bucket: 0 },
            { word: 'three months', bucket: 2 },
            { word: 'two weeks', bucket: 2 },
            { word: 'week', bucket: 1 },
            { word: 'year', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Birikmalar takrori',
          category: 'Vocabulary review · collocations',
          title: '5. Complete the collocations. Use words/phrases from the box.',
          hint: 'Fe’llarga mos keladigan ot va iboralarni qutidan tortib qo‘ying.',
          bank: [
            { text: 'a competition', example: true },
            'an email', 'house', 'a letter', 'a long time',
            'a meal', 'a relative', 'someone'
          ],
          items: [
            { before: 'enter', example: 'a competition', after: '' },
            { before: 'move', ans: 'house', after: '' },
            { before: 'post', ans: 'a letter', after: '' },
            { before: 'prepare', ans: 'a meal', after: '' },
            { before: 'receive', ans: 'an email', after: '' },
            { before: 'shout at', ans: 'someone', after: '' },
            { before: 'visit', ans: 'a relative', after: '' },
            { before: 'wait', ans: 'a long time', after: '' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Kuchli -> Kuchsiz',
          category: 'Vocabulary review · adverbs of degree',
          title: '6. Put the sentences in the right level from strong (100%) to weak (0%).',
          hint: 'Gaplarni daraja ravishining kuchiga qarab eng kuchlidan eng kuchsizga ajrating.',
          buckets: ['1. Strongest (very / really)', '2. Medium (quite)', '3. Weakest (a bit)'],
          words: [
            { word: "It's very expensive.", bucket: 0 },
            { word: "It's really boring.", bucket: 0 },
            { word: "It's quite hot.", bucket: 1 },
            { word: "It's a bit cold.", bucket: 2 }
          ]
        }
      ]
    },

    // ==================== 6.4 ====================
    {
      code: '6.4',
      title: 'Speaking and writing',
      pages: '43',
      desc: 'Speaking (showing interest as a listener) & Writing (write a tweet or a text message)',
      ican: [
        'show interest as a listener.',
        'write a tweet or a text message.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Yangilik turlari',
          category: 'Speaking · showing interest as a listener',
          title: '1. Read the sentences in each group. Match good news, bad news or interesting news to each group.',
          hint: 'Har bir guruhdagi xabarlarga mos sarlavhani (good news, bad news, interesting news) qo‘ying.',
          bank: ['bad news', 'interesting news', 'good news'],
          items: [
            { before: 'Column 1 ("The train is late again. / My boss is really angry with me. / Mark\'s grandfather died last week.") ->', ans: 'bad news', after: '' },
            { before: 'Column 2 ("I\'m starting a salsa class tomorrow. / Tom had an interview yesterday. / There\'s a Turkish film on TV tonight.") ->', ans: 'interesting news', after: '' },
            { before: 'Column 3 ("It\'s my daughter\'s wedding next week. / Emma passed her driving test! / It\'s stopped raining – we can go to the beach!") ->', ans: 'good news', after: '' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Javob iboralari',
          category: 'Speaking · showing interest as a listener',
          title: '2a. Read the phrases. Are they responses to good news, bad news or interesting news?',
          hint: 'Har bir munosabat iborasi qaysi turdagi xabarga javob ekanligini tanlang.',
          options: ['good news', 'bad news', 'interesting news'],
          items: [
            { before: "That's awful! ->", example: 'bad news', after: '' },
            { before: 'What a nightmare! ->', ans: 'bad news', after: '' },
            { before: 'Really? ->', ans: 'interesting news', after: '' },
            { before: "That's great! ->", ans: 'good news', after: '' },
            { before: "That's terrible! ->", ans: 'bad news', after: '' },
            { before: "That's amazing! ->", ans: 'interesting news', after: '' },
            { before: 'Poor you! ->', ans: 'bad news', after: '' },
            { before: "That's brilliant! ->", ans: 'good news', after: '' },
            { before: 'Oh no! ->', ans: 'bad news', after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Suhbatga javob',
          category: 'Speaking · showing interest as a listener',
          title: '3a. Choose the best way to complete the conversations.',
          hint: 'Suhbatdoshning xabariga eng mos javobni tanlang.',
          items: [
            { stem: 'A: My interview went really well. They offered me the job. B: ___', options: ["That's brilliant!", 'Really?'], ans: 'a', example: true },
            { stem: 'A: Julia and Mark are getting married. B: ___', options: ["That's great!", "That's awful!"], ans: 'a' },
            { stem: 'A: Our new neighbours moved into the house next door yesterday. B: ___', options: ['Really?', "That's amazing!"], ans: 'a' },
            { stem: "A: I've got a cold. B: ___", options: ["That's amazing!", 'Poor you!'], ans: 'b' },
            { stem: 'A: The bus is late again. B: ___', options: ['Oh no!', "That's brilliant!"], ans: 'a' },
            { stem: 'A: Our holiday was terrible! The hotel was awful, the people were really unfriendly and it rained every day so we couldn\'t go to the beach. B: ___', options: ['What a nightmare!', 'Really?'], ans: 'a' },
            { stem: 'A: My grandfather is 102 years old today. B: ___', options: ["That's terrible!", "That's amazing!"], ans: 'b' },
            { stem: 'A: Ken is really unhappy. The company he worked for closed last week and now he\'s unemployed. B: ___', options: ["That's brilliant!", "That's awful!"], ans: 'b' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Tvitlarni to‘ldirish',
          category: 'Writing · write a tweet or a text message',
          title: '4a. Put the missing words in the tweets to make full sentences.',
          hint: 'Qisqa tvitlardagi tushib qolgan so‘zlarni (I, Does, I\'m, Is, I\'ve, It was) qo‘shib to‘liq gap yozing.',
          items: [
            { prompt: 'Want to go to Istanbul in April. Anyone know a good hotel there?', full: true, ans: 'I want to go to Istanbul in April. Does anyone know a good hotel there?' },
            { prompt: 'Watching a great programme about famous singers. Anyone else watching it?', full: true, ans: ["I'm watching a great programme about famous singers. Is anyone else watching it?", 'I am watching a great programme about famous singers. Is anyone else watching it?'] },
            { prompt: 'Just waited an hour for the bus! So boring!', full: true, ans: ["I've just waited an hour for the bus! It was so boring!", 'I just waited an hour for the bus! It was so boring!'] }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Tvit javoblari',
          category: 'Writing · matching tweet replies',
          title: '4b. Match tweets 1-3 to replies a-c.',
          hint: 'Har bir tvitga mos keladigan javob xabarini chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'Want to go to Istanbul in April. Anyone know a good hotel there?' },
            { n: 2, text: 'Watching a great programme about famous singers. Anyone else watching it?' },
            { n: 3, text: 'Just waited an hour for the bus! So boring!' }
          ],
          right: [
            { l: 'a', text: 'Poor you! Home now? Want to meet for coffee later?' },
            { l: 'b', text: 'Really?! Only watched 5 minutes. Awful!' },
            { l: 'c', text: 'Try Hotel Empress Zoe. Went there last year. Really beautiful.' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'a' }
        }
      ]
    },

    // ==================== 6.5 ====================
    {
      code: '6.5',
      title: 'Stratford-upon-Avon & Review (Units 5-6)',
      pages: '44-45',
      desc: 'A guided tour of Stratford-upon-Avon & Review of Units 5 and 6',
      ican: [
        'understand information about William Shakespeare and Stratford-upon-Avon.',
        'review grammar, vocabulary and speaking from Units 5 and 6.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Shekspir',
          category: 'Reading · William Shakespeare',
          title: '1. Complete the text about William Shakespeare using the words in the box.',
          hint: 'Qutidagi so‘zlarni Uilyam Shekspir haqidagi matnga joylashtiring.',
          figureImg: 'assets/p44_2.jpg',
          figureCaption: 'William Shakespeare (Workbook p.44)',
          bank: [
            '1616', 'films', 'plays', 'town', { text: 'writer', example: true }
          ],
          items: [
            { before: 'William Shakespeare was a famous English poet,', example: 'writer', after: 'and actor who lived 400 years ago.' },
            { before: 'During his life he wrote many', ans: 'plays', after: 'and they are still popular today –' },
            { before: 'some of them are now', ans: 'films', after: '.' },
            { before: 'Shakespeare was born in the small English', ans: 'town', after: 'of Stratford-upon-Avon' },
            { before: 'and he died there in', ans: '1616', after: 'when he was fifty-two years old.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Stratford joylari',
          category: 'Vocabulary · Stratford-upon-Avon map',
          title: '2. Match the places in Stratford-upon-Avon to the definitions.',
          hint: 'Har bir ta’rifga mos joy nomini tanlab qo‘ying.',
          bank: [
            { text: "Shakespeare's birthplace", example: true },
            'Royal Shakespeare Theatre',
            'the Grammar School',
            'Bancroft Gardens',
            'tourist information centre',
            "Nash's House"
          ],
          items: [
            { before: 'The place where Shakespeare was born:', example: "Shakespeare's birthplace", after: '' },
            { before: 'A place where you can watch a play:', ans: 'Royal Shakespeare Theatre', after: '' },
            { before: 'A place where children go to learn:', ans: 'the Grammar School', after: '' },
            { before: 'A place where you can sit outside and relax:', ans: 'Bancroft Gardens', after: '' },
            { before: 'A place where visitors to Stratford-upon-Avon can find information:', ans: 'tourist information centre', after: '' },
            { before: 'A house where someone called Nash lived:', ans: "Nash's House", after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Review: Grammatika',
          category: 'Grammar · Review Units 5 and 6',
          title: '3. (Review Ex 1) Choose the correct form.',
          hint: '5 va 6-bo‘lim grammatikasiga (can/could, present simple/continuous) qarab to‘g‘ri shaklni tanlang.',
          items: [
            { before: 'Martine is at the newsagent\'s. She', options: ['buys', "'s buying"], after: 'a newspaper.', ans: "'s buying", example: true },
            { before: '', options: ['Could', 'Can'], after: 'you drive when you were seventeen?', ans: 'Could' },
            { before: 'I\'m sorry I', options: ["couldn't", "can't"], after: 'phone you yesterday. I didn\'t have my phone.', ans: "couldn't" },
            { before: 'Jim\'s car is at the garage so he', options: ['takes', "'s taking"], after: 'the bus to town today.', ans: "'s taking" },
            { before: 'I can\'t talk to you now – I', options: ["'m working", 'work'], after: '.', ans: "'m working" },
            { before: 'You', options: ['can', 'could'], after: 'use credit cards in most shops now.', ans: 'can' },
            { before: 'We', options: ["don't usually pay", "'m not usually paying"], after: 'for things with cash.', ans: "don't usually pay" },
            { before: 'A: Mark\'s in the kitchen. B: What', options: ['does he cook', 'is he cooking'], after: '?', ans: 'is he cooking' },
            { before: 'Tanya was busy and she couldn\'t', options: ['to go', 'go'], after: 'to the meeting.', ans: 'go' },
            { before: 'My children', options: ["don't like", "aren't liking"], after: 'their new teacher.', ans: "don't like" }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Internetdan oldin',
          category: 'Grammar · Review Units 5 and 6',
          title: '4. (Review Ex 2) Complete the article "Before the internet" with the past simple form of the verbs in (brackets). Use contractions where possible.',
          hint: 'Qavs ichidagi fe’llarni Past Simple shaklida (qisqartmalar bilan: wasn\'t, weren\'t) yozing.',
          items: [
            { before: 'It\'s difficult to believe that just over twenty years ago the internet', example: "wasn't", after: '(not be) here for us to use.' },
            { before: 'When the internet started there', ans: ["weren't", 'were not'], after: '(not be) many people with home computers –', width: 105 },
            { before: 'most people', ans: 'used', after: '(use) internet cafés to go online and check their emails or to play games', width: 95 },
            { before: 'and the cafés', ans: 'were', after: '(be) quite expensive to use.', width: 95 },
            { before: 'Today the internet plays an important part in our lives. Life', ans: 'was', after: '(be) very different for our parents.', width: 90 },
            { before: 'They', ans: 'walked', after: '(walk) into shops to do their shopping,', width: 100 },
            { before: 'they', ans: 'looked', after: '(look) for information in books to find the answers to their questions,', width: 100 },
            { before: 'they', ans: 'chatted', after: '(chat) to friends in the street or on the phone', width: 105 },
            { before: 'and they', ans: 'played', after: '(play) games at home with their families.', width: 100 },
            { before: '', ans: 'Were', after: '(be) things better in the past or are they better now?', width: 90 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Review: Lug‘at 1',
          category: 'Vocabulary · Review Units 5 and 6',
          title: '5. (Review Ex 3) Complete the mini conversations with words from the box.',
          hint: 'Tepadagi 12 ta so‘zni 6 ta qisqa suhbatdagi bo‘sh joylarga joylashtiring.',
          bank: [
            "baker's", 'bit', 'blue', 'discount', 'glasses', 'gloves',
            { text: 'money', example: true }, 'really', 'return', 'sales', 'shoes', 'top'
          ],
          lines: [
            { speaker: '1 A', side: 'a', text: 'How much {{ex:money}} do you spend on clothes?' },
            { speaker: '1 B', side: 'b', text: 'I don\'t spend a lot – I usually buy my clothes in the {{2}}.' },
            { speaker: '2 A', side: 'a', text: 'This red dress is {{3}} nice.' },
            { speaker: '2 B', side: 'b', text: 'I prefer the {{4}} one.' },
            { speaker: '3 A', side: 'a', text: 'I bought these designer {{5}} online, but I can\'t walk in them.' },
            { speaker: '3 B', side: 'b', text: 'Can you {{6}} them and get your money back?' },
            { speaker: '4 A', side: 'a', text: 'I like the {{7}} you\'re wearing.' },
            { speaker: '4 B', side: 'b', text: 'Thanks – I bought it last week. It was cheap because I got a 40% {{8}}.' },
            { speaker: '5 A', side: 'a', text: 'My hands are a {{9}} cold.' },
            { speaker: '5 B', side: 'b', text: 'Why don\'t you wear your {{10}}?' },
            { speaker: '6 A', side: 'a', text: 'Is that a {{11}} over there? I need to buy some bread.' },
            { speaker: '6 B', side: 'b', text: 'I don\'t know. I can\'t see what the sign says without my {{12}}.' }
          ],
          key: {
            '2': 'sales',
            '3': 'really',
            '4': 'blue',
            '5': 'shoes',
            '6': 'return',
            '7': 'top',
            '8': 'discount',
            '9': 'bit',
            '10': 'gloves',
            '11': "baker's",
            '12': 'glasses'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Review: Lug‘at 2',
          category: 'Vocabulary · Review Units 5 and 6',
          title: '6. (Review Ex 4) Choose the correct options.',
          hint: 'Har bir gapdagi to‘g‘ri ibora, ravish yoki predlogni tanlang.',
          items: [
            { before: 'We moved', options: ['house', 'the house'], after: 'last year.', ans: 'house' },
            { before: 'Did you', options: ['wait the bus', 'wait for the bus'], after: 'for a long time?', ans: 'wait for the bus' },
            { before: 'I retired', options: ['long time ago', 'a long time ago'], after: '.', ans: 'a long time ago' },
            { before: 'The hotel is', options: ['a bit nice', 'very nice'], after: '.', ans: 'very nice' },
            { before: 'Julia works very', options: ['hard', 'hardly'], after: '.', ans: 'hard' },
            { before: 'Ian drives', options: ['dangerous', 'dangerously'], after: '.', ans: 'dangerously' },
            { before: 'Did you', options: ['post', 'enter'], after: 'my letter yesterday?', ans: 'post' },
            { before: 'Were you at university', options: ['last', 'in'], after: '2005?', ans: 'in' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Review: Speaking',
          category: 'Speaking · Review Units 5 and 6',
          title: '7. (Review Ex 5) Complete the conversation with words from the box.',
          hint: 'Do‘kondagi suhbatni qutidagi so‘zlar bilan to‘ldiring.',
          bank: [
            'changing rooms', { text: 'help', example: true }, 'looking', 'need', 'try'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Can I {{ex:help}} you?' },
            { speaker: 'B', side: 'b', text: 'No, thanks. I\'m just {{2}}.' },
            { speaker: 'A', side: 'a', text: 'Well, just ask if you {{3}} anything.' },
            { speaker: 'B', side: 'b', text: 'Excuse me. Can I {{4}} this suit on, please?' },
            { speaker: 'A', side: 'a', text: 'Yes, of course. The {{5}} are over there.' }
          ],
          key: {
            '2': 'looking',
            '3': 'need',
            '4': 'try',
            '5': 'changing rooms'
          }
        }
      ]
    }
  ]
};
