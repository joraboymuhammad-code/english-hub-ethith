// Oxford Navigate Intermediate (B1+) — Unit Test 10A: Compete and cooperate (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 10,
  title: 'Compete and cooperate',
  lessons: [
    {
      code: 'UT10',
      title: 'Unit Test 10: Compete and cooperate',
      desc: 'Official Oxford Navigate Intermediate (B1+) Unit Test 10A covering word stress (stressed/unstressed), business verbs, making recommendations dialogue, sport vocabulary, have vs take collocations, passive voice, Nairobi reading (gapped text & gap-fill), and articles (Listening excluded).',
      exercises: [
        {
          type: 'quick_choice',
          category: 'Pronunciation',
          shortTitle: '2. Word stress (S/U)',
          title: '2. Decide if these words are usually stressed (S) or unstressed (U) in spoken English.',
          hint: 'Select S (stressed) or U (unstressed) for each word.',
          items: [
            { q: 'was', options: ['S', 'U'], ans: 'U' },
            { q: 'and', options: ['S', 'U'], ans: 'U' },
            { q: 'city', options: ['S', 'U'], ans: 'S' },
            { q: 'chapter', options: ['S', 'U'], ans: 'S' },
            { q: 'did', options: ['S', 'U'], ans: 'U' },
            { q: 'with', options: ['S', 'U'], ans: 'U' },
            { q: 'taken', options: ['S', 'U'], ans: 'S' },
            { q: 'it', options: ['S', 'U'], ans: 'U' },
            { q: 'years', options: ['S', 'U'], ans: 'S' },
            { q: 'they', options: ['S', 'U'], ans: 'U' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '3. Business verbs',
          title: '3. Complete the sentences with verbs from the box.',
          hint: 'Drag or tap each verb from the box into the right sentence.',
          bank: [
            'back',
            'get',
            'give',
            'increase',
            'make',
            'present',
            'raise',
            'set up',
            'share',
            'take'
          ],
          items: [
            { before: 'It seems there is no support for his new project; hardly anyone will', after: 'it, unfortunately.', ans: 'back' },
            { before: 'Going into business with at least one other partner can help to', after: 'the risk if things go wrong.', ans: 'share' },
            { before: 'There are professional advisors who can recommend ways to', after: 'funding for new business projects.', ans: 'get' },
            { before: "If you need financial help, why don't you", after: 'out a bank loan and pay it back over a few months?', ans: 'take' },
            { before: "It's quite common for small businesses not to", after: 'a profit for the first few years.', ans: 'make' },
            { before: "Last year the company was worth £1 million and now it's worth £2 million. It's great to see it", after: 'in value so quickly.', ans: 'increase' },
            { before: "Since you've never", after: "a business before, why don't you go on a training course first?", ans: 'set up' },
            { before: 'Maria has been asked to', after: 'her ideas for the new design to everyone next Monday.', ans: 'present' },
            { before: 'We managed to', after: 'enough money to start our own business by asking several friends to help.', ans: 'raise' },
            { before: "Although I'm fairly confident this new product will be successful, I wouldn't like to", after: 'any guarantees.', ans: 'give' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '4. Trip recommendations',
          title: '4. Read the dialogue between two friends who are discussing a trip. Put the words in brackets in the right order to complete the dialogue.',
          hint: 'Type the words shown in brackets after each gap in the correct order.',
          lines: [
            { speaker: 'Dillon', side: 'a', text: "Hi, Yasmine. Did I tell you that I'm going on a trip to Hong Kong next week?" },
            { speaker: 'Yasmine', side: 'b', text: "I love Hong Kong! I've been several times to visit my aunt." },
            { speaker: 'Dillon', side: 'a', text: "I didn't know that. Well, {{1}} (you / recommend / could) some places to visit while I'm there?" },
            { speaker: 'Yasmine', side: 'b', text: "Yes, of course. {{2}} (definitely / I'd / recommend) seeing the light show at night. You can watch the buildings light up on Hong Kong Island – the lights change with the music too! And it {{3}} (be / good / might / idea / a) to try and take a boat trip if you've got enough time." },
            { speaker: 'Dillon', side: 'a', text: 'Thanks, {{4}} (suggestion / a / that\'s / great).' },
            { speaker: 'Yasmine', side: 'b', text: "Also, don't miss the Nan Lian Garden in Kowloon. It's a park with traditional Chinese buildings and beautiful flowers. It's really amazing and so peaceful." },
            { speaker: 'Dillon', side: 'a', text: "Thanks, {{5}} (good / that's / idea / a) – I love visiting gardens. I can't wait to go now!" },
            { speaker: 'Yasmine', side: 'b', text: 'No problem. I hope you have a wonderful trip.' }
          ],
          key: {
            '1': 'could you recommend',
            '2': ["I'd definitely recommend", 'I would definitely recommend'],
            '3': 'might be a good idea',
            '4': ["that's a great suggestion", 'that is a great suggestion'],
            '5': ["that's a good idea", 'that is a good idea']
          }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Competitive sport',
          title: '5. Complete the sentences. Use one word in each space.',
          hint: 'Type ONE suitable sport-related word in each gap.',
          items: [
            { before: 'Some people believe that highly', after: 'sports create too much pressure for children, when they should be having fun doing them instead.', ans: 'competitive' },
            { before: "If our team plays", after: "last year's winners in the final, I can't see how we'll beat them!", ans: 'against' },
            { before: "In the end, it doesn't really matter who wins or", after: 'the match – just try to enjoy the experience whatever happens.', ans: 'loses' },
            { before: 'Have you ever taken', after: 'in an extreme sport like rock climbing or paragliding?', ans: 'part' },
            { before: "It's exciting to watch the Olympic Games just to see how many world", after: 'get broken.', ans: 'records' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '6. have vs take',
          title: '6. Choose the correct answer from the words in italics.',
          hint: 'Read the dialogue between Kim and Lee and tap the correct verb (have or take) in each sentence.',
          items: [
            { before: 'Kim: Do you fancy coming to see the football match with me on Saturday? Lee: What? Do you have tickets? Kim: Yes. My company always gets tickets for the big matches so I thought I\'d', options: ['have', 'take'], after: 'advantage of it this time!', ans: 'take' },
            { before: 'Lee: That\'s wonderful. Is it all right if I', options: ['have', 'take'], after: 'a word with my wife and let you know?', ans: 'have' },
            { before: 'Lee: I', options: ['have', 'take'], after: "a feeling that she's invited some friends over that day,", ans: 'have' },
            { before: "but I don't", options: ['have', 'take'], after: 'a clue at what time.', ans: 'have' },
            { before: 'Kim: Well, the match starts at half past seven.', options: ['Have', 'Take'], after: "my word for it – it's going to be a great game!", ans: 'Take' },
            { before: 'Lee: Well, we usually', options: ['have', 'take'], after: 'turns to go out on a Saturday', ans: 'take' },
            { before: 'while the other one', options: ['has', 'takes'], after: 'care of the children.', ans: 'takes' },
            { before: "It should be my turn to go out this week, but I can't", options: ['have', 'take'], after: 'that for granted!', ans: 'take' },
            { before: "Kim: I understand – I don't expect you to", options: ['have', 'take'], after: 'a decision before you speak to her.', ans: 'take' },
            { before: "Lee: Great – I really hope I can make it, but I'll let you know if I", options: ['have', 'take'], after: 'any difficulty arranging things!', ans: 'have' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '7. Passive forms',
          title: '7. Complete the sentences so that the second sentence has the same meaning as the first. Use the passive form.',
          hint: 'Rewrite each sentence using the correct passive tense and agent where needed.',
          items: [
            { prompt: 'Bill Gates started the Microsoft Corporation in 1975.', before: 'The Microsoft Corporation', after: 'Bill Gates in 1975.', wide: true, ans: 'was started by' },
            { prompt: 'People are setting up new independent cafés all the time.', before: 'New independent cafés', after: 'all the time.', wide: true, ans: ['are being set up', 'are being set up by people'] },
            { prompt: 'The bank must review all applications for loans.', before: 'All applications for loans', after: '.', wide: true, ans: 'must be reviewed by the bank' },
            { prompt: 'The government has set up a website for people wanting to start a company.', before: 'A website', after: 'for people wanting to start a company.', wide: true, ans: 'has been set up by the government' },
            { prompt: 'No one knows if the global crisis will affect any more countries.', before: 'No one knows if any more countries', after: '.', wide: true, ans: 'will be affected by the global crisis' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Nairobi gapped text',
          title: "8. Read the text about Nairobi, the capital of Kenya. Match 1–5 with the missing sentences a–f. There is one sentence that you don't need.",
          hint: 'Read the passage and choose which sentence (a–f) fits each numbered gap (1–5).',
          passageTitle: 'Nairobi: The new business city',
          passage: [
            'In the last few years, the capital of Kenya has become recognized around the world as a place for new businesses and new ideas. In particular, Nairobi is now a popular city for small businesses that have a focus on technology. (1) ___ Encouraged by government support and interest from outsiders willing to invest money, this new generation is prepared to take risks and create new products for the local market.',
            "There are many reasons for Nairobi's success. (2) ___ Nairobi also has the right balance of creative people and support from global IT companies, universities, the government and the local business community. Many young Kenyans have been starting up new businesses and aren't afraid to take risks in the hope of being successful.",
            '(3) ___ For example, several of them have been praised for their ability to respond to the requirements of local people working in farming and clothes making. M-Pesa is one such example of a successful company. (4) ___ Because internet access is not always reliable in many parts of the country, using text messaging is an excellent way of helping farmers and clothes makers take payments and so expand their businesses.',
            'Some experts even think Kenya may soon overtake South Africa as the technology centre of Africa. (5) ___ While Kenya has so far focused on its own region, South Africa does more international business. But the future is certainly looking good for young business-minded Kenyans. As long as the government continues to support them, it may just be a question of time before Nairobi becomes the new tech centre after all.',
            'Sentences a–f:',
            "a: Another key point is that many companies focus on the country's needs.",
            'b: On the other hand, there is no guarantee that this will be successful.',
            'c: However, at the moment, they both have very different customers.',
            'd: Kenya has a good geographical location in Africa, a good climate, and a strong education system.',
            'e: Many of these have been set up by educated young Kenyans.',
            'f: It provides a money transfer service that can be used on a mobile phone.'
          ],
          items: [
            { q: 'Gap (1)', options: ['a', 'b', 'c', 'd', 'e', 'f'], ans: 'e' },
            { q: 'Gap (2)', options: ['a', 'b', 'c', 'd', 'e', 'f'], ans: 'd' },
            { q: 'Gap (3)', options: ['a', 'b', 'c', 'd', 'e', 'f'], ans: 'a' },
            { q: 'Gap (4)', options: ['a', 'b', 'c', 'd', 'e', 'f'], ans: 'f' },
            { q: 'Gap (5)', options: ['a', 'b', 'c', 'd', 'e', 'f'], ans: 'c' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Nairobi gap-fill',
          title: '9. Read the text again and complete the sentences. Use one or two words from the text for each answer.',
          hint: 'Write 1 or 2 exact words from "Nairobi: The new business city" in each gap.',
          passageTitle: 'Nairobi: The new business city',
          passage: [
            'In the last few years, the capital of Kenya has become recognized around the world as a place for new businesses and new ideas. In particular, Nairobi is now a popular city for small businesses that have a focus on technology. Many of these have been set up by educated young Kenyans. Encouraged by government support and interest from outsiders willing to invest money, this new generation is prepared to take risks and create new products for the local market.',
            "There are many reasons for Nairobi's success. Kenya has a good geographical location in Africa, a good climate, and a strong education system. Nairobi also has the right balance of creative people and support from global IT companies, universities, the government and the local business community. Many young Kenyans have been starting up new businesses and aren't afraid to take risks in the hope of being successful.",
            "Another key point is that many companies focus on the country's needs. For example, several of them have been praised for their ability to respond to the requirements of local people working in farming and clothes making. M-Pesa is one such example of a successful company. It provides a money transfer service that can be used on a mobile phone. Because internet access is not always reliable in many parts of the country, using text messaging is an excellent way of helping farmers and clothes makers take payments and so expand their businesses.",
            'Some experts even think Kenya may soon overtake South Africa as the technology centre of Africa. However, at the moment, they both have very different customers. While Kenya has so far focused on its own region, South Africa does more international business. But the future is certainly looking good for young business-minded Kenyans. As long as the government continues to support them, it may just be a question of time before Nairobi becomes the new tech centre after all.'
          ],
          items: [
            { q: '1. Kenya is now globally ___ as a source of new business ideas.', input: true, ans: 'recognized' },
            { q: '2. New businesses have been receiving ___ from the government as well as local and international companies.', input: true, ans: 'support' },
            { q: '3. In many areas of Kenya, using text messaging is more ___ than using the internet.', input: true, ans: 'reliable' },
            { q: '4. According to ___, Kenya may become more important than South Africa in terms of technology businesses.', input: true, ans: ['some experts', 'experts'] },
            { q: "5. Kenya's business interests are not yet as ___ as South Africa's.", input: true, ans: 'international' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '10. Articles (a/an/the/–)',
          title: '10. Choose the correct answer from the words in italics.',
          hint: 'Each original sentence has two article choices (a, an, the, or – for no article). Select the right option for all 10 gaps.',
          items: [
            { before: 'Many fans consider Lewis Hamilton to be', options: ['a', 'an', 'the', '–'], after: 'best racing driver in (...) world.', ans: 'the' },
            { before: 'Many fans consider Lewis Hamilton to be (...) best racing driver in', options: ['a', 'an', 'the', '–'], after: 'world.', ans: 'the' },
            { before: 'When I was younger I was in', options: ['a', 'an', 'the', '–'], after: 'school basketball team for my year, so my dream was to become (...) professional player.', ans: 'the' },
            { before: 'When I was younger I was in (...) school basketball team for my year, so my dream was to become', options: ['a', 'an', 'the', '–'], after: 'professional player.', ans: 'a' },
            { before: 'Most experts advise that', options: ['a', 'an', 'the', '–'], after: 'healthy lifestyle should involve plenty of (...) exercise.', ans: 'a' },
            { before: 'Most experts advise that (...) healthy lifestyle should involve plenty of', options: ['a', 'an', 'the', '–'], after: 'exercise.', ans: '–' },
            { before: "The playing field is free to use, but they don't provide equipment, so if you want to play", options: ['a', 'an', 'the', '–'], after: 'football, you will need to bring (...) ball.', ans: '–' },
            { before: "The playing field is free to use, but they don't provide equipment, so if you want to play (...) football, you will need to bring", options: ['a', 'an', 'the', '–'], after: 'ball.', ans: 'a' },
            { before: "Unfortunately our team didn't win", options: ['a', 'an', 'the', '–'], after: 'final, but at least it was (...) entertaining match!', ans: 'the' },
            { before: "Unfortunately our team didn't win (...) final, but at least it was", options: ['a', 'an', 'the', '–'], after: 'entertaining match!', ans: 'an' }
          ]
        }
      ]
    }
  ]
};
