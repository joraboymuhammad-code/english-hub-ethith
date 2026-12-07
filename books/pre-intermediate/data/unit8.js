window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 8,
  title: 'Language and learning',
  subtitle: 'Learning languages, can/could/be able to, education rules, must/have to, make & do, asking for clarification, forms & frightening experiences',
  lessons: [
    // ==================== 8.1 ====================
    {
      code: '8.1',
      title: 'Learning languages',
      pages: '52-53',
      desc: 'Vocabulary (skills and abilities) & Grammar (ability: can, could, be able to)',
      ican: ['talk about language learning, skills and personal abilities.', 'use can, could and be able to across past, present and future tenses.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Til o‘rganish',
          category: 'Vocabulary · skills and abilities',
          title: '1. Complete the sentences with the language and learning words in the box.',
          hint: 'Tepadagi til o‘rganish va qobiliyatga oid so‘zlarni mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'fluent', example: true }, 'bilingual', 'memorize', 'pronounce',
            'translate', 'concentrate', 'progress', 'talent'
          ],
          items: [
            { before: 'After living in Madrid for three years, Omar became', example: 'fluent', after: 'in Spanish.' },
            { before: 'Children who grow up speaking two languages at home are', ans: 'bilingual', after: '.' },
            { before: 'Flashcards help me', ans: 'memorize', after: 'twenty new English phrases every week.' },
            { before: 'Some learners find it tricky to', ans: 'pronounce', after: 'words with silent letters like "island".' },
            { before: 'Try not to', ans: 'translate', after: 'every single word into your own language while reading.' },
            { before: 'I cannot', ans: 'concentrate', after: 'on my grammar homework when the television is on.' },
            { before: 'My teacher said I have made great', ans: 'progress', after: 'in listening since September.' },
            { before: 'She has a natural', ans: 'talent', after: 'for picking up accents very quickly.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Can / Could / Able to',
          category: 'Grammar · ability (can, could, be able to)',
          title: '2. Choose the correct verb form to express ability in each sentence.',
          hint: 'Kelajakda (will be able to), Present Perfect (have been able to) yoki aniq bir martalik o‘tgan muvaffaqiyat (was able to) holatlariga e’tibor bering.',
          items: [
            { stem: 'After finishing this course, I ___ hold a full conversation in French.', options: ['can to', 'will be able to', 'could'], ans: 'b', example: true },
            { stem: 'When my grandmother was young, she ___ speak four languages.', options: ['could', 'can', 'is able to'], ans: 'a' },
            { stem: 'The exam was tough, but in the end I ___ finish all the essays on time.', options: ['could', 'was able to', 'will be able to'], ans: 'b' },
            { stem: 'I would love to ___ read Japanese novels without a dictionary one day.', options: ['can', 'could', 'be able to'], ans: 'c' },
            { stem: 'Sorry, I haven\'t ___ reply to your email yet because I have been travelling.', options: ['could', 'been able to', 'can'], ans: 'b' },
            { stem: 'My little brother ___ already read simple English stories at the age of six.', options: ['can', 'will be able', 'was able'], ans: 'a' },
            { stem: 'Because of the noisy café, we ___ hear the online tutor clearly.', options: ["can't", "couldn't", "won't be able"], ans: 'b' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qobiliyat shakllari',
          category: 'Grammar · can, could and be able to in context',
          title: '3. Complete the sentences with the correct form of can, could or be able to (positive or negative).',
          hint: 'Gap zamoni va ma’nosiga mos ravishda can/can\'t, could/couldn\'t yoki be able to (will be able to / was able to / been able to) yozing.',
          items: [
            { before: 'If you practise every day, you', example: 'will be able to', after: 'understand English podcasts easily next year.' },
            { before: 'At the age of four, Mozart', ans: 'could', after: 'already play short pieces on the piano.' },
            { before: 'Although the road was icy, the driver', ans: 'was able to', after: 'stop the bus safely.' },
            { before: 'I hope to', ans: 'be able to', after: 'work as a translator after I graduate.' },
            { before: 'She has never', ans: 'been able to', after: 'remember telephone numbers without writing them down.' },
            { before: 'Without my glasses, I', ans: ["can't", 'cannot'], after: 'read the tiny text on the back of this bottle right now.' },
            { before: 'When we arrived late, we', ans: ["couldn't", 'could not', "weren't able to", 'were not able to'], after: 'find any empty seats in the lecture hall.' }
          ]
        }
      ]
    },

    // ==================== 8.2 ====================
    {
      code: '8.2',
      title: 'Education rules',
      pages: '54-55',
      desc: 'Vocabulary (education) & Grammar (obligation, necessity and permission: must, mustn\'t, have to, don\'t have to, can, can\'t)',
      ican: ['use key vocabulary about schools, universities and exams.', 'express rules, obligation, lack of necessity and permission accurately.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ta’lim so‘zlari',
          category: 'Vocabulary · education',
          title: '1. Sort the education words into Places & People, Study & Tasks, and Results & Support.',
          hint: 'Ta’limga oid so‘zlarni Joylar va shaxslar, O‘qish va topshiriqlar hamda Natijalar va qo‘llab-quvvatlash guruhlariga ajrating.',
          buckets: ['Places & People', 'Study & Tasks', 'Results & Support'],
          words: [
            { word: 'primary school', bucket: 0, example: true },
            { word: 'headteacher', bucket: 0 },
            { word: 'university', bucket: 0 },
            { word: 'classmate', bucket: 0 },
            { word: 'essay', bucket: 1 },
            { word: 'lecture', bucket: 1 },
            { word: 'revise', bucket: 1 },
            { word: 'homework', bucket: 1 },
            { word: 'grades', bucket: 2 },
            { word: 'degree', bucket: 2 },
            { word: 'qualification', bucket: 2 },
            { word: 'scholarship', bucket: 2 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Majburiyat va ruxsat',
          category: 'Grammar · must, mustn\'t, have to, don\'t have to, can, can\'t',
          title: '2. Circle the correct modal verb for each school and exam rule.',
          hint: 'Taqiq uchun mustn\'t / can\'t, majburiyat uchun must / have to, shart emasligi uchun don\'t have to, ruxsat uchun can tanlang.',
          items: [
            { before: 'Candidates', options: ["mustn't", "don't have to"], after: 'bring mobile phones into the exam room — it is strictly forbidden.', ans: "mustn't", example: true },
            { before: 'At my college, students', options: ["mustn't", "don't have to"], after: 'wear a uniform; we can wear normal clothes.', ans: "don't have to" },
            { before: 'You', options: ['have to', "can't"], after: 'show your student ID card to borrow books from the library.', ans: 'have to' },
            { before: 'Students', options: ['can', "mustn't"], after: 'use an English-English dictionary during the writing workshop, if they wish.', ans: 'can' },
            { before: 'I', options: ['must', "don't have to"], after: 'remember to hand in my history essay before 5 p.m. today!', ans: 'must' },
            { before: 'You', options: ["don't have to", "mustn't"], after: 'pay for the extra pronunciation club — it is completely free.', ans: "don't have to" },
            { before: 'Visitors', options: ["can't", 'have to'], after: 'enter the science laboratory without a teacher.', ans: "can't" }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Qoidalar tartibi',
          category: 'Grammar · obligation and permission word order',
          title: '3. Put the words in the correct order to make sentences and questions about education rules.',
          hint: 'have to bilan savol gaplarda Do / Does yordamchi fe’li ishlatilishiga e’tibor bering.',
          items: [
            { words: ['must', 'quiet', 'in', 'You', 'be', 'the', 'library.'], example: 'You must be quiet in the library.' },
            { words: ['have', 'wear', 'Do', 'to', 'a', 'you', 'uniform?'], ans: 'Do you have to wear a uniform?' },
            { words: ['eat', 'mustn\'t', 'Students', 'the', 'in', 'computer', 'room.'], ans: "Students mustn't eat in the computer room." },
            { words: ['don\'t', 'to', 'We', 'Saturday', 'on', 'have', 'study.'], ans: "We don't have to study on Saturday." },
            { words: ['books', 'borrow', 'How', 'can', 'I', 'many?'], ans: 'How many books can I borrow?' },
            { words: ['has', 'She', 'revise', 'to', 'her', 'for', 'exams.'], ans: 'She has to revise for her exams.' }
          ]
        }
      ]
    },

    // ==================== 8.3 ====================
    {
      code: '8.3',
      title: 'Vocabulary development',
      pages: '56',
      desc: 'Vocabulary development (collocations with make and do)',
      ican: ['use common collocations with make and do accurately.', 'avoid typical learner mistakes with make vs do.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Make yoki Do',
          category: 'Vocabulary · collocations with make and do',
          title: '1. Sort the phrases into collocations with MAKE and collocations with DO.',
          hint: 'Har bir iborani make (yaratish, qaror, xato, do‘st orttirish) yoki do (vazifa, ish, imtihon, harakat) guruhiga ajrating.',
          buckets: ['MAKE', 'DO'],
          words: [
            { word: 'a mistake', bucket: 0, example: true },
            { word: 'a decision', bucket: 0 },
            { word: 'progress', bucket: 0 },
            { word: 'friends', bucket: 0 },
            { word: 'a noise', bucket: 0 },
            { word: 'an effort', bucket: 0 },
            { word: 'homework', bucket: 1 },
            { word: 'an exam', bucket: 1 },
            { word: 'a course', bucket: 1 },
            { word: 'your best', bucket: 1 },
            { word: 'research', bucket: 1 },
            { word: 'well in a test', bucket: 1 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Make / Do gaplarda',
          category: 'Vocabulary · make and do in context',
          title: '2. Complete each sentence with the correct form of make or do.',
          hint: 'Ibora va gap zamoniga qarab make/makes/made yoki do/does/did shaklini tanlang.',
          items: [
            { before: 'Don\'t worry if you', example: 'make', after: 'a few mistakes when speaking — that is how you learn!', options: ['make', 'do'] },
            { before: 'Last semester, my sister', ans: 'did', after: 'an intensive photography course at evening college.', options: ['made', 'did'] },
            { before: 'Have you', ans: 'made', after: 'a decision about which university to apply to yet?', options: ['made', 'done'] },
            { before: 'He always', ans: 'does', after: 'his best in every presentation, even when he feels nervous.', options: ['makes', 'does'] },
            { before: 'Could you please stop', ans: 'making', after: 'so much noise while I am revising?', options: ['making', 'doing'] },
            { before: 'Before writing the report, our team', ans: 'did', after: 'some online research about bilingual schools.', options: ['made', 'did'] },
            { before: 'Joining a study group is an easy way to', ans: 'make', after: 'new friends on campus.', options: ['make', 'do'] }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato fe’l',
          category: 'Vocabulary · make vs do accuracy',
          title: '3. Tap the INCORRECT verb (make or do) in each sentence to cross it out.',
          hint: 'So‘z birikmasiga mos kelmaydigan noto‘g‘ri fe’lni (make yoki do) bosib ustidan chizing.',
          items: [
            { before: 'I need to', pair: ['make', 'do'], after: 'my English homework before dinner.', wrongIdx: 0, example: true },
            { before: 'She', pair: ['did', 'made'], after: 'fantastic progress in pronunciation this term.', wrongIdx: 0 },
            { before: 'We are going to', pair: ['make', 'do'], after: 'a practice speaking exam on Friday morning.', wrongIdx: 0 },
            { before: 'Please', pair: ['make', 'do'], after: 'an effort to arrive on time for the morning lecture.', wrongIdx: 1 },
            { before: 'Did your brother', pair: ['make', 'do'], after: 'well in his mathematics test?', wrongIdx: 0 },
            { before: 'Wait a minute — I need to', pair: ['make', 'do'], after: 'a quick phone call to the course office.', wrongIdx: 1 }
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
      ican: ['ask politely for clarification when I do not hear or understand something.', 'understand common headings and complete an application form accurately.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Aniqlik kiritish',
          category: 'Speaking · asking for clarification',
          title: '1. Match the communication situations 1-6 to the best clarification phrase a-f.',
          hint: 'Tushunmovchilik yuzaga kelgan vaziyatlarga eng mos so‘rash iborasini chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'The speaker is talking too fast for you to follow.', example: true },
            { n: 2, text: 'You didn\'t hear the name of the street clearly.', },
            { n: 3, text: 'You don\'t know how to write the teacher\'s surname.' },
            { n: 4, text: 'You don\'t understand the meaning of the word "tuition".' },
            { n: 5, text: 'You want to check if you understood the start time correctly.' },
            { n: 6, text: 'The phone line went quiet for a second during the call.' }
          ],
          right: [
            { l: 'a', text: 'Sorry, could you spell that for me, please?' },
            { l: 'b', text: 'What do you mean by "tuition" exactly?' },
            { l: 'c', text: 'Could you speak a bit more slowly, please?', example: true },
            { l: 'd', text: 'Sorry, I didn\'t catch the last part. Could you say that again?' },
            { l: 'e', text: 'So, do you mean the class starts at nine or half past nine?' },
            { l: 'f', text: 'Pardon? Did you say Station Road or Park Road?' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'b', 5: 'e', 6: 'd' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Kursga yozilish',
          category: 'Speaking · asking for clarification on the phone',
          title: '2. Complete the phone conversation about a language course with the phrases in the box.',
          hint: 'Tepadagi aniqlik kirituvchi iboralarni telefon suhbatiga joylashtiring.',
          bank: [
            { text: 'Could you repeat that', example: true }, 'speak a little more slowly', 'How do you spell',
            'What does', 'mean', 'So you mean', 'I\'ve got that'
          ],
          lines: [
            { speaker: 'Advisor', side: 'a', text: "Brighton Language Centre, good morning! Our summer B1 course starts on 14 July in the Pavilion Building." },
            { speaker: 'Caller', side: 'b', text: "Sorry, {{ex:Could you repeat that}}, please? The line wasn't very clear." },
            { speaker: 'Advisor', side: 'a', text: "Of course! It starts on the fourteenth of July in the Pavilion Building, and the coordinator is Ms Gallagher." },
            { speaker: 'Caller', side: 'b', text: "Could you {{1}}, please? I'm writing it down. {{2}} her surname?" },
            { speaker: 'Advisor', side: 'a', text: "Certainly — it's G-A-L-L-A-G-H-E-R. You'll also take a short placement test on Monday morning." },
            { speaker: 'Caller', side: 'b', text: "Excuse me, {{3}} 'placement test' {{4}}?" },
            { speaker: 'Advisor', side: 'a', text: "It's a quick quiz so we can put you in the right level group." },
            { speaker: 'Caller', side: 'b', text: "Ah, I see! {{5}} it isn't a graded exam?" },
            { speaker: 'Advisor', side: 'a', text: "That's right, nothing to worry about!" },
            { speaker: 'Caller', side: 'b', text: "Great, {{6}} now. Thank you very much!" }
          ],
          key: {
            '1': 'speak a little more slowly',
            '2': 'How do you spell',
            '3': 'What does',
            '4': 'mean',
            '5': 'So you mean',
            '6': "I've got that"
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Anketa to‘ldirish',
          category: 'Writing · completing a form',
          title: '3. Choose the correct entry for each heading on a language school application form.',
          hint: 'Rasmiy anketadagi har bir band (Surname, DOB, Title, Signature va h.k.) uchun to‘g‘ri ma’lumotni tanlang.',
          items: [
            {
              q: 'Heading: "Surname / Family name" — Which entry is correct for Leyla Karimova?',
              options: [
                'Karimova',
                'Leyla',
                'Uzbekistan'
              ],
              ans: 'Karimova'
            },
            {
              q: 'Heading: "DOB (DD/MM/YYYY)" — What should you write here?',
              options: [
                'Your date of birth, e.g. 15/04/2003',
                'Your home street address',
                'The name of your previous school'
              ],
              ans: 'Your date of birth, e.g. 15/04/2003'
            },
            {
              q: 'Heading: "Title" — Which option belongs in this box?',
              options: [
                'Ms / Mr / Dr',
                'Pre-Intermediate English',
                'Tashkent'
              ],
              ans: 'Ms / Mr / Dr'
            },
            {
              q: 'Heading: "First language" — What does this ask for?',
              options: [
                'The main language you grew up speaking at home',
                'The language you want to study at the college',
                'Your favourite school subject'
              ],
              ans: 'The main language you grew up speaking at home'
            },
            {
              q: 'Heading: "Emergency contact" — Whose details should you enter?',
              options: [
                'A close family member or friend the school can phone if you are ill or injured',
                'Your own signature in capital letters',
                'The date you arrived in the country'
              ],
              ans: 'A close family member or friend the school can phone if you are ill or injured'
            },
            {
              q: 'Instruction: "Please write in BLOCK CAPITALS." — What does this mean?',
              options: [
                'Write every letter clearly as a capital letter (e.g. LEYLA KARIMOVA)',
                'Write only your signature in pencil',
                'Leave the section blank'
              ],
              ans: 'Write every letter clearly as a capital letter (e.g. LEYLA KARIMOVA)'
            }
          ]
        }
      ]
    },

    // ==================== 8.5 ====================
    {
      code: '8.5',
      title: 'Review & Reading',
      pages: '58-59',
      desc: 'Reading (Frightening experiences) & Review: Units 7 & 8',
      ican: ['read and understand a personal narrative about a frightening experience.', 'review grammar and vocabulary from Units 7 and 8.'],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Qo‘rqinchli tajriba',
          category: 'Reading · Frightening experiences',
          title: '1. Read the story about a frightening experience in the mountains and answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing (yangi so‘zlarni marker bilan belgilashingiz mumkin) va savollarga to‘g‘ri javob bering.',
          passageTitle: 'Lost in the Mist',
          passage: [
            "Two summers ago, I spent a month in Scotland doing an English summer course in Edinburgh. At the weekend, I decided to hike alone up a popular hill in the Highlands because the morning sky was bright blue and completely clear. Before leaving the hostel, the receptionist warned me that mountain weather could change in minutes, so I packed a waterproof jacket, a paper map, a torch and some extra snacks.",
            "The first two hours were wonderful, and I was amazed by the views over the dark lochs below. However, just as I reached the ridge near the top, a thick grey mist rolled in from the west. Within five minutes, I could barely see three metres ahead, and my phone completely lost its signal. Suddenly, every rocky path looked identical, and I felt genuinely frightened for the first time in my life.",
            "Instead of panicking and running downhill, I remembered the safety rules our course leader had taught us. I stopped, put on my bright orange waterproof jacket, and pulled out my paper map and compass. Although my hands were shaking from the cold wind, I was able to find a small stream marked on the map and follow it slowly down towards the valley, knowing it would lead back to the main road.",
            "An hour later, the mist finally lifted and I saw a stone cottage with smoke rising from the chimney. An elderly farmer invited me inside for a hot cup of tea and drove me back to the village bus stop. It was the most frightening afternoon I have ever experienced, yet it taught me two unforgettable lessons: you must always respect nature, and staying calm can save your life."
          ],
          items: [
            { q: 'Why was the writer staying in Scotland that summer?', options: ['To work at a Highland hostel', 'To attend an English summer course in Edinburgh', 'To train as a mountain rescue guide'], ans: 'To attend an English summer course in Edinburgh' },
            { q: 'The weather was already rainy and foggy when the writer started the hike.', options: ['True', 'False'], ans: 'False' },
            { q: 'What happened just after the writer reached the ridge near the top?', options: ['Thick mist rolled in and the phone lost its signal', 'The writer dropped the paper map into a lake', 'The writer broke a boot on the rocks'], ans: 'Thick mist rolled in and the phone lost its signal' },
            { q: 'How did the writer manage to find the way down towards the valley?', options: ['By calling emergency services on the phone', 'By following a stream marked on the paper map', 'By running downhill as fast as possible'], ans: 'By following a stream marked on the paper map' },
            { q: 'The hostel receptionist had advised the writer about sudden changes in mountain weather.', options: ['True', 'False'], ans: 'True' },
            { q: 'Who helped the writer get back to the village bus stop?', options: ['The course leader from Edinburgh', 'A group of hikers with a compass', 'An elderly farmer living in a stone cottage'], ans: 'An elderly farmer living in a stone cottage' },
            { q: 'The writer believes that staying calm and respecting nature are essential in emergencies.', options: ['True', 'False'], ans: 'True' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Grammatika takrori',
          category: 'Grammar · Review Units 7 & 8',
          title: '2. Review: Choose the best option to complete each sentence.',
          hint: '7 va 8-bo‘lim grammatikasi (will/might, noma’lum olmoshlar, can/be able to, must/have to) bo‘yicha to‘g‘ri variantni tanlang.',
          items: [
            { stem: 'You ___ forget your passport when flying abroad — they will not let you board.', options: ["don't have to", "mustn't", 'might'], ans: 'b', example: true },
            { stem: 'Did ___ call the language school while I was out of the office?', options: ['someone', 'no one', 'anyone'], ans: 'c' },
            { stem: 'If you keep practising, you ___ speak English with confidence by December.', options: ['will be able to', 'could', 'mustn\'t'], ans: 'a' },
            { stem: 'I am not completely sure, so we ___ stay an extra night in Rome.', options: ['will definitely', 'might', 'have to'], ans: 'b' },
            { stem: 'Students ___ pay for the study guides because the college provides them free.', options: ["mustn't", "can't", "don't have to"], ans: 'c' },
            { stem: 'We searched ___ in the airport terminal, but our suitcase was nowhere to be found.', options: ['everywhere', 'anywhere', 'somewhere'], ans: 'a' },
            { stem: 'Even though the test was difficult, Tariq ___ answer every single question.', options: ['could to', 'was able to', 'can'], ans: 'b' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Lug‘at takrori',
          category: 'Vocabulary · Review Units 7 & 8',
          title: '3. Review: Complete the sentences with vocabulary from Units 7 and 8.',
          hint: '7 va 8-bo‘limdagi asosiy so‘zlarni mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'accommodation', example: true }, 'crowded', 'excited', 'fluent',
            'revise', 'scholarship', 'souvenir'
          ],
          items: [
            { before: 'We booked our', example: 'accommodation', after: 'three months early because July is peak season.' },
            { before: 'She won a full', ans: 'scholarship', after: 'to study engineering in London.' },
            { before: 'I bought a hand-painted ceramic bowl as a', ans: 'souvenir', after: 'of our trip.' },
            { before: 'The coastal train was so', ans: 'crowded', after: 'that we had to stand near the doors.' },
            { before: 'You should', ans: 'revise', after: 'your vocabulary notes regularly rather than the night before the exam.' },
            { before: 'After two years in Toronto, he is almost', ans: 'fluent', after: 'in English.' },
            { before: 'Everyone in the class feels really', ans: 'excited', after: 'about the upcoming trip to Oxford.' }
          ]
        }
      ]
    }
  ]
};
