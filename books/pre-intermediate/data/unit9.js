window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 9,
  title: 'Body and mind',
  subtitle: 'Body and actions, first conditional, health and fitness, future time clauses, verbs and prepositions, asking for help and advice & a formal covering letter',
  lessons: [
    // ==================== 9.1 ====================
    {
      code: '9.1',
      title: 'Mind over matter',
      pages: '60-61',
      desc: 'Vocabulary (body and actions) & Grammar (first conditional: if + present simple, will / won\'t / might)',
      ican: [
        'talk about parts of the body and physical actions.',
        'use the first conditional to talk about possible future situations and results.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Tana a‘zolari va harakatlar',
          category: 'Vocabulary · body and actions',
          title: '1. Sort the words into Parts of the body and Body actions.',
          hint: 'Tana a‘zolarini birinchi qutiga, jismoniy harakatlarni bildiruvchi fe’llarni ikkinchi qutiga joylashtiring.',
          buckets: ['Parts of the body', 'Body actions'],
          words: [
            { word: 'elbow', bucket: 0, example: true },
            { word: 'stretch', bucket: 1, example: true },
            { word: 'forehead', bucket: 0 },
            { word: 'breathe', bucket: 1 },
            { word: 'shoulder', bucket: 0 },
            { word: 'kneel', bucket: 1 },
            { word: 'thumb', bucket: 0 },
            { word: 'yawn', bucket: 1 },
            { word: 'wrist', bucket: 0 },
            { word: 'clap', bucket: 1 },
            { word: 'chest', bucket: 0 },
            { word: 'whisper', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Harakat va tana so‘zlari',
          category: 'Vocabulary · body and actions in context',
          title: '2. Complete the sentences with the correct words from the box.',
          hint: 'Tepadagi so‘zlarni gaplar mazmuniga mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'breathe', example: true },
            'stretch', 'yawn', 'forehead', 'shoulders', 'kneel', 'clap', 'whisper'
          ],
          items: [
            { before: 'When you feel nervous before an exam, close your eyes and', example: 'breathe', after: 'slowly through your nose.' },
            { before: 'Remember to', ans: 'stretch', after: 'your legs and back after sitting at a desk for hours.' },
            { before: 'I tried not to', ans: 'yawn', after: 'during the lecture, even though I had only slept four hours.' },
            { before: 'She put her hand on his', ans: 'forehead', after: 'to check if he had a high temperature.' },
            { before: 'Carrying a heavy backpack every day can make your', ans: 'shoulders', after: 'ache.' },
            { before: 'The photographer had to', ans: 'kneel', after: 'on the grass to take a close-up picture of the flower.' },
            { before: 'At the end of the concert, the audience stood up to', ans: 'clap', after: 'for five minutes.' },
            { before: 'We had to', ans: 'whisper', after: 'in the quiet library so we would not disturb anyone.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'First conditional tanlov',
          category: 'Grammar · first conditional',
          title: '3. Circle the correct verb form to complete each first conditional sentence.',
          hint: 'If qismida Present Simple, natija qismida esa will / won\'t / might + fe’lning oddiy shakli ishlatiladi.',
          items: [
            { before: 'If you', options: ['practise', 'will practise'], after: 'mindfulness every morning, you will feel calmer.', ans: 'practise', example: true },
            { before: 'You will hurt your back if you', options: ['lift', 'will lift'], after: 'that heavy box on your own.', ans: 'lift' },
            { before: 'If she does not rest her ankle, it', options: ['gets', 'might get'], after: 'much worse before the race.', ans: 'might get' },
            { before: 'We', options: ['do not finish', 'won\'t finish'], after: 'the project on time if we keep checking our phones.', ans: 'won\'t finish' },
            { before: 'If he', options: ['goes', 'will go'], after: 'to bed late tonight, he will be exhausted tomorrow.', ans: 'goes' },
            { before: 'What', options: ['do you do', 'will you do'], after: 'if you forget your speech on stage?', ans: 'will you do' },
            { before: 'If you drink strong coffee after 8 p.m., you', options: ['might not sleep', 'don\'t sleep'], after: 'well tonight.', ans: 'might not sleep' },
            { before: 'They will miss the yoga class if they', options: ['won\'t leave', 'don\'t leave'], after: 'within ten minutes.', ans: 'don\'t leave' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Shart gaplarni to‘ldirish',
          category: 'Grammar · first conditional form',
          title: '4. Complete the first conditional sentences with the correct form of the verb in brackets.',
          hint: 'If qismida Present Simple, asosiy qismda esa will / won\'t + fe’l shaklini yozing.',
          items: [
            { prompt: '(take)', before: 'If you', example: 'take', after: 'a short walk at lunchtime, your concentration will improve.' },
            { prompt: '(feel)', before: 'If I drink plenty of water today, I', ans: ['will feel', '\'ll feel'], after: 'more energetic.' },
            { prompt: '(not warm up)', before: 'You might pull a muscle if you', ans: ['don\'t warm up', 'do not warm up'], after: 'before running.' },
            { prompt: '(help)', before: 'If she asks her coach for advice, he', ans: ['will help', '\'ll help'], after: 'her plan her training.' },
            { prompt: '(not pass)', before: 'If we don\'t revise our notes tonight, we', ans: ['won\'t pass', 'will not pass'], after: 'tomorrow\'s test.' },
            { prompt: '(rain)', before: 'We will train indoors at the gym if it', ans: 'rains', after: 'this afternoon.' },
            { prompt: '(not forget)', before: 'If you write down your goals, you', ans: ['won\'t forget', 'will not forget'], after: 'what matters most.' }
          ]
        }
      ]
    },

    // ==================== 9.2 ====================
    {
      code: '9.2',
      title: 'Health tips',
      pages: '62-63',
      desc: 'Vocabulary (health and fitness) & Grammar (present tenses in future time clauses: when, as soon as, before, after, until)',
      ican: [
        'talk about health, lifestyle habits and fitness.',
        'use present tenses in future time clauses with when, as soon as, before, after and until.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Salomatlik iboralari',
          category: 'Vocabulary · health and fitness',
          title: '1. Match the health and fitness expressions (1-6) with their meanings (a-f).',
          hint: 'Chapdagi salomatlik iborasini o‘ngdagi to‘g‘ri ta’rifiga chiziq tortib bog‘lang.',
          left: [
            { n: 1, text: 'have a balanced diet', example: true },
            { n: 2, text: 'reduce stress' },
            { n: 3, text: 'keep fit' },
            { n: 4, text: 'burn calories' },
            { n: 5, text: 'skip a meal' },
            { n: 6, text: 'get enough sleep' }
          ],
          right: [
            { l: 'a', text: 'do regular exercise so your body stays strong and healthy' },
            { l: 'b', text: 'decide not to eat breakfast, lunch or dinner' },
            { l: 'c', text: 'eat the right amounts of different healthy foods every day', example: true },
            { l: 'd', text: 'rest for seven to eight hours each night so you feel fresh' },
            { l: 'e', text: 'use up energy from food by being physically active' },
            { l: 'f', text: 'make yourself feel calmer and less worried' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'b', 6: 'd' }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Vaqt bog‘lovchilari',
          category: 'Grammar · future time clauses',
          title: '2. Complete the health advice with when, as soon as, before, after or until.',
          hint: 'Gap mazmuniga qarab eng mos vaqt bog‘lovchisini tanlang.',
          options: ['when', 'as soon as', 'before', 'after', 'until'],
          items: [
            { before: 'Always drink a glass of water', example: 'before', after: 'you start an intense workout.' },
            { before: 'I will call the doctor', ans: 'as soon as', after: 'the clinic opens at 8 a.m.' },
            { before: 'Stay in bed and rest', ans: 'until', after: 'your fever goes down completely.' },
            { before: 'You should eat some protein', ans: 'after', after: 'you finish lifting weights.' },
            { before: 'Turn off all bright screens', ans: 'before', after: 'you go to sleep at night.' },
            { before: 'My energy levels always improve', ans: 'when', after: 'I walk to work instead of taking the bus.' },
            { before: 'Do not go back to football training', ans: 'until', after: 'the physiotherapist says your knee is ready.' },
            { before: 'Text me', ans: 'as soon as', after: 'you get the results of your blood test.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato fe’lni chizing',
          category: 'Grammar · present tenses in time clauses',
          title: '3. Cross out the ONE incorrect verb form in each future time clause.',
          hint: 'Vaqt bog‘lovchilaridan (when, until, before, after, as soon as) keyin kelasi zamon (will) ishlatilmaydi — xato variantni chizib tashlang.',
          items: [
            { before: 'I will make a healthy smoothie when I', pair: ['get', 'will get', 'arrive'], after: 'home from the gym.', wrongIdx: 1, example: true },
            { before: 'She won\'t eat dessert until she', pair: ['finishes', 'will finish', 'has finished'], after: 'her vegetables.', wrongIdx: 1 },
            { before: 'As soon as the rain', pair: ['stops', 'will stop', 'clears up'], after: ', we will go jogging in the park.', wrongIdx: 1 },
            { before: 'You should stretch your muscles before you', pair: ['start', 'begin', 'will start'], after: 'swimming.', wrongIdx: 2 },
            { before: 'After he', pair: ['will take', 'takes', 'has taken'], after: 'this medicine, he will feel much better.', wrongIdx: 0 },
            { before: 'We will wait here until the fitness instructor', pair: ['comes', 'arrives', 'will come'], after: 'back.', wrongIdx: 2 },
            { before: 'Let\'s check the nutrition label before we', pair: ['will buy', 'buy', 'choose'], after: 'that cereal.', wrongIdx: 0 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Sog‘lom kun tartibi',
          category: 'Grammar & Vocabulary · health plans',
          title: '4. Complete the conversation between Amir and Dilnoza with phrases from the box.',
          hint: 'Tepadagi iboralarni suhbatdagi mos bo‘sh o‘rinlarga tortib qo‘ying yoki yozing.',
          bank: [
            { text: 'feel exhausted', example: true },
            'as soon as',
            'keep fit',
            'skip breakfast',
            'before you go',
            'until I finish',
            'balanced diet',
            'when I wake up'
          ],
          lines: [
            { speaker: 'Amir', side: 'a', text: 'I always {{ex:feel exhausted}} by four o\'clock in the afternoon. I need to change my habits.' },
            { speaker: 'Dilnoza', side: 'b', text: 'First, do you {{1}} in the morning? Going without food ruins your energy.' },
            { speaker: 'Amir', side: 'a', text: 'Yes, sometimes I only have coffee {{2}}, and I don\'t eat anything {{3}} my morning meetings.' },
            { speaker: 'Dilnoza', side: 'b', text: 'That explains it! Try eating a {{4}} with oats, fruit and nuts. You\'ll notice a difference {{5}} you start.' },
            { speaker: 'Amir', side: 'a', text: 'Good idea. What else can I do to {{6}} when I\'m so busy?' },
            { speaker: 'Dilnoza', side: 'b', text: 'Go for a brisk twenty-minute walk at lunchtime, and stop looking at your phone an hour {{7}} to bed.' }
          ],
          key: {
            1: 'skip breakfast',
            2: 'when I wake up',
            3: 'until I finish',
            4: 'balanced diet',
            5: 'as soon as',
            6: 'keep fit',
            7: 'before you go'
          }
        }
      ]
    },

    // ==================== 9.3 ====================
    {
      code: '9.3',
      title: 'Vocabulary development',
      pages: '64',
      desc: 'Vocabulary development (verbs and prepositions: belong to, depend on, dream about, listen to, pay for, succeed in, worry about, etc.)',
      ican: [
        'use common verb + preposition combinations accurately.',
        'recognize which preposition follows key B1 verbs.'
      ],
      exercises: [
        {
          type: 'quick_choice',
          shortTitle: 'Fe’l + predlog',
          category: 'Vocabulary · verbs and prepositions',
          title: '1. Choose the correct preposition to complete each sentence.',
          hint: 'Har bir fe’ldan keyin doimiy keladigan to‘g‘ri predlogni tanlang.',
          options: ['to', 'on', 'about', 'in', 'for', 'of'],
          items: [
            { before: 'Does this gym bag belong', example: 'to', after: 'anyone in the locker room?' },
            { before: 'Your recovery will depend', ans: 'on', after: 'how much rest you get this week.' },
            { before: 'Try not to worry', ans: 'about', after: 'small mistakes during your presentation.' },
            { before: 'After months of training, she finally succeeded', ans: 'in', after: 'running a half-marathon.' },
            { before: 'My coach always listens', ans: 'to', after: 'my concerns before changing my routine.' },
            { before: 'I forgot my wallet, so my sister had to pay', ans: 'for', after: 'our lunch.' },
            { before: 'A healthy breakfast usually consists', ans: 'of', after: 'whole grains, protein and fresh fruit.' },
            { before: 'Last night I dreamt', ans: 'about', after: 'climbing a snow-covered mountain.' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Gap bo‘laklarini juftlash',
          category: 'Vocabulary · verbs and prepositions',
          title: '2. Match the sentence beginnings (1-6) with the correct endings (a-f).',
          hint: 'Chapdagi fe’l va predlog birikmasiga ma’no jihatidan mos davomni o‘ngdan toping.',
          left: [
            { n: 1, text: 'I find it difficult to concentrate', example: true },
            { n: 2, text: 'Do you truly believe' },
            { n: 3, text: 'Our picnic plans depend' },
            { n: 4, text: 'She apologized to her trainer' },
            { n: 5, text: 'Many young athletes dream' },
            { n: 6, text: 'He never complains' }
          ],
          right: [
            { l: 'a', text: 'in the power of positive thinking?' },
            { l: 'b', text: 'on my studies when the television is loud.', example: true },
            { l: 'c', text: 'about getting up early for morning practice.' },
            { l: 'd', text: 'for arriving fifteen minutes late to class.' },
            { l: 'e', text: 'on the weather forecast for Sunday afternoon.' },
            { l: 'f', text: 'about competing in the Olympic Games one day.' }
          ],
          key: { 1: 'b', 2: 'a', 3: 'e', 4: 'd', 5: 'f', 6: 'c' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Predloglarni yozish',
          category: 'Vocabulary · verb + preposition practice',
          title: '3. Write the missing preposition in each sentence.',
          hint: 'Har bir gapda fe’ldan keyin tushib qolgan bitta predlogni yozing (to, on, about, in, for, of).',
          items: [
            { before: 'Do these running shoes belong', example: 'to', after: 'your brother?' },
            { before: 'You can always rely', ans: 'on', after: 'Dr Karimova for clear medical advice.' },
            { before: 'How much did you pay', ans: 'for', after: 'your annual sports club membership?' },
            { before: 'They talked', ans: 'about', after: 'starting a local cycling group next spring.' },
            { before: 'He succeeded', ans: 'in', after: 'giving up sugary drinks for a whole year.' },
            { before: 'The wellness course consists', ans: 'of', after: 'six practical workshops.' },
            { before: 'Please turn off notifications so you can concentrate', ans: 'on', after: 'your breathing.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri predlogni o‘chiring',
          category: 'Vocabulary · preposition accuracy',
          title: '4. Cross out the ONE incorrect preposition in each sentence.',
          hint: 'Fe’l bilan birikmaydigan noto‘g‘ri predlogni bosib chizib tashlang.',
          items: [
            { before: 'I never worry', pair: ['about', 'on'], after: 'things I cannot control.', wrongIdx: 1, example: true },
            { before: 'Good mental health depends', pair: ['of', 'on'], after: 'sleep, exercise and social support.', wrongIdx: 0 },
            { before: 'This yoga mat belongs', pair: ['to', 'for'], after: 'the studio.', wrongIdx: 1 },
            { before: 'She listens', pair: ['at', 'to'], after: 'relaxing classical music while stretching.', wrongIdx: 0 },
            { before: 'Did you succeed', pair: ['in', 'on'], after: 'finishing the 10-kilometre charity run?', wrongIdx: 1 },
            { before: 'I completely believe', pair: ['in', 'to'], after: 'taking regular breaks during study sessions.', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 9.4 ====================
    {
      code: '9.4',
      title: 'Speaking and writing',
      pages: '65',
      desc: 'Speaking (asking for help and advice) & Writing (a formal covering letter)',
      ican: [
        'ask for and give practical help and advice politely.',
        'use formal language to write a clear covering letter.'
      ],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Maslahat so‘rash va berish',
          category: 'Speaking · asking for help and advice',
          title: '1. Put the words in the correct order to make phrases for asking for and giving advice.',
          hint: 'So‘zlarni ketma-ket bosib, maslahat so‘rash va berish iboralarini tuzing.',
          items: [
            { words: ['you', 'do', 'What', 'I', 'should', 'think', 'do?'], example: 'What do you think I should do?' },
            { words: ['ask', 'Could', 'your', 'I', 'for', 'advice?'], ans: 'Could I ask for your advice?' },
            { words: ['were', 'I', 'If', 'you,', 'I', 'would', 'rest.'], ans: 'If I were you, I would rest.' },
            { words: ['a', 'Why', 'see', 'don\'t', 'doctor?', 'you'], ans: 'Why don\'t you see a doctor?' },
            { words: ['might', 'It', 'be', 'a', 'good', 'idea', 'to', 'wait.'], ans: 'It might be a good idea to wait.' },
            { words: ['could', 'I', 'wonder', 'help', 'if', 'you', 'me.'], ans: 'I wonder if you could help me.' },
            { words: ['you', 'Have', 'tried', 'early?', 'going', 'to', 'bed'], ans: 'Have you tried going to bed early?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Maslahat suhbati',
          category: 'Speaking · asking for help and advice',
          title: '2. Complete the conversation with phrases from the box.',
          hint: 'Maslahat so‘rash va berishga oid iboralarni suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: 'ask your advice', example: true },
            'What seems to be',
            'should I do',
            'If I were you',
            'Have you tried',
            'a good idea',
            'could you help',
            'Really appreciate'
          ],
          lines: [
            { speaker: 'Jasur', side: 'a', text: 'Hi Laylo, do you have a minute? I wanted to {{ex:ask your advice}} about something.' },
            { speaker: 'Laylo', side: 'b', text: 'Of course, Jasur. {{1}} the problem?' },
            { speaker: 'Jasur', side: 'a', text: 'I\'m applying for a summer internship, but I feel really anxious about the interview. What {{2}}?' },
            { speaker: 'Laylo', side: 'b', text: '{{3}}, I would prepare short stories about projects you are proud of.' },
            { speaker: 'Jasur', side: 'a', text: 'That makes sense. I\'m also worried about speaking too fast when I\'m nervous.' },
            { speaker: 'Laylo', side: 'b', text: '{{4}} practising your answers out loud with a timer? It might also be {{5}} to record yourself once.' },
            { speaker: 'Jasur', side: 'a', text: 'Actually, {{6}} me practise for ten minutes tomorrow afternoon?' },
            { speaker: 'Laylo', side: 'b', text: 'I\'d be happy to! Bring your notes at three o\'clock.' },
            { speaker: 'Jasur', side: 'a', text: '{{7}} it, Laylo. Thanks a lot!' }
          ],
          key: {
            1: 'What seems to be',
            2: 'should I do',
            3: 'If I were you',
            4: 'Have you tried',
            5: 'a good idea',
            6: 'could you help',
            7: 'Really appreciate'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Rasmiy xat (Covering letter)',
          category: 'Writing · a formal covering letter',
          title: '3. Circle the most appropriate formal option for a job covering letter.',
          hint: 'Rasmiy ishga ariza xati (covering letter) uslubiga eng mos keladigan variantni tanlang.',
          items: [
            { stem: 'How should you open a formal letter when you do not know the manager\'s name?', options: ['Dear Sir or Madam,', 'Hi there,', 'Hey Manager,'], ans: 'a', example: true },
            { stem: 'I am writing to ___ for the position of Sports Centre Receptionist.', options: ['ask', 'apply', 'want'], ans: 'b' },
            { stem: 'As you can see from my attached CV, I have three years of ___ in customer service.', options: ['experiment', 'habit', 'experience'], ans: 'c' },
            { stem: 'I believe I would be well ___ for this role because I am organized and bilingual.', options: ['suited', 'enjoyed', 'dreamt'], ans: 'a' },
            { stem: 'Which closing sentence is best at the end of a formal covering letter?', options: ['Write back soon!', 'I look forward to hearing from you.', 'Tell me if I got the job.'], ans: 'b' },
            { stem: 'When you begin a letter with "Dear Sir or Madam,", how should you sign off?', options: ['Best wishes,', 'Yours sincerely,', 'Yours faithfully,'], ans: 'c' }
          ]
        }
      ]
    }
  ]
};
