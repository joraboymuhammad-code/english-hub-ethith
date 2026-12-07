window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 4,
  title: 'Changes and challenges',
  subtitle: 'Life stages, verbs with -ing and to, internet activities, future forms, collocations with get, invitations & Ecological housing',
  lessons: [
    // ==================== 4.1 ====================
    {
      code: '4.1',
      title: 'New challenges',
      pages: '24-25',
      desc: 'Vocabulary (life stages) & Grammar (verbs with -ing and to)',
      ican: [
        'talk about life stages, milestones and personal ambitions.',
        'use verbs followed by -ing or to + infinitive accurately.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Hayot bosqichlari',
          category: 'Vocabulary · life stages and milestones',
          title: '1. Match life-stage expressions 1-7 to their descriptions a-g.',
          hint: 'Hayot bosqichlari va muhim burilishlarga oid iboralarni ularning ta‘rifi bilan bog‘lang.',
          left: [
            { n: 1, text: 'retire', example: true },
            { n: 2, text: 'in your early twenties' },
            { n: 3, text: 'change career' },
            { n: 4, text: 'middle-aged' },
            { n: 5, text: 'take up a hobby' },
            { n: 6, text: 'start a family' },
            { n: 7, text: 'elderly' }
          ],
          right: [
            { l: 'a', text: 'aged roughly between 45 and 60' },
            { l: 'b', text: 'begin a completely different profession' },
            { l: 'c', text: 'stop working permanently, usually around age 65', example: true },
            { l: 'd', text: 'begin doing a new free-time activity regularly' },
            { l: 'e', text: 'aged around 20, 21, 22 or 23' },
            { l: 'f', text: 'polite word for describing an older person' },
            { l: 'g', text: 'have your first child' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'b', 4: 'a', 5: 'd', 6: 'g', 7: 'f' }
        },
        {
          type: 'word_classify',
          shortTitle: '-ing yoki to',
          category: 'Grammar · verb patterns (-ing vs to + infinitive)',
          title: '2. Put each verb into the correct pattern group.',
          hint: 'Fe‘ldan keyin -ing shakli yoki to + infinitive kelishiga qarab ikki guruhga ajrating.',
          buckets: ['Verb + -ing', 'Verb + to + infinitive'],
          words: [
            { word: 'enjoy', bucket: 0, example: true },
            { word: 'decide', bucket: 1 },
            { word: 'keep', bucket: 0 },
            { word: 'hope', bucket: 1 },
            { word: 'imagine', bucket: 0 },
            { word: 'plan', bucket: 1 },
            { word: "can't stand", bucket: 0 },
            { word: 'would like', bucket: 1 },
            { word: 'finish', bucket: 0 },
            { word: 'promise', bucket: 1 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Fe‘l shakli',
          category: 'Grammar · verbs with -ing and to',
          title: '3. Circle the correct verb form in each sentence.',
          hint: 'Birinchi fe‘ldan keyin -ing yoki to + fe‘l qaysi biri to‘g‘ri kelishini tanlang.',
          items: [
            { before: 'After ten years in banking, Clara decided', options: ['retraining', 'to retrain'], after: 'as a chef.', ans: 'to retrain', example: true },
            { before: 'Do you enjoy', options: ['learning', 'to learn'], after: 'new skills in your free time?', ans: 'learning' },
            { before: 'I hope', options: ['running', 'to run'], after: 'my first half-marathon next spring.', ans: 'to run' },
            { before: 'He kept', options: ['practising', 'to practise'], after: 'the guitar until his fingers hurt.', ans: 'practising' },
            { before: 'Would you like', options: ['joining', 'to join'], after: 'our Saturday hiking club?', ans: 'to join' },
            { before: 'I can’t imagine', options: ['living', 'to live'], after: 'in a place without seasons.', ans: 'living' },
            { before: 'We are planning', options: ['moving', 'to move'], after: 'to a quieter town when we retire.', ans: 'to move' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yangi marra',
          category: 'Grammar · verb patterns in a personal story',
          title: '4. Complete Martin’s career-change story with the -ing or to + infinitive form of the verbs in brackets.',
          hint: 'Qavs ichidagi fe‘lni -ing yoki to + infinitive shaklida yozing.',
          items: [
            { before: 'When I turned forty, I wanted', example: 'to make', after: '(make) a positive change in my life.' },
            { before: 'I really couldn’t stand', ans: ['sitting'], after: '(sit) in front of a screen for ten hours every day.', width: 105 },
            { before: 'I have always enjoyed', ans: ['working'], after: '(work) with wood and repairing old furniture.', width: 105 },
            { before: 'So I decided', ans: ['to take'], after: '(take) an evening carpentry course at my local college.', width: 100 },
            { before: 'At first, I was nervous, but my tutor encouraged me to keep', ans: ['trying'], after: '(try).', width: 100 },
            { before: 'Now I plan', ans: ['to open'], after: '(open) a small workshop near the harbour next year.', width: 105 },
            { before: 'I would like', ans: ['to teach'], after: '(teach) weekend classes for beginners too.', width: 105 }
          ]
        }
      ]
    },

    // ==================== 4.2 ====================
    {
      code: '4.2',
      title: 'Future changes',
      pages: '26-27',
      desc: 'Vocabulary (internet activities) & Grammar (going to and present continuous for the future)',
      ican: [
        'describe common online and digital activities accurately.',
        'use going to for plans and predictions, and the present continuous for fixed future arrangements.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Internet faoliyatlari',
          category: 'Vocabulary · internet activities',
          title: '1. Complete the sentences with the internet verbs and phrases in the box.',
          hint: 'Internet va raqamli texnologiyalarga oid fe‘llarni gaplarga moslab qo‘ying.',
          bank: [
            { text: 'download', example: true },
            'upload', 'stream', 'update', 'attach', 'log in', 'post'
          ],
          items: [
            { before: 'Before the flight, I am going to', example: 'download', after: 'three podcasts to listen to offline.' },
            { before: 'It only takes a minute to', after: 'our holiday photos to the shared cloud folder.', ans: 'upload' },
            { before: 'Instead of buying DVDs, most families now', after: 'films directly to their TV.', ans: 'stream' },
            { before: 'Don’t forget to', after: 'your online CV before you apply for the internship.', ans: 'update' },
            { before: 'Please', after: 'a scanned copy of your certificate to the application email.', ans: 'attach' },
            { before: 'You need a two-step security code to', after: 'to your banking app.', ans: 'log in' },
            { before: 'I prefer to read travel forums rather than', after: 'comments myself.', ans: 'post' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Kelasi zamon',
          category: 'Grammar · going to vs present continuous for future',
          title: '2. Choose the best future form to complete each sentence.',
          hint: 'Aniq belgilangan uchrashuv va reja uchun Present Continuous, umumiy niyat va dalilga asoslangan bashorat uchun going to tanlang.',
          items: [
            { stem: 'Look at those dark clouds! It ___ rain any minute now.', options: ['is going to', 'is raining', 'going to'], ans: 'a', example: true },
            { stem: 'I ___ Dr Patel at 10.30 tomorrow morning — I booked the appointment last week.', options: ['am seeing', 'going to see', 'see'], ans: 'a' },
            { stem: 'Someday, I ___ learn how to build my own website.', options: ['am learning', 'am going to', 'learning'], ans: 'b' },
            { stem: 'What time ___ your flight leaving on Friday?', options: ['does', 'is', 'are'], ans: 'b' },
            { stem: 'Be careful with that laptop on the edge of the table! It ___ fall.', options: ['is falling', 'falls', 'is going to'], ans: 'c' },
            { stem: 'We ___ dinner with Layla and Amir at eight o’clock tonight.', options: ['are having', 'going to have', 'have'], ans: 'a' },
            { stem: 'Are you ___ buy a new tablet or repair your old one?', options: ['go to', 'going to', 'going'], ans: 'b' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Kelajak rejalari',
          category: 'Grammar · word order with future forms',
          title: '3. Put the words in the correct order to make sentences and questions about the future.',
          hint: 'Going to va Present Continuous yordamida kelajak rejalari hamda savollarini to‘g‘ri tartibda tuzing.',
          items: [
            { words: ['going', 'We', 'are', 'to', 'a', 'blog', 'start'], example: 'We are going to start a blog.' },
            { words: ['meeting', 'are', 'Who', 'tomorrow', 'you', 'afternoon'], ans: 'Who are you meeting tomorrow afternoon?' },
            { words: ['to', 'She', 'not', 'is', 'going', 'her', 'car', 'sell'], ans: 'She is not going to sell her car.' },
            { words: ['leaving', 'What', 'is', 'train', 'the', 'time'], ans: 'What time is the train leaving?' },
            { words: ['going', 'Is', 'to', 'it', 'later', 'snow'], ans: 'Is it going to snow later?' },
            { words: ['flying', 'next', 'to', 'They', 'Monday', 'are', 'Dublin'], ans: 'They are flying to Dublin next Monday.' }
          ]
        }
      ]
    },

    // ==================== 4.3 ====================
    {
      code: '4.3',
      title: 'Vocabulary development',
      pages: '28',
      desc: 'Vocabulary development (collocations with get)',
      ican: [
        'understand the different meanings of get (become, obtain/receive, arrive).',
        'use common collocations with get naturally in everyday speech.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Get iboralari',
          category: 'Vocabulary · collocations with get',
          title: '1. Match collocations with get (1-7) to their closest meanings (a-g).',
          hint: 'Get fe‘li bilan yasalgan birikmalarni ularning ma‘nosi bilan moslang.',
          left: [
            { n: 1, text: 'get better', example: true },
            { n: 2, text: 'get home' },
            { n: 3, text: 'get a job' },
            { n: 4, text: 'get lost' },
            { n: 5, text: 'get on well with' },
            { n: 6, text: 'get tired' },
            { n: 7, text: 'get ready' }
          ],
          right: [
            { l: 'a', text: 'arrive back at your house or flat' },
            { l: 'b', text: 'have a friendly relationship with someone' },
            { l: 'c', text: 'recover from an illness or improve in skill', example: true },
            { l: 'd', text: 'prepare yourself before going out or starting' },
            { l: 'e', text: 'start feeling sleepy or low on energy' },
            { l: 'f', text: 'find paid employment' },
            { l: 'g', text: 'not know where you are or which way to go' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'f', 4: 'g', 5: 'b', 6: 'e', 7: 'd' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Get kontekstda',
          category: 'Vocabulary · using collocations with get',
          title: '2. Complete the sentences with the phrases in the box.',
          hint: 'Har bir gap mazmuniga mos keladigan get birikmasini tanlang.',
          bank: [
            { text: 'get married', example: true },
            'get a job', 'get lost', 'get home', 'get better', 'get tired', 'get ready'
          ],
          items: [
            { before: 'My cousin and his fiancée are going to', example: 'get married', after: 'in a small garden ceremony in June.' },
            { before: 'Take a map of the old medina or you might easily', after: 'in the narrow lanes.', ans: 'get lost' },
            { before: 'If you practise speaking every day, your pronunciation will quickly', after: '.', ans: 'get better' },
            { before: 'I hope to', after: 'as a software tester as soon as I graduate.', ans: 'get a job' },
            { before: 'What time did you', after: 'after the concert last night?', ans: 'get home' },
            { before: 'We only have twenty minutes to', after: 'before the taxi arrives.', ans: 'get ready' },
            { before: 'Take short breaks on long drives so you don’t', after: 'at the wheel.', ans: 'get tired' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Get ma‘nolari',
          category: 'Vocabulary · meanings of get (become / receive / arrive)',
          title: '3. Identify the meaning of GET in each sentence.',
          hint: 'Har bir gapda get so‘zi become (bo‘lmoq), receive/obtain (olmoq) yoki arrive (yetib bormoq) ma‘nosida kelganini aniqlang.',
          options: ['become', 'receive / obtain', 'arrive'],
          items: [
            { before: 'It is starting to GET dark outside. ->', after: '', example: 'become' },
            { before: 'Did you GET my email about Friday’s meeting? ->', after: '', ans: 'receive / obtain' },
            { before: 'We won’t GET to the hotel until after midnight. ->', after: '', ans: 'arrive' },
            { before: 'She hopes to GET a scholarship to study architecture. ->', after: '', ans: 'receive / obtain' },
            { before: 'I always GET nervous before giving a presentation. ->', after: '', ans: 'become' },
            { before: 'Text me as soon as you GET to the station. ->', after: '', ans: 'arrive' },
            { before: 'With regular exercise, you will gradually GET stronger. ->', after: '', ans: 'become' }
          ]
        }
      ]
    },

    // ==================== 4.4 ====================
    {
      code: '4.4',
      title: 'Speaking and writing',
      pages: '29',
      desc: 'Speaking (inviting and making arrangements) & Writing (an email making arrangements)',
      ican: [
        'invite someone, accept or politely decline invitations, and agree on a time and place.',
        'write a friendly, clear email making arrangements to meet.'
      ],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Taklif qilish',
          category: 'Speaking · inviting and making arrangements',
          title: '1. Complete the phone conversation between Leo and Farah.',
          hint: 'Taklif bildirish va uchrashuv vaqtini kelishish iboralari bilan suhbatni to‘ldiring.',
          bank: [
            { text: 'doing', example: true },
            'afraid', 'about', 'love', 'shall', 'sounds', 'outside', 'wait'
          ],
          lines: [
            { speaker: 'Leo', side: 'a', text: 'Hi Farah! Are you {{ex:doing}} anything on Friday night?' },
            { speaker: 'Farah', side: 'b', text: 'I’m {{2}} I can’t make Friday — I’m visiting my parents.' },
            { speaker: 'Leo', side: 'a', text: 'No problem at all. How {{3}} Saturday evening instead? There’s a great photography exhibition downtown.' },
            { speaker: 'Farah', side: 'b', text: 'Oh, I’d {{4}} to go! What time {{5}} we meet?' },
            { speaker: 'Leo', side: 'a', text: 'Let’s say half past six, and we can grab dinner afterwards.' },
            { speaker: 'Farah', side: 'b', text: 'That {{6}} fantastic! Where shall we meet?' },
            { speaker: 'Leo', side: 'a', text: 'How about {{7}} the gallery main entrance?' },
            { speaker: 'Farah', side: 'b', text: 'Perfect! I can’t {{8}} — see you Saturday!' }
          ],
          key: {
            2: 'afraid',
            3: 'about',
            4: 'love',
            5: 'shall',
            6: 'sounds',
            7: 'outside',
            8: 'wait'
          }
        },
        {
          type: 'cross_out',
          shortTitle: 'Taklif xatolari',
          category: 'Speaking · accuracy in invitations and plans',
          title: '2. Cross out the INCORRECT word in each invitation or reply.',
          hint: 'Taklif va javob gaplaridagi grammatik jihatdan xato so‘z ustiga bosing.',
          items: [
            { before: 'Would you like', pair: ['to come', 'coming', 'to join us'], after: 'for lunch on Sunday?', wrongIdx: 1, example: true },
            { before: 'How about', pair: ['meeting', 'to meet', 'going'], after: 'at seven o’clock?', wrongIdx: 1 },
            { before: 'I’d', pair: ['love', 'like', 'enjoy'], after: 'to come, thanks!', wrongIdx: 2 },
            { before: 'Are you', pair: ['free', 'doing', 'busy'], after: 'anything on Thursday evening?', wrongIdx: 2 },
            { before: 'I’m', pair: ['sorry', 'afraid', 'worried'], after: 'I can’t make it this weekend.', wrongIdx: 2 },
            { before: 'Let’s', pair: ['meet', 'to meet', 'go'], after: 'outside the cinema at eight.', wrongIdx: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Uchrashuv emaili',
          category: 'Writing · an email making arrangements',
          title: '3. Complete the email arranging a reunion with an old university friend.',
          hint: 'Uchrashuv belgilash haqidagi emailni qutidagi mos so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'catch up', example: true },
            'free', 'suit', 'book', 'let me know', 'directions', 'looking forward'
          ],
          items: [
            { before: 'Hi Sofia, It’s been ages since we last spoke — it would be wonderful to', example: 'catch up', after: 'soon!' },
            { before: 'I’m coming to Edinburgh next weekend and I’m', after: 'all day on Saturday.', ans: 'free' },
            { before: 'Would meeting for lunch around one o’clock', after: 'you?', ans: 'suit' },
            { before: 'There is a cosy vegetarian café near the castle; I can', after: 'a table for two if you like.', ans: 'book' },
            { before: 'If you’ve never been there before, I’ll text you the', after: 'from the station.', ans: 'directions' },
            { before: 'Please', after: 'if Saturday works for you or if Sunday morning is better.', ans: 'let me know' },
            { before: 'Really', after: 'to seeing you again! Best, Nadia.', ans: 'looking forward' }
          ]
        }
      ]
    },

    // ==================== 4.5 ====================
    {
      code: '4.5',
      title: 'Review & Reading',
      pages: '30-31',
      desc: 'Reading (Ecological housing) & Review of Units 3 and 4',
      ican: [
        'read and understand a detailed article about ecological housing and sustainable living.',
        'review key grammar and vocabulary from Units 3 and 4.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Ecological housing',
          category: 'Reading · Ecological housing',
          title: '1. Read the article about ecological housing and answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing, True/False belgilang va oxirgi ikki savolga qisqa javob yozing.',
          passageTitle: 'Living Lightly: The Rise of Ecological Housing',
          passage: [
            'Across Europe, architects and city planners are rethinking the way we build homes. Traditional houses often lose large amounts of heat through thin walls and old windows, which means residents spend a fortune on gas and electricity every winter. Ecological housing — often called eco-housing — aims to cut energy waste dramatically while creating healthier, brighter spaces to live in.',
            'One famous example is Vauban, a green neighbourhood in the German city of Freiburg. Many homes there follow "passive house" design: thick insulation made from natural wood fibre or recycled materials keeps rooms warm in winter and cool in summer without heavy air conditioning. Large south-facing triple-glazed windows capture natural winter sunlight, while rooftop solar panels generate more electricity than some families actually use.',
            'Water conservation is another core principle of ecological homes. Rainwater is collected from green roofs planted with low-maintenance grasses and stored in underground tanks. Residents use this filtered rainwater to flush toilets, run washing machines and water community vegetable gardens. Even the streets are designed carefully: most lanes in Vauban are car-free, encouraging families to travel by bicycle or electric tram.',
            'Although building an eco-home can initially cost around ten percent more than a standard house, owners usually recover that difference within a few years through dramatically lower utility bills. More importantly, residents report feeling closer to their neighbours because eco-communities share gardens, tool libraries and solar energy networks. As climate challenges grow, ecological housing is moving rapidly from an unusual experiment to the blueprint for future cities.'
          ],
          items: [
            { q: 'Ecological housing is designed to reduce energy waste and lower heating costs.', options: ['True', 'False'], ans: 'True', example: true },
            { q: 'Vauban is an ecological neighbourhood located in Freiburg, Germany.', options: ['True', 'False'], ans: 'True' },
            { q: 'Passive houses depend heavily on electric air conditioning in summer.', options: ['True', 'False'], ans: 'False' },
            { q: 'Some rooftop solar panels in Vauban produce more electricity than the family needs.', options: ['True', 'False'], ans: 'True' },
            { q: 'Residents drink untreated rainwater directly from the underground tanks.', options: ['True', 'False'], ans: 'False' },
            { q: 'Eco-homes are always cheaper to build initially than standard houses.', options: ['True', 'False'], ans: 'False' },
            { q: 'How much more can building an eco-home initially cost compared with a standard house? (two words)', input: true, ans: ['ten percent', '10 percent', '10%'] },
            { q: 'What kind of windows capture natural winter sunlight in passive houses? (one or two words)', input: true, ans: ['triple-glazed', 'triple-glazed windows', 'south-facing'] }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Takrorlash 3-4',
          category: 'Review · Units 3 and 4 grammar',
          title: '2. Choose the correct option to review grammar from Units 3 and 4.',
          hint: '3 va 4-bo‘lim grammatikasini (Past Simple/Continuous, ravishlar, -ing/to, kelasi zamon) tekshiring.',
          items: [
            { stem: 'While I ___ the stairs, I dropped my keys.', options: ['climbed', 'was climbing', 'am climbing'], ans: 'b', example: true },
            { stem: 'Did you ___ the solar-powered house exhibition last weekend?', options: ['visit', 'visited', 'visiting'], ans: 'a' },
            { stem: 'The architect explained the heating system very ___.', options: ['clear', 'clearly', 'clearness'], ans: 'b' },
            { stem: 'My uncle speaks Italian surprisingly ___ after only one year.', options: ['good', 'better', 'well'], ans: 'c' },
            { stem: 'We decided ___ a smaller flat closer to the tram stop.', options: ['renting', 'to rent', 'rent'], ans: 'b' },
            { stem: 'She really enjoys ___ her own vegetables on the balcony.', options: ['growing', 'to grow', 'grow'], ans: 'a' },
            { stem: 'I ___ the builder at nine o’clock tomorrow to inspect the roof.', options: ['meet', 'am meeting', 'going to meet'], ans: 'b' },
            { stem: 'Watch out! That heavy ladder ___ fall onto the path.', options: ['is falling', 'falls', 'is going to'], ans: 'c' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yakuniy mashq',
          category: 'Review · Units 3 and 4 in context',
          title: '3. Complete the blog post with ONE word in each gap.',
          hint: 'Matndagi bo‘sh joylarga bittadan mos so‘z yozing (to, were, getting, warmly, on, going, living).',
          items: [
            { before: 'Last spring, my partner and I decided', example: 'to', after: 'move out of the noisy city centre.' },
            { before: 'While we', ans: ['were'], after: 'searching online, we discovered a small eco-village near the coast.', width: 85 },
            { before: 'At first I felt anxious about', ans: ['getting'], after: 'used to a quieter lifestyle.', width: 95 },
            { before: 'However, our new neighbours greeted us very', ans: ['warmly', 'kindly', 'politely'], after: 'on the day we arrived.', width: 100 },
            { before: 'We quickly got', ans: ['on'], after: 'well with everyone on our street.', width: 75 },
            { before: 'Next Saturday, the whole community is', ans: ['going'], after: 'to plant fifty fruit trees.', width: 90 },
            { before: 'I can’t imagine', ans: ['living'], after: 'anywhere else now!', width: 95 }
          ]
        }
      ]
    }
  ]
};
