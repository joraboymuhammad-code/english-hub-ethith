window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 3,
  title: 'The world of work',
  subtitle: 'Jobs, yes/no questions, work vocabulary, Wh- questions, -er suffix & making requests',
  lessons: [
    // ==================== 3.1 ====================
    {
      code: '3.1',
      title: 'Jobs',
      pages: '18-19',
      desc: 'Vocabulary (jobs) & Grammar (yes/no questions)',
      ican: [
        'talk about jobs.',
        'ask yes/no questions.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Kasblar (1)',
          category: 'Vocabulary · jobs',
          title: '1. Read the clues and write the twelve jobs from Unit 3.1.',
          hint: 'Har bir ta‘rifga mos kasb nomini yozing (12-so‘z — soch turmaklovchi kasb).',
          items: [
            { prompt: 'This person fixes cars ->', before: '', example: 'mechanic', after: '' },
            { prompt: 'This person cleans offices and houses ->', before: '', ans: 'cleaner', after: '', width: 150 },
            { prompt: 'This person flies aeroplanes ->', before: '', ans: 'pilot', after: '', width: 140 },
            { prompt: 'This person takes photos with a camera ->', before: '', ans: 'photographer', after: '', width: 165 },
            { prompt: 'This person studies at university or college ->', before: '', ans: 'student', after: '', width: 150 },
            { prompt: 'This person writes articles for newspapers and magazines ->', before: '', ans: 'journalist', after: '', width: 155 },
            { prompt: 'This person cooks food in a restaurant ->', before: '', ans: 'chef', after: '', width: 140 },
            { prompt: 'A woman who owns or runs a business ->', before: '', ans: 'businesswoman', after: '', width: 175 },
            { prompt: 'This person plays a musical instrument ->', before: '', ans: 'musician', after: '', width: 150 },
            { prompt: "This person looks after people's teeth ->", before: '', ans: 'dentist', after: '', width: 150 },
            { prompt: 'This person looks after patients in a hospital ->', before: '', ans: 'nurse', after: '', width: 145 },
            { prompt: "Number 12: This person cuts and styles people's hair ->", before: '', ans: 'hairdresser', after: '', width: 160 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Urg‘u (2a)',
          category: 'Pronunciation · word stress in jobs',
          title: '2a. Put the jobs from exercise 1 into the correct word-stress column.',
          hint: 'Kasb nomlarini urg‘u 1-bo‘g‘inga yoki 2-bo‘g‘inga tushishiga qarab ikki ustunga ajrating.',
          buckets: ['Stress on first syllable', 'Stress on second syllable'],
          words: [
            { word: 'cleaner', bucket: 0, example: true },
            { word: 'mechanic', bucket: 1, example: true },
            { word: 'pilot', bucket: 0 },
            { word: 'photographer', bucket: 1 },
            { word: 'student', bucket: 0 },
            { word: 'journalist', bucket: 0 },
            { word: 'chef', bucket: 0 },
            { word: 'musician', bucket: 1 },
            { word: 'dentist', bucket: 0 },
            { word: 'nurse', bucket: 0 },
            { word: 'hairdresser', bucket: 0 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kasb ta‘rifi (3a)',
          category: 'Vocabulary · jobs',
          title: '3a. Complete the job descriptions. Use the words/phrases in the box.',
          hint: 'Har bir kasb tasviriga mos so‘z yoki iborani qutidan tanlab joylashtiring.',
          bank: [
            { text: 'well paid', example: true },
            'badly paid',
            'computer',
            'hands',
            'inside',
            'outside'
          ],
          items: [
            { before: 'My job is very', example: 'well paid', after: '— I earn a good salary, but I work very long hours. I have my own computer company and I often have to travel.' },
            { before: 'Well, I work', ans: 'inside', after: ". My job is in a hospital and I look after children. I sometimes work nights. It isn't an easy job, but I love it." },
            { before: 'I work with my', ans: 'hands', after: ". I fix people's cars for them. It's an interesting job, I love cars and I meet lots of interesting people when I'm at work." },
            { before: 'I do some of my work at home, but usually I am', ans: 'outside', after: "with my camera. I take photos for magazines. It's a great job." },
            { before: "I'm a student and I have an evening job — I clean offices in the city centre. I don't really like my job. It isn't interesting and I think it's", ans: 'badly paid', after: "— I don't earn a lot of money." },
            { before: "I'm not a businesswoman, but I know a lot about business. I write articles for business magazines and for newspapers. I work with my", ans: 'computer', after: "every day — it's important in my job. I use it to write my articles and to send emails." }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kasbni toping (3b)',
          category: 'Vocabulary · jobs',
          title: '3b. Match descriptions 1-6 in exercise 3a to a job from exercise 1.',
          hint: '3a-mashqdagi 1-6 tasvirlar qaysi kasbga tegishli ekanligini aniqlang.',
          bank: [
            { text: 'businesswoman', example: true },
            'cleaner',
            'journalist',
            'mechanic',
            'nurse',
            'photographer'
          ],
          items: [
            { before: 'Description 1 (owns a computer company, earns a good salary) ->', example: 'businesswoman', after: '' },
            { before: 'Description 2 (works in a hospital, looks after children) ->', ans: 'nurse', after: '' },
            { before: "Description 3 (works with hands, fixes people's cars) ->", ans: 'mechanic', after: '' },
            { before: 'Description 4 (outside with a camera, takes photos for magazines) ->', ans: 'photographer', after: '' },
            { before: 'Description 5 (evening job, cleans offices in the city centre) ->', ans: 'cleaner', after: '' },
            { before: 'Description 6 (writes articles for business magazines and newspapers) ->', ans: 'journalist', after: '' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Are/Is/Do/Does (4)',
          category: 'Grammar · yes/no questions',
          title: '4. Complete the questions with Are, Is, Do or Does.',
          hint: 'Sifat/ot oldida Are/Is, harakat fe‘li bo‘lganda esa Do/Does ishlatiladi.',
          options: ['Are', 'Is', 'Do', 'Does'],
          items: [
            { before: '', example: 'Are', after: 'you in the wrong job?' },
            { before: '', ans: 'Are', after: 'you bored at work?' },
            { before: '', ans: 'Are', after: 'all your work days the same?' },
            { before: '', ans: 'Is', after: 'your favourite time of day the time when you finish work?' },
            { before: '', ans: 'Do', after: 'you enjoy helping people?' },
            { before: '', ans: 'Do', after: 'you speak a foreign language?' },
            { before: '', ans: 'Do', after: "your friends think that you're calm and organized?" },
            { before: '', ans: 'Does', after: 'a job in education interest you?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Savol tuzish (5)',
          category: 'Grammar · yes/no questions',
          title: '5. Make questions with is/are/am or do/does. Use the words in (brackets).',
          hint: 'Darak gaplarni to‘g‘ri so‘roq gapga aylantiring.',
          items: [
            { prompt: 'You walk a lot. (you)', example: 'Do you walk a lot?' },
            { prompt: 'Moscow is very cold in winter. (Moscow)', ans: 'Is Moscow very cold in winter?', full: true },
            { prompt: 'The boss wants to speak to me. (the boss)', ans: 'Does the boss want to speak to me?', full: true },
            { prompt: "I'm late again. (I)", ans: 'Am I late again?', full: true },
            { prompt: 'It rains a lot in Ireland. (it)', ans: 'Does it rain a lot in Ireland?', full: true },
            { prompt: 'I need to finish this work today. (I)', ans: 'Do I need to finish this work today?', full: true }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Qisqa javoblar (6)',
          category: 'Grammar · yes/no short answers',
          title: '6. Match the questions (1-6) and short answers (a-f).',
          hint: 'Savolning yordamchi fe‘li va egasiga mos qisqa javobni topib bog‘lang.',
          left: [
            { n: 1, text: 'Do you get up early in the morning?', example: true },
            { n: 2, text: 'Does this phone have a camera?' },
            { n: 3, text: 'Does his daughter play a musical instrument?' },
            { n: 4, text: 'Do your neighbours have a dog?' },
            { n: 5, text: 'Do you and John read newspapers?' },
            { n: 6, text: 'Does her brother like being alone?' }
          ],
          right: [
            { l: 'a', text: "No, I don't.", example: true },
            { l: 'b', text: "No, it doesn't." },
            { l: 'c', text: 'Yes, she does.' },
            { l: 'd', text: "No, they don't." },
            { l: 'e', text: 'Yes, we do.' },
            { l: 'f', text: 'Yes, he does.' }
          ],
          key: { 1: 'a', 2: 'b', 3: 'c', 4: 'd', 5: 'e', 6: 'f' }
        },
        {
          type: 'reading_qa',
          shortTitle: 'Odd Jobs (8)',
          category: 'Reading & Grammar · short answers',
          title: '8. Read the article about Nancy Rica Schiff and write short answers to the questions.',
          hint: "Matnni o‘qing va har bir savolga qisqa javob yozing (masalan: Yes, she does. / No, they don't.).",
          passageTitle: 'Nancy Rica Schiff: An interesting job',
          passage: [
            "Nancy Rica Schiff's job isn't unusual — she's a photographer who takes lots of photos of different people, old and young. Nancy spends her time travelling around America with her camera and taking photographs of people at work. Some of her photos are in her two books: Odd Jobs and Odder Jobs. 'Odd' means unusual, and the people that Nancy photographs have very unusual jobs. They include a horse dentist and someone who turns the pages for a piano player."
          ],
          items: [
            { q: '1. Does Nancy work from home?', input: true, example: true, ans: "No, she doesn't." },
            { q: '2. Is her job unusual?', input: true, ans: ["No, it isn't.", 'No, it is not.', 'Yes, it is.'] },
            { q: '3. Does Nancy use a camera at work?', input: true, ans: 'Yes, she does.' },
            { q: '4. Does her job include a lot of travel?', input: true, ans: 'Yes, it does.' },
            { q: '5. Are all of her photos in her two books?', input: true, ans: ["No, they aren't.", 'No, they are not.'] },
            { q: "6. Do the people in Nancy's photos have normal jobs?", input: true, ans: ["No, they don't.", 'No, they do not.'] },
            { q: '7. Do some of the people work with animals?', input: true, ans: 'Yes, they do.' }
          ]
        }
      ]
    },

    // ==================== 3.2 ====================
    {
      code: '3.2',
      title: 'What do you do?',
      pages: '20-21',
      desc: 'Vocabulary (work) & Grammar (Wh- questions)',
      ican: [
        'talk about work.',
        'ask Wh- questions.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ish so‘zlari (1)',
          category: 'Vocabulary · work',
          title: '1. Put the headings from the box in the correct place.',
          hint: 'Har bir so‘zlar guruhi qaysi mavzu sarlavhasiga mos kelishini tanlang.',
          figureImg: 'assets/p20_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 20-bet · Ish va ofis muhiti',
          bank: [
            { text: 'places', example: true },
            'company/no company',
            'hours',
            'money',
            'no job',
            'people'
          ],
          items: [
            { before: '', example: 'places', after: ': factory, office, home, hospital' },
            { before: '', ans: 'no job', after: ': unemployed, retired' },
            { before: '', ans: 'people', after: ': boss, manager, colleagues' },
            { before: '', ans: 'hours', after: ': full-time, part-time, long hours' },
            { before: '', ans: 'money', after: ': salary, earn' },
            { before: '', ans: 'company/no company', after: ': work freelance, work for a company, work for a magazine' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: '3 ta blog (2)',
          category: 'Vocabulary · work',
          title: '2. Complete the blogs (Ada, Darren, Elizabeth). Use the words and phrases from exercise 1.',
          hint: '1-mashqdagi so‘z va iboralardan foydalanib uchta blogdagi bo‘sh o‘rinlarni to‘ldiring.',
          tip: 'Words from Ex 1: boss, colleagues, earn, factory, freelance, full-time, home, hospital, long, manager, office, part-time, retired, salary, unemployed, work for a company, work for a magazine',
          figureImg: 'assets/p20_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 20-bet · Ada (Reykjavik, Islandiya)',
          items: [
            {
              head: 'Ada (Reykjavik, Iceland)',
              blanks: [
                { before: "My name's Ada. I'm forty-five years old and I'm from Reykjavik in Iceland. I'm a software engineer — I", example: 'work for a company', after: 'that makes software for mobile phones. I have a' },
                { before: '', ans: 'full-time', after: 'job — I work thirty-eight hours a week, but I enjoy it. I earn a good', width: 115 },
                { before: '', ans: 'salary', after: 'and my', width: 100 },
                { before: '', ans: 'colleagues', after: "are nice — we sometimes go out for meals together. I'm married to Edvard. He's a businessman. We have two children, a girl and a boy. Our son hasn't got a job — he's", width: 115 },
                { before: '', ans: 'unemployed', after: '. Our daughter is a nurse — she works in a', width: 125 },
                { before: '', ans: 'hospital', after: 'in Reykjavik.', width: 110 }
              ]
            },
            {
              head: 'Darren (Cape Town, South Africa)',
              blanks: [
                { before: "I'm Darren and I live in Cape Town. I'm South African. I'm the", ans: 'manager', after: "of a computer company. It's not my company — the owner, my", width: 115 },
                { before: '', ans: 'boss', after: ', lives in Johannesburg. I work in a big', width: 95 },
                { before: '', ans: 'office', after: "with twenty other people. It's a good job and I", width: 100 },
                { before: '', ans: 'earn', after: 'a lot of money. My dad works in a car', width: 95 },
                { before: '', ans: 'factory', after: '— the work is difficult and the hours are', width: 105 },
                { before: '', ans: 'long', after: ", but his salary isn't very good.", width: 95 }
              ]
            },
            {
              head: 'Elizabeth (Alice Springs, Australia)',
              blanks: [
                { before: "Hi. My name is Elizabeth and I live in Alice Springs in Australia with my husband, Mike. Mike doesn't work now — he's sixty-five and he's", ans: 'retired', after: ". I'm a journalist. I work", width: 105 },
                { before: '', ans: 'freelance', after: "— I don't do regular hours and I don't have a boss. I write articles for the local newspaper and I sometimes", width: 115 },
                { before: '', ans: 'work for a magazine', after: '. I usually work from', width: 165 },
                { before: '', ans: 'home', after: '— I have an office in the house. I also have a', width: 95 },
                { before: '', ans: 'part-time', after: 'job at the local college — I teach English ten hours a week there.', width: 115 }
              ]
            }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'So‘roq so‘zlar (3)',
          category: 'Grammar · Wh- questions',
          title: '3. Match the question words (1-6) and the meanings (a-f).',
          hint: 'Har bir so‘roq so‘zni u nimani so‘rashiga qarab mos izoh bilan bog‘lang.',
          left: [
            { n: 1, text: 'how often', example: true },
            { n: 2, text: 'what' },
            { n: 3, text: 'where' },
            { n: 4, text: 'when / what time' },
            { n: 5, text: 'who' },
            { n: 6, text: 'why' }
          ],
          right: [
            { l: 'a', text: 'a reason' },
            { l: 'b', text: 'a place' },
            { l: 'c', text: 'a time' },
            { l: 'd', text: 'a thing' },
            { l: 'e', text: 'a person' },
            { l: 'f', text: 'frequency', example: true }
          ],
          key: { 1: 'f', 2: 'd', 3: 'b', 4: 'c', 5: 'e', 6: 'a' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Intervyu (4a)',
          category: 'Grammar · Wh- questions',
          title: '4a. Read the interview with a police officer. Complete the questions with a question word from exercise 3.',
          hint: 'So‘roq so‘zlar: What, Where, Why, Who, When / What time, How often (so‘zlardan bir necha marta foydalanish mumkin).',
          figureImg: 'assets/p21_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 21-bet · Politsiya xodimi bilan suhbat (Edinburg)',
          lines: [
            { speaker: 'Interviewer', side: 'a', text: '{{ex:What}} do you do?' },
            { speaker: 'Officer', side: 'b', text: "I'm a police officer." },
            { speaker: 'Interviewer', side: 'a', text: '{{2}} do you work?' },
            { speaker: 'Officer', side: 'b', text: 'I work in St. Leonards Police Station in Edinburgh.' },
            { speaker: 'Interviewer', side: 'a', text: '{{3}} do you like your job?' },
            { speaker: 'Officer', side: 'b', text: "It's interesting. My days are never the same." },
            { speaker: 'Interviewer', side: 'a', text: '{{4}} do you work with?' },
            { speaker: 'Officer', side: 'b', text: 'I work with lots of different people — police officers, people in the city, school children ...' },
            { speaker: 'Interviewer', side: 'a', text: '{{5}} do you start work?' },
            { speaker: 'Officer', side: 'b', text: 'Well, sometimes I start at 7 a.m. and work until 5 p.m., or sometimes I work nights — that means I work from 10 p.m. until 7 a.m.' },
            { speaker: 'Interviewer', side: 'a', text: '{{6}} do you have meetings?' },
            { speaker: 'Officer', side: 'b', text: 'Oh, we have meetings every day, when we arrive at the station.' },
            { speaker: 'Interviewer', side: 'a', text: '{{7}} do you do after work?' },
            { speaker: 'Officer', side: 'b', text: "Well, I walk a lot. I often go to Portobello Beach with my son — it's really nice there in winter and in summer." },
            { speaker: 'Interviewer', side: 'a', text: '{{8}} do you usually go to bed?' },
            { speaker: 'Officer', side: 'b', text: "I'm usually tired after work, so I always go to bed early." }
          ],
          key: {
            '2': 'Where',
            '3': 'Why',
            '4': 'Who',
            '5': ['When', 'What time'],
            '6': 'How often',
            '7': 'What',
            '8': ['When', 'What time']
          }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Xatoni tuzating (5a)',
          category: 'Grammar · Wh- questions',
          title: '5a. Check the questions. Write OK if the question is correct, or write the corrected question.',
          hint: 'Savol to‘g‘ri bo‘lsa OK deb yozing, xato bo‘lsa to‘g‘ri shaklini to‘liq yozing.',
          items: [
            { prompt: 'Where do he work?', example: 'Where does he work?' },
            { prompt: 'When do they finish work?', ans: ['OK', 'correct', 'When do they finish work?'], full: true },
            { prompt: 'Who is you work with?', ans: 'Who do you work with?', full: true },
            { prompt: 'How often she uses English at work?', ans: 'How often does she use English at work?', full: true },
            { prompt: 'What time closes the shop?', ans: 'What time does the shop close?', full: true },
            { prompt: 'What do usually have they for lunch?', ans: 'What do they usually have for lunch?', full: true },
            { prompt: 'Where do I go for the meeting?', ans: ['OK', 'correct', 'Where do I go for the meeting?'], full: true },
            { prompt: 'Why does he wants to learn Chinese?', ans: 'Why does he want to learn Chinese?', full: true },
            { prompt: 'When you are have lunch?', ans: 'When do you have lunch?', full: true },
            { prompt: 'Who lives in this house?', ans: ['OK', 'correct', 'Who lives in this house?'], full: true }
          ]
        }
      ]
    },

    // ==================== 3.3 ====================
    {
      code: '3.3',
      title: 'Vocabulary development',
      pages: '22',
      desc: 'Vocabulary development (-er suffix) & Vocabulary review (jobs and work)',
      ican: [
        'use -er suffixes.',
        'review job and work collocations.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: '-er qo‘shimchasi (1)',
          category: 'Vocabulary · -er suffix',
          title: '1. Make -er nouns from the verbs in the box (bake, build, compute, cook, dance, heat, paint, sing, win).',
          hint: 'Berilgan fe‘llardan -er / -r / -ner qo‘shimchasi yordamida shaxs yoki buyum otini yasang.',
          items: [
            { prompt: 'sing (a person who sings) ->', before: '', example: 'singer', after: '' },
            { prompt: 'compute (a machine for work and emails) ->', before: '', ans: 'computer', after: '', width: 150 },
            { prompt: 'win (a person who comes first) ->', before: '', ans: 'winner', after: '', width: 145 },
            { prompt: 'paint (a person who paints walls or art) ->', before: '', ans: 'painter', after: '', width: 145 },
            { prompt: 'bake (a person who makes bread and cakes) ->', before: '', ans: 'baker', after: '', width: 145 },
            { prompt: 'heat (a machine that warms a room) ->', before: '', ans: 'heater', after: '', width: 145 },
            { prompt: 'dance (a person who dances) ->', before: '', ans: 'dancer', after: '', width: 145 },
            { prompt: 'cook (a kitchen machine for cooking) ->', before: '', ans: 'cooker', after: '', width: 145 },
            { prompt: 'build (a person who builds houses) ->', before: '', ans: 'builder', after: '', width: 145 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Unli harflar (2)',
          category: 'Vocabulary review · jobs',
          title: '2. Write the complete job words by adding the missing vowels (a, e, i, o, u).',
          hint: 'Tushirib qoldirilgan unli harflarni qo‘shib to‘liq kasb nomini yozing.',
          items: [
            { prompt: 'b_s_n_ssm_n ->', before: '', example: 'businessman', after: '' },
            { prompt: 'b_s_n_ssw_m_n ->', before: '', ans: 'businesswoman', after: '', width: 170 },
            { prompt: 'cl__n_r ->', before: '', ans: 'cleaner', after: '', width: 140 },
            { prompt: 'd_nt_st ->', before: '', ans: 'dentist', after: '', width: 140 },
            { prompt: 'h__rdr_ss_r ->', before: '', ans: 'hairdresser', after: '', width: 155 },
            { prompt: 'j__rn_l_st ->', before: '', ans: 'journalist', after: '', width: 155 },
            { prompt: 'm_ch_n_c ->', before: '', ans: 'mechanic', after: '', width: 150 },
            { prompt: 'm_s_c__n ->', before: '', ans: 'musician', after: '', width: 150 },
            { prompt: 'n_rs_ ->', before: '', ans: 'nurse', after: '', width: 135 },
            { prompt: 'p_l_t ->', before: '', ans: 'pilot', after: '', width: 135 },
            { prompt: 'ph_t_gr_ph_r ->', before: '', ans: 'photographer', after: '', width: 165 },
            { prompt: 'ch_f ->', before: '', ans: 'chef', after: '', width: 130 },
            { prompt: 'st_d_nt ->', before: '', ans: 'student', after: '', width: 145 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ish sharoiti (3)',
          category: 'Vocabulary review · work',
          title: '3. Choose the correct word/phrase from the box to complete the sentences.',
          hint: 'Har bir gap mazmuniga mos so‘z yoki iborani qutidan tanlang.',
          bank: [
            { text: 'computers', example: true },
            'badly paid',
            'hands',
            'inside',
            'outside',
            'well paid'
          ],
          items: [
            { before: "Hairdressers don't work with", example: 'computers', after: '.' },
            { before: 'They usually work with their', ans: 'hands', after: '.' },
            { before: 'I sometimes work', ans: 'outside', after: ", but I don't enjoy it on cold days." },
            { before: 'My brother works', ans: 'inside', after: '. He has a job in a big office in London.' },
            { before: 'Ping likes her job, but it is', ans: 'badly paid', after: ", and she doesn't have a lot of money." },
            { before: 'Malcolm earns a lot of money. His job is', ans: 'well paid', after: '.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Birikmalar (4)',
          category: 'Vocabulary review · work collocations',
          title: '4. Put the words/phrases in the correct collocation group.',
          hint: 'Har bir fe‘l bilan to‘g‘ri birikadigan so‘z yoki iborani joylashtiring.',
          bank: [
            { text: 'unemployed', example: true },
            'a magazine',
            'a salary',
            'an office',
            'colleagues',
            'full-time',
            'home',
            'long hours'
          ],
          items: [
            { before: 'be', example: 'unemployed', after: ', be retired' },
            { before: 'earn money, earn', ans: 'a salary', after: '' },
            { before: 'have a boss, have a manager, have', ans: 'colleagues', after: '' },
            { before: 'work', ans: ['full-time', 'long hours'], after: ', work part-time' },
            { before: 'work', ans: ['long hours', 'full-time'], after: ', work freelance' },
            { before: 'work in a factory, work in', ans: 'an office', after: ', work in a hospital' },
            { before: 'work from', ans: 'home', after: '' },
            { before: 'work for a company, work for', ans: 'a magazine', after: '' }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Fe‘l shakllari (5)',
          category: 'Vocabulary review · -er nouns to verbs',
          title: '5. Write the verb form for each of the -er nouns (1-18).',
          hint: 'Har bir -er bilan tugagan otdan uning asos fe‘lini yozing (masalan: baker -> bake).',
          headers: ['-er noun', 'Verb'],
          rows: [
            ['1. baker', { example: 'bake' }],
            ['2. beginner', { ans: 'begin' }],
            ['3. builder', { ans: 'build' }],
            ['4. cleaner', { ans: 'clean' }],
            ['5. cooker', { ans: 'cook' }],
            ['6. dancer', { ans: 'dance' }],
            ['7. driver', { ans: 'drive' }],
            ['8. farmer', { ans: 'farm' }],
            ['9. heater', { ans: 'heat' }],
            ['10. maker', { ans: 'make' }],
            ['11. manager', { ans: 'manage' }],
            ['12. painter', { ans: 'paint' }],
            ['13. DVD/MP3 player', { ans: 'play' }],
            ['14. runner', { ans: 'run' }],
            ['15. singer', { ans: 'sing' }],
            ['16. teacher', { ans: 'teach' }],
            ['17. winner', { ans: 'win' }],
            ['18. worker', { ans: 'work' }]
          ]
        }
      ]
    },

    // ==================== 3.4 ====================
    {
      code: '3.4',
      title: 'Speaking and writing',
      pages: '23',
      desc: 'Speaking (making requests) & Writing (opening and closing an email)',
      ican: [
        'use -er suffixes.',
        'make requests.',
        'write an email.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Iltimoslar (1a)',
          category: 'Speaking · making requests',
          title: '1a. Make polite requests with can/could for each situation.',
          hint: 'Boshlangan iltimos gapini oxirigacha mantiqan to‘g‘ri va muloyim (please bilan) yakunlang.',
          items: [
            { prompt: 'You and your wife are at the cinema — you want two tickets to see Batman.', before: 'Could we', example: 'have two tickets to see Batman, please?', after: '' },
            { prompt: "You're in your English class — you want your teacher to spell 'author'.", before: 'Could you', ans: ["spell 'author', please?", 'spell author, please?', "spell 'author'?"], after: '', wide: true },
            { prompt: "You're at the library — you want to join.", before: 'Can I', ans: ['join the library, please?', 'join, please?', 'join the library?'], after: '', wide: true },
            { prompt: "You are at work — you want to use your colleague's pencil.", before: 'Can I', ans: ['use your pencil, please?', 'use your pencil?'], after: '', wide: true },
            { prompt: 'You and your family are in a new town — you want someone to tell you where the station is.', before: 'Could you', ans: ['tell us where the station is, please?', 'tell me where the station is, please?', 'tell us where the station is?'], after: '', wide: true },
            { prompt: "You're in a restaurant — you want to pay for your meal with your credit card.", before: 'Could I', ans: ['pay for my meal with my credit card, please?', 'pay with my credit card, please?', 'pay by credit card, please?'], after: '', wide: true }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Ijobiy / Salbiy (2a)',
          category: 'Speaking · responding to requests',
          title: '2a. Look at the responses to requests. Are they positive (P) or negative (N)?',
          hint: 'Iltimosga berilgan javoblarni ijobiy (rozilik) va salbiy (rad) guruhlariga ajrating.',
          buckets: ['Positive (P)', 'Negative (N)'],
          words: [
            { word: 'Yes, of course.', bucket: 0, example: true },
            { word: "I'm afraid not.", bucket: 1 },
            { word: "No, I'm sorry, but ...", bucket: 1 },
            { word: 'Sure.', bucket: 0 },
            { word: "Yes, that's fine.", bucket: 0 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Qayerda? (3a)',
          category: 'Speaking · making requests',
          title: '3a. Read the requests. Where are the people?',
          hint: 'Har bir iltimos qayerda aytilganini qutidan tanlab joylashtiring.',
          bank: [
            { text: 'at work', example: true },
            'at home',
            'in a cafe/restaurant',
            'in a car park',
            'in a school',
            'in a shop'
          ],
          items: [
            { before: 'Excuse me, could I start work a little late tomorrow? ->', example: 'at work', after: '' },
            { before: 'Pete, can you lend me 50 euros? I want to buy this book. ->', ans: 'in a shop', after: '' },
            { before: 'Dad, can I borrow your phone? ->', ans: 'at home', after: '' },
            { before: 'Excuse me. Can I leave my car here? ->', ans: 'in a car park', after: '' },
            { before: 'Excuse me, can you help me with this exercise, please? ->', ans: 'in a school', after: '' },
            { before: 'Can we have two, please? ->', ans: 'in a cafe/restaurant', after: '' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Javoblar (3b)',
          category: 'Speaking · matching requests and responses',
          title: '3b. Match requests 1-6 from exercise 3a to responses a-f.',
          hint: 'Har bir iltimosga eng mos keladigan javobni chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'Excuse me, could I start work a little late tomorrow?' },
            { n: 2, text: 'Pete, can you lend me 50 euros? I want to buy this book.' },
            { n: 3, text: 'Dad, can I borrow your phone?' },
            { n: 4, text: 'Excuse me. Can I leave my car here?' },
            { n: 5, text: 'Excuse me, can you help me with this exercise, please?', example: true },
            { n: 6, text: 'Can we have two, please?' }
          ],
          right: [
            { l: 'a', text: "Of course! What's the problem?", example: true },
            { l: 'b', text: "Yes, that's fine. It's on the table." },
            { l: 'c', text: "I'm sorry, that isn't possible, Tom. There's an important meeting in the morning." },
            { l: 'd', text: 'Sure. Here you are.' },
            { l: 'e', text: "I'm afraid not. This car park is for company staff only." },
            { l: 'f', text: 'Yes, of course. Anything to eat?' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'b', 4: 'e', 5: 'a', 6: 'f' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Email yozish (4)',
          category: 'Writing · opening and closing an email',
          title: '4. Complete the two emails (formal and informal) using the correct option in each pair.',
          hint: '1-email rasmiy (Paul -> Marion), 2-email norasmiy (Marion -> Sarah). Shunga mos iboralarni tanlang.',
          items: [
            { before: '[Email 1 — Formal]', options: ['Dear', 'Hello'], after: 'Marion,', ans: 'Dear', example: true },
            { before: 'Thank you for your email.', options: ['Can we', 'Can I'], after: 'meet on Tuesday?', ans: 'Can we' },
            { before: '', options: ['See you', "I'm free"], after: 'in the afternoon.', ans: "I'm free" },
            { before: '', options: ['Best wishes', 'Love'], after: ', Paul', ans: 'Best wishes' },
            { before: '[Email 2 — Informal]', options: ['Dear', 'Hi'], after: 'Sarah,', ans: 'Hi' },
            { before: '', options: ['Could you let me know', 'How are you'], after: '? I have a quick question.', ans: 'How are you' },
            { before: "I'm in London for a meeting on Tuesday afternoon.", options: ['Can I', 'Could you'], after: 'stay at your house?', ans: 'Can I' },
            { before: '', options: ['Love', 'Yours sincerely'], after: ', Marion', ans: 'Love' }
          ]
        }
      ]
    }
  ]
};
