// Oxford Navigate Beginner (A1) — Unit Test 9A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 9,
  mode: 'unit_test',
  title: 'Unusual stories — Unit Test 9',
  lessons: [
    {
      code: 'UT9',
      title: 'Unit Test 9: Unusual stories',
      desc: 'Guessing meaning from context, irregular past verbs, adjectives + nouns, past simple negative/questions, ago & weather (Listening excluded).',
      exercises: [
        {
          type: 'quick_choice',
          category: 'Reading & Vocabulary',
          shortTitle: '1. Word meanings',
          title: '1. Read each sentence and choose the correct meaning of the highlighted word.',
          hint: 'Use context clues in the sentence.',
          items: [
            { q: 'We don\'t like that music. It\'s "awful"! — What does "awful" mean?', options: ['interesting', 'really bad'], ans: 'really bad' },
            { q: 'Luke is "miserable" because he lost his phone yesterday. — What does "miserable" mean?', options: ['very slow', 'very sad'], ans: 'very sad' },
            { q: 'Have you got an umbrella? There\'s "showery" weather today. — What does "showery" mean?', options: ['rainy', 'sunny'], ans: 'rainy' },
            { q: 'Stephen Hawking has "physical" problems with walking and talking. — Physical problems are problems with your ...', options: ['body', 'memory'], ans: 'body' },
            { q: 'Kim Peek could read two books "at once". — What does "at once" mean?', options: ['at the same time', 'really fast'], ans: 'at the same time' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '2. Irregular past',
          title: '2. Choose the correct past simple verb.',
          hint: 'Click the irregular verb that makes sense in each sentence.',
          items: [
            { before: 'We', options: ['went', 'were'], after: 'to Turkey last year.', ans: 'went' },
            { before: 'I', options: ['met', 'lost'], after: 'my keys this morning.', ans: 'lost' },
            { before: 'I', options: ['sold', 'saw'], after: 'my car for $400.', ans: 'sold' },
            { before: 'My parents', options: ['met', 'knew'], after: 'on holiday.', ans: 'met' },
            { before: 'I', options: ['got', 'saw'], after: 'Omar in the supermarket.', ans: 'saw' },
            { before: 'They', options: ['had', 'did'], after: 'a dog when they were children.', ans: 'had' },
            { before: 'She', options: ['wrote', 'could'], after: 'swim very well.', ans: 'could' },
            { before: 'We', options: ['went', 'knew'], after: 'the answer to her question.', ans: 'knew' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '3. Adj + noun',
          title: '3. Complete the sentences with the phrases in the box.',
          hint: 'There is one option you do not need.',
          bank: ['a difficult', 'a happy', 'an easy', 'an old', 'her new', 'his old'],
          items: [
            { before: 'I saw', after: 'friend yesterday. We met ten years ago.', ans: 'an old' },
            { before: 'Bjorn had', after: "time at school. He didn't like his classes.", ans: 'a difficult' },
            { before: 'She went to Spain and started', after: 'life.', ans: 'her new' },
            { before: "It's a sad film, but it has", after: 'ending.', ans: 'a happy' },
            { before: "Marco is rich. He's got", after: "life, but he says it's boring!", ans: 'an easy' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '4. Verb phrases',
          title: '4. Match beginnings 1-6 to endings A-G.',
          hint: 'There is one extra ending you do not need.',
          left: [
            { n: '1', t: 'When I eat a lot of chocolate, I feel' },
            { n: '2', t: 'Yesterday my brother met' },
            { n: '3', t: "She's tired today because she slept" },
            { n: '4', t: "When I'm ill, I go to" },
            { n: '5', t: 'We were late and we missed' },
            { n: '6', t: "He didn't study because he had" }
          ],
          right: [
            { l: 'A', t: 'a friend.' },
            { l: 'B', t: 'sick.' },
            { l: 'C', t: 'the doctor.' },
            { l: 'D', t: 'the bus.' },
            { l: 'E', t: 'the time.' },
            { l: 'F', t: 'badly.' },
            { l: 'G', t: 'a headache.' }
          ],
          key: { '1': 'B', '2': 'A', '3': 'F', '4': 'C', '5': 'D', '6': 'G' }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Rewrite in past',
          title: '5. Rewrite the sentences in the past simple.',
          hint: 'Example: I go to work by bus. -> I went to work by bus.',
          items: [
            { before: 'We leave our flat at 7.30. ->', after: '', ans: ['We left our flat at 7.30.', 'We left our flat at 7.30'] },
            { before: "My grandparents don't use computers. ->", after: '', ans: ["My grandparents didn't use computers.", "My grandparents didn't use computers", 'My grandparents did not use computers.', 'My grandparents did not use computers'] },
            { before: 'Do you watch TV at the weekend? ->', after: '', ans: ['Did you watch TV at the weekend?', 'Did you watch TV at the weekend'] },
            { before: 'Yes, I do. ->', after: '', ans: ['Yes, I did.', 'Yes, I did'] },
            { before: 'They come to our house every month. ->', after: '', ans: ['They came to our house every month.', 'They came to our house every month'] },
            { before: "Abdu doesn't meet his friends very often. ->", after: '', ans: ["Abdu didn't meet his friends very often.", "Abdu didn't meet his friends very often", 'Abdu did not meet his friends very often.', 'Abdu did not meet his friends very often'] },
            { before: 'Does Jaime see his sister? ->', after: '', ans: ['Did Jaime see his sister?', 'Did Jaime see his sister'] },
            { before: 'Yes, he does. ->', after: '', ans: ['Yes, he did.', 'Yes, he did'] }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '6. Ago expressions',
          title: '6. Now is 10:00 on Friday, 20th May 2016. Match times 1-6 to expressions A-F.',
          hint: 'Connect each past date/time to the matching "ago" phrase.',
          left: [
            { n: '1', t: '8.00 today', example: true },
            { n: '2', t: '17th May 2016' },
            { n: '3', t: 'May 2015' },
            { n: '4', t: 'Friday 6th May 2016' },
            { n: '5', t: '9.55 today' },
            { n: '6', t: 'January 2016' }
          ],
          right: [
            { l: 'A', t: 'a year ago' },
            { l: 'B', t: 'five minutes ago' },
            { l: 'C', t: 'three days ago' },
            { l: 'D', t: 'four months ago' },
            { l: 'E', t: 'two hours ago' },
            { l: 'F', t: 'two weeks ago' }
          ],
          key: { '1': 'E', '2': 'C', '3': 'A', '4': 'F', '5': 'B', '6': 'D' }
        },
        {
          type: 'circle_opt',
          category: 'Speaking',
          shortTitle: '7. Weather',
          title: '7. Choose the correct word in each weather sentence.',
          hint: 'Click the right word for each sentence.',
          items: [
            { before: '', options: ["How's", "What's"], after: 'the weather like today?', ans: "What's" },
            { before: '', options: ["It's", "There's"], after: 'often warm and sunny.', ans: "It's" },
            { before: 'Yesterday, it was', options: ['hot', 'cold'], after: 'and snowy.', ans: 'cold' },
            { before: 'What', options: ['was', 'were'], after: 'the weather like yesterday?', ans: 'was' },
            { before: "It's warm in the", options: ['rainy', 'September'], after: 'season.', ans: 'rainy' },
            { before: "It's not sunny today, it's", options: ['cloudy', 'warm'], after: '.', ans: 'cloudy' },
            { before: 'It was', options: ['really', 'a lot'], after: 'hot last week.', ans: 'really' },
            { before: "It's very hot in Australia", options: ['in', 'by'], after: 'summer.', ans: 'in' }
          ]
        }
      ]
    }
  ]
};
