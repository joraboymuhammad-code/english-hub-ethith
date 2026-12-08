window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'book',
  unit: 7,
  title: 'Ambitions',
  subtitle: 'Working conditions, used to & would, high achievers, question forms (subject, object & indirect), collocations, clarification & application letters/emails',
  lessons: [
    // ==================== 7.1 ====================
    {
      code: '7.1',
      title: 'Good prospects',
      pages: '46-47',
      desc: 'Vocabulary (working conditions) & Grammar (used to and would)',
      ican: [
        'talk about working conditions.',
        'talk about finished habits and situations.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Mehnat sharoitlari (1)',
          category: 'Vocabulary · working conditions',
          title: '1. Match words 1-6 to words a-f.',
          hint: 'Chap tarafdagi so‘zlarni o‘ng tarafdagi mos so‘zlar bilan bog‘lab, ish sharoitlariga oid birikmalar hosil qiling.',
          left: [
            { n: 1, text: 'career' },
            { n: 2, text: 'working' },
            { n: 3, text: 'be made' },
            { n: 4, text: 'job' },
            { n: 5, text: 'rent-free' },
            { n: 6, text: 'holiday' }
          ],
          right: [
            { l: 'a', text: 'satisfaction' },
            { l: 'b', text: 'accommodation' },
            { l: 'c', text: 'prospects' },
            { l: 'd', text: 'redundant' },
            { l: 'e', text: 'pay' },
            { l: 'f', text: 'hours' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'd', 4: 'a', 5: 'b', 6: 'e' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Google ish joyi (2)',
          category: 'Vocabulary · working conditions',
          title: '2. Read "Best place in the world to work? Google it!" and substitute the phrases in brackets with the collocations from exercise 1.',
          hint: 'Kvadrat qavs ichidagi ta’riflarga mos keladigan 1-mashqdagi so‘z birikmalarini qutidan qo‘ying.',
          bank: [
            { text: 'career prospects', example: true }, 'be made redundant',
            'rent-free accommodation', 'holiday pay', 'working hours', 'job satisfaction'
          ],
          items: [
            { before: 'What makes a good job? Salary? [chances of getting a better job in the future] ->', example: 'career prospects', after: '?' },
            { before: 'Job stability (how likely it is to [lose your job] ->', ans: 'be made redundant', after: ')?' },
            { before: 'Benefits such as [free housing] ->', ans: 'rent-free accommodation', after: '?' },
            { before: 'Every year, Fortune magazine makes a list of the 100 best companies to work for. In 2014, for the third year in a row, Google was at the top of the list. Why? Well, apart from all the benefits you would expect from a big company, such as up to twenty-five days [of vacation earning full salary] ->', ans: 'holiday pay', after: ', Google offers some other unique advantages:' },
            { before: 'Employees can spend up to 20% of their [time at work] ->', ans: 'working hours', after: 'on a project of their choice. They get free food, gym membership, carwashes and even haircuts! They can take their children and even their pets to work.' },
            { before: 'All this guarantees a high level of [happiness at work] ->', ans: 'job satisfaction', after: ', which makes the internet giant a dream company to work for.' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Ish suhbati (3)',
          category: 'Vocabulary · working conditions',
          title: "3. Complete the interviewer's (I) questions and candidate's (C) answers from a job interview. The first letter is given.",
          hint: 'Qavs ichidagi birinchi harfga qarab ish va mehnat sharoitlariga oid so‘zlarni to‘liq yozing.',
          lines: [
            { speaker: 'Interviewer', side: 'a', text: 'Why were you {{ex:unemployed}} from January to August last year?' },
            { speaker: 'Candidate', side: 'b', text: 'After I was made {{2}} (r...), I decided to take a management course.' },
            { speaker: 'Interviewer', side: 'a', text: 'Are you flexible about {{3}} (w...) hours and travelling?' },
            { speaker: 'Candidate', side: 'b', text: 'I understand that flexibility is an important part of this {{4}} (o...).' },
            { speaker: 'Interviewer', side: 'a', text: 'What type of {{5}} (w... c...) would make a difference to you?' },
            { speaker: 'Candidate', side: 'b', text: 'Well, the {{6}} (s...) is very attractive, but health insurance would be a real plus.' }
          ],
          key: {
            '2': 'redundant',
            '3': 'working',
            '4': 'occupation',
            '5': 'working conditions',
            '6': 'salary'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Nomzod javoblari (4)',
          category: 'Vocabulary · working conditions',
          title: '4. Complete the interview answers with words from the box.',
          hint: 'Suhbatdagi nomzod javoblarini qutidagi so‘z va birikmalar bilan to‘ldiring.',
          bank: [
            'career prospects', 'job satisfaction', 'promotion',
            { text: 'qualifications', example: true }, 'rent-free accommodation', 'sick pay'
          ],
          items: [
            { before: 'I believe my', example: 'qualifications', after: 'will be useful to the company.' },
            { before: "I really want to move out of my mother's house, so I need a job that offers", ans: 'rent-free accommodation', after: '.' },
            { before: "This job is OK, but I'd like to get a", ans: 'promotion', after: 'soon because I want to earn more money.' },
            { before: "I'm looking for a job with good", ans: 'career prospects', after: "and I'm prepared to work hard to achieve my professional goals." },
            { before: "The salary's important, but", ans: 'job satisfaction', after: 'comes first for me. I want to be challenged, work in a lively atmosphere and enjoy my job.' },
            { before: "I left my last job because I didn't get any", ans: 'sick pay', after: "when I was ill. It wasn't fair." }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Xatolarni tuzating (5)',
          category: 'Grammar · used to and would',
          title: '5. Read the text and correct the five mistakes. Two examples are correct — write "correct" for them.',
          hint: 'Kvadrat qavs ichidagi iboraning to‘g‘ri shaklini yozing; agar ibora allaqachon to‘g‘ri bo‘lsa, "correct" deb yozing.',
          items: [
            { before: 'From Banking to Fitness: Marie Gregor [used to feeling] frustrated as a bank manager, but now she runs a successful fitness business. ->', example: 'used to feel', after: '' },
            { before: "From Marketing to Chef: Simon Hunt [didn't used to like] all the marketing courses he had to take, so he decided to retrain as a chef. ->", ans: ["didn't use to like", 'did not use to like'], after: '', width: 170 },
            { before: 'From Teaching to Gardening: Gianluca Biaggio owns a gardening business. The only thing he misses from his old job in a school is his friends, who he [would talk] to every day. ->', ans: ['correct', 'would talk'], after: '', width: 140 },
            { before: "From Telesales to Watersports: After Martin Holmes [used to go] on a year-long holiday, he knew he couldn't go back to...", ans: 'went', after: '', width: 110 },
            { before: '...the life he [used to have], so he decided to qualify as a watersports instructor. ->', ans: ['correct', 'used to have'], after: '', width: 140 },
            { before: "From Nurse to Actor: Ben Atkinson's talents were being wasted in the hospital where he [is used to work]. Now he works in the theatre, which is his real passion. ->", ans: 'used to work', after: '', width: 150 },
            { before: 'From IT to Photography: Susan Wainwright [would be responsible] for training people in IT, and now travels the world taking photos. ->', ans: ['used to be responsible', 'used to be'], after: '', width: 190 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'used to bilan qayta yozing (6a)',
          category: 'Grammar · used to and would',
          title: '6a. Rewrite five of the sentences using used to. Write "X" for the sentence you cannot rewrite.',
          hint: 'O‘tmishdagi takroriy odat yoki holatni used to bilan qayta yozing; bir martalik voqea bo‘lsa X yozing.',
          items: [
            { prompt: 'I spent more than two hours on the bus every day.', before: '', example: 'I used to spend more than two hours on the bus every day.', after: '' },
            { prompt: "I didn't see much of my children during the week.", full: true, ans: ["I didn't use to see much of my children during the week.", 'I did not use to see much of my children during the week.'] },
            { prompt: 'People interrupted me all the time.', full: true, ans: 'People used to interrupt me all the time.' },
            { prompt: 'I was fired and became freelance.', full: true, ans: ['X', 'x', '-'] },
            { prompt: 'I hated wearing a tie every day.', full: true, ans: 'I used to hate wearing a tie every day.' },
            { prompt: 'I felt depressed on Sundays, thinking about going to the office the next day.', full: true, ans: 'I used to feel depressed on Sundays, thinking about going to the office the next day.' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'would ishlatish mumkinmi? (6b)',
          category: 'Grammar · used to and would',
          title: '6b. In which four sentences from exercise 6a can you use would instead of used to?',
          hint: 'would faqat o‘tmishdagi takroriy harakatlar uchun ishlatiladi (holat fe‘llari va bir martalik hodisalar bilan emas).',
          items: [
            { q: 'I used to spend more than two hours on the bus every day.', options: ['Yes (would)', 'No'], ans: 'Yes (would)' },
            { q: "I didn't use to see much of my children during the week.", options: ['Yes (would)', 'No'], ans: 'Yes (would)' },
            { q: 'People used to interrupt me all the time.', options: ['Yes (would)', 'No'], ans: 'Yes (would)' },
            { q: 'I was fired and became freelance.', options: ['Yes (would)', 'No'], ans: 'No' },
            { q: 'I used to hate wearing a tie every day.', options: ['Yes (would)', 'No'], ans: 'No' },
            { q: 'I used to feel depressed on Sundays, thinking about going to the office the next day.', options: ['Yes (would)', 'No'], ans: 'Yes (would)' }
          ]
        }
      ]
    },

    // ==================== 7.2 ====================
    {
      code: '7.2',
      title: 'Ask an expert',
      pages: '48-49',
      desc: 'Vocabulary (high achievers) & Grammar (subject, object and indirect question forms)',
      ican: [
        'talk about experts and high achievers.',
        'make and answer indirect and subject and object questions.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Muvaffaqiyat iqtiboslari (1)',
          category: 'Vocabulary · high achievers',
          title: '1. Choose the best words to complete the quotes about fame and success.',
          hint: 'Mashhur shaxslarning muvaffaqiyat haqidagi iqtiboslarini to‘ldirish uchun eng mos so‘zni tanlang.',
          figureImg: 'assets/p48_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 48-bet · Maya Angelou',
          items: [
            { before: "'Some succeed because they are destined to. Most succeed because they are", options: ['determined to', 'ambitious'], after: ".' — Henry van Dyke", ans: 'determined to', example: true },
            { before: "'It is not enough to be", options: ['a hard-working', 'an ambitious'], after: "person. Think: what do you work at?' — Leo Tolstoy", ans: 'a hard-working' },
            { before: "'Always aim for", options: ['achievement', 'awards'], after: ", and forget about success.' — Helen Hayes", ans: 'achievement' },
            { before: "'", options: ['An expert', 'A champion'], after: "is a person who has made all the mistakes that can be made in a very narrow field.' — Niels Bohr", ans: 'An expert' },
            { before: "'", options: ['An expert', 'A champion'], after: "is afraid of losing. Everyone else is afraid of winning.' — Billie Jean King", ans: 'A champion' },
            { before: "'The desire to reach for the stars is", options: ['hard-working', 'ambitious'], after: ". The desire to reach hearts is wise.' — Maya Angelou", ans: 'ambitious' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mashhur shaxslar (2)',
          category: 'Vocabulary · high achievers',
          title: '2. Complete the descriptions of the people in exercise 1 with one word in each gap. The first letter is given.',
          hint: 'Qavs ichidagi boshlang‘ich harfga qarab muvaffaqiyatga oid so‘zlarni to‘liq yozing.',
          items: [
            { before: 'Henry van Dyke graduated from Princeton University and', example: 'achieved', after: 'success with poems such as Time is, which is on the memorial stone in London for the 9/11 victims.' },
            { before: 'Leo Tolstoy was a', ans: 'famous', after: '(f...) Russian writer and philosopher. He wrote War and Peace, Anna Karenina and other novels.', placeholder: 'f...', width: 120 },
            { before: 'Helen Hayes was an American actress who, in a career nearly eighty years long, won a large number of', ans: 'awards', after: '(a...), including an Oscar, a Grammy, a Tony and an Emmy.', placeholder: 'a...', width: 120 },
            { before: 'Niels Bohr was a Danish physicist whose model of atomic structure brought him', ans: 'fame', after: '(f...) and a Nobel Prize.', placeholder: 'f...', width: 110 },
            { before: 'Billie Jean King was a very', ans: 'talented', after: '(t...) tennis player who was number one in the world and won thirty-nine Grand Slam titles.', placeholder: 't...', width: 125 },
            { before: 'Maya Angelou was a', ans: ['well-known', 'well known'], after: '(w...-k...) writer and human rights activist who received over eighty honorary doctoral degrees.', placeholder: 'w...-k...', width: 135 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'The Art of Doing (3)',
          category: 'Vocabulary · high achievers',
          title: '3. Complete the text "The Art of Doing" about superachievers with words from the box.',
          hint: 'Yuqori natijalarga erishgan insonlar haqidagi matnni qutidagi so‘zlar bilan to‘ldiring.',
          bank: [
            'achieved', 'achievement', 'champions', 'determined',
            { text: 'experts', example: true }, 'hard-working', 'talented', 'well known'
          ],
          items: [
            { before: 'In their book The Art of Doing, Camille Sweeney and Josh Gosfield interviewed thirty-six', example: 'experts', after: '' },
            { before: 'to find out how they have', ans: 'achieved', after: 'so much in life.' },
            { before: 'If you are also', ans: 'determined', after: 'to be very successful, here are some things you can learn from these superachievers:' },
            { before: 'Working long hours helps, but apart from being', ans: 'hard-working', after: ', you also need to be smart. Superachievers know when they have to adapt to new circumstances.' },
            { before: 'Superachievers are', ans: 'well known', after: 'for being good listeners. This helps them learn what they need to know about the world around them.' },
            { before: 'They tend to be', ans: 'talented', after: 'storytellers and good at persuading others.' },
            { before: 'To turn a good idea into a concrete', ans: 'achievement', after: ', you need to be able to sell the idea to other people.' },
            { before: 'Success brings happiness, but happiness also brings success. Most sports', ans: 'champions', after: ', for example, really love what they do.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Savolga so‘z qo‘shing (4a)',
          category: 'Grammar · question forms',
          title: '4a. Complete each question from a radio interview about The Art of Doing by adding the word in brackets in the correct position.',
          hint: 'Qavs ichidagi so‘zni savolning to‘g‘ri joyiga qo‘yib, to‘liq savolni yozing.',
          items: [
            { prompt: 'How many self-help books you read? (have)', before: '', example: 'How many self-help books have you read?', after: '' },
            { prompt: 'Who you about The Art of Doing? (told)', full: true, ans: 'Who told you about The Art of Doing?' },
            { prompt: 'You remember where you bought it? (do)', full: true, ans: 'Do you remember where you bought it?' },
            { prompt: 'Can I ask which your favourite chapter? (was)', full: true, ans: ['Can I ask which your favourite chapter was?', 'Can I ask which was your favourite chapter?'] },
            { prompt: 'What in your life after reading this book? (changed)', full: true, ans: 'What changed in your life after reading this book?' },
            { prompt: 'Who you recommend this book to? (would)', full: true, ans: 'Who would you recommend this book to?' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Savol turlarini ajrating (4b)',
          category: 'Grammar · question forms',
          title: '4b. Classify the questions from exercise 4a into object, subject and indirect questions.',
          hint: '4a-mashqdagi 6 ta savolni to‘ldiruvchi (Object), ega (Subject) va bilvosita (Indirect) savollar guruhiga ajrating.',
          buckets: ['Object questions', 'Subject questions', 'Indirect questions'],
          words: [
            { word: '1. How many self-help books have you read?', bucket: 0, example: true },
            { word: '2. Who told you about The Art of Doing?', bucket: 1 },
            { word: '3. Do you remember where you bought it?', bucket: 2 },
            { word: '4. Can I ask which your favourite chapter was?', bucket: 2 },
            { word: '5. What changed in your life after reading this book?', bucket: 1 },
            { word: '6. Who would you recommend this book to?', bucket: 0 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Savol va javoblar (5a)',
          category: 'Grammar · question forms',
          title: '5a. Match questions 1-6 in exercise 4a to answers a-f.',
          hint: 'Radio intervyudagi har bir savolni mos javobi bilan bog‘lang.',
          left: [
            { n: 1, text: 'How many self-help books have you read?' },
            { n: 2, text: 'Who told you about The Art of Doing?' },
            { n: 3, text: 'Do you remember where you bought it?' },
            { n: 4, text: 'Can I ask which your favourite chapter was?' },
            { n: 5, text: 'What changed in your life after reading this book?', example: true },
            { n: 6, text: 'Who would you recommend this book to?' }
          ],
          right: [
            { l: 'a', text: 'Well, not much so far, but I definitely feel more determined.', example: true },
            { l: 'b', text: 'Yes, I usually buy books at a store in the city centre, but I got this one online.' },
            { l: 'c', text: "My mother's Brazilian, so it was the chapter on how Hélio Castroneves became a racing champion." },
            { l: 'd', text: 'My boss mentioned it in a training session on career achievements.' },
            { l: 'e', text: 'To anybody who wants to achieve more in life, I guess.' },
            { l: 'f', text: "Not many, but I've read a lot of biographies of well-known politicians." }
          ],
          key: { 1: 'f', 2: 'd', 3: 'b', 4: 'c', 5: 'a', 6: 'e' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Bilvosita savollar (6)',
          category: 'Grammar · question forms',
          title: '6. Complete the indirect questions.',
          hint: 'Bilvosita (indirect) savollarda darak gap tartibi ishlatilishini va ha/yo‘q savollarida if/whether qo‘yilishini unutmang.',
          items: [
            { prompt: "What's your name?", before: 'Can I ask you', example: 'what your name is?', after: '' },
            { prompt: 'Which famous person do you admire?', before: 'Would you mind telling me', ans: 'which famous person you admire', after: '?', wide: true },
            { prompt: 'Do you consider yourself successful?', before: 'Could you tell me', ans: ['if you consider yourself successful', 'whether you consider yourself successful'], after: '?', wide: true },
            { prompt: 'Who is the most talented person in your family?', before: "I'd like to know", ans: 'who the most talented person in your family is', after: '.', wide: true },
            { prompt: 'Has she ever received an award?', before: 'Do you know', ans: ["if she's ever received an award", 'if she has ever received an award', "whether she's ever received an award", 'whether she has ever received an award'], after: '?', wide: true }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ega va to‘ldiruvchi savollar (7)',
          category: 'Grammar · question forms',
          title: '7. Complete the questions about high achievers in different fields.',
          hint: 'Har bir fakt asosida (a) ega savoli (subject question — yordamchi fe‘lsiz) va (b) to‘ldiruvchi savoli (object question) tuzing.',
          figureImg: 'assets/p49_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 49-bet · Peter Higgs at CERN',
          items: [
            {
              head: '1. François Englert and Peter Higgs received a Nobel prize in 2013 for a particle they had discovered nearly fifty years before.',
              blanks: [
                { before: 'a) Who', example: 'received a Nobel prize', after: 'in 2013?' },
                { before: 'b) When', example: 'did Englert and Higgs receive', after: 'a Nobel prize?' }
              ]
            },
            {
              head: '2. Sixteen-year-old Malala Yousafzai received the United Nations Human Rights Award in 2013.',
              blanks: [
                { before: 'a) Who', ans: 'received the United Nations Human Rights Award', after: 'in 2013?', wide: true },
                { before: 'b) What', ans: ['did Malala Yousafzai receive', 'did Malala receive'], after: 'in 2013?', wide: true }
              ]
            },
            {
              head: '3. The Brazilian writer Paulo Coelho has sold over 150 million books in more than 150 countries.',
              blanks: [
                { before: 'a) Who', ans: 'has sold over 150 million books', after: 'in more than 150 countries?', wide: true },
                { before: 'b) How many', ans: 'books has Paulo Coelho', after: 'sold?', wide: true }
              ]
            },
            {
              head: '4. Usain Bolt won three gold medals in the 2012 Olympic Games.',
              blanks: [
                { before: 'a) Who', ans: 'won three gold medals', after: 'in the 2012 Olympic Games?', wide: true },
                { before: 'b) In which Olympic Games', ans: 'did Usain Bolt win', after: 'three gold medals?', wide: true }
              ]
            },
            {
              head: '5. Chinese businessman Liu Qiangdong became a billionaire before he was forty.',
              blanks: [
                { before: 'a) Which Chinese businessman', ans: 'became a billionaire', after: 'before he was forty?', wide: true },
                { before: 'b) What', ans: 'did Liu Qiangdong become', after: 'before he was forty?', wide: true }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 7.3 ====================
    {
      code: '7.3',
      title: 'Vocabulary development',
      pages: '50',
      desc: 'Vocabulary (collocations) & Vocabulary review (working conditions and high achievers)',
      ican: [
        'understand and use collocations on creative thinking.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'So‘z birikmalari (1)',
          category: 'Vocabulary · collocations',
          title: '1. Match 1-8 to a-h to form collocations.',
          hint: 'Tabiiy inglizcha so‘z birikmalarini (collocations) hosil qilish uchun juftlarni bog‘lang.',
          left: [
            { n: 1, text: 'got' },
            { n: 2, text: 'completely' },
            { n: 3, text: 'came up with' },
            { n: 4, text: 'think' },
            { n: 5, text: 'did' },
            { n: 6, text: 'make' },
            { n: 7, text: 'temporary' },
            { n: 8, text: 'take' }
          ],
          right: [
            { l: 'a', text: 'progress' },
            { l: 'b', text: 'risks' },
            { l: 'c', text: 'jobs' },
            { l: 'd', text: 'different' },
            { l: 'e', text: 'promoted' },
            { l: 'f', text: 'creatively' },
            { l: 'g', text: 'the idea' },
            { l: 'h', text: 'his best' }
          ],
          key: { 1: 'e', 2: 'd', 3: 'g', 4: 'f', 5: 'h', 6: 'a', 7: 'c', 8: 'b' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Muvaffaqiyat hikoyalari (2)',
          category: 'Vocabulary · collocations',
          title: '2. Complete the sentences with collocations from exercise 1.',
          hint: '1-mashqdagi so‘z birikmalarini mashhur shaxslar haqidagi gaplarga joylashtiring.',
          figureImg: 'assets/p50_2.jpg',
          figureCaption: 'Oxford Navigate B1+ · 50-bet · Thomas Edison and the light bulb',
          bank: [
            { text: 'completely different', example: true }, 'came up with the idea',
            'make progress', 'temporary jobs', 'take risks',
            'got promoted', 'think creatively', 'did his best'
          ],
          items: [
            { before: 'J. K. Rowling is now very successful, but her life before Harry Potter was', example: 'completely different', after: '.' },
            { before: 'She', ans: 'came up with the idea', after: 'for her magical world while she was poor, divorced and depressed.' },
            { before: "Before becoming the film character Indiana Jones, Harrison Ford didn't", ans: 'make progress', after: 'in his career as an actor for ten years.' },
            { before: 'He had to do several', ans: 'temporary jobs', after: ', including working as a carpenter.' },
            { before: 'Steve Jobs always liked to', ans: 'take risks', after: ', but he was fired from his own company when he failed.' },
            { before: 'He returned to Apple in 1997 and', ans: 'got promoted', after: 'to president of the company in 2000.' },
            { before: 'Inventors have to', ans: 'think creatively', after: ', but they also have to be persistent.' },
            { before: 'Even though he always', ans: 'did his best', after: ', Thomas Edison failed thousands of times before inventing the light bulb.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Muvaffaqiyatsizlikdan saboq (3)',
          category: 'Vocabulary · collocations',
          title: '3. Complete the article "Learning from failure" with words from the box.',
          hint: 'Maqoladagi bo‘sh o‘rinlarni qutidagi mos so‘zlar bilan to‘ldiring.',
          bank: [
            'best', 'completely', 'following', 'get', 'higher', 'hugely',
            { text: 'job', example: true }, 'obey', 'satisfaction', 'supervise', 'take'
          ],
          items: [
            { before: 'Have you missed that really good', example: 'job', after: 'opportunity you prepared for so much?' },
            { before: 'Have you done your', ans: 'best', after: '' },
            { before: "but still didn't", ans: 'get', after: "promoted? Well, failing is part of everybody's life, so here are some tips for you to deal better with failure." },
            { before: "[Don't make it personal.] Even if a", ans: 'hugely', after: "important project was a failure, that doesn't mean that you are." },
            { before: 'These are', ans: 'completely', after: 'different things, and mixing them up can destroy your confidence.' },
            { before: "[Don't think too much about it.] Have a 24-hour rule. Allow yourself a day to celebrate success or feel bad about failure. Then get back to work. If you always", ans: 'obey', after: 'this rule, you will learn from your mistakes' },
            { before: "but won't let them damage your job", ans: 'satisfaction', after: '.' },
            { before: "[Try a new point of view.] Most big ideas don't come from", ans: 'following', after: 'procedures.' },
            { before: "Try to see the problem in different ways and don't be afraid to", ans: 'take', after: 'risks!' },
            { before: "[Don't point fingers.] If you", ans: 'supervise', after: 'employees' },
            { before: 'or are in a', ans: 'higher', after: 'position in the company, it is easy to blame those below you. Have an honest discussion with your team to find out what went wrong.' }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Lug‘at jadvali takrori (4)',
          category: 'Vocabulary · review',
          title: '4. Complete the words in the table.',
          hint: 'Har bir katakchadagi ko‘rsatmaga (masalan: pros...s) qarab so‘zni TO‘LIQ shaklda yozing (masalan: prospects).',
          headers: ['Working conditions', 'High achievers'],
          rows: [
            [{ before: 'career', ans: 'prospects', placeholder: 'pros...s' }, { ans: 'achieve', after: 'fame', placeholder: 'ach...' }],
            [{ ans: 'holiday', after: 'pay', placeholder: 'hol...' }, { ans: ['achievements', 'achievement'], placeholder: 'achie...' }],
            [{ before: 'job', ans: 'satisfaction', placeholder: 'satis...' }, { ans: 'ambitious', placeholder: 'amb...' }],
            [{ before: 'make someone', ans: 'redundant', placeholder: 'redun...' }, { ans: 'awards', placeholder: 'aw...ds' }],
            [{ ans: 'promotion', placeholder: 'promo...' }, { ans: 'champion', placeholder: 'cham...n' }],
            [{ ans: 'qualifications', placeholder: 'qualif...s' }, { ans: 'determined', placeholder: 'determ...d' }],
            [{ ans: 'occupation', placeholder: 'occupa...' }, { ans: 'expert', placeholder: 'exp...' }],
            [{ before: 'rent-free', ans: 'accommodation', placeholder: 'accom...' }, { example: 'famous' }],
            [{ ans: 'salary', placeholder: 'sala...' }, { ans: 'hard-working', placeholder: 'hard-w...ing' }],
            [{ ans: 'sick', after: 'pay', placeholder: 's...' }, { ans: 'talented', placeholder: 'tal...ted' }],
            [{ ans: 'unemployed', placeholder: 'unem...ed' }, { ans: ['well-known', 'well known'], placeholder: 'well-k...' }],
            [{ ans: 'working', after: 'hours', placeholder: 'wo...' }, '']
          ]
        }
      ]
    },

    // ==================== 7.4 ====================
    {
      code: '7.4',
      title: 'Speaking and writing',
      pages: '51',
      desc: 'Speaking (asking for and giving clarification) & Writing (an application letter or email)',
      ican: [
        'ask for and give clarification.',
        'write an application letter or email.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Aniqlik kiritish iboralari (2a)',
          category: 'Speaking · clarification',
          title: '2a. Match 1-4 to a-d.',
          hint: 'Suhbatda tushunmagan joyni so‘rash va izohlash iboralarini birlashtiring.',
          left: [
            { n: 1, text: "I'm not sure" },
            { n: 2, text: 'Do you mean' },
            { n: 3, text: 'Well, for' },
            { n: 4, text: 'Let me' }
          ],
          right: [
            { l: 'a', text: "you're offering me another job?" },
            { l: 'b', text: 'think ...' },
            { l: 'c', text: 'I understand.' },
            { l: 'd', text: 'instance, press conferences.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'd', 4: 'b' }
        },
        {
          type: 'word_classify',
          shortTitle: 'Iboralar vazifasi (2b)',
          category: 'Speaking · clarification',
          title: '2b. Which of the phrases from exercise 2a can we use to ask for clarification, get time to think, or give clarification?',
          hint: 'Har bir iborani o‘zining suhbatdagi vazifasiga ko‘ra guruhlang.',
          buckets: ['Ask for clarification', 'Get time to think', 'Give clarification'],
          words: [
            { word: "I'm not sure I understand.", bucket: 0 },
            { word: "Do you mean you're offering me another job?", bucket: 0 },
            { word: 'Well, for instance, press conferences.', bucket: 2 },
            { word: 'Let me think ...', bucket: 1 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Birinchi ish kuni (3a)',
          category: 'Speaking · clarification',
          title: "3a. Complete the conversations from James's first day at work with one suitable word in each space.",
          hint: 'Har bir bo‘sh o‘ringa aniqlik so‘rash yoki izoh berishga mos bitta so‘z yozing.',
          lines: [
            { speaker: 'James', side: 'a', text: "[Conversation 1] I'm afraid Mr Clarkson is not available any more, but I'm in charge of PR now, and I'm happy to answer your questions." },
            { speaker: 'Journalist', side: 'b', text: "'Not available'? Could you explain {{1}} you {{2}}? Is this related to the recent scandal?" },
            { speaker: 'James', side: 'a', text: "No, it isn't. He doesn't work here any longer, but I'm afraid I can't comment on the reasons. Next question!" },
            { speaker: 'James', side: 'a', text: "[Conversation 2] OK, so now I've met all of you, I'd like to talk about our image. I think we need something new and fresh. Any suggestions?" },
            { speaker: 'Marie', side: 'b', text: "I'm not {{3}} I understand ..." },
            { speaker: 'James', side: 'a', text: 'Let me {{4}} you an example ... OK, {{5}} me think ... Right. This logo. How long have you had this logo?' }
          ],
          key: {
            '1': 'what',
            '2': 'mean',
            '3': 'sure',
            '4': 'give',
            '5': 'let'
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Suhbat muhiti (3b)',
          category: 'Speaking · clarification',
          title: '3b. Which conversation in exercise 3a is part of a meeting, and which is part of a press conference?',
          hint: '3a-mashqdagi 1 va 2-suhbatlar qayerda bo‘lib o‘tayotganini tanlang.',
          items: [
            { q: 'Which conversation is part of a meeting?', options: ['Conversation 1', 'Conversation 2'], ans: 'Conversation 2' },
            { q: 'Which conversation is part of a press conference?', options: ['Conversation 1', 'Conversation 2'], ans: 'Conversation 1' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ariza xati iboralari (4)',
          category: 'Writing · an application letter or email',
          title: '4. Complete the phrases with one suitable word. The first letter is given.',
          hint: 'Ishga ariza yozishda ishlatiladigan rasmiy iboralarni birinchi harfiga qarab to‘ldiring.',
          items: [
            { before: 'my', example: 'main', after: 'responsibility is ...' },
            { before: 'As you will see in the', ans: 'attached', after: '(a...) CV ...', placeholder: 'a...', width: 120 },
            { before: 'I', ans: 'would', after: '(w...) be happy to ...', placeholder: 'w...', width: 105 },
            { before: 'I would like the', ans: 'opportunity', after: '(o...) to work ...', placeholder: 'o...', width: 135 },
            { before: 'I look', ans: 'forward', after: '(f...) to hearing from you.', placeholder: 'f...', width: 115 },
            { before: 'If you need', ans: 'further', after: '(f...) information ...', placeholder: 'f...', width: 115 },
            { before: 'I am writing', ans: 'regarding', after: '(r...) the position of ...', placeholder: 'r...', width: 125 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ishga ariza e-maili (5)',
          category: 'Writing · an application letter or email',
          title: '5. Complete the email with phrases from exercise 4.',
          hint: '4-mashqdagi rasmiy iboralarni ishga ariza xatidagi mos joylarga qo‘ying.',
          bank: [
            { text: 'I am writing regarding the position of', example: true },
            'As you will see in the attached CV',
            'my main responsibility is',
            'I would like the opportunity to work',
            'I would be happy to',
            'If you need further information',
            'I look forward to hearing from you.'
          ],
          items: [
            { before: 'Dear Sir or Madam,', example: 'I am writing regarding the position of', after: 'Assistant Marketing Manager advertised in the magazine The Market this month.' },
            { before: '', ans: 'As you will see in the attached CV', after: ', I am currently working in the marketing department of an online clothes store.' },
            { before: 'In my present position,', ans: 'my main responsibility is', after: 'creating advertisements for social media. I have also worked in the public relations department for the city council, dealing with the press and customer complaints.' },
            { before: 'I have strong interpersonal skills and work well under pressure.', ans: 'I would like the opportunity to work', after: 'for your company because I believe I could use my skills to further develop the solid reputation of your company.' },
            { before: '', ans: 'I would be happy to', after: 'attend an interview, and I would be able to start work next month.' },
            { before: '', ans: 'If you need further information', after: ', please contact me on 01724 6290929, or email me at jstevenson@dmail.com.' },
            { before: '', ans: 'I look forward to hearing from you.', after: 'Yours faithfully, James Stevenson' }
          ]
        }
      ]
    }
  ]
};
