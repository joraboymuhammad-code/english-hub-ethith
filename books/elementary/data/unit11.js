window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 11,
  title: 'Working together',
  subtitle: 'Verb + noun collocations, going to for plans and intentions, technology, infinitive of purpose, making adjectives stronger & offering to do something',
  lessons: [
    // ==================== 11.1 ====================
    {
      code: '11.1',
      title: 'Future intentions',
      pages: '74-75',
      desc: 'Vocabulary (verb + noun collocations) & Grammar (going to for plans and intentions)',
      ican: ['use common verb + noun collocations for work and projects.', 'talk about future plans and intentions using going to.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Fe’l + ot birikmalari',
          category: 'Vocabulary · verb + noun collocations',
          title: '1. Match each verb (1-6) with the correct noun phrase (a-f).',
          hint: 'Chapdagi fe’lni o‘ngdagi mos ot iborasi bilan bog‘lang.',
          left: [
            { n: 1, text: 'organize', example: true },
            { n: 2, text: 'raise' },
            { n: 3, text: 'give' },
            { n: 4, text: 'attend' },
            { n: 5, text: 'join' },
            { n: 6, text: 'write' }
          ],
          right: [
            { l: 'a', text: 'a short report for the manager' },
            { l: 'b', text: 'money for a local charity' },
            { l: 'c', text: 'a community event', example: true },
            { l: 'd', text: 'a meeting with the design team' },
            { l: 'e', text: 'a presentation to the class' },
            { l: 'f', text: 'a volunteer club' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'e', 4: 'd', 5: 'f', 6: 'a' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Going to rejalari',
          category: 'Grammar · going to positive and negative',
          title: '2. Complete the sentences with the correct form of be going to and the verb in (brackets).',
          hint: 'am/is/are + (not) going to + fe’l shaklini yozing (qisqartma ham to‘g‘ri qabul qilinadi).',
          items: [
            { prompt: '(start)', before: 'We', example: 'are going to start', after: 'a recycling project at school next month.' },
            { prompt: '(organize)', before: 'Farida', ans: ["is going to organize", "'s going to organize"], after: 'a charity book sale on Saturday.' },
            { prompt: '(not / work)', before: 'I', ans: ["am not going to work", "'m not going to work"], after: 'this weekend because I need a rest.' },
            { prompt: '(join)', before: 'David and Sam', ans: ["are going to join", "'re going to join"], after: 'the university photography club.' },
            { prompt: '(not / buy)', before: 'She', ans: ["is not going to buy", "isn't going to buy", "'s not going to buy"], after: 'a new laptop until next year.' },
            { prompt: '(give)', before: 'Our team leader', ans: ["is going to give", "'s going to give"], after: 'a presentation on Monday morning.' },
            { prompt: '(not / attend)', before: 'They', ans: ["are not going to attend", "aren't going to attend", "'re not going to attend"], after: 'the conference in Berlin.' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Going to savollar',
          category: 'Grammar · going to questions',
          title: '3. Put the words in order to make questions with going to.',
          hint: 'Savol so‘zi (bo‘lsa) + am/is/are + ega + going to + fe’l tartibida joylashtiring.',
          items: [
            { words: ['you', 'What', 'do', 'to', 'are', 'going', 'tomorrow?'], example: 'What are you going to do tomorrow?' },
            { words: ['to', 'Are', 'join', 'going', 'they', 'the', 'team?'], ans: 'Are they going to join the team?' },
            { words: ['going', 'Where', 'she', 'is', 'to', 'study', 'next', 'year?'], ans: 'Where is she going to study next year?' },
            { words: ['raise', 'How', 'money', 'are', 'to', 'going', 'we?'], ans: 'How are we going to raise money?' },
            { words: ['start', 'the', 'When', 'is', 'meeting', 'going', 'to?'], ans: 'When is the meeting going to start?' },
            { words: ['going', 'Is', 'write', 'he', 'to', 'the', 'report', 'tonight?'], ans: 'Is he going to write the report tonight?' },
            { words: ['you', 'invite', 'Who', 'are', 'going', 'to', 'to', 'the', 'event?'], ans: 'Who are you going to invite to the event?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Loyiha suhbati',
          category: 'Grammar · going to in conversation',
          title: '4. Complete the conversation about a charity fun run using going to forms.',
          hint: 'Qavs ichidagi ko‘rsatmalarga qarab going to ning kerakli shaklini yozing.',
          lines: [
            { speaker: 'Ben', side: 'a', text: 'Have you heard? Our office {{ex:is going to organize}} (organize) a 5 km charity fun run!' },
            { speaker: 'Amina', side: 'b', text: 'That is great! When {{1}} (it / be)?' },
            { speaker: 'Ben', side: 'a', text: 'We {{2}} (hold) it on the last Sunday of May in Central Park.' },
            { speaker: 'Amina', side: 'b', text: '{{3}} (you / run) in it, Ben?' },
            { speaker: 'Ben', side: 'a', text: 'Yes, I am! I {{4}} (train) three times a week from tomorrow.' },
            { speaker: 'Amina', side: 'b', text: 'What about Leo? {{5}} (he / take part) too?' },
            { speaker: 'Ben', side: 'a', text: 'No, he hurt his knee, so he {{6}} (not / run). Instead, he {{7}} (help) hand out water at the finish line.' }
          ],
          key: {
            1: 'is it going to be',
            2: ['are going to hold', "'re going to hold"],
            3: 'Are you going to run',
            4: ['am going to train', "'m going to train"],
            5: 'Is he going to take part',
            6: ["isn't going to run", 'is not going to run', "'s not going to run"],
            7: ['is going to help', "'s going to help"]
          }
        }
      ]
    },

    // ==================== 11.2 ====================
    {
      code: '11.2',
      title: 'Technology today',
      pages: '76-77',
      desc: 'Vocabulary (technology) & Grammar (infinitive of purpose: to + verb)',
      ican: ['talk about everyday technology and digital devices.', 'explain why we do things using the infinitive of purpose (to + verb).'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Texnologiya so‘zlari',
          category: 'Vocabulary · technology',
          title: '1. Complete the sentences with the technology words from the box.',
          hint: 'Tepadagi texnologiyaga oid so‘zlarni mos gaplarga tortib joylashtiring.',
          bank: [
            { text: 'password', example: true },
            'download', 'upload', 'stream', 'charge', 'touchscreen', 'wifi', 'app'
          ],
          items: [
            { before: 'Choose a strong', example: 'password', after: 'with letters and numbers to protect your account.' },
            { before: 'I need to', ans: 'charge', after: 'my phone because the battery is only at 5%.' },
            { before: 'You can', ans: 'download', after: 'the city map onto your phone before you travel.' },
            { before: 'This café offers free', ans: 'wifi', after: ', so many students work on their laptops here.' },
            { before: 'We usually', ans: 'stream', after: 'films and documentaries online on Friday nights.' },
            { before: 'My new tablet has a very bright', ans: 'touchscreen', after: 'that is easy to read outdoors.' },
            { before: 'I use a language', ans: 'app', after: 'for ten minutes every morning on the bus.' },
            { before: 'After the trip, she decided to', ans: 'upload', after: 'her best photos to the shared folder.' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Maqsad infinitivi',
          category: 'Grammar · infinitive of purpose',
          title: '2. Match each action (1-6) with its purpose (a-f).',
          hint: 'Chapdagi harakatni o‘ngdagi maqsadi (to + fe’l) bilan chiziq tortib bog‘lang.',
          left: [
            { n: 1, text: 'I use my smartphone', example: true },
            { n: 2, text: 'She went to the electronics shop' },
            { n: 3, text: 'We created a group chat' },
            { n: 4, text: 'He wears noise-cancelling headphones' },
            { n: 5, text: 'I set an alarm on my watch' },
            { n: 6, text: 'They use cloud storage' }
          ],
          right: [
            { l: 'a', text: 'to focus better in a noisy office.' },
            { l: 'b', text: 'to save copies of all their important files.' },
            { l: 'c', text: 'to check my emails and messages.', example: true },
            { l: 'd', text: 'to wake up early for the train.' },
            { l: 'e', text: 'to buy a new charger for her laptop.' },
            { l: 'f', text: 'to share updates about the team project.' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'f', 4: 'a', 5: 'd', 6: 'b' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'to + fe’l yozish',
          category: 'Grammar · infinitive of purpose (to + verb)',
          title: '3. Complete each sentence with to + the correct verb from the brackets.',
          hint: 'Maqsad bildirish uchun to + fe’lning 1-shaklini yozing (masalan: to learn, to find).',
          items: [
            { prompt: '(check)', before: 'I opened the weather app', example: 'to check', after: 'the forecast for the weekend.' },
            { prompt: '(find)', before: 'We used GPS navigation', ans: 'to find', after: 'the quickest route to the airport.' },
            { prompt: '(learn)', before: 'Many people watch online tutorials', ans: 'to learn', after: 'new coding skills.' },
            { prompt: '(send)', before: 'Click this blue button', ans: 'to send', after: 'your application form.' },
            { prompt: '(save)', before: 'Turn down the screen brightness', ans: 'to save', after: 'battery power.' },
            { prompt: '(listen)', before: 'I put on my earbuds', ans: 'to listen', after: 'to an English podcast.' },
            { prompt: '(take)', before: 'She brought a small tripod', ans: 'to take', after: 'clearer night photos.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato so‘zni o‘chiring',
          category: 'Grammar · infinitive of purpose accuracy',
          title: '4. Cross out the ONE incorrect word in each sentence.',
          hint: 'Maqsad infinitivi (to + verb) qoidasiga zid bo‘lgan noto‘g‘ri so‘zni ustiga bosib chizib tashlang.',
          items: [
            { before: 'I bought a new webcam', pair: ['to', 'for', 'in order to'], after: 'join video calls at work.', wrongIdx: 1, example: true },
            { before: 'He went online to', pair: ['buying', 'book', 'reserve'], after: 'two train tickets.', wrongIdx: 0 },
            { before: 'She uses a notebook', pair: ['to', 'in order to', 'for'], after: 'plan her daily tasks.', wrongIdx: 2 },
            { before: 'We called IT support to', pair: ['fix', 'fixing', 'solve'], after: 'the printer problem.', wrongIdx: 1 },
            { before: 'Press the red icon to', pair: ['stop', 'pause', 'ending'], after: 'the recording.', wrongIdx: 2 },
            { before: 'I turned off notifications', pair: ['for', 'to', 'in order to'], after: 'finish my essay on time.', wrongIdx: 0 },
            { before: 'They use solar panels to', pair: ['produce', 'generating', 'create'], after: 'clean electricity.', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 11.3 ====================
    {
      code: '11.3',
      title: 'Vocabulary development',
      pages: '78',
      desc: 'Vocabulary development (making adjectives stronger: very, really, quite, extremely, absolutely)',
      ican: ['distinguish between normal and extreme adjectives.', 'use modifiers like very, really, quite, extremely and absolutely accurately.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Oddiy va kuchli sifatlar',
          category: 'Vocabulary · normal vs extreme adjectives',
          title: '1. Sort the adjectives into Normal adjectives (use with very/extremely) or Extreme adjectives (use with absolutely).',
          hint: 'Oddiy sifatlarni (good, tired...) birinchi qutiga, kuchli/ekstremal sifatlarni (fantastic, exhausted...) ikkinchi qutiga joylashtiring.',
          buckets: ['Normal (very / extremely)', 'Extreme (absolutely)'],
          words: [
            { word: 'good', bucket: 0, example: true },
            { word: 'fantastic', bucket: 1, example: true },
            { word: 'tired', bucket: 0 },
            { word: 'exhausted', bucket: 1 },
            { word: 'cold', bucket: 0 },
            { word: 'freezing', bucket: 1 },
            { word: 'big', bucket: 0 },
            { word: 'enormous', bucket: 1 },
            { word: 'hungry', bucket: 0 },
            { word: 'starving', bucket: 1 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'very / absolutely / quite',
          category: 'Vocabulary · adjective modifiers',
          title: '2. Circle the correct modifier in each sentence.',
          hint: 'Oddiy sifatlar bilan very / extremely / quite, ekstremal sifatlar bilan esa absolutely (yoki really) ishlatiladi.',
          items: [
            { before: 'After walking 20 kilometres, I was', options: ['very', 'absolutely'], after: 'exhausted.', ans: 'absolutely', example: true },
            { before: 'The instructions were', options: ['extremely', 'absolutely'], after: 'clear and easy to follow.', ans: 'extremely' },
            { before: 'That new science museum is', options: ['very', 'absolutely'], after: 'fascinating!', ans: 'absolutely' },
            { before: 'It is', options: ['quite', 'absolutely'], after: 'warm today, so you do not need a heavy jacket.', ans: 'quite' },
            { before: 'We did not eat lunch, so by 7 p.m. we were', options: ['very', 'absolutely'], after: 'starving.', ans: 'absolutely' },
            { before: 'Our new office is', options: ['extremely', 'absolutely'], after: 'busy on Monday mornings.', ans: 'extremely' },
            { before: 'The view from the top of the tower was', options: ['very', 'absolutely'], after: 'amazing.', ans: 'absolutely' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Kuchaytiruvchilar tanlovi',
          category: 'Vocabulary · making adjectives stronger',
          title: '3. Choose the best option to complete each sentence.',
          hint: 'Sifat kuchiga mos ravishda eng to‘g‘ri iborani tanlang.',
          items: [
            { q: 'The team worked all night and felt ___ the next morning.', options: ['very exhausted', 'absolutely exhausted', 'extremely freezing'], ans: 'absolutely exhausted' },
            { q: 'This smartwatch is ___ useful when I go running.', options: ['absolutely', 'very', 'enormous'], ans: 'very' },
            { q: 'We loved the concert — the musicians were ___!', options: ['absolutely brilliant', 'very brilliant', 'extremely starving'], ans: 'absolutely brilliant' },
            { q: 'The meeting was ___ interesting, although it was a little long.', options: ['absolutely', 'quite', 'freezing'], ans: 'quite' },
            { q: 'Which modifier can be used with BOTH normal and extreme adjectives?', options: ['very', 'really', 'absolutely'], ans: 'really' },
            { q: 'Outside it is minus 20 degrees — it is ___!', options: ['very freezing', 'extremely boiling', 'absolutely freezing'], ans: 'absolutely freezing' }
          ]
        }
      ]
    },

    // ==================== 11.4 ====================
    {
      code: '11.4',
      title: 'Speaking and writing',
      pages: '79',
      desc: 'Speaking (offering to do something) & Writing (a notice)',
      ican: ['make polite offers to help and respond naturally.', 'write a clear, well-organized public notice.'],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Yordam taklif qilish',
          category: 'Speaking · offering to do something',
          title: '1. Put the words in order to make offers and polite responses.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtirib, yordam taklif qilish va javob berish iboralarini tuzing.',
          items: [
            { words: ['open', 'Shall', 'window?', 'the', 'I'], example: 'Shall I open the window?' },
            { words: ['carry', 'me', 'Would', 'like', 'to', 'you', 'that', 'box?'], ans: 'Would you like me to carry that box?' },
            { words: ['make', 'coffee.', 'some', 'will', 'I'], ans: 'I will make some coffee.' },
            { words: ['of', 'very', 'That', 'is', 'kind', 'you.'], ans: 'That is very kind of you.' },
            { words: ['print', 'the', 'Shall', 'notes?', 'I'], ans: 'Shall I print the notes?' },
            { words: ['fine,', 'am', 'No,', 'I', 'thanks.'], ans: 'No, I am fine, thanks.' },
            { words: ['help', 'Can', 'with', 'I', 'you', 'that?'], ans: 'Can I help you with that?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Seminarga tayyorgarlik',
          category: 'Speaking · making and responding to offers',
          title: '2. Complete the dialogue about preparing for a workshop with phrases from the box.',
          hint: 'Tepadagi yordam taklif qilish iboralarini suhbatdagi mos joylarga qo‘ying.',
          bank: [
            { text: 'Shall I', example: true },
            'Yes, please',
            'Would you like me to',
            'very kind of you',
            'I will',
            'Can I help you',
            'No, thanks',
            'Let me'
          ],
          lines: [
            { speaker: 'Nora', side: 'a', text: 'The room is almost ready for the workshop. {{ex:Shall I}} turn on the projector?' },
            { speaker: 'Tim', side: 'b', text: '{{1}}, that would be great. The remote is on the front desk.' },
            { speaker: 'Nora', side: 'a', text: '{{2}} set up the chairs in a circle too?' },
            { speaker: 'Tim', side: 'b', text: 'That is {{3}}! We need about twenty chairs.' },
            { speaker: 'Nora', side: 'a', text: 'No problem. {{4}} put the handouts on every seat after that.' },
            { speaker: 'Tim', side: 'b', text: 'Wait — those boxes of water bottles look heavy. {{5}} carry them in?' },
            { speaker: 'Nora', side: 'a', text: '{{6}}, I can manage this one, it is quite light.' },
            { speaker: 'Tim', side: 'b', text: 'At least {{7}} hold the door open for you!' }
          ],
          key: {
            1: 'Yes, please',
            2: 'Would you like me to',
            3: 'very kind of you',
            4: 'I will',
            5: 'Can I help you',
            6: 'No, thanks',
            7: 'Let me'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'E’lon yozish',
          category: 'Writing · writing a notice',
          title: '3. Complete the community notice with the key headings and words from the box.',
          hint: 'Tepadagi e’lon so‘zlarini matndagi mos bo‘sh joylarga joylashtiring.',
          bank: [
            { text: 'Volunteers', example: true },
            'Date', 'Venue', 'free', 'Bring', 'Refreshments', 'Contact'
          ],
          items: [
            { before: 'PARK CLEAN-UP DAY:', example: 'Volunteers', after: 'needed to help tidy Greenhill Park!' },
            { before: '', ans: 'Date', after: 'and Time: Saturday 18th May, 9:30 a.m. to 1:00 p.m.' },
            { before: '', ans: 'Venue', after: ': Meet at the North Gate car park beside the lake.' },
            { before: 'Participation is completely', ans: 'free', after: ', and everyone of all ages is welcome.' },
            { before: 'What to', ans: 'Bring', after: ': Please wear comfortable shoes and gardening gloves.' },
            { before: '', ans: 'Refreshments', after: ': Hot tea, juice and sandwiches will be provided at noon.' },
            { before: '', ans: 'Contact', after: ': Email greenhill.team@example.org or call 020 7946 0821 to sign up.' }
          ]
        }
      ]
    }
  ]
};
