window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 8,
  title: 'Language and learning',
  subtitle: 'Ability (can, be able to), skills and abilities, education, obligation/necessity/permission (must, have to, can), make and do, asking for clarification, forms & Review 7-8',
  lessons: [
    // ==================== 8.1 ====================
    {
      code: '8.1',
      title: 'The amazing human brain',
      pages: '52-53',
      desc: 'Grammar (ability: can, be able to) & Vocabulary (skills and abilities)',
      ican: [
        'talk about ability.',
        'talk about skills and abilities.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'be able to (1a)',
          category: 'Grammar · ability (can, be able to)',
          title: '1a. Replace can / can\'t in each sentence using the correct form of be able to.',
          hint: 'Gaplardagi can / can\'t shakllarini am/is/are (not) able to bilan almashtirib to‘liq gapni yozing.',
          items: [
            { prompt: 'My sister can\'t walk because she has broken her leg.', example: 'My sister isn\'t able to walk because she has broken her leg.' },
            { prompt: 'Can you lend me some money to go to a concert?', full: true, ans: 'Are you able to lend me some money to go to a concert?' },
            { prompt: 'I can drive but I haven\'t got a car.', full: true, ans: ['I\'m able to drive but I haven\'t got a car.', 'I am able to drive but I haven\'t got a car.'] },
            { prompt: 'We can see the sea from the window of our room.', full: true, ans: ['We\'re able to see the sea from the window of our room.', 'We are able to see the sea from the window of our room.'] },
            { prompt: 'Can your boyfriend speak any foreign languages?', full: true, ans: ['Is your boyfriend able to speak any foreign languages?', 'Is your partner able to speak any foreign languages?'] },
            { prompt: 'I\'m tired because I can\'t sleep at night.', full: true, ans: ['I\'m tired because I\'m not able to sleep at night.', 'I am tired because I am not able to sleep at night.', 'I\'m tired because I am not able to sleep at night.'] }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'can yoki be able to (2)',
          category: 'Grammar · ability (can, be able to)',
          title: '2. Complete the sentences with can or can\'t where possible. If not, use be able to in the correct form.',
          hint: 'Hozirgi zamonda can / can\'t yozing; kelasi zamon uchun won\'t be able to (will not be able to) ishlating.',
          items: [
            { before: 'I', example: 'can', after: 'cook, but not as well as my mother.' },
            { before: 'I', ans: ['won\'t be able to', 'will not be able to'], after: 'finish your book by the end of the week, I\'m sorry.', width: 160 },
            { before: 'My nephew', ans: 'can', after: 'play chess very well — he has won several competitions.', width: 95 },
            { before: 'My grandparents', ans: ['can\'t', 'cannot'], after: 'use a computer. They have never learnt.', width: 105 },
            { before: 'Oh no, it\'s raining! We', ans: ['won\'t be able to', 'will not be able to'], after: 'have a barbecue tonight.', width: 160 },
            { before: 'We', ans: ['can\'t', 'cannot'], after: 'afford to go on a holiday this year, because we haven\'t got enough money.', width: 105 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Kelajakka tayyorgarlik (3)',
          category: 'Grammar · ability (can, be able to)',
          title: '3. Complete the text "Preparing for the future" with can, can\'t or the correct form of be able to with the verbs in brackets.',
          hint: 'Qavsdagi fe’lni can, can\'t, will/won\'t be able to yoki (might) be able to bilan to‘g‘ri shaklda yozing.',
          items: [
            { before: 'Scientists say that there are many ways we', example: 'can keep', after: '(keep) our brains healthy,' },
            { before: 'so that we', ans: ['will be able to have', '\'ll be able to have'], after: '(have) a normal life when we are older.', width: 180 },
            { before: 'Think of something that you', ans: ['can\'t do', 'cannot do'], after: '(not do) but you would like to learn: another language perhaps, or a musical instrument.', width: 120 },
            { before: 'Learning something new exercises your brain, so that you', ans: ['will be able to deal', '\'ll be able to deal'], after: '(deal) better with new situations in the future.', width: 180 },
            { before: 'Doctors say that regular exercise might', ans: 'be able to stop', after: '(stop) the brain getting ill with Alzheimer\'s, for example.', width: 155 },
            { before: 'People who don\'t go walking, running or swimming might have problems in later life because they', ans: ['won\'t be able to sleep', 'will not be able to sleep'], after: '(not sleep / sleep).', width: 190 },
            { before: 'Going out with friends and spending time with relatives', ans: 'can make', after: '(make) you feel more positive about life.', width: 125 },
            { before: 'As you grow older, you will do different things together, but if you have friends, you', ans: ['will be able to phone', '\'ll be able to phone'], after: '(phone) someone for a chat at any time of the day.', width: 185 },
            { before: 'You don\'t have to be active all of the time, and it is important to find a moment when you', ans: 'can relax', after: '(relax).', width: 125 },
            { before: 'This also prepares us for the future, when we', ans: ['won\'t be able to go out', 'will not be able to go out'], after: '(not go out) every day.', width: 195 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Qobiliyat darajalari (4)',
          category: 'Vocabulary · skills and abilities',
          title: '4. Sort the ability phrases from the strongest (++++) to the weakest (--).',
          hint: 'Qobiliyat darajasini bildiruvchi iboralarni eng kuchlidan eng zaifgacha mos guruhlarga joylashtiring.',
          buckets: ['++++ (Top)', '+++ (Very strong)', '++ (Good)', '+ (Average)', '- (Weak)', '-- (Worst)'],
          words: [
            { word: 'I\'m brilliant', bucket: 0 },
            { word: 'I\'m really good', bucket: 1 },
            { word: 'I\'m very good', bucket: 1 },
            { word: 'I\'m good', bucket: 2 },
            { word: 'I\'m OK', bucket: 3, example: true },
            { word: 'I\'m quite good', bucket: 3 },
            { word: 'I\'m not very good', bucket: 4 },
            { word: 'I\'m terrible', bucket: 5 },
            { word: 'I\'m useless', bucket: 5 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'good at + -ing (5)',
          category: 'Vocabulary · skills and abilities',
          title: '5. Use the words to write sentences with be + adjective + at + -ing.',
          hint: 'Berilgan so‘zlardan to be + sifat + at + V-ing qolipida to‘liq gap tuzing.',
          items: [
            { prompt: 'My girlfriend / quite good / make speeches.', example: 'My girlfriend is quite good at making speeches.' },
            { prompt: 'You / very good / tell jokes.', full: true, ans: ['You\'re very good at telling jokes.', 'You are very good at telling jokes.'] },
            { prompt: 'She / brilliant / organize events.', full: true, ans: ['She\'s brilliant at organizing events.', 'She is brilliant at organizing events.', 'She\'s brilliant at organising events.'] },
            { prompt: 'I / not very good / solve computer problems.', full: true, ans: ['I\'m not very good at solving computer problems.', 'I am not very good at solving computer problems.'] },
            { prompt: 'My husband / terrible / remember people\'s names.', full: true, ans: ['My husband is terrible at remembering people\'s names.', 'My husband\'s terrible at remembering people\'s names.'] },
            { prompt: 'They / good / spell.', full: true, ans: ['They\'re good at spelling.', 'They are good at spelling.'] },
            { prompt: 'I / OK / follow instructions.', full: true, ans: ['I\'m OK at following instructions.', 'I am OK at following instructions.'] },
            { prompt: 'We / useless / make decisions.', full: true, ans: ['We\'re useless at making decisions.', 'We are useless at making decisions.'] },
            { prompt: 'My daughter / really good / learn languages.', full: true, ans: ['My daughter\'s really good at learning languages.', 'My daughter is really good at learning languages.'] },
            { prompt: 'I / useless / telling jokes.', full: true, ans: ['I\'m useless at telling jokes.', 'I am useless at telling jokes.'] }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Kasblar va ko‘nikmalar (6)',
          category: 'Vocabulary · skills and abilities',
          title: '6. Complete paragraphs 1-4 with the adjectives in brackets and the correct form of the verbs in the box. Then match each paragraph to photo a, b, c or d.',
          hint: 'Qavsdagi sifat va qutidagi fe’lning -ing shaklini (\'s / is ... at + V-ing) yozing va oxirida mos rasm harfini (a, b, c yoki d) kiriting.',
          tip: 'Verbs: <code>explain</code> <code>fix</code> <code>follow</code> <code>give</code> <code>learn</code> <code>make</code> <code>organize</code> <code>remember</code> <code>solve</code> <code>take</code> <code>tell</code> <code>understand</code>',
          figureImg: 'assets/p53_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 53-bet · Photos a-d (Skills and abilities)',
          layout: 'grid',
          items: [
            {
              head: 'Paragraph 1',
              blanks: [
                { before: 'He', example: '\'s quite good at remembering', after: 'people\'s names (quite good),' },
                { before: 'but he', ans: ['\'s useless at solving', 'is useless at solving'], after: 'computer problems (useless).', wide: true },
                { before: 'He', ans: ['\'s very good at explaining', 'is very good at explaining'], after: 'things clearly (very good).', wide: true },
                { before: 'Photo (a / b / c / d):', ans: 'c', after: '', width: 70 }
              ]
            },
            {
              head: 'Paragraph 2',
              blanks: [
                { before: 'She', ans: ['\'s good at organizing', 'is good at organizing', '\'s good at organising'], after: 'events (good),', wide: true },
                { before: 'but she', ans: ['isn\'t very good at learning', 'is not very good at learning', '\'s not very good at learning'], after: 'languages (not very good).', wide: true },
                { before: 'She', ans: ['\'s very good at making', 'is very good at making'], after: 'speeches (very good).', wide: true },
                { before: 'Photo (a / b / c / d):', ans: 'b', after: '', width: 70 }
              ]
            },
            {
              head: 'Paragraph 3',
              blanks: [
                { before: 'He', ans: ['\'s very good at understanding', 'is very good at understanding'], after: 'how things work (very good)', wide: true },
                { before: 'and he', ans: ['\'s OK at giving', 'is OK at giving'], after: 'directions (OK).', wide: true },
                { before: 'He', ans: ['\'s really good at fixing', 'is really good at fixing'], after: 'things that are broken (really good).', wide: true },
                { before: 'Photo (a / b / c / d):', ans: 'a', after: '', width: 70 }
              ]
            },
            {
              head: 'Paragraph 4',
              blanks: [
                { before: 'She', ans: ['\'s quite good at following', 'is quite good at following'], after: 'instructions (quite good)', wide: true },
                { before: 'but she', ans: ['\'s terrible at telling', 'is terrible at telling'], after: 'jokes (terrible).', wide: true },
                { before: 'She', ans: ['\'s brilliant at taking', 'is brilliant at taking'], after: 'care of people (brilliant).', wide: true },
                { before: 'Photo (a / b / c / d):', ans: 'd', after: '', width: 70 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 8.2 ====================
    {
      code: '8.2',
      title: 'The secrets of a successful education',
      pages: '54-55',
      desc: 'Vocabulary (education) & Grammar (obligation, necessity and permission: must, have to, can)',
      ican: [
        'talk about education.',
        'talk about obligation, necessity and permission.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Maktab fanlari (1)',
          category: 'Vocabulary · education (school subjects)',
          title: '1. Complete the crossword clues with school subjects.',
          hint: 'Har bir ta’rifga mos maktab fani nomini yozing (1-10).',
          items: [
            { before: 'Students learn about plays and theatre in', example: 'drama', after: '.' },
            { before: 'They study', ans: 'languages', after: 'like French and German, etc.', width: 135 },
            { before: 'They learn about the physical world and nature in', ans: 'science', after: '.', width: 125 },
            { before: 'They study numbers, quantities and shapes in', ans: ['maths', 'math'], after: '.', width: 115 },
            { before: 'They learn about business and industry in', ans: 'economics', after: '.', width: 135 },
            { before: 'They read different books in', ans: 'literature', after: '.', width: 135 },
            { before: 'They play different sports in', ans: 'physical', after: 'education.', width: 125 },
            { before: 'They learn about the past in', ans: 'history', after: '.', width: 120 },
            { before: 'They learn about computers in', ans: 'information', after: 'technology.', width: 140 },
            { before: 'They learn how to draw and paint in', ans: 'art', after: '.', width: 100 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ta’lim so‘zlari (2)',
          category: 'Vocabulary · education',
          title: '2. Complete the words in the sentences.',
          hint: 'Qavs ichidagi bosh harflar yordamida ta’limga oid to‘g‘ri so‘z yoki iborani to‘liq yozing.',
          items: [
            { before: 'How often did you', example: 'take exams', after: 'when you were at school?' },
            { before: 'My brother loves travelling, so he\'d like to (tr...)', ans: 'train', after: 'as a tour guide.', width: 115 },
            { before: 'What (qu...)', ans: 'qualifications', after: 'do you need if you want to be a lawyer?', width: 155 },
            { before: 'Are you going to do a (M... d...)', ans: ['Master\'s degree', 'Masters degree'], after: 'when you finish your course?', width: 165 },
            { before: 'My teachers were very (r...)', ans: 'relaxed', after: 'about homework and we only did it if we wanted to.', width: 125 },
            { before: 'You have to get good (gr...)', ans: 'grades', after: 'if you want to go to university.', width: 115 },
            { before: 'I\'m fascinated by the brain, so I\'d like to study (ps...)', ans: 'psychology', after: '.', width: 145 },
            { before: 'Parents don\'t have to pay to send their child to a (st... sch...)', ans: 'state school', after: '.', width: 145 },
            { before: 'My partner is studying at college for a (d...)', ans: 'diploma', after: 'in hotel management.', width: 125 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Eng katta maktab (3)',
          category: 'Vocabulary · education',
          title: '3. Complete the article "Big is beautiful" with the words in the box.',
          hint: 'Hindistondagi eng katta maktab haqidagi maqolani qutidagi so‘zlar bilan to‘ldiring.',
          bank: [
            'career', 'degree', 'do well', 'education',
            { text: 'private school', example: true },
            'strict', 'success', 'uniform'
          ],
          items: [
            { before: 'With 47,000 students, City Montessori School in India is the largest school in the world. Parents pay €12 a month for younger students and €30 for older ones, which makes it a', example: 'private school', after: '.' },
            { before: 'The school rules are quite', ans: 'strict', after: ',' },
            { before: 'and students have to wear a', ans: 'uniform', after: '.' },
            { before: 'Dr Jagdish Gandhi and Dr Bharti Gandhi started the school in 1959, because they believed that all children have a right to an', ans: 'education', after: '.' },
            { before: 'Students say that they have to work very hard to', ans: 'do well', after: ', because there are a lot of students in each class.' },
            { before: 'People in the local area like the school\'s philosophy, which is one of the reasons for its', ans: 'success', after: '.' },
            { before: 'On leaving school, some students have gone to do a', ans: 'degree', after: 'at Harvard University in the USA,' },
            { before: 'while others have started a', ans: 'career', after: 'at the United Nations.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'must, have to, can (5)',
          category: 'Grammar · obligation, necessity and permission',
          title: '5. Choose the correct option to complete the sentences. Choose "Both are possible" when both options work.',
          hint: 'Majburiyat, ruxsat va taqiq qoidalariga qarang; ikkala variant ham to‘g‘ri bo‘lsa "Both are possible" tugmasini tanlang.',
          items: [
            { before: 'We', options: ['don\'t have to', 'mustn\'t', 'Both are possible'], after: 'go to work tomorrow. It\'s a holiday.', ans: 'don\'t have to', example: true },
            { before: 'I\'m late for a meeting. I', options: ['have to', 'must', 'Both are possible'], after: 'go now.', ans: 'Both are possible' },
            { before: 'Don\'t worry about the bill. We', options: ['can', 'must', 'Both are possible'], after: 'pay by credit card.', ans: 'can' },
            { before: 'There\'s a red flag. We', options: ['can\'t', 'mustn\'t', 'Both are possible'], after: 'go swimming.', ans: 'Both are possible' },
            { before: 'You', options: ['don\'t have to', 'mustn\'t', 'Both are possible'], after: 'touch the cooker. It\'s hot.', ans: 'mustn\'t' },
            { before: 'You', options: ['can', 'have to', 'Both are possible'], after: 'drive on the left in the UK.', ans: 'have to' },
            { before: 'You', options: ['must', 'have to', 'Both are possible'], after: 'wear a seatbelt when you travel by car.', ans: 'Both are possible' },
            { before: 'I', options: ['can\'t', 'don\'t have to', 'Both are possible'], after: 'send personal emails from work.', ans: 'can\'t' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Eng kichik sinfxona (6)',
          category: 'Grammar · must, have to, can',
          title: '6. Complete the article "The world\'s smallest classroom" with the correct form of must, have to or can and the verbs in brackets.',
          hint: 'Qavsdagi fe’lni must, have to / doesn\'t have to yoki can / can\'t / mustn\'t bilan to‘g‘ri shaklda yozing.',
          figureImg: 'assets/p55_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 55-bet · The world\'s smallest classroom',
          items: [
            { before: 'Marketing Professor David Hardisty', example: 'has to give', after: '(give) a class in an office block outside the university.' },
            { before: 'But he', ans: ['doesn\'t have to teach', 'does not have to teach'], after: '(not teach) students in a classroom. His \'students\' are businessmen and women, and his \'classroom\' is the lift of the building.', width: 185 },
            { before: 'Professor Hardisty', ans: ['has to prepare', 'must prepare'], after: '(prepare) the lift to look like a classroom before everybody comes to work.', width: 155 },
            { before: 'He', ans: ['mustn\'t be', 'can\'t be', 'must not be', 'cannot be'], after: '(not be) shy when the first people get into the lift, because he hasn\'t got much time to give the class.', width: 140 },
            { before: 'Instead he', ans: ['must start', 'has to start'], after: '(start) talking as soon as the lift doors close.', width: 140 },
            { before: 'He', ans: ['can\'t relax', 'mustn\'t relax', 'cannot relax', 'must not relax'], after: '(not relax) until his students get out on the top floor of the building.', width: 150 },
            { before: 'Then, he', ans: 'can get out', after: '(get out) of the lift and watch the video of the class, which someone has filmed.', width: 140 },
            { before: 'Professor Hardisty', ans: ['doesn\'t have to do', 'does not have to do'], after: '(not do) the class every day because the university now has the video.', width: 175 }
          ]
        }
      ]
    },

    // ==================== 8.3 ====================
    {
      code: '8.3',
      title: 'Vocabulary development',
      pages: '56',
      desc: 'Vocabulary development (make and do) & Unit 8 vocabulary review',
      ican: [
        'use make and do.',
        'review skills, abilities and education vocabulary.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'make yoki do (1)',
          category: 'Vocabulary · make and do',
          title: '1. Choose the correct option to complete the sentences.',
          hint: 'Har bir so‘z birikmasi uchun to‘g‘ri fe’lni (make yoki do) tanlang.',
          items: [
            { before: 'I', options: ['do', 'make'], after: 'my English homework the night before the class.', ans: 'do', example: true },
            { before: 'Do you know where I can', options: ['do', 'make'], after: 'a photocopy?', ans: 'make' },
            { before: 'When was the last time you', options: ['did', 'made'], after: 'an exam?', ans: 'did' },
            { before: 'He', options: ['did', 'made'], after: 'the exercise wrong so he has to repeat it.', ans: 'did' },
            { before: 'We didn\'t', options: ['do', 'make'], after: 'much money when we sold our car.', ans: 'make' },
            { before: 'My partner is', options: ['doing', 'making'], after: 'a job he hates.', ans: 'doing' },
            { before: 'My neighbours', options: ['did', 'made'], after: 'a lot of noise last night.', ans: 'made' },
            { before: 'I hope I\'ve', options: ['done', 'made'], after: 'the right decision.', ans: 'made' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'do / make suhbatlari (2)',
          category: 'Vocabulary · make and do',
          title: '2. Complete the conversations with do or make and the words or phrases in the box.',
          hint: 'Qutidagi ibora oldiga do yoki make qo‘yib suhbatlarni to‘ldiring.',
          tip: 'Words: <code>a course</code> <code>a list</code> <code>a mistake</code> <code>a salad</code> <code>friends</code> <code>housework</code> <code>nothing</code> <code>well</code> <code>your bed</code>',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Did you', example: 'do a course', after: 'in science at university? — B: No, I studied languages.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Do you', ans: 'make a list', after: 'before you go shopping? — B: Yes, I always write down what I have to buy.', width: 135 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Do you', ans: 'make your bed', after: 'every morning? — B: Yes, I do it as soon as I get up.', width: 145 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Do you ever', ans: 'make a salad', after: 'for lunch? — B: No, I usually have a sandwich.', width: 140 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Do you ever have time to sit down and', ans: 'do nothing', after: '? — B: No, I\'m always busy.', width: 130 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'How easy is it to', ans: 'make friends', after: 'where you live? — B: It\'s easy. Everybody is really sociable.', width: 140 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'Do you always', ans: 'do well', after: 'in exams? — B: Yes, I usually pass.', width: 115 }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'How often do you', ans: 'make a mistake', after: 'in an email? — B: Quite often. I\'m not very good at spelling.', width: 150 }
              ]
            },
            {
              head: '9',
              blanks: [
                { speaker: 'A', before: 'When do you usually', ans: 'do housework', after: '? — B: I always clean my flat at the weekend.', width: 145 }
              ]
            }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Ko‘nikmalarni moslang (3)',
          category: 'Vocabulary review · skills and abilities',
          title: '3. Match words 1-7 to words a-g to form abilities.',
          hint: 'Chap tarafdagi -ing fe’llarini o‘ng tarafdagi mos so‘zlar bilan bog‘lang.',
          left: [
            { n: 1, text: 'explaining', example: true },
            { n: 2, text: 'following' },
            { n: 3, text: 'learning' },
            { n: 4, text: 'making' },
            { n: 5, text: 'organizing' },
            { n: 6, text: 'solving' },
            { n: 7, text: 'telling' }
          ],
          right: [
            { l: 'a', text: 'languages' },
            { l: 'b', text: 'events' },
            { l: 'c', text: 'instructions' },
            { l: 'd', text: 'things clearly', example: true },
            { l: 'e', text: 'jokes' },
            { l: 'f', text: 'speeches' },
            { l: 'g', text: 'computer problems' }
          ],
          key: { 1: 'd', 2: 'c', 3: 'a', 4: 'f', 5: 'b', 6: 'g', 7: 'e' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Yaxshi / yomon bajarish (4)',
          category: 'Vocabulary review · skills and abilities',
          title: '4. Complete the expressions for "doing well" and "doing badly".',
          hint: 'Qutidagi 5 ta so‘zni qobiliyat iboralariga joylashtiring.',
          bank: [
            { text: 'brilliant', example: true }, 'good', 'OK', 'really', 'terrible'
          ],
          items: [
            { before: 'doing well: be', example: 'brilliant', after: 'at' },
            { before: 'doing badly: be', ans: 'terrible', after: '/ useless at' },
            { before: 'doing well: be (quite /', ans: 'really', after: '/ very) good at' },
            { before: 'doing badly: be not very', ans: 'good', after: 'at' },
            { before: 'doing well: be', ans: 'OK', after: 'at' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Unlilarni qo‘ying (5)',
          category: 'Vocabulary review · education',
          title: '5. Complete the missing vowels in these school subject and education words.',
          hint: 'Tushib qolgan unli harflarni qo‘yib, ta’lim so‘zlarini to‘liq shaklda yozing.',
          items: [
            { before: '_rt ->', example: 'art', after: '' },
            { before: '_c_n_m_cs ->', ans: 'economics', after: '', width: 135 },
            { before: '_T (_nf_rm_t__n t_chn_l_gy) ->', ans: ['IT (information technology)', 'IT, information technology', 'information technology'], after: '', width: 215 },
            { before: 'P_ (phys_c_l _d_c_t__n) ->', ans: ['PE (physical education)', 'PE, physical education', 'physical education'], after: '', width: 205 },
            { before: 'd_pl_m_ ->', ans: 'diploma', after: '', width: 125 },
            { before: 'M_st_r\'s d_gr__ ->', ans: ['Master\'s degree', 'Masters degree'], after: '', width: 165 },
            { before: 'qu_l_f_c_t__ns ->', ans: 'qualifications', after: '', width: 155 },
            { before: 's_cc_ss ->', ans: 'success', after: '', width: 125 },
            { before: '_n_f_rm ->', ans: 'uniform', after: '', width: 125 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'do va make jadvali (6)',
          category: 'Vocabulary review · make and do',
          title: '6. Sort the words and phrases into the correct column: do or make.',
          hint: 'So‘z va iboralarni do yoki make fe’llari bilan ishlatilishiga qarab ajrating.',
          buckets: ['do', 'make'],
          words: [
            { word: 'business', bucket: 0, example: true },
            { word: 'a decision', bucket: 1 },
            { word: 'an exam', bucket: 0 },
            { word: 'friends', bucket: 1 },
            { word: 'homework', bucket: 0 },
            { word: 'a job', bucket: 0 },
            { word: 'a list', bucket: 1 },
            { word: 'money', bucket: 1 },
            { word: 'a phone call', bucket: 1 },
            { word: 'well/badly', bucket: 0 }
          ]
        }
      ]
    },

    // ==================== 8.4 ====================
    {
      code: '8.4',
      title: 'Speaking and writing',
      pages: '57',
      desc: 'Speaking (asking for clarification) & Writing (completing a form)',
      ican: [
        'use make and do.',
        'ask for clarification.',
        'complete a form.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Aniqlik kiritish (1)',
          category: 'Speaking · asking for clarification',
          title: '1. Match sentences and questions 1-6 to responses a-f.',
          hint: 'Tushunmagan joyni qayta so‘rash iboralarini mos javoblar bilan bog‘lang.',
          left: [
            { n: 1, text: 'Sorry, what did you say?', example: true },
            { n: 2, text: 'What do you mean by \'a problem\'?' },
            { n: 3, text: 'Sorry, I keep losing the signal.' },
            { n: 4, text: 'I\'m afraid I can\'t follow your directions.' },
            { n: 5, text: 'Sorry, what was that?' },
            { n: 6, text: 'Sorry, I\'m a bit confused.' }
          ],
          right: [
            { l: 'a', text: 'Nothing. I\'ll explain later.' },
            { l: 'b', text: 'Never mind. I\'ll draw you a map.' },
            { l: 'c', text: 'I said, I\'m going to be late.', example: true },
            { l: 'd', text: 'I said, do you come here often?' },
            { l: 'e', text: 'Can I call back later?' },
            { l: 'f', text: 'Don\'t worry. I\'ll say it again.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'b', 5: 'd', 6: 'f' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Telefon suhbati (2a)',
          category: 'Speaking · asking for clarification',
          title: '2a. Complete the conversation with the phrases in the box.',
          hint: 'Telefon aloqasi yomon bo‘lgan suhbatni qutidagi iboralar bilan to‘ldiring.',
          figureImg: 'assets/p57_2.jpg',
          figureCaption: 'Oxford Navigate B1 · 57-bet · Asking for clarification on the phone',
          bank: [
            'a really bad connection', 'breaking up', 'could you speak up',
            'I\'m a bit lost', 'noisy in here', { text: 'Pardon', example: true },
            'Please could you explain', 'repeat that, please'
          ],
          lines: [
            { speaker: 'Amara', side: 'a', text: 'Raz? Where are you?' },
            { speaker: 'Raz', side: 'b', text: 'Hi, Amara. I\'m on my way.' },
            { speaker: 'Amara', side: 'a', text: '{{ex:Pardon}}?' },
            { speaker: 'Raz', side: 'b', text: 'I\'m on my way.' },
            { speaker: 'Amara', side: 'a', text: 'Sorry, it\'s too {{2}}. Are you on your way? The party started an hour ago.' },
            { speaker: 'Raz', side: 'b', text: 'Amara, I\'m nearly there. But I\'ve forgotten your address.' },
            { speaker: 'Amara', side: 'a', text: 'Sorry, Raz. You\'re {{3}}. Can you remember my address?' },
            { speaker: 'Raz', side: 'b', text: 'No, that\'s the problem.' },
            { speaker: 'Amara', side: 'a', text: 'Raz, please {{4}}?' },
            { speaker: 'Raz', side: 'b', text: 'OK. IS THAT BETTER?' },
            { speaker: 'Amara', side: 'a', text: 'Yes, that\'s much better. I said can you remember my address? It\'s number 107.' },
            { speaker: 'Raz', side: 'b', text: 'Could you {{5}}?' },
            { speaker: 'Amara', side: 'a', text: '1-0-7. A hundred and seven South View Avenue.' },
            { speaker: 'Raz', side: 'b', text: 'Right. {{6}} how to get there from the bus stop?' },
            { speaker: 'Amara', side: 'a', text: 'OK. When you get off the bus, walk up the hill and take the second right.' },
            { speaker: 'Raz', side: 'b', text: 'Amara, this is {{7}}.' },
            { speaker: 'Amara', side: 'a', text: 'Up the hill and second right. Did you get that?' },
            { speaker: 'Raz', side: 'b', text: 'Sorry, {{8}}.' },
            { speaker: 'Amara', side: 'a', text: 'Raz. Raz? He\'s gone.' }
          ],
          key: {
            '2': 'noisy in here',
            '3': 'breaking up',
            '4': 'could you speak up',
            '5': ['repeat that, please', 'repeat that please'],
            '6': 'Please could you explain',
            '7': 'a really bad connection',
            '8': 'I\'m a bit lost'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Anketa to‘ldirish (3)',
          category: 'Writing · completing a form',
          title: '3. Complete the form with the words in the box.',
          hint: 'Rasmiy anketadagi ma’lumotlarga mos maydon nomlarini (Title, Surname, Forename...) joylashtiring.',
          bank: [
            'Date of birth', 'Forename', 'Gender', 'Marital status', 'Next of kin',
            'Occupation', 'Place of birth', 'Signature', 'Surname', { text: 'Title', example: true }
          ],
          items: [
            { before: '', example: 'Title', after: ': Ms' },
            { before: '', ans: 'Surname', after: ': Larsson' },
            { before: '', ans: 'Forename', after: ': Agnetha' },
            { before: '', ans: 'Gender', after: ': Female' },
            { before: '', ans: 'Date of birth', after: ': 22.09.1966' },
            { before: '', ans: 'Place of birth', after: ': Stockholm, Sweden' },
            { before: '', ans: 'Marital status', after: ': Married' },
            { before: '', ans: 'Occupation', after: ': Doctor' },
            { before: '', ans: 'Next of kin', after: ': Bjorn Larsson (husband)' },
            { before: '', ans: 'Signature', after: ': Agnetha Larsson' }
          ]
        }
      ]
    },

    // ==================== 8.5 ====================
    {
      code: '8.5',
      title: 'Vocabulary & Review: Units 7 and 8',
      pages: '58-59',
      desc: 'Vocabulary (frightening experiences photos) & Review: Units 7 and 8 (Grammar, Vocabulary & Speaking)',
      ican: [
        'identify vocabulary for frightening experiences.',
        'review grammar, vocabulary and speaking from Units 7 and 8.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Rasmlarni nomlash (8.5)',
          category: 'Vocabulary · frightening experiences (p.58)',
          title: '1. Label photos 1-5 with the words in the box.',
          hint: '58-betdagi 1-5 rasmlarga mos so‘zlarni joylashtiring.',
          figureImg: 'assets/p58_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 58-bet · Frightening experiences (Photos 1-5)',
          bank: [
            'fire', 'landing', 'passengers', { text: 'roundabout', example: true }, 'snow'
          ],
          items: [
            { before: 'Photo 1:', example: 'roundabout', after: '' },
            { before: 'Photo 2:', ans: 'landing', after: '' },
            { before: 'Photo 3:', ans: 'snow', after: '' },
            { before: 'Photo 4:', ans: 'fire', after: '' },
            { before: 'Photo 5:', ans: 'passengers', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Takrorlash: Grammatika 1',
          category: 'Grammar · Review Units 7 and 8',
          title: 'Review 1. Complete the sentences with one word. Sometimes more than one answer may be possible.',
          hint: 'Har bir bo‘sh joyga 7- va 8-bo‘lim grammatikasiga mos bitta so‘z (modal fe’l, gumon olmoshi yoki able) yozing.',
          items: [
            { before: 'I was late for work this morning because I', example: 'couldn\'t', after: 'start my car.' },
            { before: 'I don\'t know how I\'m getting home, but I', ans: ['might', 'may'], after: 'get a taxi.', width: 100 },
            { before: '', ans: ['Everybody', 'Everyone'], after: 'is going on holiday, so there\'s a lot of traffic.', width: 120 },
            { before: 'I\'m sure your parents', ans: ['will', '\'ll'], after: 'enjoy their holiday — they love the beach.', width: 95 },
            { before: 'You', ans: ['can\'t', 'mustn\'t', 'cannot'], after: 'park here because there is a \'No parking\' sign.', width: 110 },
            { before: 'I\'m not doing', ans: 'anything', after: 'special this weekend.', width: 115 },
            { before: 'We were', ans: 'able', after: 'to find some cheap flights on the internet.', width: 95 },
            { before: 'You', ans: ['must', 'should'], after: 'have a visa to enter the USA.', width: 95 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Pekin metrosi (Review 2)',
          category: 'Grammar · Review Units 7 and 8',
          title: 'Review 2. Choose the correct options to complete the text about Beijing metro.',
          hint: 'Pekin metrosidagi plastik idishlar apparati haqidagi matnda to‘g‘ri grammatik variantlarni tanlang.',
          items: [
            { before: 'Public transport is getting more expensive', options: ['anywhere', 'everywhere', 'nowhere', 'somewhere'], after: 'in the world,', ans: 'everywhere' },
            { before: 'but the metro of Beijing is doing', options: ['anything', 'everything', 'nothing', 'something'], after: 'that will make it much cheaper.', ans: 'something' },
            { before: 'In the stations of line 10, there are some brand new machines where passengers', options: ['can', 'might', 'must', 'will'], after: 'pay the fare with empty water bottles.', ans: 'can' },
            { before: 'To use the machine, you', options: ['can', 'might', 'must', 'will'], after: 'have a Beijing transport pass and at least one plastic bottle.', ans: 'must' },
            { before: 'For each recycled bottle, the machine', options: ['can', 'might', 'must', 'will'], after: 'put a small amount of money on the pass.', ans: 'will' },
            { before: 'You', options: ['are able', 'can', 'have', 'must'], after: 'to wait about 20 seconds for the machine to do its job,', ans: 'have' },
            { before: 'which', options: ['can', 'have to', 'might', 'must'], after: 'be too long for passengers on their way to work.', ans: 'might' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Lug‘at (Review 3)',
          category: 'Vocabulary · Review Units 7 and 8',
          title: 'Review 3. Complete the sentences with a suitable word or phrase.',
          hint: 'Qavs ichidagi bosh harflardan foydalanib, 7- va 8-bo‘lim lug‘atiga mos so‘z yoki iborani to‘liq yozing.',
          items: [
            { before: 'The underground is very', example: 'crowded', after: 'in the morning and you can never get a seat.' },
            { before: 'My sister is very good at (l... l...)', ans: 'learning languages', after: ', so she wants to be an interpreter.', width: 175 },
            { before: 'Do you ever (b... s...)', ans: 'buy souvenirs', after: 'to help you remember your holiday?', width: 150 },
            { before: 'My boyfriend is (u...)', ans: 'useless', after: 'at remembering people\'s names.', width: 115 },
            { before: 'Do you (g... f... c...)', ans: 'get foreign currency', after: 'at the airport or from a bank?', width: 185 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Solar Impulse 2 (Review 4)',
          category: 'Vocabulary · Review Units 7 and 8',
          title: 'Review 4. Complete the article with the phrases in the box.',
          hint: 'Quyosh energiyasida uchuvchi Solar Impulse 2 samolyoti haqidagi maqolani to‘ldiring.',
          bank: [
            'fuel', 'greener', 'lie by the pool', 'organizing events',
            { text: 'pollution', example: true }, 'science', 'trained'
          ],
          items: [
            { before: 'Flying causes a lot of', example: 'pollution', after: ',' },
            { before: 'but that doesn\'t stop people going abroad when they want to', ans: 'lie by the pool', after: 'of a hotel for a week.' },
            { before: 'But now two Swiss scientists have designed a plane that they hope will help save the planet. Bertrand Piccard and Andre Borschberg were both fascinated by', ans: 'science', after: 'when they were at school, and they soon started building their own planes.' },
            { before: 'They have both', ans: 'trained', after: 'as pilots to be able to fly their inventions.' },
            { before: 'Their latest model, Solar Impulse 2, gets its energy from the sun, which makes it much', ans: 'greener', after: 'than other planes.' },
            { before: 'It flies without using any', ans: 'fuel', after: 'at all.' },
            { before: 'Piccard and Borschberg are planning to test their plane soon. They are also', ans: 'organizing events', after: 'to teach people about this clean technology.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'So‘z tanlash (Review 5)',
          category: 'Vocabulary · Review Units 7 and 8',
          title: 'Review 5. Choose the correct option to complete the sentences.',
          hint: 'make/do va -ed/-ing sifatlari bo‘yicha to‘g‘ri variantni tanlang.',
          items: [
            { before: 'What\'s wrong with your car? It\'s', options: ['doing', 'making'], after: 'a strange noise.', ans: 'making', example: true },
            { before: 'Were you', options: ['frightened', 'frightening'], after: 'during the storm?', ans: 'frightened' },
            { before: 'What has been the most', options: ['embarrassed', 'embarrassing'], after: 'moment of your life?', ans: 'embarrassing' },
            { before: 'What\'s the most interesting course you have ever', options: ['done', 'made'], after: '?', ans: 'done' },
            { before: 'Did you', options: ['do', 'make'], after: 'friends easily when you were a child?', ans: 'make' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Mehmonxona suhbati (Review 6)',
          category: 'Speaking · Review Units 7 and 8',
          title: 'Review 6. Complete the conversation with the phrases in the box.',
          hint: 'Mehmonxonaga joylashish va aniqlik kiritish iboralarini suhbatga joylashtiring.',
          bank: [
            'Could we check in, please',
            'Could you fill in the registration form, please',
            { text: 'Do you have a reservation?', example: true },
            'is Wi-Fi available in the room',
            'What do you mean by \'electronic device\''
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Good morning. {{ex:Do you have a reservation?}}' },
            { speaker: 'B', side: 'b', text: 'Yes, we do. {{2}}?' },
            { speaker: 'A', side: 'a', text: 'Of course. What\'s the name, please?' },
            { speaker: 'B', side: 'b', text: 'It\'s Sarilaksana.' },
            { speaker: 'A', side: 'a', text: 'Here it is: Mr and Mrs Sarilaksana. {{3}}?' },
            { speaker: 'B', side: 'b', text: 'Sure. One question: {{4}}?' },
            { speaker: 'A', side: 'a', text: 'Yes, there\'s a connection in all of the rooms. I\'ll give you a code and you have to write it on your electronic device.' },
            { speaker: 'B', side: 'b', text: '{{5}}?' },
            { speaker: 'A', side: 'a', text: 'That\'s your mobile phone, tablet or laptop computer.' },
            { speaker: 'B', side: 'b', text: 'Thank you.' }
          ],
          key: {
            '2': ['Could we check in, please', 'could we check in, please'],
            '3': ['Could you fill in the registration form, please', 'could you fill in the registration form, please'],
            '4': 'is Wi-Fi available in the room',
            '5': ['What do you mean by \'electronic device\'', 'what do you mean by \'electronic device\'']
          }
        }
      ]
    }
  ]
};
