window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 12,
  title: 'Work',
  subtitle: 'Jobs, professions and workplaces, present perfect with for and since, job responsibilities, infinitive with to, phrases with in, CVs, job interviews & Review Units 11-12',
  lessons: [
    // ==================== 12.1 ====================
    {
      code: '12.1',
      title: 'The working environment',
      pages: '80-81',
      desc: 'Vocabulary (jobs, professions and workplaces) & Grammar (present perfect simple with for and since)',
      ican: [
        'talk about jobs and professions.',
        'use the present perfect simple with for and since.'
      ],
      exercises: [
        {
          type: 'table_fill',
          shortTitle: 'Kasb va ish joyi (1)',
          category: 'Vocabulary · jobs, professions and workplaces',
          title: '1. Complete the table with the words in the box.',
          hint: 'Quti: building site, construction, hospital, judge, laboratory, law, medical research, nurse, office, personal assistant.',
          headers: ['Job (Kasb)', 'Profession (Soha)', 'Workplace (Ish joyi)'],
          rows: [
            ['builder', { example: 'construction' }, { ans: 'building site' }],
            [{ ans: 'judge' }, { ans: 'law' }, 'court'],
            [{ ans: 'nurse' }, 'health care', { ans: 'hospital' }],
            [{ ans: 'personal assistant' }, 'administration', { ans: 'office' }],
            ['scientist', { ans: 'medical research' }, { ans: 'laboratory' }]
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Kasb ta‘riflari (2)',
          category: 'Vocabulary · jobs, professions and workplaces',
          title: '2. Complete the puzzle with words for jobs, professions and the workplace.',
          hint: 'Har bir ta‘rifga mos kasb, soha yoki ish joyi nomini yozing.',
          items: [
            { before: 'A software', example: 'developer', after: 'is a person who designs computer programs.' },
            { before: 'A', ans: 'factory', after: 'is a building where goods are made by machines.', width: 130 },
            { before: 'A', ans: 'journalist', after: 'is a person who collects and writes about news.', width: 135 },
            { before: '', ans: ['Engineering', 'engineering'], after: 'is the profession that builds machines and engines or roads and railways.', width: 145 },
            { before: 'An', ans: 'administrator', after: 'is a person who organizes a system or manages a business.', width: 150 },
            { before: 'A', ans: 'scientist', after: 'is a person who studies subjects like biology, chemistry or physics.', width: 130 },
            { before: 'An', ans: 'accountant', after: 'is a person who looks after the finances of a company.', width: 140 },
            { before: '', ans: ['Sales', 'sales'], after: 'is the profession that deals with selling the products of a company.', width: 120 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Ish haqida gaplar (3)',
          category: 'Vocabulary · talking about jobs',
          title: '3. Match the two halves of the sentences.',
          hint: 'Kasb va ish haqidagi gaplarning boshi (1-6) va davomini (a-f) bog‘lang.',
          left: [
            { n: 1, text: "I'm an", example: true },
            { n: 2, text: "I'm studying" },
            { n: 3, text: 'I work as' },
            { n: 4, text: 'I work for' },
            { n: 5, text: 'I work' },
            { n: 6, text: "I'd like to" }
          ],
          right: [
            { l: 'a', text: 'in health care.' },
            { l: 'b', text: 'a personal assistant.' },
            { l: 'c', text: 'accountant.', example: true },
            { l: 'd', text: 'law.' },
            { l: 'e', text: 'a construction company.' },
            { l: 'f', text: 'become a software developer.' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'b', 4: 'e', 5: 'a', 6: 'f' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Olimlar ishi (4)',
          category: 'Vocabulary · jobs, professions and workplaces',
          title: '4. Complete the article about modern scientists with the words in the box.',
          hint: 'Qutidagi kasb, soha va ish joyi so‘zlarini maqoladagi bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: 'scientists', example: true },
            'accountant',
            'health care',
            'hospital',
            'laboratory',
            'medical',
            'nurse',
            'office'
          ],
          items: [
            { before: 'When people think about', example: 'scientists', after: ', they often imagine a person in a white coat doing experiments all day' },
            { before: 'in a', ans: 'laboratory', after: '.' },
            { before: 'In fact, modern scientists do a lot of different things during their working day, especially if they do', ans: 'medical', after: 'research.' },
            { before: 'Some of the researchers have their own', ans: 'office', after: 'with a desk and a computer where they can send and receive emails.' },
            { before: 'Several times a week, they visit a', ans: 'hospital', after: 'where they can study some of the patients.' },
            { before: 'Before they can go, they have to wait for a phone call from a', ans: 'nurse', after: 'who tells them the best time to visit.' },
            { before: 'Of course, scientists need money to be able to do their research. If they work for a company, they have to talk to the', ans: 'accountant', after: 'before they can start a new project.' },
            { before: 'The job of a scientist is very interesting, but it is also really important because they are trying to make', ans: 'health care', after: 'better for everybody.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'For va since (5a)',
          category: 'Grammar · present perfect simple with for and since',
          title: '5a. Use the words to write present perfect simple sentences with for or since.',
          hint: 'Davomiylik bilan for (30 years, six months), boshlanish nuqtasi bilan since (last year, she was a student) ishlatiladi.',
          items: [
            { prompt: 'my father / have his car / too long ->', before: '', example: 'My father has had his car for too long.', after: '' },
            { prompt: 'those children / study English / last year', full: true, ans: 'Those children have studied English since last year.' },
            { prompt: 'my wife / like the same music / she was a student', full: true, ans: 'My wife has liked the same music since she was a student.' },
            { prompt: 'my parents / be married / 30 years', full: true, ans: ['My parents have been married for 30 years.', 'My parents have been married for thirty years.'] },
            { prompt: 'John / work as a teacher / he left university', full: true, ans: 'John has worked as a teacher since he left university.' },
            { prompt: 'my friends / live in Scotland / six months', full: true, ans: ['My friends have lived in Scotland for six months.', 'My friends have lived in Scotland for 6 months.'] }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'How long savollari (6)',
          category: 'Grammar · present perfect questions with for and since',
          title: '6. Use the words to write present perfect questions and answers with for or since. Use contractions where possible.',
          hint: 'Har bir juftlikda How long...? savolini va qisqartma (She\'s / They\'ve / I\'ve / He\'s) bilan to‘liq javobni yozing.',
          layout: 'grid',
          items: [
            {
              head: '1. you / have your current job (seven years)',
              blanks: [
                { speaker: 'A', before: 'How long', example: 'have you had your current job?', after: '' },
                { speaker: 'B', before: '', example: "I've had my current job for seven years.", after: '' }
              ]
            },
            {
              head: '2. your sister / live abroad (three months)',
              blanks: [
                { speaker: 'A', before: 'How long', ans: 'has your sister lived abroad?', after: '', wide: true },
                { speaker: 'B', before: 'She', ans: ["'s lived abroad for three months.", 'has lived abroad for three months.'], after: '', wide: true }
              ]
            },
            {
              head: '3. your parents / work in engineering (they were young)',
              blanks: [
                { speaker: 'A', before: 'How', ans: 'long have your parents worked in engineering?', after: '', wide: true },
                { speaker: 'B', before: 'They', ans: ["'ve worked in engineering since they were young.", 'have worked in engineering since they were young.'], after: '', wide: true }
              ]
            },
            {
              head: '4. you / know your best friend (ages)',
              blanks: [
                { speaker: 'A', before: '', ans: 'How long have you known your best friend?', after: '', wide: true },
                { speaker: 'B', before: '', ans: ["I've known my best friend for ages.", 'I have known my best friend for ages.'], after: '', wide: true }
              ]
            },
            {
              head: '5. your partner / be a software developer (he left university)',
              blanks: [
                { speaker: 'A', before: '', ans: 'How long has your partner been a software developer?', after: '', wide: true },
                { speaker: 'B', before: '', ans: ["He's been a software developer since he left university.", 'He has been a software developer since he left university.'], after: '', wide: true }
              ]
            },
            {
              head: '6. your daughter / play the guitar (last year)',
              blanks: [
                { speaker: 'A', before: '', ans: 'How long has your daughter played the guitar?', after: '', wide: true },
                { speaker: 'B', before: 'She', ans: ["'s played the guitar since last year.", 'has played the guitar since last year.'], after: '', wide: true }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Stephen Hawking (7)',
          category: 'Grammar · present perfect with for and since',
          title: '7. Complete the article about Stephen Hawking with the present perfect of the verbs in the box and for or since.',
          hint: 'Qutidagi fe‘llarni Present Perfect shaklida (has/hasn\'t + V3) hamda mos for yoki since bilan yozing.',
          tip: 'Word box: be | have | love | not speak | use | want',
          figureImg: 'assets/p81_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 81-bet · Fizik olim Stephen Hawking',
          items: [
            {
              blanks: [
                { before: 'One of the most famous scientists in the world is probably Stephen Hawking. He', example: 'has loved', after: 'science and the sky' },
                { before: '', example: 'since', after: 'he was a child and today he is famous for his research.' }
              ]
            },
            {
              blanks: [
                { before: 'He', ans: ['has had', "'s had"], after: 'his illness', width: 105 },
                { before: '', ans: 'for', after: 'most of his life, and it means that he can use his mind, but not his body.', width: 80 }
              ]
            },
            {
              blanks: [
                { before: "He isn't able to walk, and he", ans: ['has used', "'s used"], after: 'a wheelchair', width: 110 },
                { before: '', ans: 'for', after: 'nearly 50 years now.', width: 80 }
              ]
            },
            {
              blanks: [
                { before: 'In 1985, he had an important operation and lost his voice forever. He', ans: ["hasn't spoken", 'has not spoken'], after: 'a word', width: 135 },
                { before: '', ans: 'since', after: 'the operation, and today he uses a computer program to communicate.', width: 85 }
              ]
            },
            {
              blanks: [
                { before: 'Now he', ans: ['has been', "'s been"], after: 'single', width: 110 },
                { before: '', ans: 'for', after: 'about ten years and he spends a lot of time with his children.', width: 80 }
              ]
            },
            {
              blanks: [
                { before: 'The scientist', ans: ['has wanted', "'s wanted"], after: 'to travel to space', width: 120 },
                { before: '', ans: 'since', after: 'he visited the Kennedy Space Centre in 2007, where he experienced zero gravity.', width: 85 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 12.2 ====================
    {
      code: '12.2',
      title: 'The changing face of work',
      pages: '82-83',
      desc: 'Vocabulary (job responsibilities) & Grammar (uses of the infinitive with to)',
      ican: [
        'talk about what a job involves.',
        'use the infinitive with to.'
      ],
      exercises: [
        {
          type: 'cross_out',
          shortTitle: 'Mos kelmaydigan fe‘l (1)',
          category: 'Vocabulary · job responsibilities',
          title: '1. Cross out the verb that does NOT go with the noun phrase.',
          hint: 'Har bir qatorda berilgan ot birikmasi bilan ishlatilmaydigan noto‘g‘ri fe‘l ustiga bosing.',
          items: [
            { words: ['answer', 'do', 'talk on'], after: 'the phone', wrongIdx: 1, example: true },
            { words: ['attend', 'organize', 'train'], after: 'meetings', wrongIdx: 2 },
            { words: ['answer', 'deal with', 'give'], after: 'customer enquiries', wrongIdx: 2 },
            { words: ['entertain', 'give', 'write'], after: 'presentations', wrongIdx: 0 },
            { words: ['employ', 'recruit', 'run'], after: 'new staff', wrongIdx: 2 },
            { words: ['advise', 'entertain', 'recruit'], after: 'clients', wrongIdx: 2 },
            { words: ['employ', 'type up', 'write'], after: 'reports', wrongIdx: 0 },
            { words: ['attend', 'manage', 'work in'], after: 'a team', wrongIdx: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ish vazifalari (2)',
          category: 'Vocabulary · job responsibilities',
          title: '2. Complete the words in the sentences.',
          hint: 'Boshlang‘ich harflariga qarab ish vazifalariga oid otlarni yozing.',
          items: [
            { before: 'How many people work in your', example: 'team', after: '?' },
            { before: 'When was the last time your company recruited new', ans: 'staff', after: '(st___)?', width: 115 },
            { before: 'Who does most of the', ans: 'paperwork', after: '(pa_______) in your office?', width: 135 },
            { before: 'Where do you go when you have to entertain', ans: 'clients', after: '(cl_____)?', width: 120 },
            { before: 'How many', ans: 'meetings', after: '(m_______) do you have to attend each week?', width: 125 },
            { before: 'Who deals with customer', ans: 'enquiries', after: '(e________) in your company?', width: 130 },
            { before: 'Do you get nervous before you give', ans: 'presentations', after: '(pr___________)?', width: 145 },
            { before: 'Who runs the day-to-day', ans: 'business', after: '(b_______) of your department?', width: 125 },
            { before: 'How many', ans: 'emails', after: '(e_____) do you receive each day?', width: 115 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Eng yaxshi ish (3)',
          category: 'Vocabulary · job responsibilities',
          title: '3. Complete the article "The best job in the world?" with the correct form of the verbs in the box.',
          hint: 'Qutidagi fe‘llarni kerakli grammatik shaklda qo‘yib maqolani to‘ldiring.',
          tip: 'Word box: advise | attend | deal with | give | recruit | talk on | work in | write',
          figureImg: 'assets/p82_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 82-bet · The best job in the world? (suv tepaligi sinovchisi)',
          items: [
            { before: 'Every summer, travel companies', example: 'recruit', after: 'people to do one of the best jobs in the world: a water slide tester.' },
            { before: 'The water slide tester', ans: 'works in', after: 'a team, but he or she is the only member who works outside of the office.', width: 120 },
            { before: 'While the others', ans: ['are attending', 'attend'], after: 'meetings, the water slide tester is busy jumping down a water slide in his or her swimming costume.', width: 140 },
            { before: "A water slide tester doesn't have to", ans: 'give', after: 'presentations,', width: 95 },
            { before: 'but after testing each slide, he or she', ans: 'writes', after: 'a short report about its safety.', width: 105 },
            { before: 'Together they decide what to', ans: 'advise', after: 'the client to do about the slide.', width: 105 },
            { before: 'Sometimes, they spend hours', ans: 'talking on', after: 'the phone trying to make the right decision.', width: 125 },
            { before: 'Later, when the team at home has to', ans: 'deal with', after: "enquiries from customers about the slides, they can say there aren't any problems.", width: 120 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Infinitiv juftliklari (4)',
          category: 'Grammar · uses of the infinitive with to',
          title: '4. Match the two halves of the sentences about job interviews.',
          hint: 'Suhbat bo‘yicha maslahatlarning boshi (1-6) va to + infinitivli davomini (a-f) bog‘lang.',
          left: [
            { n: 1, text: 'Do some research before the interview', example: true },
            { n: 2, text: 'Leave home early and try' },
            { n: 3, text: "If you're expecting a call, don't forget" },
            { n: 4, text: "You don't need a pen because it isn't necessary" },
            { n: 5, text: "Smile, although it's difficult" },
            { n: 6, text: 'Look smart on the day' }
          ],
          right: [
            { l: 'a', text: 'not to feel nervous.' },
            { l: 'b', text: 'to turn off your mobile phone.' },
            { l: 'c', text: 'to take notes.' },
            { l: 'd', text: 'to make a good impression.' },
            { l: 'e', text: 'to find out about the company.', example: true },
            { l: 'f', text: 'not to be late.' }
          ],
          key: { 1: 'e', 2: 'f', 3: 'b', 4: 'c', 5: 'a', 6: 'd' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'To / not to (5a)',
          category: 'Grammar · uses of the infinitive with to',
          title: '5a. Complete the sentences with the affirmative or negative infinitive with to (to + verb / not to + verb).',
          hint: 'Gap ma‘nosiga qarab qavsdagi fe‘lni to + verb yoki not to + verb shaklida yozing.',
          items: [
            { before: 'I need', example: 'to work', after: "(work) late because I haven't finished my presentation for tomorrow." },
            { before: 'Are you going to have a party', ans: 'to celebrate', after: '(celebrate) your birthday?', width: 130 },
            { before: "It's important", ans: 'not to say', after: '(say) the wrong thing to your boss.', width: 125 },
            { before: "I'll tell you if you promise", ans: 'not to tell', after: '(tell) anybody.', width: 125 },
            { before: 'Is it easy', ans: 'to talk', after: '(talk) to your colleagues outside work?', width: 110 },
            { before: "It's impossible", ans: 'not to worry', after: '(worry) when your children come home late.', width: 135 },
            { before: 'Remember', ans: 'not to call', after: "(call) me when I'm in the meeting.", width: 125 },
            { before: 'Do you use your phone', ans: 'to take', after: '(take) photos?', width: 110 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Suhbat hikoyasi (6)',
          category: 'Grammar · infinitive with to in context',
          title: '6. Complete the article "More than words" with the infinitive with to of the verbs in the box.',
          hint: 'Qutidagi fe‘llarni to + verb shaklida yozib ish suhbati haqidagi hikoyani to‘ldiring.',
          tip: 'Word box: attend | do | get | give | go | have | open | return',
          figureImg: 'assets/p83_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 83-bet · More than words',
          items: [
            { before: 'Things often go wrong at job interviews and it is quite normal', example: 'to have', after: 'a problem. The important thing is your reaction, which can sometimes get you the job.' },
            { before: 'This is exactly what happened to an American woman who was invited', ans: 'to attend', after: 'an interview at a company that was looking for a new receptionist.', width: 120 },
            { before: 'The woman parked outside the building, got out of her car and closed the door quickly on her thumb! She needed the car keys', ans: 'to open', after: 'the door, but they were in her bag.', width: 110 },
            { before: 'Eventually, she managed', ans: 'to get', after: 'the keys and open the car door, but her thumb was hurting a lot.', width: 100 },
            { before: 'She decided', ans: 'to go', after: 'to the interview anyway.', width: 95 },
            { before: 'She greeted the interviewer, and everything was going well until he asked her', ans: 'to do', after: 'a typing test.', width: 95 },
            { before: "She explained that she couldn't do the test because of her accident and she offered", ans: 'to return', after: 'the next day.', width: 115 },
            { before: 'The next day she had a call from the company saying that they wanted', ans: 'to give', after: 'her the job. She had been so calm after her accident that they thought she would make an excellent receptionist.', width: 105 }
          ]
        }
      ]
    },

    // ==================== 12.3 ====================
    {
      code: '12.3',
      title: 'Vocabulary development',
      pages: '84',
      desc: 'Vocabulary development (phrases with in) & Vocabulary review',
      ican: [
        'understand and use phrases with in.',
        'review jobs, professions, workplaces and job responsibilities.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'In iboralari (1)',
          category: 'Vocabulary · phrases with in',
          title: '1. Replace the words in brackets with a phrase with in and a word from the box.',
          hint: 'Qutidagi so‘zlardan foydalanib in bilan boshlanadigan iboralar yozing (masalan: in construction, in a suit, in charge of).',
          tip: 'Word box: charge | common | construction | detail | hurry | mess | middle | suit | time | trouble',
          figureImg: 'assets/p84_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 84-bet · Qurilish sohasi (in construction)',
          items: [
            { before: 'You have to be very strong to work [as a builder]. ->', example: 'in construction', after: '' },
            { before: 'My girlfriend and I get on so well because we have a lot [of the same interests]. ->', ans: 'in common', after: '', width: 140 },
            { before: "If you're late again, you'll be [asked to speak to the manager]. ->", ans: 'in trouble', after: '', width: 140 },
            { before: 'Her brother is the man over there [wearing matching jacket and trousers]. ->', ans: 'in a suit', after: '', width: 140 },
            { before: "She's Head of Human Resources so she's [the person who controls] recruiting new staff. ->", ans: 'in charge of', after: '', width: 150 },
            { before: "I'm going to the bus stop because the bus leaves [five minutes from now]. ->", ans: ["in five minutes' time", 'in five minutes time'], after: '', width: 185 },
            { before: "They're [driving very quickly] because they have to go to the airport. ->", ans: 'in a hurry', after: '', width: 140 },
            { before: "I'm not surprised you can't find anything. Your room is [untidy] again. ->", ans: 'in a mess', after: '', width: 140 },
            { before: 'He completely forgot what he was going to say [during] his speech. ->', ans: 'in the middle of', after: '', width: 160 },
            { before: 'First you need to make a plan, and then you can write it [with all the facts]. ->', ans: 'in detail', after: '', width: 140 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Kasb jadvali (2)',
          category: 'Vocabulary review · jobs, professions and workplaces',
          title: '2. Put the words in the box into the correct category: Jobs, Professions or Workplaces.',
          hint: 'So‘zlarni kasblar (Jobs), sohalar (Professions) va ish joylari (Workplaces) ustunlariga ajrating.',
          buckets: ['Jobs (Kasblar)', 'Professions (Sohalar)', 'Workplaces (Ish joylari)'],
          words: [
            { word: 'administrator', bucket: 0, example: true },
            { word: 'judge', bucket: 0 },
            { word: 'scientist', bucket: 0 },
            { word: 'engineering', bucket: 1 },
            { word: 'law', bucket: 1 },
            { word: 'sales', bucket: 1 },
            { word: 'court', bucket: 2 },
            { word: 'hospital', bucket: 2 },
            { word: 'office', bucket: 2 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ish otlari unlilari (3)',
          category: 'Vocabulary review · job responsibilities',
          title: '3. Complete the nouns with the missing vowels.',
          hint: 'Fe‘llarga mos otlardagi tushib qolgan unli harflarni tiklang.',
          items: [
            { before: 'advise / entertain ->', example: 'clients', after: '' },
            { before: 'answer / deal with (_nq__r__s) ->', ans: 'enquiries', after: '', width: 140 },
            { before: 'answer / talk on (th_ ph_n_) ->', ans: 'the phone', after: '', width: 140 },
            { before: 'attend / organize (m__t_ngs) ->', ans: 'meetings', after: '', width: 140 },
            { before: 'employ / recruit / train (st_ff) ->', ans: 'staff', after: '', width: 120 },
            { before: 'give / write (pr_s_nt_t__ns) ->', ans: 'presentations', after: '', width: 155 },
            { before: 'manage / work in (a t__m) ->', ans: ['a team', 'team'], after: '', width: 125 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'In iboralari unlilari (4)',
          category: 'Vocabulary review · phrases with in',
          title: '4. Complete the missing vowels in the prepositional phrases with in.',
          hint: 'Tushib qolgan unli harflarni qo‘yib in predlogli iboralarni to‘liq yozing.',
          items: [
            { before: 'fixed phrases: _n d_t__l ->', example: 'in detail', after: '(in a mess, in trouble)' },
            { before: 'fixed phrases: _n c_mm_n ->', ans: 'in common', after: '(in charge of, in a hurry)', width: 145 },
            { before: 'position or time: _n t_n m_n_t_s ->', ans: 'in ten minutes', after: '(in the distance)', width: 165 },
            { before: 'position or time: _n th_ m_ddl_ ->', ans: 'in the middle', after: "(in five years' time, in front of)", width: 165 },
            { before: 'profession: _n n_rs_ng ->', ans: 'in nursing', after: '(in education)', width: 145 },
            { before: 'profession: _n s_l_s ->', ans: 'in sales', after: '', width: 135 },
            { before: 'wearing something: _n _ s__t ->', ans: 'in a suit', after: '(dressed in black)', width: 140 },
            { before: 'wearing something: _n sh_rts ->', ans: 'in shorts', after: '', width: 140 }
          ]
        }
      ]
    },

    // ==================== 12.4 ====================
    {
      code: '12.4',
      title: 'Speaking and writing',
      pages: '85',
      desc: 'Writing (a curriculum vitae / CV) & Speaking (answering questions in a job interview)',
      ican: [
        'understand and use phrases with in.',
        'write a curriculum vitae (CV).',
        'take part in a job interview.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'CV bo‘limlari (1)',
          category: 'Writing · a curriculum vitae (CV)',
          title: '1. Match CV headings 1-8 to information a-h.',
          hint: 'CV sarlavhalarini (1-8) ularga mos ma‘lumotlar (a-h) bilan bog‘lang.',
          left: [
            { n: 1, text: 'Nationality', example: true },
            { n: 2, text: 'Date of birth' },
            { n: 3, text: 'Email address' },
            { n: 4, text: 'Education and qualifications' },
            { n: 5, text: 'Work experience' },
            { n: 6, text: 'Skills' },
            { n: 7, text: 'Interests' },
            { n: 8, text: 'Referee' }
          ],
          right: [
            { l: 'a', text: 'Drama and Yoga' },
            { l: 'b', text: 'Bachelor of Science in Computer Science' },
            { l: 'c', text: 'Business intelligence. Fluent in English and Spanish.' },
            { l: 'd', text: '11 May 1987' },
            { l: 'e', text: 'Portuguese', example: true },
            { l: 'f', text: 'Josie@pmail.pt' },
            { l: 'g', text: 'Paola da Santos, Compufield Lisbon' },
            { l: 'h', text: '2008-present: Software developer, Compufield Lisbon.' }
          ],
          key: { 1: 'e', 2: 'd', 3: 'f', 4: 'b', 5: 'h', 6: 'c', 7: 'a', 8: 'g' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'CV parchasini to‘ldirish (2)',
          category: 'Writing · a curriculum vitae (CV)',
          title: '2. Complete the extract from a CV (Technical Director, MH Communications).',
          hint: 'Boshlang‘ich harflariga qarab CV da ishlatiladigan rasmiy fe‘l va so‘zlarni yozing.',
          figureImg: 'assets/p85_2.jpg',
          figureCaption: 'Oxford Navigate B1 · 85-bet · CV namunasi (Work experience, Skills, Referees)',
          items: [
            { before: 'Work experience:', example: 'managed', after: 'a team of eight employees' },
            { before: 'gave', ans: 'training', after: '(tr______) in programming to new staff', width: 130 },
            { before: '', ans: 'developed', after: '(dev______) a customer service plan', width: 135 },
            { before: '', ans: 'attended', after: '(att_____) courses about new models regularly', width: 130 },
            { before: 'prepared schedules and', ans: 'provided', after: '(pr______) weekly reports', width: 130 },
            { before: '', ans: 'assisted', after: '(ass_____) the management in visiting clients', width: 130 },
            {
              blanks: [
                { before: 'Skills:', ans: 'fluent', after: '(fl____) in English,', width: 115 },
                { before: '', ans: 'basic', after: '(b____) French', width: 110 }
              ]
            },
            { before: 'good', ans: 'knowledge', after: '(kn_______) of most recent equipment', width: 140 },
            { before: 'Referees: on', ans: 'request', after: '(re_____)', width: 125 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Ish suhbati (3a)',
          category: 'Speaking · answering questions in a job interview',
          title: '3a. Complete the job interview with the phrases in the box.',
          hint: 'Qutidagi ish suhbati iboralarini Robertning javoblariga joylashtiring.',
          figureImg: 'assets/p85_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 85-bet · Sport menejeri ish suhbati',
          bank: [
            { text: "I've got a university degree in", example: true },
            "I've worked as a",
            "I'm currently working for",
            "I'd really like to get into",
            "I'm good at",
            'I can',
            'I find it hard to'
          ],
          lines: [
            { speaker: 'Interviewer', side: 'a', text: 'Robert, what qualifications have you got for this job?' },
            { speaker: 'Robert', side: 'b', text: "Well, {{ex:I've got a university degree in}} Sports Management." },
            { speaker: 'Interviewer', side: 'a', text: 'Oh good, and how much experience have you got?' },
            { speaker: 'Robert', side: 'b', text: '{{2}} sports centre manager for three years and {{3}} Pinto Sports near Madrid.' },
            { speaker: 'Interviewer', side: 'a', text: 'Right. So why do you want to work for this company?' },
            { speaker: 'Robert', side: 'b', text: "I'm enjoying my job right now, but {{4}} community sports." },
            { speaker: 'Interviewer', side: 'a', text: 'Sure. And what are your strengths and weaknesses?' },
            { speaker: 'Robert', side: 'b', text: "Strengths? Well, {{5}} dealing with the public, and {{6}} work well in a team. As for weaknesses, {{7}} switch off at the end of the day. But I'm working on that." }
          ],
          key: {
            '2': "I've worked as a",
            '3': "I'm currently working for",
            '4': "I'd really like to get into",
            '5': "I'm good at",
            '6': 'I can',
            '7': 'I find it hard to'
          }
        }
      ]
    },

    // ==================== 12.5 ====================
    {
      code: '12.5',
      title: 'Easter Island & Review: Units 11 and 12',
      pages: '86-87',
      desc: 'Easter Island statues & Review: Units 11 and 12 (Grammar, Vocabulary, Speaking)',
      ican: [
        'identify key facts about Easter Island statues.',
        'review grammar, vocabulary and speaking from Units 11 and 12.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Pasxa oroli (12.5 · 1)',
          category: 'Culture · Easter Island statues',
          title: '1. Look at the photos of Easter Island statues. Match the two halves of the sentences.',
          hint: 'Pasxa oroli haykallari haqidagi gaplarning ikki qismini moslashtiring.',
          figures: [
            { src: 'assets/p86_1.jpg', caption: 'Oxford Navigate B1 · 86-bet · Pasxa orolidagi moai haykali' },
            { src: 'assets/p86_2.jpg', caption: 'Oxford Navigate B1 · 86-bet · Moai haykallari qatori' }
          ],
          left: [
            { n: 1, text: 'The statue', example: true },
            { n: 2, text: 'Moais' },
            { n: 3, text: 'Easter Island' }
          ],
          right: [
            { l: 'a', text: 'are found on Easter Island.' },
            { l: 'b', text: 'is in the South Pacific.' },
            { l: 'c', text: 'is called a moai.', example: true }
          ],
          key: { 1: 'c', 2: 'a', 3: 'b' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review Grammatika (1)',
          category: 'Review: Units 11 and 12 · Grammar',
          title: 'Review 1. Complete the sentences with the correct form of the verbs in the box.',
          hint: 'Qutidagi fe‘llarni infinitive with to, second conditional, used to yoki present perfect shaklida yozing.',
          tip: 'Word box: arrive | buy | have | look after | phone | stop',
          items: [
            { before: "It's important", example: 'to arrive', after: 'on time for a job interview.' },
            { before: 'If we', ans: 'looked after', after: "the environment, we wouldn't have as many problems.", width: 130 },
            { before: 'People used to', ans: 'phone', after: 'their friends instead of using social media.', width: 110 },
            { before: 'We', ans: ['have had', "'ve had"], after: 'the same boss for many years.', width: 115 },
            { before: 'Firefighters tried', ans: 'to stop', after: 'the forest fire before it spread.', width: 110 },
            { before: 'I', ans: ['would buy', "'d buy"], after: 'an electric car if they were cheaper.', width: 115 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Chernobil matni (2)',
          category: 'Review: Units 11 and 12 · Grammar',
          title: 'Review 2. Complete the text about Chernobyl with one word in each space.',
          hint: 'Har bir bo‘sh o‘rin uchun faqat bitta grammatik so‘z (if, would, use, used, since, have, to, not) yozing.',
          items: [
            { before: 'Would you visit Chernobyl', example: 'if', after: 'you had the chance?' },
            { before: 'If you went there today, you', ans: 'would', after: 'find a very different city than the one that existed before.', width: 95 },
            { before: "Chernobyl didn't", ans: 'use', after: 'to be famous until its nuclear power plant exploded in 1986.', width: 85 },
            { before: '14,000 people', ans: 'used', after: 'to live in the city, but they all had to leave after the accident.', width: 90 },
            { before: 'Chernobyl has been empty', ans: 'since', after: 'then,', width: 95 },
            { before: 'although about 500 residents', ans: 'have', after: 'recently returned to their homes.', width: 90 },
            { before: "It isn't easy", ans: 'to', after: 'visit the area, because it is still very dangerous.', width: 75 },
            { before: 'There is a big fence with a lot of signs warning people', ans: 'not', after: 'to go any further. The only way to enter is on an official tour, but that can be quite expensive.', width: 85 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ta‘riflar (3)',
          category: 'Review: Units 11 and 12 · Vocabulary',
          title: 'Review 3. Match definitions 1-6 to the words in the box.',
          hint: 'Har bir ta‘rifga mos keladigan so‘zni qutidan tanlang.',
          bank: [
            { text: 'journalist', example: true },
            'cure',
            'judge',
            'reach',
            'recruit',
            'report'
          ],
          items: [
            { before: 'a person who writes articles for a newspaper ->', example: 'journalist', after: '' },
            { before: 'arrive at a place ->', ans: 'reach', after: '' },
            { before: 'treatment that can make somebody healthy again ->', ans: 'cure', after: '' },
            { before: 'give people information about something that has happened ->', ans: 'report', after: '' },
            { before: 'find new people for a job ->', ans: 'recruit', after: '' },
            { before: 'a person who has to decide how to punish a criminal ->', ans: 'judge', after: '' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mehnat bozori (4)',
          category: 'Review: Units 11 and 12 · Vocabulary',
          title: 'Review 4. Complete the words in the text about the future job market.',
          hint: 'Boshlang‘ich harflariga qarab kasb va mehnat bozoriga oid so‘zlarni yozing.',
          items: [
            { before: "The job market is not looking good these days, and it's pretty clear that", example: 'unemployment', after: 'is likely to rise in the future.' },
            { before: '', ans: ['Advances', 'advances'], after: '(A_______) in science and technology mean that machines and robots have taken many of the jobs that humans used to do.', width: 135 },
            { before: 'There may be less work in', ans: 'construction', after: '(c___________) soon because of new techniques in 3D printing.', width: 145 },
            { before: 'On the other hand, there will be more posts for', ans: 'software developers', after: '(s_______ d_________) because computers will be more important in our lives.', width: 185 },
            { before: 'In', ans: 'health care', after: '(h_____ c___),', width: 135 },
            { before: 'we will still need', ans: 'nurses', after: "(n_____) to look after patients because this is something that machines can't do.", width: 115 },
            { before: 'But there will probably be fewer jobs in', ans: 'administration', after: '(a_____________)', width: 155 },
            { before: 'because a new generation of office robots will do all the', ans: 'paperwork', after: '(p________).', width: 135 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Frazali fe‘l va in (5)',
          category: 'Review: Units 11 and 12 · Vocabulary',
          title: 'Review 5. Choose the correct option to complete the sentences.',
          hint: 'Har bir gapda to‘g‘ri frazali fe‘l yoki in iborasini tanlang.',
          items: [
            { before: 'Why do children', options: ['grow up', 'set up'], after: 'so quickly?', ans: 'grow up', example: true },
            { before: 'Who is', options: ['in the middle of', 'in charge of'], after: 'recruiting new staff in your company?', ans: 'in charge of' },
            { before: 'How much do you have', options: ['in trouble', 'in common'], after: 'with your colleagues?', ans: 'in common' },
            { before: 'How long do you think you will', options: ['put down', 'carry on'], after: 'working before you can retire?', ans: 'carry on' },
            { before: 'Do you keep your desk tidy or is it usually', options: ['in detail', 'in a mess'], after: '?', ans: 'in a mess' },
            { before: 'Where can I', options: ['find out', 'put on'], after: 'more about global warming?', ans: 'find out' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Gap tartibi (6)',
          category: 'Review: Units 11 and 12 · Speaking',
          title: 'Review 6. Put the words in the correct order to make sentences.',
          hint: 'Fikr bildirish va ish suhbati iboralarini to‘g‘ri tartibda tuzing.',
          items: [
            { words: ['sorry,', 'agree', 'I', 'but', "don't", "I'm", 'really'], example: "I'm sorry, but I don't really agree." },
            { words: ['currently', 'company', 'an', 'working', "I'm", 'for', 'IT'], ans: "I'm currently working for an IT company." },
            { words: ['really', 'sales', 'to', "I'd", 'get', 'like', 'into'], ans: "I'd really like to get into sales." },
            { words: ['not', 'opinion,', 'exist', 'world', 'should', 'my', 'In', 'hunger'], ans: 'In my opinion, world hunger should not exist.' },
            { words: ['strong', 'have', 'media', 'the', 'views', "don't", 'on', 'I'], ans: "I don't have strong views on the media." },
            { words: ['in', 'it', 'work', 'hard', 'I', 'team', 'find', 'to', 'a'], ans: 'I find it hard to work in a team.' }
          ]
        }
      ]
    }
  ]
};
