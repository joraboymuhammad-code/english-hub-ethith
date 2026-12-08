window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 11,
  title: 'Working together',
  subtitle: 'Community spirit, verb + noun collocations, going to for plans & intentions, technology, infinitive of purpose, strong adjectives, making offers & writing a notice',
  lessons: [
    // ==================== 11.1 ====================
    {
      code: '11.1',
      title: 'Community spirit',
      pages: '74-75',
      desc: 'Vocabulary (verb + noun collocations) & Grammar (going to for plans and intentions)',
      ican: [
        'use going to for plans and intentions.',
        'use verb + noun collocations.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Fe’l + ot birikmalari',
          category: 'Vocabulary · verb + noun collocations',
          title: '1. Match the verbs (1-4) to the phrases (a-d) to make the community collocations.',
          hint: 'Chap tarafdagi fe’llarni o‘ng tarafdagi mos so‘z birikmalari bilan chiziq orqali bog‘lang.',
          figureImg: 'assets/p74_2.jpg',
          figureCaption: 'Page 74 · Exercise 1: give a present to someone',
          left: [
            { n: 1, text: 'give', example: true },
            { n: 2, text: 'visit' },
            { n: 3, text: 'teach' },
            { n: 4, text: 'help' }
          ],
          right: [
            { l: 'a', text: 'someone to drive' },
            { l: 'b', text: 'a present to someone', example: true },
            { l: 'c', text: 'someone with their homework' },
            { l: 'd', text: 'someone in hospital' }
          ],
          key: { 1: 'b', 2: 'd', 3: 'a', 4: 'c' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Birikmani toping',
          category: 'Vocabulary · verb + noun collocations',
          title: '2. Look at the sentences. Find and write the verb + noun collocation.',
          hint: 'Har bir gap ichidan fe’l + ot birikmasini ajratib yozing.',
          items: [
            { prompt: "It isn't always easy to look after a child on your own.", example: 'look after a child', full: true },
            { prompt: 'We should plant a tree in the garden.', ans: 'plant a tree', full: true },
            { prompt: 'Shall I make some sandwiches for the picnic?', ans: ['make some sandwiches', 'make sandwiches'], full: true },
            { prompt: 'Does Joe know how to repair a bike?', ans: 'repair a bike', full: true },
            { prompt: 'How can we improve the town?', ans: 'improve the town', full: true },
            { prompt: 'It took three days to paint the room.', ans: 'paint the room', full: true },
            { prompt: 'Mark wants to organize a party for his parents.', ans: 'organize a party', full: true }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Pay It Forward matni',
          category: 'Vocabulary · verb + noun collocations',
          title: '3. Complete the collocations in the text ("The best way to help!") with verbs from the box.',
          hint: 'Qutidagi fe’llarni matndagi mos bo‘sh joylarga tortib qo‘ying.',
          figureImg: 'assets/p74_1.jpg',
          figureCaption: 'Page 74 · Exercise 3: The best way to help!',
          bank: [
            { text: 'give', example: true },
            'help', 'improve', 'look after', 'make', 'organize',
            'plant', 'repair', 'teach', 'visit'
          ],
          items: [
            { before: "It's easy to", example: 'give', after: 'money to charity, but why not think about doing something good for others?' },
            { before: "In Catherine Ryan Hyde's book, Pay It Forward, the main character is Trevor, a boy with an idea to", ans: 'improve', after: "the world by helping people. He thinks that when someone does a good thing for you, you shouldn't do a good thing for them. Instead, you should 'pay it forward' and do a good thing for three more people." },
            { before: "The story shows us how to make changes with little things. So how can you 'pay a good thing forward'? Why not:", ans: 'help', after: 'someone with their shopping?' },
            { before: 'Why not:', ans: 'visit', after: 'an elderly neighbour and talk to them?' },
            { before: 'Why not:', ans: 'look after', after: "a neighbour's dog and take it for a walk?" },
            { before: 'Why not:', ans: 'make', after: 'a cake to sell for charity?' },
            { before: 'Why not:', ans: 'organize', after: 'an event for people in your area, like a party or a sports day?' },
            { before: 'Why not:', ans: 'teach', after: 'someone to read?' },
            { before: 'Why not:', ans: 'repair', after: 'broken furniture and give it to someone who needs it?' },
            { before: 'Why not:', ans: 'plant', after: 'some flowers in your area?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'going to gaplar',
          category: 'Grammar · going to for plans and intentions',
          title: '4. Complete the sentences with the correct form of going to. Use the verb in (brackets).',
          hint: 'Ega va qavs ichidagi fe’lga qarab am/is/are (not) going to + fe’l shaklini yozing.',
          items: [
            { before: 'We', example: "'re going to organize", after: 'a basketball competition. (organize)' },
            { before: 'Some of the students', ans: ['are going to play', "'re going to play"], after: 'a game. (play)', wide: true },
            { before: 'We', ans: ["aren't going to sell", 'are not going to sell'], after: 'tickets for the event. (not sell)', wide: true },
            { before: 'I', ans: ["'m going to ask", 'am going to ask'], after: 'people to give money to charity. (ask)', wide: true },
            { before: 'You', ans: ["aren't going to have", 'are not going to have'], after: 'time to watch the competition. (not have)', wide: true },
            { before: 'You and Tony', ans: ['are going to make', "'re going to make"], after: 'sandwiches and drinks to sell. (make)', wide: true },
            { before: 'Ahmed', ans: ['is going to design', "'s going to design"], after: 'a poster. (design)', wide: true },
            { before: 'Sandy', ans: ["isn't going to help", 'is not going to help'], after: "– she's on holiday. (not help)", wide: true },
            { before: 'I', ans: ["'m not going to do", 'am not going to do'], after: "this again – it's too much work! (not do)", wide: true }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'going to savollar',
          category: 'Grammar · going to for plans and intentions',
          title: '5. Make questions with going to.',
          hint: 'Berilgan so‘zlardan going to bilan to‘liq so‘roq gaplar tuzing.',
          items: [
            { prompt: 'what time / the party / start', example: 'What time is the party going to start?', full: true },
            { prompt: 'what / you / wear for your interview', ans: 'What are you going to wear for your interview?', full: true },
            { prompt: 'Andy / meet / us at the airport', ans: 'Is Andy going to meet us at the airport?', full: true },
            { prompt: 'what colour / we / paint / the bathroom', ans: 'What colour are we going to paint the bathroom?', full: true },
            { prompt: 'your children / go / to university', ans: 'Are your children going to go to university?', full: true },
            { prompt: 'how / Alice / travel / to Nairobi', ans: 'How is Alice going to travel to Nairobi?', full: true },
            { prompt: 'you / learn Arabic / when you move to Bahrain', ans: 'Are you going to learn Arabic when you move to Bahrain?', full: true },
            { prompt: 'Maria / buy / the cinema tickets online', ans: 'Is Maria going to buy the cinema tickets online?', full: true }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Savol va javoblar',
          category: 'Grammar · going to questions and answers',
          title: '6. Match the questions from exercise 5 (1-8) with the correct answers (a-h).',
          hint: 'Chap tarafdagi savollarni o‘ng tarafdagi mos javoblar bilan bog‘lang.',
          left: [
            { n: 1, text: 'What time is the party going to start?', example: true },
            { n: 2, text: 'Are you going to learn Arabic when you move to Bahrain?' },
            { n: 3, text: 'What colour are we going to paint the bathroom?' },
            { n: 4, text: 'How is Alice going to travel to Nairobi?' },
            { n: 5, text: 'Are your children going to go to university?' },
            { n: 6, text: 'Is Andy going to meet us at the airport?' },
            { n: 7, text: 'Is Maria going to buy the cinema tickets online?' },
            { n: 8, text: 'What are you going to wear for your interview?' }
          ],
          right: [
            { l: 'a', text: 'Well, I like blue and white.' },
            { l: 'b', text: 'The invitation says half past nine.', example: true },
            { l: 'c', text: "No, they aren't. They're going to look for jobs." },
            { l: 'd', text: 'Yes, I am.' },
            { l: 'e', text: "I'm going to buy a new dress tomorrow." },
            { l: 'f', text: "I think she's going to take the train." },
            { l: 'g', text: "Yes, she is. She's going to pay for them with her credit card." },
            { l: 'h', text: "No, he isn't. We have to get a taxi to the hotel." }
          ],
          key: { 1: 'b', 2: 'd', 3: 'a', 4: 'f', 5: 'c', 6: 'h', 7: 'g', 8: 'e' }
        }
      ]
    },

    // ==================== 11.2 ====================
    {
      code: '11.2',
      title: 'Challenges',
      pages: '76-77',
      desc: 'Vocabulary (technology & website/email addresses) & Grammar (infinitive of purpose)',
      ican: [
        'talk about technology.',
        'say why I do things / use the infinitive of purpose.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Texnologiya krossvordi',
          category: 'Vocabulary · technology',
          title: '1. Complete the technology words from the crossword clues.',
          hint: 'Har bir ta’rifga mos texnologiya atamasini yozing.',
          figureImg: 'assets/p76_1.jpg',
          figureCaption: 'Page 76 · Exercise 1: Technology crossword',
          items: [
            { prompt: '(Across 1) A place on the internet where you can find information about a subject:', before: '', example: 'website', after: '' },
            { prompt: '(Down 2) A mobile phone that can make phone calls and connect to the internet:', before: '', ans: 'smartphone', after: '' },
            { prompt: '(Across 3) Small computer programmes for a mobile phone or a tablet:', before: '', ans: 'apps', after: '' },
            { prompt: '(Across 4) Short for Global Positioning System:', before: '', ans: 'GPS', after: '' },
            { prompt: '(Down 5) A short piece of writing sent from one mobile phone to another:', before: '', ans: 'text', after: '' },
            { prompt: '(Across 6) A small computer – you use it by touching the screen:', before: '', ans: ['tablets', 'tablet'], after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Technology Firsts',
          category: 'Vocabulary · technology',
          title: '2. Complete the paragraphs ("Technology Firsts") with five words from exercise 1.',
          hint: 'Texnologiya tarixi haqidagi qisqa faktlarga mos so‘zlarni qutidan tortib qo‘ying.',
          bank: [
            { text: 'website', example: true },
            'GPS', 'smartphone', 'tablets', 'text'
          ],
          items: [
            { before: 'The first', example: 'website', after: 'was at CERN – the European Organization for Nuclear Research. Its address is http://info.cern.ch/hypertext/WWW/TheProject.html.' },
            { before: 'The 1992 IBM Simon Personal Communicator was the first', ans: 'smartphone', after: '. It was 20 cm long and weighed 0.5 kg. You could make phone calls with a Simon and send and receive emails.' },
            { before: 'In 1992, Neil Papworth, a 22-year-old engineer, sent the first', ans: 'text', after: ". It read 'Merry Christmas'." },
            { before: 'Nowadays, many people use a', ans: 'GPS', after: "instead of maps when they're travelling. The American government developed it in the 1970s, but you couldn't buy it until the 1980s." },
            { before: 'Computer companies designed the first', ans: 'tablets', after: "in the 20th century, but they didn't really become popular until after 2007. This was when technology improved so mobile computers could do more and were easier to use." }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Sayt va email o‘qish',
          category: 'Vocabulary · website and email addresses',
          title: '3a. Write how you say the website and email addresses. Use words from the box.',
          hint: 'Belgilarni inglizcha so‘zlar bilan yozing: at (@), dash (-), dot (.), forward slash (/), underscore (_).',
          tip: 'Box: at · dash · dot · forward slash · underscore',
          items: [
            { prompt: 'www.nelsonmandela.org', example: 'www dot nelson mandela dot org', full: true },
            { prompt: 'anton@russorest.com', ans: 'anton at russorest dot com', full: true },
            { prompt: 'www.bbc.co.uk/news', ans: ['www dot bbc dot co dot uk forward slash news', 'w w w dot bbc dot co dot uk forward slash news'], full: true },
            { prompt: 'joel_kubi@mailbox.com', ans: 'joel underscore kubi at mailbox dot com', full: true },
            { prompt: 'www.whitehouse.gov/', ans: ['www dot whitehouse dot gov forward slash', 'w w w dot whitehouse dot gov forward slash'], full: true },
            { prompt: 'mark-derby@mailbox.au', ans: ['mark dash derby at mailbox dot au', 'mark dash derby at mailbox dot a u'], full: true }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'My smartphone',
          category: 'Grammar · infinitive of purpose',
          title: '4. Complete the text ("My smartphone") using the infinitive form (to + verb) of verbs from the box.',
          hint: 'Qutidagi fe’llardan maqsad infinitivi (to + fe’l) yasab yozing.',
          figureImg: 'assets/p77_1.jpg',
          figureCaption: 'Page 77 · Exercise 4: My smartphone',
          tip: 'Box: explain · find · look · organize · read · sell · show · teach',
          items: [
            { before: 'I always carry my smartphone with me and I use it', example: 'to organize', after: 'my life.' },
            { before: 'I work for a software company that designs apps', ans: 'to sell', after: 'to universities.' },
            { before: 'The universities buy them', ans: 'to teach', after: 'their online courses. This means I have to go to a lot of meetings, so I use my smartphone as a diary – it tells me where I need to be at different times of the day.' },
            { before: 'And when I visit universities', ans: 'to show', after: 'people our new software apps, the GPS app on my smartphone shows me how to get there.' },
            { before: 'If I am going to arrive somewhere late, I can call', ans: 'to explain', after: '.' },
            { before: 'Sometimes I travel to Europe or North America and I take my smartphone with me', ans: 'to look', after: 'at travel websites' },
            { before: 'and', ans: 'to find', after: 'information about flights and hotels,' },
            { before: 'and also', ans: 'to read', after: "emails from my office. My father says it's just an expensive phone, but I say it's my personal assistant!" }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Why ...? -> To ...',
          category: 'Grammar · infinitive of purpose',
          title: '5. Match questions 1-8 to answers a-h.',
          hint: 'Why ...? savollarini maqsad bildiruvchi (To ...) javoblarga bog‘lang.',
          left: [
            { n: 1, text: 'Why do you play tennis?', example: true },
            { n: 2, text: 'Why do they shop online?' },
            { n: 3, text: 'Why are they going to the market?' },
            { n: 4, text: 'Why did you phone me?' },
            { n: 5, text: 'Why did she join the army?' },
            { n: 6, text: 'Why is he going to the airport?' },
            { n: 7, text: 'Why are you learning Chinese?' },
            { n: 8, text: 'Why are we stopping here?' }
          ],
          right: [
            { l: 'a', text: 'To meet his sister.' },
            { l: 'b', text: 'To get a job in China.' },
            { l: 'c', text: 'To save time and money.' },
            { l: 'd', text: 'To help her country.' },
            { l: 'e', text: 'To buy fruit.' },
            { l: 'f', text: 'To keep fit.', example: true },
            { l: 'g', text: 'To buy more petrol.' },
            { l: 'h', text: 'To tell you about my holiday.' }
          ],
          key: { 1: 'f', 2: 'c', 3: 'e', 4: 'h', 5: 'd', 6: 'a', 7: 'b', 8: 'g' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'going to + maqsad',
          category: 'Grammar · going to & infinitive of purpose',
          title: '6. Complete the sentences and questions with the verbs in (brackets). Use the correct form of going to for one verb and the infinitive of purpose for the other.',
          hint: 'Birinchi bo‘shliqqa going to shaklini, ikkinchisiga to + fe’l (maqsad) shaklini yozing.',
          items: [
            {
              blanks: [
                { before: 'We', example: "'re going to leave", after: 'home at 7 a.m. tomorrow' },
                { before: '', example: 'to take', after: 'the train to Istanbul. (leave / take)' }
              ]
            },
            {
              blanks: [
                { before: 'He', ans: ["'s going to get", 'is going to get'], after: 'a part-time job', wide: true },
                { before: '', ans: 'to earn', after: 'some money. (get / earn)' }
              ]
            },
            {
              blanks: [
                { before: '', ans: 'Are', after: 'you', width: 70 },
                { before: '', ans: 'going to buy', after: 'a new suit', wide: true },
                { before: '', ans: 'to wear', after: 'for your interview? (buy / wear)' }
              ]
            },
            {
              blanks: [
                { before: 'The presidents of the two countries', ans: 'are going to meet', after: 'next week', wide: true },
                { before: '', ans: 'to talk about', after: 'the future. (meet / talk about)' }
              ]
            },
            {
              blanks: [
                { before: 'I', ans: ["'m going to ask", 'am going to ask'], after: 'my brother', wide: true },
                { before: '', ans: 'to lend', after: 'me his car tomorrow. (ask / lend)' }
              ]
            },
            {
              blanks: [
                { before: 'She', ans: ["'s going to use", 'is going to use'], after: 'my laptop', wide: true },
                { before: '', ans: 'to write', after: 'an email to the university. (use / write)' }
              ]
            },
            {
              blanks: [
                { before: 'We', ans: ["'re going to make", 'are going to make'], after: 'some sandwiches', wide: true },
                { before: '', ans: 'to take', after: 'with us to the beach. (make / take)' }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 11.3 ====================
    {
      code: '11.3',
      title: 'Vocabulary development',
      pages: '78',
      desc: 'Vocabulary development (making adjectives stronger) & Unit 11 vocabulary review',
      ican: [
        'make adjectives stronger using strong adjectives and very/really.',
        'review community collocations and technology vocabulary.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Kuchli sifatlar',
          category: 'Vocabulary · making adjectives stronger',
          title: '1. Write the strong adjectives in the correct place.',
          hint: 'Har bir kuchli sifatni o‘z ma’nosiga mos guruhga joylashtiring.',
          buckets: ['1. very nice', '2. very good', '3. very bad', '4. very cold'],
          words: [
            { word: 'beautiful', bucket: 0, example: true },
            { word: 'awful', bucket: 2 },
            { word: 'brilliant', bucket: 1 },
            { word: 'excellent', bucket: 1 },
            { word: 'fantastic', bucket: 1 },
            { word: 'freezing', bucket: 3 },
            { word: 'lovely', bucket: 0 },
            { word: 'terrible', bucket: 2 },
            { word: 'wonderful', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Oyga qo‘nish matni',
          category: 'Vocabulary · making adjectives stronger',
          title: '2. Replace the normal adjectives in (brackets) with a strong adjective from the box.',
          hint: 'Qavs ichidagi oddiy sifatlar o‘rniga mos kuchli sifatni tortib qo‘ying.',
          bank: [
            { text: 'tiny', example: true },
            'crucial', 'delighted', 'great', 'huge'
          ],
          items: [
            { before: 'On 21st July 1969, over 500 million people watched American astronauts land on the moon. The two men who left their spaceship to walk on the moon looked (very small) =', example: 'tiny', after: ',' },
            { before: 'but this was a (very big) =', ans: 'huge', after: 'event in the history of space travel.' },
            { before: 'Everyone at NASA was (very happy) =', ans: 'delighted', after: '.' },
            { before: "The moon landing wasn't just a (very good) =", ans: 'great', after: 'result for the astronauts,' },
            { before: 'but for all of the people who worked at NASA and who were (very important) =', ans: 'crucial', after: 'to the success of the moon landing.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'very yoki really',
          category: 'Vocabulary · very and really',
          title: "3. Rewrite the sentences with very. If very isn't possible, use really.",
          hint: 'Oddiy sifatlar bilan very, kuchli sifatlar bilan (brilliant, terrible, huge) faqat really ishlatiladi.',
          items: [
            { prompt: 'Janine is a nice person.', example: 'Janine is a very nice person.', full: true },
            { prompt: 'His exam results were brilliant.', example: 'His exam results were really brilliant.', full: true },
            { prompt: 'Our neighbours are unfriendly.', ans: 'Our neighbours are very unfriendly.', full: true },
            { prompt: 'Your dog is noisy.', ans: 'Your dog is very noisy.', full: true },
            { prompt: 'The singer was terrible.', ans: 'The singer was really terrible.', full: true },
            { prompt: "We made a huge cake for John's birthday.", ans: "We made a really huge cake for John's birthday.", full: true },
            { prompt: "The letter wasn't important.", ans: ["The letter wasn't very important.", 'The letter was not very important.'], full: true }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Fe’l + ot takrorlash',
          category: 'Vocabulary review · verb + noun collocations',
          title: '4. Complete the verb + noun collocations with verbs from the box.',
          hint: 'Qutidagi fe’llardan mosini har bir ibora boshiga yozing (teach ikki marta ishlatiladi).',
          tip: 'Box: help · improve · look after · make · organize · plant · repair · teach (x2) · visit',
          items: [
            { before: '', example: 'help', after: 'someone with something, e.g. their homework' },
            { before: '', ans: 'improve', after: 'somewhere, e.g. your area or your workplace' },
            { before: '', ans: 'look after', after: 'someone or something, e.g. a pet or a child' },
            { before: '', ans: 'make', after: 'something for someone, e.g. a cake' },
            { before: '', ans: 'organize', after: 'something, e.g. an event' },
            { before: '', ans: 'plant', after: 'something, e.g. a tree' },
            { before: '', ans: 'repair', after: 'something, e.g. a bike, broken furniture' },
            { before: '', ans: 'teach', after: 'someone something, e.g. a language' },
            { before: '', ans: 'teach', after: 'someone to do something, e.g. to drive' },
            { before: '', ans: 'visit', after: 'someone, e.g. a neighbour, someone in hospital' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Texnologiya takrorlash',
          category: 'Vocabulary review · technology',
          title: '5. Complete the sentences with words from the box.',
          hint: 'Texnologiya so‘zlarini mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'A GPS', example: true },
            'A tablet', 'A text', 'An app', 'a smartphone', 'websites'
          ],
          items: [
            { before: '', example: 'A GPS', after: 'helps you to find a place and not get lost.' },
            { before: 'You can make phone calls and go online with', ans: 'a smartphone', after: '.' },
            { before: '', ans: 'An app', after: 'is a small programme you can download on to a smartphone or a computer.' },
            { before: 'There are millions of', ans: 'websites', after: 'on the internet where you can find information out about almost anything.' },
            { before: '', ans: 'A text', after: 'is a message that you write and send from one mobile phone to another.' },
            { before: '', ans: 'A tablet', after: 'is a small mobile computer.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Email belgilari',
          category: 'Vocabulary review · symbols',
          title: '6. Write the words next to the symbols.',
          hint: 'Har bir belgining inglizcha nomini qutidan tortib qo‘ying.',
          bank: [
            { text: 'at', example: true },
            'dash', 'dot', 'forward slash', 'underscore'
          ],
          items: [
            { before: '@ =', example: 'at', after: '' },
            { before: '_ =', ans: 'underscore', after: '' },
            { before: '/ =', ans: 'forward slash', after: '' },
            { before: '. =', ans: 'dot', after: '' },
            { before: '- =', ans: 'dash', after: '' }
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
      ican: [
        'make adjectives stronger.',
        'offer to do something.',
        'write a formal/informal notice.'
      ],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Yordam taklif qilish',
          category: 'Speaking · offering to do something',
          title: '1. Put the words in the right order to make offers.',
          hint: 'So‘zlarni ketma-ket bosib yordam taklif qilish gaplarini tuzing.',
          items: [
            { words: ['I', 'a', 'text', 'send', 'Shall', 'him'], example: 'Shall I send him a text?' },
            { words: ['I', 'a', 'lift', 'you', 'Why', "don't", 'give'], ans: "Why don't I give you a lift?" },
            { words: ['help', 'you', "I'll", 'for', 'to', 'look', 'them'], ans: "I'll help you to look for them." },
            { words: ['help', 'Let', 'you', 'me', 'it', 'with'], ans: 'Let me help you with it.' },
            { words: ['like', 'me', 'to', 'show', 'you', 'Would', 'you'], ans: 'Would you like me to show you?' },
            { words: ['Shall', 'phone', 'for', 'I', 'a', 'pizza'], ans: 'Shall I phone for a pizza?' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Vaziyat va taklif',
          category: 'Speaking · offering to do something',
          title: '2. Match these situations (1-6) to the offers from exercise 1 (a-f).',
          hint: 'Har bir muammoli vaziyatga eng mos yordam taklifini bog‘lang.',
          left: [
            { n: 1, text: 'I forgot to tell Patric about the meeting.', example: true },
            { n: 2, text: "I can't find the key to the games cupboard." },
            { n: 3, text: 'I need to get to the youth club before seven.' },
            { n: 4, text: "I don't know how to use this printer." },
            { n: 5, text: "I'm too tired to cook tonight." },
            { n: 6, text: 'This box of sports equipment is very heavy.' }
          ],
          right: [
            { l: 'a', text: 'Shall I phone for a pizza?' },
            { l: 'b', text: 'Shall I send him a text?', example: true },
            { l: 'c', text: 'Would you like me to show you?' },
            { l: 'd', text: "I'll help you to look for it." },
            { l: 'e', text: 'Let me help you with it.' },
            { l: 'f', text: "Why don't I give you a lift?" }
          ],
          key: { 1: 'b', 2: 'd', 3: 'f', 4: 'c', 5: 'a', 6: 'e' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Sayohat suhbati',
          category: 'Speaking · offering to do something',
          title: '3a. Complete the conversation about the youth club trip with the offers from the list.',
          hint: 'Tepadagi taklif iboralarini suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: 'Shall I write that down?', example: true },
            "I'll email the design to you when it's ready.",
            'Let me help you.',
            'Shall I make a drink?',
            "Why don't I do that?",
            'Would you like me to print the posters?'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'This is the list of the things for the youth club trip to the coast.' },
            { speaker: 'B', side: 'b', text: "OK, this looks fine, but we'll need some sports equipment, too, so we can play football and volleyball on the beach. {{ex:Shall I write that down?}}" },
            { speaker: 'A', side: 'a', text: "Good idea. Use my pen. Right, let's go through the list. First, we'll need to organize a bus to take everyone there." },
            { speaker: 'C', side: 'b', text: "{{2}} I've got more time than you and I can phone the bus company this afternoon." },
            { speaker: 'A', side: 'a', text: "Perfect. Now what about a poster to tell everyone about the trip? I can write the text, but I'm not very good at art." },
            { speaker: 'C', side: 'b', text: '{{3}} We can design the poster together on my new tablet.' },
            { speaker: 'A', side: 'a', text: 'Thanks, Carlos.' },
            { speaker: 'B', side: 'b', text: '{{4}} I can use the printer at the university.' },
            { speaker: 'A', side: 'a', text: "OK. {{5}} Now, what's next?" },
            { speaker: 'C', side: 'b', text: "It looks like it's going to be a long evening. {{6}}" },
            { speaker: 'B', side: 'b', text: "Oh, I'd love a coffee." }
          ],
          key: {
            2: "Why don't I do that?",
            3: 'Let me help you.',
            4: 'Would you like me to print the posters?',
            5: "I'll email the design to you when it's ready.",
            6: 'Shall I make a drink?'
          }
        },
        {
          type: 'word_classify',
          shortTitle: 'Rasmiy / Norasmiy e’lon',
          category: 'Writing · a notice',
          title: '4a. Read the lines from two notices. Which are formal (F) and which informal (I)?',
          hint: 'E’lon jumlalarini norasmiy (I) va rasmiy (F) uslublarga ajrating.',
          buckets: ['Informal (I)', 'Formal (F)'],
          words: [
            { word: 'Come to Room 5 on Friday at 1 p.m.!', bucket: 0, example: true },
            { word: 'Would you like to live close to the university with a friendly group of people?', bucket: 1 },
            { word: 'Join the office chess club.', bucket: 0 },
            { word: 'We are looking for a fourth person to share a student house.', bucket: 1 },
            { word: 'If you are interested, call Naomi Brandon on 08952 727445.', bucket: 1 },
            { word: 'Want to do something different at lunchtimes and make new friends?', bucket: 0 },
            { word: 'Wanted: chess players', bucket: 0 },
            { word: 'Do you need a cheap room to rent for next year?', bucket: 1 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'E’lonlarni tartiblash',
          category: 'Writing · a notice',
          title: '4b. Put the lines of Notice 1 (chess club: 1-4) and Notice 2 (student house: 5-8) in a suitable order.',
          hint: 'Ikkala e’lonning satrlarini mantiqiy tartibda (1-4 shaxmat klubi, 5-8 talabalar uyi) bog‘lang.',
          left: [
            { n: 1, text: 'Notice 1 (Chess club) – Line 1 (Title)', example: true },
            { n: 2, text: 'Notice 1 (Chess club) – Line 2 (Question)' },
            { n: 3, text: 'Notice 1 (Chess club) – Line 3 (Action)' },
            { n: 4, text: 'Notice 1 (Chess club) – Line 4 (Time & Place)' },
            { n: 5, text: 'Notice 2 (Student house) – Line 1 (Opening question)' },
            { n: 6, text: 'Notice 2 (Student house) – Line 2 (Second question)' },
            { n: 7, text: 'Notice 2 (Student house) – Line 3 (Details)' },
            { n: 8, text: 'Notice 2 (Student house) – Line 4 (Contact)' }
          ],
          right: [
            { l: 'a', text: 'Come to Room 5 on Friday at 1 p.m.!' },
            { l: 'b', text: 'Would you like to live close to the university with a friendly group of people?' },
            { l: 'c', text: 'Join the office chess club.' },
            { l: 'd', text: 'We are looking for a fourth person to share a student house.' },
            { l: 'e', text: 'If you are interested, call Naomi Brandon on 08952 727445.' },
            { l: 'f', text: 'Want to do something different at lunchtimes and make new friends?' },
            { l: 'g', text: 'Wanted: chess players', example: true },
            { l: 'h', text: 'Do you need a cheap room to rent for next year?' }
          ],
          key: { 1: 'g', 2: 'f', 3: 'c', 4: 'a', 5: 'h', 6: 'b', 7: 'd', 8: 'e' }
        }
      ]
    }
  ]
};
