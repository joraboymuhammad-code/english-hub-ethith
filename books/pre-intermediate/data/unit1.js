window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 1,
  title: 'Time',
  subtitle: 'Daily life, question forms, free-time activities, present simple & adverbs of frequency, nouns/verbs with the same form, weather & likes/dislikes',
  lessons: [
    // ==================== 1.1 ====================
    {
      code: '1.1',
      title: 'Do you live in the past, present or future?',
      pages: '4-5',
      desc: 'Vocabulary (daily life) & Grammar (question forms)',
      ican: [
        'talk about my daily life.',
        'ask questions.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Vaziyatlar (1)',
          category: 'Vocabulary · daily life',
          title: '1. What do you do? Match situations 1-8 to verb phrases a-h.',
          hint: 'Chap tarafdagi 1-8 vaziyatlarni o‘ng tarafdagi mos kundalik harakat iboralari (a-h) bilan bog‘lang.',
          left: [
            { n: 1, text: 'You need a holiday.', example: true },
            { n: 2, text: 'You go to a party.' },
            { n: 3, text: "It's raining." },
            { n: 4, text: 'Your boss arrives.' },
            { n: 5, text: "You're bored." },
            { n: 6, text: "It's your cousin's birthday." },
            { n: 7, text: "You're ill." },
            { n: 8, text: 'You have a busy weekend.' }
          ],
          right: [
            { l: 'a', text: 'spend time with relatives' },
            { l: 'b', text: 'do some work' },
            { l: 'c', text: "eat healthy food and you'll feel better" },
            { l: 'd', text: 'have fun' },
            { l: 'e', text: 'make a to-do list' },
            { l: 'f', text: 'stay in' },
            { l: 'g', text: 'go on a trip', example: true },
            { l: 'h', text: 'chat with friends online' }
          ],
          key: { 1: 'g', 2: 'd', 3: 'f', 4: 'b', 5: 'h', 6: 'a', 7: 'c', 8: 'e' }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Rejalar ro‘yxati (2)',
          category: 'Vocabulary · daily life',
          title: '2. Complete the to-do list with the correct verbs.',
          hint: 'Shanba va yakshanba kunlari qilinadigan ishlar ro‘yxatini mos fe‘l (do, go, have, make) bilan to‘ldiring.',
          options: ['do', 'go', 'have', 'make'],
          items: [
            { before: 'SATURDAY:', example: 'do', after: 'housework' },
            { before: 'SATURDAY:', ans: 'do', after: 'the shopping (buy something for lunch!)' },
            { before: 'SATURDAY:', ans: 'do', after: 'some exercise (football 3 p.m.)' },
            { before: 'SATURDAY: Go dancing —', ans: 'have', after: 'a good time!' },
            { before: 'SATURDAY:', ans: 'go', after: 'to bed late' },
            { before: 'SUNDAY:', ans: 'have', after: 'a lie-in!' },
            { before: 'SUNDAY:', ans: 'have', after: 'a family meal' },
            { before: 'SUNDAY:', ans: 'make', after: 'future plans (holiday with family this year?)' },
            { before: 'SUNDAY:', ans: 'do', after: 'English homework' },
            { before: 'SUNDAY:', ans: 'have', after: 'an early night' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Sog‘lom hayot (3)',
          category: 'Vocabulary · daily life',
          title: '3. Match verbs in A to phrases in B to make verb phrases. Then complete the information sheet.',
          hint: 'A va B qutisidan tuzilgan iboralarni "Top Tips for Staying Healthy" varaqasidagi bo‘sh o‘rinlarga joylashtiring.',
          figureImg: 'assets/p4_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 4-bet · Top Tips for Staying Healthy',
          bank: [
            { text: 'Eat healthy food', example: true },
            'go shopping',
            'Do some exercise',
            'stay in',
            'Have an early night',
            'go to bed late',
            'Spend time with relatives',
            'have a good time'
          ],
          items: [
            { before: 'Tip 1:', example: 'Eat healthy food', after: '' },
            { before: 'Doctors say we need to have seven pieces of fruit and vegetables every day. When you can,', ans: 'go shopping', after: 'at a market and buy apples and tomatoes that are fresh.' },
            { before: 'Tip 2:', ans: ['Do some exercise', 'do some exercise'], after: '' },
            { before: "Doctors say the sun is good for us and we need to go out and walk or play sport. Don't", ans: 'stay in', after: "all day in front of the TV — it's bad for you." },
            { before: 'Tip 3:', ans: ['Have an early night', 'have an early night'], after: '' },
            { before: "Doctors say that we need eight hours' sleep every night. Don't", ans: 'go to bed late', after: 'when you need to get up early in the morning.' },
            { before: 'Tip 4:', ans: ['Spend time with relatives', 'spend time with relatives'], after: 'and friends' },
            { before: 'Doctors say that happy people live for a long time. Go out and', ans: 'have a good time', after: "two or three times every week. It isn't good for you to be always on your own." }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'So‘roq so‘zlari (4a)',
          category: 'Grammar · question forms',
          title: '4a. Complete the conversations with the question words in the box.',
          hint: 'Qutidagi so‘roq so‘zlarini har bir suhbatning javobiga mos ravishda bo‘sh o‘ringa joylashtiring.',
          bank: [
            { text: 'What time', example: true },
            'How many',
            'How much',
            'How often',
            'What kind',
            'When',
            'Where',
            'Who'
          ],
          items: [
            { before: 'A:', example: 'What time', after: 'do you get up during the week? — B: At half past seven.' },
            { before: 'A:', ans: 'Who', after: 'is the first person you see every morning? — B: My brother. He gets up at the same time as me.' },
            { before: 'A:', ans: 'Where', after: 'do you have breakfast? — B: In the kitchen.' },
            { before: 'A:', ans: 'How much', after: 'coffee do you drink? — B: I have three or four cups a day.' },
            { before: 'A:', ans: 'When', after: "do you stop for lunch? — B: From one o'clock until two." },
            { before: 'A:', ans: 'How often', after: 'do you eat in a restaurant? — B: About twice a month.' },
            { before: 'A:', ans: 'How many', after: 'good friends do you have? — B: A lot. I have a lot of good friends.' },
            { before: 'A:', ans: 'What kind', after: 'of car do you drive? — B: I drive a Mini.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'So‘z kiritish (5a)',
          category: 'Grammar · question forms',
          title: '5a. Insert the word in brackets in the correct place in the sentences.',
          hint: 'Qavs ichidagi so‘zni savolning to‘g‘ri joyiga qo‘yib, butun savolni qaytadan yozing.',
          items: [
            { prompt: 'When your birthday? (is)', example: 'When is your birthday?', full: true },
            { prompt: 'Who you chat with online? (do)', ans: 'Who do you chat with online?', full: true },
            { prompt: 'What kind films do you like? (of)', ans: 'What kind of films do you like?', full: true },
            { prompt: 'Are busy right now? (you)', ans: 'Are you busy right now?', full: true },
            { prompt: 'How do you spend time with relatives? (often)', ans: 'How often do you spend time with relatives?', full: true },
            { prompt: 'How many did you sleep last night? (hours)', ans: 'How many hours did you sleep last night?', full: true },
            { prompt: 'Where you from? (are)', ans: 'Where are you from?', full: true },
            { prompt: 'You go shopping yesterday? (did)', ans: 'Did you go shopping yesterday?', full: true }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Tennis suhbati (6)',
          category: 'Grammar · question forms',
          title: '6. Complete the questions in the conversation with question words and the verbs in brackets.',
          hint: 'Suhbatdagi bo‘sh o‘rinlarni qavsdagi fe‘l va kerakli so‘roq so‘zi yordamida to‘ldiring.',
          figureImg: 'assets/p5_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 5-bet · Sally va Laila tennis mashg‘ulotidan keyin',
          lines: [
            { speaker: 'Sally', side: 'a', text: "Hi. It's nice to meet you. {{ex:Are you}} (be) new?" },
            { speaker: 'Laila', side: 'b', text: "Yes, I am. My name's Laila." },
            { speaker: 'Sally', side: 'a', text: "I'm Sally. {{2}} (have) fun tonight?" },
            { speaker: 'Laila', side: 'b', text: 'Yes, I did. It was a great class.' },
            { speaker: 'Sally', side: 'a', text: '{{3}} (start) playing tennis?' },
            { speaker: 'Laila', side: 'b', text: 'Years ago. I was about ten, I think.' },
            { speaker: 'Sally', side: 'a', text: '{{4}} (be) good at it?' },
            { speaker: 'Laila', side: 'b', text: 'Well ... I won some competitions last year.' },
            { speaker: 'Sally', side: 'a', text: 'How {{5}} (win)?' },
            { speaker: 'Laila', side: 'b', text: 'Three or four.' },
            { speaker: 'Sally', side: 'a', text: 'Congratulations! Laila, {{6}} (live) near here?' },
            { speaker: 'Laila', side: 'b', text: 'No, I live in the town centre.' },
            { speaker: 'Sally', side: 'a', text: 'Me, too. {{7}} (get) here today?' },
            { speaker: 'Laila', side: 'b', text: 'I came by bus.' },
            { speaker: 'Sally', side: 'a', text: 'This is my car. {{8}} (want) to go home together?' },
            { speaker: 'Laila', side: 'b', text: 'Yes! Thanks a lot.' },
            { speaker: 'Sally', side: 'a', text: 'No problem.' }
          ],
          key: {
            '2': 'Did you have',
            '3': 'When did you start',
            '4': 'Are you',
            '5': 'many did you win',
            '6': 'do you live',
            '7': 'How did you get',
            '8': 'Do you want'
          }
        }
      ]
    },

    // ==================== 1.2 ====================
    {
      code: '1.2',
      title: 'Free time',
      pages: '6-7',
      desc: 'Grammar (present simple and adverbs of frequency) & Vocabulary (free-time activities)',
      ican: [
        'talk about how often I do things.',
        'talk about my free time.'
      ],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Gap tartibi (1a)',
          category: 'Grammar · present simple and adverbs of frequency',
          title: '1a. Put the words in the right order to make sentences.',
          hint: 'Chastota ravishlari (often, usually, hardly ever) va vaqt iboralarining gapdagi to‘g‘ri o‘rniga e‘tibor bering.',
          items: [
            { words: ['often', 'coffee', 'for', 'go', 'They', 'out', 'a'], example: 'They often go out for a coffee.' },
            { words: ['goes', 'My', 'and', 'running', 'then', 'every', 'girlfriend', 'now'], ans: 'My girlfriend goes running every now and then.' },
            { words: ["don't", 'the', 'usually', 'We', 'camping', 'in', 'go', 'summer'], ans: "We don't usually go camping in the summer." },
            { words: ['best', 'aerobics', 'a', 'friend', 'My', 'twice', 'week', 'or', 'does', 'once'], ans: 'My best friend does aerobics once or twice a week.' },
            { words: ['ever', 'games', 'I', 'play', 'hardly', 'computer'], ans: 'I hardly ever play computer games.' },
            { words: ['family', 'often', 'My', 'future', "don't", 'plans', 'make'], ans: "My family don't often make future plans." }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ma‘nodosh gaplar (2)',
          category: 'Grammar · adverbs of frequency',
          title: '2. Complete the second sentence so that it means the same as the first. Replace the CAPITALS with the adverbs and expressions in the box.',
          hint: 'Qutidagi ravishlar yordamida birinchi gap bilan bir xil ma‘noli ikkinchi gapni to‘ldiring.',
          tip: 'Box: always | every now and then | most days | once or twice a year | rarely',
          items: [
            { prompt: 'My partner does exercise after work EVERY DAY.', before: 'My partner', example: 'always does exercise', after: 'after work.' },
            { prompt: 'They HARDLY EVER have a lie-in because they have two small children.', before: 'They', ans: 'rarely have a lie-in', after: 'because they have two small children.', wide: true },
            { prompt: 'My sister NEARLY ALWAYS goes on Facebook before she has breakfast.', before: '', ans: ['Most days my sister goes on Facebook', 'My sister goes on Facebook most days'], after: 'before she has breakfast.', wide: true },
            { prompt: 'My parents go on holiday IN JANUARY AND JULY OR ONLY IN JULY.', before: 'My parents', ans: 'go on holiday once or twice a year', after: '.', wide: true },
            { prompt: 'We OCCASIONALLY go clubbing with a big group of friends.', before: '', ans: ['Every now and then we go clubbing', 'We go clubbing every now and then'], after: 'with a big group of friends.', wide: true }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Olimpiya sportchisi (3)',
          category: 'Grammar · present simple and adverbs of frequency',
          title: '3. Complete the article "A week in the life of an Olympic athlete" with the verb phrases and adverbs.',
          hint: 'Olimpiya sportchisining haftalik tartibi haqidagi maqolani qutidagi ravish va fe‘l birikmalari bilan to‘ldiring.',
          bank: [
            { text: 'hardly ever have a lie-in', example: true },
            'is never',
            'always eat healthily',
            'nearly always go',
            'sometimes watch videos',
            'occasionally spend time with relatives',
            'often chat with friends online',
            'are usually'
          ],
          items: [
            { before: 'Olympic athletes have to look after their health if they want to be the best. In the morning, they', example: 'hardly ever have a lie-in', after: 'because they have a lot of things to do —' },
            { before: 'a sports star', ans: 'is never', after: 'bored!' },
            { before: 'In general, athletes', ans: 'always eat healthily', after: 'and they start the day with a big breakfast with lots of carbohydrates and protein.' },
            { before: 'They', ans: 'nearly always go', after: 'training in the morning and again in the evening.' },
            { before: 'After training, they', ans: 'sometimes watch videos', after: 'of other athletes to see how good they are.' },
            { before: "Olympic athletes don't have a lot of time to see other people, but they", ans: 'occasionally spend time with relatives', after: 'at the weekend — having a meal or catching up on family news.' },
            { before: 'They', ans: 'often chat with friends online', after: 'or by phone.' },
            { before: "Professional athletes need between eight and ten hours' sleep every night, so they", ans: 'are usually', after: 'in bed by 11 p.m.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Suratlar (4)',
          category: 'Vocabulary · free-time activities',
          title: '4. Write phrases for the photos (1-8) with the words in the box and play, do or go.',
          hint: 'Suratlarga qarab qutidagi so‘zlarni play, do yoki go fe‘li bilan birga yozing.',
          tip: 'Box: aerobics | basketball | camping | cards | clubbing | on Facebook | to the gym | yoga',
          figureImg: 'assets/p7_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 7-bet · Bo‘sh vaqt mashg‘ulotlari (1-8)',
          items: [
            { before: 'Photo 1:', example: 'play basketball', after: '' },
            { before: 'Photo 2:', ans: 'go on Facebook', after: '', width: 170 },
            { before: 'Photo 3:', ans: 'go clubbing', after: '', width: 150 },
            { before: 'Photo 4:', ans: 'do aerobics', after: '', width: 150 },
            { before: 'Photo 5:', ans: 'go to the gym', after: '', width: 165 },
            { before: 'Photo 6:', ans: 'play cards', after: '', width: 150 },
            { before: 'Photo 7:', ans: 'do yoga', after: '', width: 140 },
            { before: 'Photo 8:', ans: 'go camping', after: '', width: 150 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Ortiqcha ibora (5)',
          category: 'Vocabulary · free-time activities',
          title: '5. Cross out the incorrect phrase in each line.',
          hint: 'Har bir qatorda berilgan fe‘l (GO, PLAY, DO) bilan ishlatilmaydigan noto‘g‘ri so‘zni ustidan chizing.',
          items: [
            { before: 'GO:', words: ['aerobics', 'for a walk', 'on Facebook', 'running'], wrongIdx: 0, example: true },
            { before: 'PLAY:', words: ['basketball', 'chess', 'computer games', 'swimming'], wrongIdx: 3 },
            { before: 'DO:', words: ['exercise', 'golf', 'karate', 'yoga'], wrongIdx: 1 },
            { before: 'GO:', words: ['basketball', 'camping', 'out for a coffee', 'to the gym'], wrongIdx: 0 },
            { before: 'PLAY:', words: ['cards', 'football', 'golf', 'karate'], wrongIdx: 3 },
            { before: 'GO:', words: ['clubbing', 'exercise', 'out for a meal', 'swimming'], wrongIdx: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'CenterParcs reklama (6)',
          category: 'Vocabulary · free-time activities',
          title: '6. Complete the advert with play, do or go and the words and phrases in the box.',
          hint: 'CenterParcs dam olish maskani reklamasini play/do/go + mos ibora bilan to‘ldiring.',
          bank: [
            { text: 'play computer games', example: true },
            'go swimming',
            'do exercise',
            'play golf',
            'go for a walk',
            'go running',
            'play football',
            'go for a meal'
          ],
          items: [
            { before: 'Looking for a perfect family holiday? CenterParcs is not the place to go if you want to', example: 'play computer games', after: "all day. But it is right for you if you're looking for some action! Here are some of the exciting activities you can do:" },
            { before: '1.', ans: 'go swimming', after: "in the outdoor pool. The pool is heated to 29.5°C so it isn't cold." },
            { before: '2.', ans: 'do exercise', after: 'in our fitness classes. There are Zumba classes for all the family!' },
            { before: '3.', ans: 'play golf', after: "on our 18-hole course. You're sure to have a good time." },
            { before: '4.', ans: 'go for a walk', after: 'in the forest and learn more about nature.' },
            { before: '5. If you have more energy, you can', ans: 'go running', after: 'early in the morning when everybody is asleep.' },
            { before: '6. Send your children to', ans: 'play football', after: '. Our coach will teach them for an hour before they play a match together.' },
            { before: '7. After all the excitement,', ans: 'go for a meal', after: "in one of our many restaurants. It's a great time to relax!" }
          ]
        }
      ]
    },

    // ==================== 1.3 ====================
    {
      code: '1.3',
      title: 'Vocabulary development',
      pages: '8',
      desc: 'Nouns and verbs with the same form & Unit 1 vocabulary review',
      ican: [
        'understand and use nouns and verbs with the same form.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Ot va fe‘l (1)',
          category: 'Vocabulary · nouns and verbs with the same form',
          title: '1. Complete the conversations with the words in the box. Use the correct form of the same word for each conversation.',
          hint: 'Har bir kichik suhbatda bir xil so‘zdan (birida ot, ikkinchisida fe‘l shaklida) foydalaning.',
          tip: 'Box: dream | experience | photograph | plan | post | promise | text',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Do you take many', example: 'photographs', after: '?' },
                { speaker: 'B', before: 'No, I only', example: 'photograph', after: 'things that interest me.' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Who do you tell first if you have a bad', ans: 'experience', after: '?', width: 120 },
                { speaker: 'B', before: 'If I', ans: 'experience', after: 'something awful, I always tell my best friend.', width: 120 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Do you make a', ans: 'plan', after: 'for the week every Monday morning?', width: 95 },
                { speaker: 'B', before: 'Yes, I', ans: 'plan', after: "exactly what I'm going to do.", width: 95 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Do you often have the same', ans: 'dream', after: 'every night?', width: 105 },
                { speaker: 'B', before: 'Yes, I', ans: 'dream', after: 'that I am falling into a dark hole.', width: 105 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Do you usually call your friends or do you write a', ans: 'text', after: '?', width: 95 },
                { speaker: 'B', before: 'I always', ans: 'text', after: 'them before we go out.', width: 95 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Do you always think hard before you make a', ans: 'promise', after: '?', width: 115 },
                { speaker: 'B', before: 'No. I often', ans: 'promise', after: 'to phone my parents and then I forget.', width: 115 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'Do you often write', ans: 'posts', after: 'on Facebook?', width: 100 },
                { speaker: 'B', before: 'No, but I often', ans: 'post', after: 'music videos.', width: 100 }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mobil telefonlar (2)',
          category: 'Vocabulary · nouns and verbs with the same form',
          title: '2. Complete the article with the correct form of some of the words in exercise 1.',
          hint: '1-mashqdagi so‘zlarning mos ot (birlik/ko‘plik) yoki fe‘l shaklini maqoladagi bo‘sh o‘rinlarga yozing.',
          tip: 'Words: dream | experience | photograph | plan | post | text',
          items: [
            { before: 'Mobile phones can do more things today than ever before. Of course, you can use them to make calls and write', example: 'texts', after: '' },
            { before: 'but they are also great for taking', ans: 'photographs', after: '. A phone camera is better than a digital camera because it is always with you.', width: 130 },
            { before: "You don't usually", ans: 'plan', after: 'to photograph something when you leave home,', width: 100 },
            { before: 'but if you see something interesting or have an unusual', ans: 'experience', after: ',', width: 130 },
            { before: 'you can take out your phone and', ans: 'photograph', after: 'it. Today, you can also have more fun with your photos.', width: 130 },
            { before: 'In the past, you put a photo on your computer, and you hardly ever had a look at it again. But now, you can go on Facebook and', ans: 'post', after: 'your photos on your profile. You can also publish them on a blog.', width: 100 },
            { before: "With all of this new technology, we can do things that people didn't", ans: 'dream', after: 'of in the past.', width: 110 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Fe‘l birikmalari (3)',
          category: 'Vocabulary review · daily life',
          title: '3. Complete the table with the phrases in the box.',
          hint: 'Har bir kundalik iborani o‘ziga mos fe‘l guruhiga (chat, do, eat, go, have, make, spend, stay) joylashtiring.',
          buckets: ['chat', 'do', 'eat', 'go', 'have', 'make', 'spend', 'stay'],
          words: [
            { word: 'a family meal', bucket: 4, example: true },
            { word: 'with friends online', bucket: 0 },
            { word: 'homework', bucket: 1 },
            { word: 'housework', bucket: 1 },
            { word: 'some exercise', bucket: 1 },
            { word: 'some work', bucket: 1 },
            { word: 'the shopping', bucket: 1 },
            { word: 'healthy food', bucket: 2 },
            { word: 'on a trip', bucket: 3 },
            { word: 'shopping', bucket: 3 },
            { word: 'to bed late', bucket: 3 },
            { word: 'a good time', bucket: 4 },
            { word: 'a lie-in', bucket: 4 },
            { word: 'an early night', bucket: 4 },
            { word: 'fun', bucket: 4 },
            { word: 'a to-do list', bucket: 5 },
            { word: 'future plans', bucket: 5 },
            { word: 'time with relatives', bucket: 6 },
            { word: 'in', bucket: 7 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Jadval sarlavhalari (4-5)',
          category: 'Vocabulary review · collocations',
          title: '4 & 5. Complete the vocabulary tables with the correct verb headings.',
          hint: '4-mashq uchun: do, go, play. 5-mashq uchun: have, make, take. Har bir iboralar guruhiga mos fe‘l sarlavhasini yozing.',
          headers: ['#', 'Collocations / Phrases', 'Correct verb heading'],
          rows: [
            ['4.1', 'camping, clubbing, for a walk, on Facebook, out for coffee/a meal, running, swimming, to the gym', { ans: 'go' }],
            ['4.2', 'cards, chess, computer games, football, golf, basketball', { ans: 'play' }],
            ['4.3', 'aerobics, exercise, karate, yoga', { ans: 'do' }],
            ['5.1', 'a look, an experience, a dream', { ans: 'have' }],
            ['5.2', 'a photograph', { ans: 'take' }],
            ['5.3', 'a film, a record, a promise', { ans: 'make' }]
          ]
        }
      ]
    },

    // ==================== 1.4 ====================
    {
      code: '1.4',
      title: 'Speaking and writing',
      pages: '9',
      desc: 'Talking about the weather, talking about likes and dislikes & writing a web post',
      ican: [
        'understand and use nouns and verbs with the same form.',
        'talk about the weather, my likes and dislikes.',
        'write a web post.'
      ],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Ob-havo suhbati (1)',
          category: 'Speaking · talking about the weather',
          title: '1. Complete the conversation with the words in the box.',
          hint: 'Ob-havoga oid so‘zlarni suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          figureImg: 'assets/p9_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 9-bet · Ob-havo so‘zlari',
          bank: [
            { text: 'damp', example: true },
            'humid',
            'mild',
            'pleasant',
            'showers',
            'thunderstorm'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: "What's the weather like where you are?" },
            { speaker: 'B', side: 'b', text: "It's raining today, so everything is {{ex:damp}}." },
            { speaker: 'A', side: 'a', text: 'Does it rain a lot in your area?' },
            { speaker: 'B', side: 'b', text: "It doesn't usually rain all day, but we often have a few {{2}}." },
            { speaker: 'A', side: 'a', text: "What's it like in the summer?" },
            { speaker: 'B', side: 'b', text: "It isn't very {{3}} because it gets very hot and {{4}}. Occasionally, there's a {{5}} in the evening, which can be quite frightening." },
            { speaker: 'A', side: 'a', text: "What's your favourite season?" },
            { speaker: 'B', side: 'b', text: "I like the spring. It's nearly always very {{6}} and you can go out without a coat." }
          ],
          key: {
            '2': 'showers',
            '3': 'pleasant',
            '4': 'humid',
            '5': 'thunderstorm',
            '6': 'mild'
          }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yoqtirish va yoqtirmaslik (2a)',
          category: 'Speaking · talking about likes and dislikes',
          title: '2a. Complete the second sentence so that it means the same as the first, using the word in brackets.',
          hint: 'Qavs ichidagi so‘zdan foydalanib birinchi gap bilan bir xil ma‘noli gap tuzing.',
          items: [
            { prompt: 'I like going clubbing a lot. (love)', before: '', example: 'I love going clubbing.', after: '' },
            { prompt: 'I hate the winter. (stand)', before: 'I', ans: ["can't stand the winter", 'cannot stand the winter'], after: '.', wide: true },
            { prompt: 'I like doing yoga a lot. (into)', before: 'I', ans: ["'m really into yoga", 'am really into yoga', "'m really into doing yoga", 'am really into doing yoga'], after: '.', wide: true },
            { prompt: 'I like basketball more than any other sport. (favourite)', before: 'My', ans: 'favourite sport is basketball', after: '.', wide: true },
            { prompt: "Doing housework isn't a problem for me. (mind)", before: 'I', ans: ["don't mind doing housework", 'do not mind doing housework'], after: '.', wide: true },
            { prompt: "I don't like thunderstorms. (keen)", before: 'I', ans: ["'m not keen on thunderstorms", 'am not keen on thunderstorms'], after: '.', wide: true },
            { prompt: 'Going camping is OK, I suppose. (quite)', before: 'I', ans: 'quite like going camping', after: '.', wide: true },
            { prompt: 'I like football more than golf. (prefer)', before: 'I', ans: 'prefer football to golf', after: '.', wide: true },
            { prompt: 'I like doing karate a lot. (interested)', before: 'I', ans: ["'m really interested in doing karate", 'am really interested in doing karate', "'m very interested in doing karate", 'am very interested in doing karate'], after: '.', wide: true }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Rio web posti (3)',
          category: 'Writing · a web post about the best time to visit your country',
          title: '3. Complete the web post with and, but or so.',
          hint: 'Suzanne Fischer: "My family and I would like to visit Rio de Janeiro, Brazil. When is the best time to go?" Pauloning javobini and, but yoki so bog‘lovchisi bilan to‘ldiring.',
          options: ['and', 'but', 'so'],
          items: [
            { before: 'The most popular time to visit Rio is from December to March. This is our summer season,', example: 'but', after: 'it sometimes rains.' },
            { before: 'The weather is usually nice and warm,', ans: 'but', after: 'the sun can be very dangerous.' },
            { before: 'You need to use cream when you go outside', ans: 'and', after: "it's safer to stay inside in the middle of the day." },
            { before: 'The city is always busy in the summer', ans: 'and', after: 'it can be very expensive.' },
            { before: '', ans: ['So', 'so'], after: 'the best time to come is in spring or autumn when flights are cheaper' },
            { before: 'when flights are cheaper', ans: 'and', after: 'there are fewer tourists. Have a good trip!' }
          ]
        }
      ]
    }
  ]
};
