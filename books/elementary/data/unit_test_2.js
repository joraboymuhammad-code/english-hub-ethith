// Oxford Navigate Elementary (A2) — Unit Test 2A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 2,
  title: 'My day',
  lessons: [
    {
      code: 'UT2',
      title: 'Unit Test 2: My day',
      desc: 'Daily routines, telling the time, present simple & adverbs of frequency, verbs + prepositions, making arrangements, linkers & reading.',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Daily routines',
          title: "1. Complete the text (Steve's Daily Life) with the phrases in the box.",
          hint: 'Drag or click a phrase from the box to fill each gap.',
          bank: [
            'get up',
            'go home',
            'go to bed',
            'go to work',
            'have a shower',
            'have dinner',
            'make breakfast',
            'play computer games',
            'see friends',
            'watch a film'
          ],
          items: [
            { before: "I'm a scientist and I work in a university. I love my job because it's very interesting. In the morning, I", after: 'at 6.30 a.m. and run in the park for thirty minutes.', ans: 'get up' },
            { before: 'Then I', after: 'and get dressed.', ans: 'have a shower' },
            { before: "I'm usually very hungry after my shower, so then I", after: '.', ans: 'make breakfast' },
            { before: 'At 8.00 a.m. I get in my car and I', after: '. I arrive at the university at 8.30 a.m.', ans: 'go to work' },
            { before: 'After work, I sometimes go shopping and then I', after: 'and see my wife and children.', ans: 'go home' },
            { before: 'In the evening, we', after: 'at about 7.00 p.m. We often eat pasta and salad.', ans: 'have dinner' },
            { before: 'Then I usually', after: 'on my iPad or watch TV.', ans: 'play computer games' },
            { before: 'On Fridays, we sometimes go to the cinema and', after: '', ans: 'watch a film' },
            { before: 'or we', after: '— Jane and Lucas.', ans: ['see friends', 'see our friends'] },
            { before: 'I usually', after: 'at 10.00 p.m.', ans: 'go to bed' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Telling the time',
          title: '2. Write the time in words. Use past or to.',
          hint: 'Write each time in full words (e.g. half past eight, ten to four).',
          items: [
            { before: '8.30 =', after: '', wide: true, ans: 'half past eight' },
            { before: '2.10 =', after: '', wide: true, ans: 'ten past two' },
            { before: '5.45 =', after: '', wide: true, ans: ['quarter to six', 'a quarter to six'] },
            { before: '11.25 =', after: '', wide: true, ans: ['twenty-five past eleven', 'twenty five past eleven'] },
            { before: '3.50 =', after: '', wide: true, ans: 'ten to four' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '3. Correct sentences',
          title: '3. For each pair of sentences a and b, choose the sentence which does not contain a mistake.',
          hint: 'Click the grammatically and logically correct sentence in each pair.',
          items: [
            { q: 'Pair 1', options: ["Mary doesn't plays computer games.", "Mary doesn't play computer games."], ans: "Mary doesn't play computer games." },
            { q: 'Pair 2', options: ['I watch always TV on Saturday evening.', 'I always watch TV on Saturday evening.'], ans: 'I always watch TV on Saturday evening.' },
            { q: 'Pair 3', options: ["They don't get up early.", "They doesn't get up early."], ans: "They don't get up early." },
            { q: 'Pair 4', options: ['It is usually hot in Chile in the summer.', 'It usually is hot in Chile in the summer.'], ans: 'It is usually hot in Chile in the summer.' },
            { q: 'Pair 5', options: ["He don't like his job.", "He doesn't like his job."], ans: "He doesn't like his job." },
            { q: 'Pair 6', options: ['Suki hates fish. She often eats it.', 'Suki hates fish. She never eats it.'], ans: 'Suki hates fish. She never eats it.' },
            { q: 'Pair 7', options: ["We doesn't play computer games.", "We don't play computer games."], ans: "We don't play computer games." },
            { q: 'Pair 8', options: ["I don't go to bed late.", "I doesn't go to bed late."], ans: "I don't go to bed late." },
            { q: 'Pair 9', options: ['My brother is a pilot. His job is sometimes exciting.', 'My brother is a pilot. His job is hardly ever exciting.'], ans: 'My brother is a pilot. His job is sometimes exciting.' },
            { q: 'Pair 10', options: ['I like cooking. I never cook for my family and friends.', 'I like cooking. I sometimes cook for my family and friends.'], ans: 'I like cooking. I sometimes cook for my family and friends.' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Verbs & prepositions',
          title: '4. Complete the sentences with a verb from A and a preposition from B.',
          hint: 'Type one verb in the first gap and one preposition in the second gap.',
          tip: 'Box A (verbs): ask, listen, pay, talk, wait   |   Box B (prepositions): for (x3), to (x2)',
          items: [
            {
              blanks: [
                { before: 'My parents', after: '', ans: 'listen' },
                { before: '', after: 'classical music on the radio every day.', ans: 'to' }
              ]
            },
            {
              blanks: [
                { before: 'My best friend Sandra lives in Manchester but I live in Berlin. We', after: '', ans: 'talk' },
                { before: '', after: 'each other for an hour or two on the phone most weekends.', ans: 'to' }
              ]
            },
            {
              blanks: [
                { before: 'The rent for my room at university is expensive so my parents help me to', after: '', ans: 'pay' },
                { before: '', after: 'it.', ans: 'for' }
              ]
            },
            {
              blanks: [
                { before: 'I always', after: '', ans: 'ask' },
                { before: '', after: 'advice when I have a problem and need help at work.', ans: 'for' }
              ]
            },
            {
              blanks: [
                { before: 'My sister is always late so I usually have to', after: '', ans: 'wait' },
                { before: '', after: 'her.', ans: 'for' }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Speaking',
          shortTitle: '5. Making arrangements',
          title: '5. Choose the correct answer from the words in italics to complete the conversation.',
          hint: 'Julia: "Hi Serge. How are you?" | Serge: "I\'m fine, thanks. And you?"',
          items: [
            { before: 'Julia: "I\'m very well.', options: ['Are you free', 'Shall we'], after: 'tonight?"  Serge: "Yes, I am."', ans: 'Are you free' },
            { before: 'Julia: "Great!', options: ['Do you like', 'Would you like to'], after: 'go to the cinema?"', ans: 'Would you like to' },
            { before: 'Serge: "Yes,', options: ['that sounds nice', "I'm busy this evening"], after: '. I like watching films a lot."', ans: 'that sounds nice' },
            { before: 'Serge: "', options: ['What time do you want', 'What time shall we'], after: 'meet?"', ans: 'What time shall we' },
            { before: 'Julia: "', options: ["Let's", "I'd love"], after: 'meet at 6.30 at the cinema."  Serge: "OK. See you later."', ans: "Let's" }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '6. Reading: True/False',
          title: '6. Read the text. Decide if the sentences are true (T) or false (F).',
          hint: 'Read "An unusual life" and choose True or False for each statement.',
          passageTitle: 'An unusual life',
          passage: [
            'Jonas has an unusual daily life. He is a baker and he starts his job when other people go to bed. Jonas starts work at 11.00 p.m. First, he prepares the bread and then he bakes it. After this, he puts it on the shelves in the bakery. Every day, a man comes to the bakery at 5.00 a.m. He owns a supermarket and buys bread from Jonas. Jonas finishes work at 6.00 a.m. and goes home. Other people work in the bakery during the day. The bakery opens at 7.00 a.m. and the customers start to arrive.',
            'Jonas goes to bed at 7.00 a.m. when his wife and children get up. Jonas sleeps until lunchtime and then he has breakfast! He never works in the afternoon. He has lots of free time. He goes shopping, grows vegetables and plays tennis. Jonas plays with his children after school and cooks dinner for the family.'
          ],
          items: [
            { q: 'Jonas works in a supermarket.', options: ['True', 'False'], ans: 'False' },
            { q: 'He begins work late at night.', options: ['True', 'False'], ans: 'True' },
            { q: 'He sells bread to a supermarket.', options: ['True', 'False'], ans: 'True' },
            { q: 'He sometimes works after lunch.', options: ['True', 'False'], ans: 'False' },
            { q: "Jonas's wife makes dinner.", options: ['True', 'False'], ans: 'False' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. Reading: Complete',
          title: '7. Read the text again. Complete the sentences with one or two words from the text.',
          hint: 'Type the exact word or two words from the reading passage.',
          passageTitle: 'An unusual life',
          passage: [
            'Jonas has an unusual daily life. He is a baker and he starts his job when other people go to bed. Jonas starts work at 11.00 p.m. First, he prepares the bread and then he bakes it. After this, he puts it on the shelves in the bakery. Every day, a man comes to the bakery at 5.00 a.m. He owns a supermarket and buys bread from Jonas. Jonas finishes work at 6.00 a.m. and goes home. Other people work in the bakery during the day. The bakery opens at 7.00 a.m. and the customers start to arrive.',
            'Jonas goes to bed at 7.00 a.m. when his wife and children get up. Jonas sleeps until lunchtime and then he has breakfast! He never works in the afternoon. He has lots of free time. He goes shopping, grows vegetables and plays tennis. Jonas plays with his children after school and cooks dinner for the family.'
          ],
          items: [
            { q: 'The man from the _____ arrives at the bakery at 5.00 a.m.', input: true, ans: 'supermarket' },
            { q: 'The _____ come to the bakery after 7.00 a.m.', input: true, ans: 'customers' },
            { q: 'When Jonas goes to bed, his family _____.', input: true, ans: ['get up', 'gets up'] },
            { q: 'At lunchtime, Jonas has _____.', input: true, ans: 'breakfast' },
            { q: 'In his _____, Jonas sometimes goes shopping.', input: true, ans: 'free time' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8. Present simple forms',
          title: '8. Complete the sentences with the correct form of the verb in (brackets).',
          hint: 'Use the positive or negative present simple form according to the meaning of each sentence.',
          items: [
            { before: 'My sister is a doctor and she', after: 'in a hospital. (work)', ans: 'works' },
            { before: 'Leila and Tamas usually', after: 'dinner at 8.00 p.m. (have)', ans: 'have' },
            { before: 'My brother', after: 'a lot of sport on TV. (watch)', ans: 'watches' },
            { before: 'Saleh', after: 'to bed late at weekends because he works on Saturday and Sunday mornings. (go)', ans: ["doesn't go", 'does not go'] },
            { before: 'I', after: 'my grandfather every week and we go to the supermarket together. (visit)', ans: 'visit' },
            { before: 'Sheila likes going out at weekends. She', after: 'a lot of friends. (have)', ans: 'has' },
            { before: 'Suzi works in a restaurant in the evenings until midnight so she', after: 'very early. (get up)', ans: ["doesn't get up", 'does not get up'] },
            { before: 'My grandparents always just', after: 'in the afternoon after lunch. (relax)', ans: 'relax' },
            { before: 'Steve and Xian', after: "to work by car. They prefer to walk because it's not far. (go)", ans: ["don't go", 'do not go'] },
            { before: 'George never', after: "dinner for his family because he's a terrible cook! (make)", ans: 'makes' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Writing',
          shortTitle: '9. Linkers',
          title: '9. Choose the correct answer from the words in italics to complete the text.',
          hint: 'Choose the best linking word (and, but, or, because) in each sentence.',
          items: [
            { before: 'Gloria loves Rio', options: ['because', 'but'], after: "it's a really exciting city and the weather is good.", ans: 'because' },
            { before: 'She walks to the beach in the mornings', options: ['and', 'because'], after: 'swims in the sea.', ans: 'and' },
            { before: 'Gloria likes art and culture so after work, she often goes to a gallery', options: ['but', 'or'], after: 'visits a museum.', ans: 'or' },
            { before: 'In the evenings, Gloria likes to listen to music', options: ['or', 'because'], after: 'watch TV.', ans: 'or' },
            { before: 'At weekends, she sometimes visits the countryside', options: ['or', 'because'], after: 'it is very quiet and less busy than the city.', ans: 'because' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Writing',
          shortTitle: '10. Match sentence halves',
          title: '10. Match 1–5 to a–e to make complete sentences.',
          hint: 'Connect each beginning on the left to the correct ending on the right.',
          left: [
            { n: 1, text: 'Most evenings, I usually watch TV or' },
            { n: 2, text: "I don't think I'm very healthy because" },
            { n: 3, text: 'For lunch, I go to a café near work or' },
            { n: 4, text: "I don't drink coffee in the evenings because" },
            { n: 5, text: 'I love pop music but' }
          ],
          right: [
            { l: 'a', text: "I don't eat a lot of fruit and vegetables." },
            { l: 'b', text: "I don't like rock." },
            { l: 'c', text: 'chat to family and friends on social media.' },
            { l: 'd', text: 'it sometimes stops me sleeping.' },
            { l: 'e', text: 'go home and make a salad.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'd', 5: 'b' }
        }
      ]
    }
  ]
};
