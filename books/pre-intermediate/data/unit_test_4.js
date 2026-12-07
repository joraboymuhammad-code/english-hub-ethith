// Oxford Navigate Pre-Intermediate (B1) — Unit Test 4A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 4,
  title: 'Changes and challenges',
  lessons: [
    {
      code: 'UT4',
      title: 'Unit Test 4: Changes and challenges',
      desc: 'Connected speech rule, life stages & events, future forms (be going to / present continuous), making arrangements, verb + to / -ing, internet activities & reading (Listening excluded).',
      exercises: [
        {
          type: 'quick_choice',
          category: 'Pronunciation',
          shortTitle: '1. Connected speech rule',
          title: '1. Answer the question about connected speech.',
          hint: 'Choose True or False (listening tasks 1.2, 1.3 and 2 are excluded).',
          items: [
            {
              q: 'When a word ends with a vowel sound and the next word begins with a consonant, we sometimes add a /w/ or /j/ sound to link the words. True or false?',
              options: ['True', 'False'],
              ans: 'False'
            }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '3. Life stages (Marta)',
          title: "3. Complete the text about Marta with phrases in the box. There are three extra phrases that you don't need.",
          hint: 'Drag or click the correct life-event phrase into each gap.',
          bank: [
            'passed her exams',
            'got married',
            'started her own business',
            'moved house',
            'spent some time abroad',
            'had a baby',
            'lived with her partner',
            'changed career'
          ],
          items: [
            { before: 'Marta studied economics at university in her hometown in Poland, and when she left in 2008, she', after: '.', ans: 'spent some time abroad' },
            { before: 'She returned to Poland in 2009, and', after: 'in the capital city, Warsaw.', ans: 'started her own business' },
            { before: 'Not long after that, she met a wonderful man called Wojtek and they soon became a couple. Marta', after: 'for a few years', ans: 'lived with her partner' },
            { before: 'and they', after: 'in 2012.', ans: 'got married' },
            { before: 'A year later, they', after: ', a little girl called Kasia.', ans: 'had a baby' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Writing',
          shortTitle: '4. Diary entry cloze',
          title: '4. Complete the diary entry. Use one word in each space.',
          hint: 'Type ONE word in each gap to complete the diary entry.',
          items: [
            { before: "I can't wait for Saturday! I'm travelling to Budapest to catch up with my friend Reka. She's Hungarian, and we met many years", after: 'while we were both working for a large software company in Australia.', ans: 'ago' },
            { before: "I haven't seen her for about fifteen years. We", after: 'communicating again on Facebook', ans: ['started', 'began'] },
            { before: '', after: 'month, and I learnt that she only lives an hour away from Debrecen – the town where I live now.', ans: ['last', 'this'] },
            { before: "That's why I love", after: 'internet!', ans: 'the' },
            { before: "We're having lunch together at one o'clock, and then in the", after: ", we're going to a concert.", ans: ['afternoon', 'evening'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Future forms',
          title: '5. Complete the sentences using the correct form of the verb in brackets. Use be going to or the present continuous.',
          hint: 'Write the verb in the present continuous (for fixed arrangements) or be going to (for plans/intentions).',
          items: [
            { before: 'I', after: "my boss at three o'clock to discuss plans for next year. (meet)", wide: true, ans: ['am meeting', "'m meeting"] },
            { before: 'Vlad', after: 'his dentist later today. (see)', wide: true, ans: ['is seeing', "'s seeing"] },
            { before: '', after: 'a tweet about the concert to everyone later? (you send)', wide: true, ans: 'Are you going to send' },
            { before: 'We', after: 'pizza and salad for dinner tonight. (have)', wide: true, ans: ['are having', "'re having"] },
            { before: 'I', after: 'that new film about China at the weekend. (download)', wide: true, ans: ['am going to download', "'m going to download"] },
            { before: 'We', after: 'our new barbecue at our party tomorrow. (use)', wide: true, ans: ['are using', "'re using"] },
            { before: 'Kazumi', after: 'at the end of June. (get married)', wide: true, ans: ['is getting married', "'s getting married"] },
            { before: 'Everyone', after: "football after work. Why don't you join us? (play)", wide: true, ans: ['is going to play', "'s going to play"] },
            { before: 'Stefan', after: 'some new furniture for his apartment when he moves in. (buy)', wide: true, ans: ['is going to buy', "'s going to buy"] },
            { before: 'Jacek and Anya', after: 'drinking coffee. (give up)', wide: true, ans: 'are going to give up' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '6. Sentence endings',
          title: "6. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each sentence beginning on the left to the correct ending on the right.',
          left: [
            { n: 1, text: 'I thought I would be late for my interview, ...' },
            { n: 2, text: 'I get really annoyed sometimes ...' },
            { n: 3, text: 'I was wondering where you got your tablet ...' },
            { n: 4, text: 'My friends love sending texts, ...' },
            { n: 5, text: 'I got a very good grade for my essay, ...' }
          ],
          right: [
            { l: 'a', text: "so I'm in a good mood today." },
            { l: 'b', text: 'because I decided to get the train.' },
            { l: 'c', text: "because I'm thinking of buying a new one." },
            { l: 'd', text: 'but luckily I got there just in time.' },
            { l: 'e', text: 'so I get lots of them every day.' },
            { l: 'f', text: "when my colleagues don't do their work properly." }
          ],
          key: { 1: 'd', 2: 'f', 3: 'c', 4: 'e', 5: 'a' }
        },
        {
          type: 'word_order',
          category: 'Speaking',
          shortTitle: '7. Making arrangements',
          title: '7. Read the dialogue between two friends. Put the words in italics in the correct order to complete the dialogue.',
          hint: 'Context — Igor: "Hi, Eva! How are things?" Eva: "I\'m fine." | 1. Igor: "___ tomorrow?" | Eva: "Tomorrow? No ... Why?" | 2. Igor: "Well, a few of us are going ice skating. ___ us?" | Eva: "That\'d be awesome! I used to go ice skating all the time when I lived in Sweden!" | 3. Igor: "So, let\'s decide when we should meet you. ___?" | Eva: "Yes, that\'s fine." | 4. Igor: "___ at the ice rink at 11?" | 5. Eva: "___ at the station instead? I\'m not sure where the ice rink is." | Igor: "Of course!"',
          items: [
            { words: ['you', 'doing', 'are', 'anything'], ans: 'Are you doing anything' },
            { words: ['fancy', 'you', 'joining', 'do'], ans: 'Do you fancy joining' },
            { words: ['any', 'the morning', 'is', 'for', 'you', 'good'], ans: 'Is the morning any good for you' },
            { words: ['we', 'shall', 'meet'], ans: 'Shall we meet' },
            { words: ['meet', 'we', 'could'], ans: 'Could we meet' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. University noticeboard',
          title: "8. Read the notices on a university noticeboard. Choose the correct notice (A–G) for each heading 1–5. There are two notices that you don't need.",
          hint: 'Read notices A–G and choose the correct notice letter for each statement 1–5.',
          passageTitle: 'University Noticeboard',
          passage: [
            "A — University Basketball Team Training Session | Where: Cavendish Hall | When: Thursday 6th May | Time: 7 p.m. | We're going to choose the team for the next match, so don't be late!",
            "B — Japanese Language Classes | New Time: 6.30 every Tuesday and Thursday | Intermediate Class: Room D520 | Advanced Class: Room D521 | Beginner's Class: cancelled until further notice",
            'C — University Film Club | Help needed every Wednesday evening until June to set up room for Film Club meeting | Maximum 1 hour | No pay, but as many free films as you want! | Call Gosia for more information – 01965 412 412',
            'D — Group X Concert – 24 May | The coach leaves from the car park on Tuesday at 6.30. | Limited number of seats left | No entry to coach without a concert ticket | To book your place, email carla@coachseat.com',
            'E — Asian Film Evening | Come and watch Bollywood Bonanza this Wednesday @ 20.00 at The New Theatre | Free admission and a selection of Indian snacks are provided | One night only!',
            'F — Musical instruments for sale | Selection of second-hand violins and guitars | Going cheap for a quick sale | Contact: Jan Mortier, Room 152, C Block | Tel: 079399 251 251',
            'G — Fancy learning to dance? | Classes every Monday night at 8 p.m. in Woodward Hall | Choose from Spanish Flamenco Dancing or Egyptian Belly Dancing | All levels welcome | No special clothes necessary'
          ],
          items: [
            { q: 'This activity takes place once a week for a limited time.', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ans: 'C' },
            { q: "You can go here if you're a beginner.", options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ans: 'G' },
            { q: "It's important to arrive at this place on time.", options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ans: 'A' },
            { q: 'You can buy something at a good price from this person.', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ans: 'F' },
            { q: 'You must show something if you want to use this.', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], ans: 'D' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '9. Verb + to / -ing',
          title: '9. Complete the text with the correct form of the verb in brackets. Use the infinitive with to or the -ing form.',
          hint: 'Write either to + infinitive (e.g. to go) or the -ing form (e.g. working) in each gap.',
          items: [
            { before: 'Will Scott is a scientist who lives in London. He loves his job and enjoys', after: '(work) in the laboratory with his colleagues.', ans: 'working' },
            { before: "At the moment, Will's doing some research and he hopes", after: '(develop) some medicine to help people with heart problems.', ans: 'to develop' },
            { before: 'In fact, his dream is', after: '(see) a world where everyone has a healthy heart.', ans: 'to see' },
            { before: 'Will spent some time at a hospital in Miami in the US last year and he plans', after: '(go) back there later this year.', ans: 'to go' },
            { before: "He'd like", after: '(move) to Miami one day', ans: 'to move' },
            { before: 'because he likes', after: '(be) in the sun,', ans: 'being' },
            { before: "but his girlfriend, Laura, can't imagine", after: '(live) anywhere apart from London.', ans: 'living' },
            { before: "They've decided", after: '(stay) where they are for now', ans: 'to stay' },
            { before: 'because Laura needs', after: '(complete) her studies,', ans: 'to complete' },
            { before: "and she's agreed", after: '(think) about going abroad when she has some work experience.', ans: 'to think' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '10. Internet activities',
          title: '10. Complete the sentences with a, b or c.',
          hint: 'Choose the correct internet activity phrase.',
          items: [
            {
              stem: "I prefer to ____________________ online. It's more up to date.",
              options: ['deal with emails', 'read the news', 'log on'],
              ans: 'b'
            },
            {
              stem: "A: Do you ____________________?  B: No, but I'm going to start using Twitter soon.",
              options: ['use social media', 'do online banking', 'download films'],
              ans: 'a'
            },
            {
              stem: 'When I get up, I ____________________, check my emails and then my Facebook page.',
              options: ['chat online', 'log on', 'use social media'],
              ans: 'b'
            },
            {
              stem: "Nowadays, many people ____________________. It's great because you don't even have to leave home for that!",
              options: ['deal with emails', 'do research', 'do online banking'],
              ans: 'c'
            },
            {
              stem: "I miss my boyfriend when he's away on business, but we ____________________ all the time.",
              options: ['do research', 'chat online', 'download apps'],
              ans: 'b'
            }
          ]
        }
      ]
    }
  ]
};
