window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 12,
  title: 'Culture and the arts',
  subtitle: 'Culture & film vocabulary, present perfect simple, present perfect vs past simple, past participles, on the phone, writing a review & Review: Units 11 & 12',
  lessons: [
    // ==================== 12.1 ====================
    {
      code: '12.1',
      title: 'Film and entertainment',
      pages: '80-81',
      desc: 'Vocabulary (verb and noun phrases) & Grammar (present perfect simple: have/has + past participle)',
      ican: ['talk about arts, culture and entertainment activities.', 'use the present perfect simple to talk about life experiences.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Madaniyat iboralari',
          category: 'Vocabulary · verb and noun phrases',
          title: '1. Match each verb (1-6) with the correct cultural activity (a-f).',
          hint: 'Chapdagi fe’lni o‘ngdagi madaniy tadbir yoki san’at iborasi bilan bog‘lang.',
          left: [
            { n: 1, text: 'visit', example: true },
            { n: 2, text: 'see' },
            { n: 3, text: 'play' },
            { n: 4, text: 'read' },
            { n: 5, text: 'go to' },
            { n: 6, text: 'watch' }
          ],
          right: [
            { l: 'a', text: 'a famous novel by a classic author' },
            { l: 'b', text: 'a musical in the theatre' },
            { l: 'c', text: 'an art gallery in the city centre', example: true },
            { l: 'd', text: 'a ballet performance on stage' },
            { l: 'e', text: 'a musical instrument like the piano' },
            { l: 'f', text: 'a photography exhibition' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'e', 4: 'a', 5: 'f', 6: 'd' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Present Perfect shakli',
          category: 'Grammar · present perfect simple',
          title: '2. Complete the sentences with the present perfect simple form of the verbs in (brackets).',
          hint: 'have / has (+ not) + fe’lning 3-shaklini (Past Participle) yozing.',
          items: [
            { prompt: '(visit)', before: 'I', example: 'have visited', after: 'the Louvre Museum in Paris twice.' },
            { prompt: '(see)', before: 'She', ans: ["has seen", "'s seen"], after: 'that classic film three times.' },
            { prompt: '(never / play)', before: 'We', ans: ["have never played", "'ve never played"], after: 'a musical instrument in public.' },
            { prompt: '(write)', before: 'My cousin', ans: ["has written", "'s written"], after: 'two short plays for the student theatre.' },
            { prompt: '(not / read)', before: 'They', ans: ["have not read", "haven't read"], after: 'any books by Charles Dickens yet.' },
            { prompt: '(win)', before: 'That director', ans: ["has won", "'s won"], after: 'four international film awards.' },
            { prompt: '(be)', before: 'Have you ever', ans: 'been', after: 'to a live classical concert?' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'have / has / ever / never',
          category: 'Grammar · present perfect simple forms',
          title: '3. Circle the correct word to complete each present perfect sentence.',
          hint: 'Ega birlik/ko‘pligiga (has/have) va savol/inkor so‘zlariga (ever/never) diqqat qiling.',
          items: [
            { before: 'Have you', options: ['ever', 'never'], after: 'acted in a school play?', ans: 'ever', example: true },
            { before: 'My brother', options: ['have', 'has'], after: 'painted a huge mural in his studio.', ans: 'has' },
            { before: 'I have', options: ['ever', 'never'], after: 'been to an opera, but I would love to go.', ans: 'never' },
            { before: 'We', options: ["haven't", "hasn't"], after: 'seen the new sculpture exhibition yet.', ans: "haven't" },
            { before: 'Has Elena ever', options: ['went', 'been'], after: 'to the Edinburgh Festival?', ans: 'been' },
            { before: 'They', options: ['have', 'has'], after: 'downloaded the entire concert album.', ans: 'have' },
            { before: 'She has never', options: ['met', 'meet'], after: 'a famous film actor.', ans: 'met' }
          ]
        }
      ]
    },

    // ==================== 12.2 ====================
    {
      code: '12.2',
      title: 'Have you ever seen...?',
      pages: '82-83',
      desc: 'Vocabulary (films) & Grammar (present perfect vs past simple)',
      ican: ['describe film genres and parts of a film.', 'choose accurately between the present perfect and the past simple.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Kino lug‘ati',
          category: 'Vocabulary · films',
          title: '1. Complete the sentences with the film words from the box.',
          hint: 'Tepadagi kino janrlari va so‘zlarini mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'comedy', example: true },
            'thriller', 'animation', 'documentary', 'director', 'soundtrack', 'plot', 'actor'
          ],
          items: [
            { before: 'We laughed from start to finish because the', example: 'comedy', after: 'was so funny.' },
            { before: 'That', ans: 'thriller', after: 'was so exciting and tense that I could not look away.' },
            { before: 'My younger sister loves colourful', ans: 'animation', after: 'films about talking animals.' },
            { before: 'Last night we watched a fascinating', ans: 'documentary', after: 'about deep-sea wildlife.' },
            { before: 'The', ans: 'soundtrack', after: 'uses orchestral music that makes every scene emotional.' },
            { before: 'The', ans: 'plot', after: 'was quite complicated, with a surprising twist at the end.' },
            { before: 'The', ans: 'director', after: 'spent three years filming in Iceland and Scotland.' },
            { before: 'The lead', ans: 'actor', after: 'gave an unforgettable performance in the main role.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Present Perfect / Past Simple',
          category: 'Grammar · present perfect vs past simple',
          title: '2. Circle the correct verb tense (present perfect or past simple).',
          hint: 'Aniq o‘tgan vaqt (yesterday, last year, in 2019) bilan Past Simple, umumiy hayotiy tajriba bilan Present Perfect ishlating.',
          items: [
            { before: 'I', options: ['have seen', 'saw'], after: 'that film at the cinema last Friday.', ans: 'saw', example: true },
            { before: '', options: ['Have you ever visited', 'Did you ever visit'], after: 'a film studio?', ans: 'Have you ever visited' },
            { before: 'Yes, I', options: ['have gone', 'went'], after: 'to Universal Studios in 2022.', ans: 'went' },
            { before: 'My parents', options: ['have never watched', 'never watched'], after: 'a horror movie in their lives.', ans: 'have never watched' },
            { before: 'When', options: ['have you read', 'did you read'], after: 'that book?', ans: 'did you read' },
            { before: 'She', options: ['has won', 'won'], after: 'her first acting prize five years ago.', ans: 'won' },
            { before: 'We', options: ['have been', 'were'], after: 'to three great concerts so far this year.', ans: 'have been' },
            { before: 'Did you enjoy the play? Yes, the ending', options: ['has been', 'was'], after: 'brilliant.', ans: 'was' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Kino haqida suhbat',
          category: 'Grammar · present perfect & past simple in dialogue',
          title: '3. Complete the conversation with the present perfect or past simple form of the verbs in (brackets).',
          hint: 'Umumiy tajriba savollari uchun Present Perfect, aniq vaqt va tafsilotlar uchun Past Simple yozing.',
          lines: [
            { speaker: 'Hana', side: 'a', text: '{{ex:Have you ever seen}} (you / ever / see) a silent film with live piano music?' },
            { speaker: 'Marco', side: 'b', text: 'Yes, I have! I {{1}} (go) to a special screening in Rome two years ago.' },
            { speaker: 'Hana', side: 'a', text: 'Really? Which film {{2}} (you / watch)?' },
            { speaker: 'Marco', side: 'b', text: 'We {{3}} (watch) a Charlie Chaplin comedy. Everyone in the cinema {{4}} (laugh) so loudly!' },
            { speaker: 'Hana', side: 'a', text: 'That sounds wonderful. I {{5}} (never / be) to a live screening like that.' },
            { speaker: 'Marco', side: 'b', text: 'Well, the local arts centre {{6}} (announce) a classic film night for next month. {{7}} (you / hear) about it?' }
          ],
          key: {
            1: 'went',
            2: 'did you watch',
            3: 'watched',
            4: 'laughed',
            5: ["have never been", "'ve never been"],
            6: ["has announced", "'s announced"],
            7: 'Have you heard'
          }
        }
      ]
    },

    // ==================== 12.3 ====================
    {
      code: '12.3',
      title: 'Vocabulary development',
      pages: '84',
      desc: 'Vocabulary development (irregular past participles) & vocabulary review',
      ican: ['use irregular past participles accurately.', 'distinguish past simple forms from past participles.'],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Past Participle (V3)',
          category: 'Vocabulary · irregular past participles',
          title: '1. Write the past participle (3rd form) of each irregular verb.',
          hint: 'Har bir noto‘g‘ri fe’lning 3-shaklini (Past Participle) yozing.',
          items: [
            { before: 'see ->', example: 'seen' },
            { before: 'write ->', ans: 'written' },
            { before: 'eat ->', ans: 'eaten' },
            { before: 'take ->', ans: 'taken' },
            { before: 'speak ->', ans: 'spoken' },
            { before: 'sing ->', ans: 'sung' },
            { before: 'make ->', ans: 'made' },
            { before: 'win ->', ans: 'won' },
            { before: 'give ->', ans: 'given' },
            { before: 'know ->', ans: 'known' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'V2 va V3 taqqoslash',
          category: 'Vocabulary · past simple vs past participle patterns',
          title: '2. Sort the irregular verbs into: Same V2 & V3 (e.g. bought / bought) or Different V2 & V3 (e.g. wrote / written).',
          hint: '2-shakli va 3-shakli bir xil fe’llarni birinchi qutiga, har xil fe’llarni ikkinchi qutiga joylashtiring.',
          buckets: ['Same V2 & V3 (bir xil)', 'Different V2 & V3 (har xil)'],
          words: [
            { word: 'buy (bought / bought)', bucket: 0, example: true },
            { word: 'write (wrote / written)', bucket: 1, example: true },
            { word: 'make', bucket: 0 },
            { word: 'see', bucket: 1 },
            { word: 'win', bucket: 0 },
            { word: 'speak', bucket: 1 },
            { word: 'meet', bucket: 0 },
            { word: 'take', bucket: 1 },
            { word: 'find', bucket: 0 },
            { word: 'eat', bucket: 1 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri fe’l shakli',
          category: 'Grammar · past participle accuracy',
          title: '3. Cross out the ONE incorrect verb form in each sentence.',
          hint: 'Gapning zamoniga to‘g‘ri kelmaydigan bitta fe’l shaklini ustiga bosib chizib tashlang.',
          items: [
            { before: 'Have you ever', pair: ['saw', 'seen', 'watched'], after: 'a live orchestra?', wrongIdx: 0, example: true },
            { before: 'She has', pair: ['written', 'wrote', 'published'], after: 'three bestselling novels.', wrongIdx: 1 },
            { before: 'We have never', pair: ['eaten', 'tried', 'ate'], after: 'Japanese ramen.', wrongIdx: 2 },
            { before: 'He has', pair: ['spoke', 'spoken', 'talked'], after: 'to the festival director.', wrongIdx: 0 },
            { before: 'They have', pair: ['taken', 'took', 'shared'], after: 'hundreds of photos at the gallery.', wrongIdx: 1 },
            { before: 'The singer has', pair: ['sung', 'performed', 'sang'], after: 'on Broadway twice.', wrongIdx: 2 },
            { before: 'I have', pair: ['knew', 'known', 'met'], after: 'the playwright for ten years.', wrongIdx: 0 }
          ]
        }
      ]
    },

    // ==================== 12.4 ====================
    {
      code: '12.4',
      title: 'Speaking and writing',
      pages: '85',
      desc: 'Speaking (on the phone) & Writing (a review)',
      ican: ['make phone calls, ask to speak to someone and leave messages.', 'write a clear, engaging review of a film or show.'],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Telefon iboralari',
          category: 'Speaking · on the phone',
          title: '1. Put the words in order to make common telephone expressions.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtirib, telefonda so‘zlashuv iboralarini tuzing.',
          items: [
            { words: ['speak', 'Could', 'to', 'I', 'David,', 'please?'], example: 'Could I speak to David, please?' },
            { words: ['a', 'Hold', 'please.', 'moment,', 'on'], ans: 'Hold on a moment, please.' },
            { words: ['a', 'take', 'Can', 'message?', 'I'], ans: 'Can I take a message?' },
            { words: ['back', 'call', 'I', 'will', 'later.', 'you'], ans: 'I will call you back later.' },
            { words: ['is', 'Who', 'please?', 'calling,'], ans: 'Who is calling, please?' },
            { words: ['Sorry,', 'not', 'at', 'he', 'is', 'here', 'the', 'moment.'], ans: 'Sorry, he is not here at the moment.' },
            { words: ['leave', 'Could', 'a', 'I', 'message?'], ans: 'Could I leave a message?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Telefon qo‘ng‘irog‘i',
          category: 'Speaking · phone conversation',
          title: '2. Complete the telephone call with the phrases from the box.',
          hint: 'Tepadagi telefon suhbati iboralarini mos bo‘sh joylarga joylashtiring.',
          bank: [
            { text: 'Could I speak to', example: true },
            'Who is calling',
            'Hold on a moment',
            'not at her desk',
            'take a message',
            'ask her to call',
            'my number is',
            'pass the message on'
          ],
          lines: [
            { speaker: 'Receptionist', side: 'b', text: 'Good afternoon, City Theatre box office. How can I help?' },
            { speaker: 'Caller', side: 'a', text: 'Hello. {{ex:Could I speak to}} Claire Bennett, please?' },
            { speaker: 'Receptionist', side: 'b', text: '{{1}}, please?' },
            { speaker: 'Caller', side: 'a', text: 'This is Karim Alimov from the Arts Review magazine.' },
            { speaker: 'Receptionist', side: 'b', text: '{{2}}, please. I will check if she is available. ... I am sorry, she is {{3}} right now. Can I {{4}}?' },
            { speaker: 'Caller', side: 'a', text: 'Yes, please. Could you {{5}} me back about the interview on Friday?' },
            { speaker: 'Receptionist', side: 'b', text: 'Certainly. Does she have your phone number?' },
            { speaker: 'Caller', side: 'a', text: 'Just in case, {{6}} 07700 900412.' },
            { speaker: 'Receptionist', side: 'b', text: 'Thank you, Mr Alimov. I will {{7}} as soon as she returns.' }
          ],
          key: {
            1: 'Who is calling',
            2: 'Hold on a moment',
            3: 'not at her desk',
            4: 'take a message',
            5: 'ask her to call',
            6: 'my number is',
            7: 'pass the message on'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kino taqrizi',
          category: 'Writing · writing a review',
          title: '3. Complete the film review with the words and phrases from the box.',
          hint: 'Tepadagi taqriz so‘zlarini matndagi mos bo‘sh joylarga tortib qo‘ying.',
          bank: [
            { text: 'directed by', example: true },
            'set in', 'stars', 'story', 'scenes', 'ending', 'recommend'
          ],
          items: [
            { before: 'The Secret Life of Music is a warm drama', example: 'directed by', after: 'Clara Novak.' },
            { before: 'The film is', ans: 'set in', after: 'Vienna during the winter of 1925.' },
            { before: 'It', ans: 'stars', after: 'Daniel Brooks as a young violinist searching for a lost symphony.' },
            { before: 'The', ans: 'story', after: 'follows his journey across three countries to uncover the composer’s diary.' },
            { before: 'My favourite', ans: 'scenes', after: 'are the live concert performances filmed in historic halls.' },
            { before: 'The', ans: 'ending', after: 'is both surprising and deeply moving, so bring tissues!' },
            { before: 'I strongly', ans: 'recommend', after: 'this film to anyone who loves history and classical music.' }
          ]
        }
      ]
    },

    // ==================== 12.5 ====================
    {
      code: '12.5',
      title: 'Review & Reading',
      pages: '86-87',
      desc: 'Reading (Les Misérables) & Review: Units 11 & 12',
      ican: ['read a cultural article about Les Misérables for detail.', 'review grammar and vocabulary from Units 11 and 12.'],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Les Misérables matni',
          category: 'Reading · Les Misérables',
          title: '1. Read the article about Les Misérables and decide if the sentences are True or False.',
          hint: 'Matnni o‘qing (muhim faktlarni marker bilan belgilashingiz mumkin) va har bir gap uchun True yoki False ni tanlang.',
          passageTitle: 'Les Misérables: From Novel to Global Stage',
          passage: [
            'Few works of art have travelled across as many formats and generations as Les Misérables. French author Victor Hugo first published the famous historical novel in 1862. Set in early nineteenth-century France, the book tells the powerful story of Jean Valjean, a poor man who goes to prison for stealing a loaf of bread and later tries to build an honest life while helping others.',
            'More than a century later, French songwriters Claude-Michel Schönberg and Alain Boublil turned the novel into a stage musical. It first opened in Paris in 1980, and an English-language version opened in London’s West End in October 1985. Although some early critics were unsure about the show, audiences loved its emotional songs and dramatic staging.',
            'Since 1985, Les Misérables has become the longest-running musical in the West End. Over 130 million people in more than 50 countries have seen the production, and it has been translated into over twenty languages. In 2012, an acclaimed film version starring Hugh Jackman and Anne Hathaway brought the story to millions of new cinema viewers around the world.'
          ],
          items: [
            { q: 'Victor Hugo published the novel Les Misérables in 1862.', options: ['True', 'False'], ans: 'True', example: true },
            { q: 'Jean Valjean originally went to prison for stealing gold.', options: ['True', 'False'], ans: 'False' },
            { q: 'The stage musical first opened in Paris in 1980.', options: ['True', 'False'], ans: 'True' },
            { q: 'The English version opened in London’s West End in 1985.', options: ['True', 'False'], ans: 'True' },
            { q: 'All early theatre critics praised the London production immediately.', options: ['True', 'False'], ans: 'False' },
            { q: 'More than 130 million people worldwide have seen the musical.', options: ['True', 'False'], ans: 'True' },
            { q: 'A famous film adaptation of the musical came out in 2012.', options: ['True', 'False'], ans: 'True' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: '11-12 bo‘lim grammatikasi',
          category: 'Grammar · Review Units 11 & 12',
          title: '2. Review Units 11 & 12: Circle the correct option in each sentence.',
          hint: '11 va 12-bo‘limlardagi going to, maqsad infinitivi (to + verb), Present Perfect va Past Simple qoidalarini tekshiring.',
          items: [
            { stem: 'Next summer, we ___ volunteer at an international music festival.', options: ['are going to', 'have gone to', 'went to'], ans: 'a', example: true },
            { stem: 'I bought a new tablet ___ read e-books on the train.', options: ['for', 'to', 'because'], ans: 'b' },
            { stem: '___ you ever been to a live jazz concert?', options: ['Did', 'Are', 'Have'], ans: 'c' },
            { stem: 'She ___ her first photography exhibition last November.', options: ['has visited', 'visited', 'is going to visit'], ans: 'b' },
            { stem: 'They have never ___ a musical before.', options: ['saw', 'see', 'seen'], ans: 'c' },
            { stem: 'What ___ do after you finish this English course?', options: ['are you going to', 'have you', 'did you'], ans: 'a' },
            { stem: 'He called the cinema ___ book three front-row seats.', options: ['for', 'to', 'buying'], ans: 'b' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: '11-12 bo‘lim lug‘ati',
          category: 'Vocabulary · Review Units 11 & 12',
          title: '3. Review Units 11 & 12: Choose the best answer.',
          hint: '11 va 12-bo‘lim so‘zlari va muloqot iboralaridan eng to‘g‘risini tanlang.',
          items: [
            { q: 'Which modifier goes correctly with the extreme adjective "enormous"?', options: ['very', 'absolutely', 'extremely'], ans: 'absolutely' },
            { q: 'Which verb collocates naturally with "money for charity"?', options: ['raise', 'attend', 'stream'], ans: 'raise' },
            { q: 'What do you say on the phone when you want the caller to wait briefly?', options: ['Hold on a moment, please.', 'Shall I open it?', 'What do you recommend?'], ans: 'Hold on a moment, please.' },
            { q: 'What is the past participle of the verb "speak"?', options: ['spoke', 'speaked', 'spoken'], ans: 'spoken' },
            { q: 'Which phrase is used to offer help politely?', options: ['Would you like me to carry that?', 'Who is calling, please?', 'It is set in Paris.'], ans: 'Would you like me to carry that?' },
            { q: 'Which word describes the music composed for a film?', options: ['plot', 'soundtrack', 'touchscreen'], ans: 'soundtrack' }
          ]
        }
      ]
    }
  ]
};
