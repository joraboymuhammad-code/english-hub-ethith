// Oxford Navigate Beginner (A1) — Unit Test 4A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 4,
  mode: 'unit_test',
  title: 'My life — Unit Test 4',
  lessons: [
    {
      code: 'UT4',
      title: 'Unit Test 4: My life',
      desc: 'Present simple positive, negative & questions, daily routines, days of the week, transport & shopping (Listening excluded).',
      exercises: [
        {
          type: 'match_lines',
          category: 'Reading & Vocabulary',
          shortTitle: '1. Verb phrases',
          title: '1. Read the text about Lucia and Diego, then match 1-6 to A-F.',
          hint: 'Text: "My grandparents live in Chile... Lucia reads newspapers and watches TV... Diego likes old cars and he plays the guitar. My grandparents go out in their old car."',
          left: [
            { n: '1', t: 'play' },
            { n: '2', t: 'like' },
            { n: '3', t: 'watch' },
            { n: '4', t: 'go out' },
            { n: '5', t: 'read' },
            { n: '6', t: 'live' }
          ],
          right: [
            { l: 'A', t: 'old cars' },
            { l: 'B', t: 'TV' },
            { l: 'C', t: 'newspapers' },
            { l: 'D', t: 'in their old car' },
            { l: 'E', t: 'in Chile' },
            { l: 'F', t: 'the guitar' }
          ],
          key: { '1': 'F', '2': 'A', '3': 'B', '4': 'D', '5': 'C', '6': 'E' }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Routines & days',
          title: '2. Complete the daily activities and days of the week.',
          hint: 'Write the full missing word in each blank.',
          items: [
            {
              blanks: [
                { before: 'I get (u_)', after: 'at ten o’clock on', ans: 'up' },
                { before: '(S _ _ _ _ _ _ _)', after: '.', ans: 'Saturday' }
              ]
            },
            {
              blanks: [
                { before: 'On (M _ _ _ _ _)', after: 'he finishes', ans: 'Monday' },
                { before: '(w _ _ _)', after: "at 4 o'clock.", ans: 'work' }
              ]
            },
            {
              blanks: [
                { before: 'She has a (s _ _ _ _ _)', after: 'on', ans: 'shower' },
                { before: '(W _ _ _ _ _ _ _ _)', after: 'morning.', ans: 'Wednesday' }
              ]
            },
            {
              blanks: [
                { before: 'I go (o _ _)', after: 'with friends on', ans: 'out' },
                { before: '(F _ _ _ _ _)', after: 'after work.', ans: 'Friday' }
              ]
            },
            {
              blanks: [
                { before: 'Ian goes to (b _ _)', after: 'early on', ans: 'bed' },
                { before: '(S _ _ _ _ _)', after: '.', ans: 'Sunday' }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '3. Common verbs',
          title: '3. Choose the correct verb for each phrase.',
          hint: 'Click the verb that collocates naturally.',
          items: [
            { before: '', options: ['watch', 'go', 'work'], after: 'films', ans: 'watch' },
            { before: '', options: ['work', 'go', 'study'], after: 'English', ans: 'study' },
            { before: '', options: ['teach', 'like', 'live'], after: 'comics', ans: 'like' },
            { before: '', options: ['live', 'read', 'watch'], after: 'books', ans: 'read' },
            { before: '', options: ['like', 'go', 'play'], after: 'abroad', ans: 'go' },
            { before: '', options: ['play', 'read', 'work'], after: 'basketball', ans: 'play' },
            { before: '', options: ['like', 'watch', 'work'], after: 'for a charity', ans: 'work' },
            { before: '', options: ['go', 'live', 'like'], after: 'in a flat', ans: 'live' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Transport',
          title: '4. Complete the sentences with the transport words in the box.',
          hint: 'There is one word you do not need.',
          bank: ['bus', 'cycle', 'drive', 'ferry', 'train', 'motorbike', 'walk'],
          items: [
            { before: "I haven't got a bicycle, so I", after: "to school. It's near my house.", ans: 'walk' },
            { before: 'When you travel by', after: ', you are on water.', ans: 'ferry' },
            { before: 'We go to school by', after: '. It stops on our road.', ans: 'bus' },
            { before: 'We', after: 'to work in our car.', ans: 'drive' },
            { before: 'Do they', after: 'to university on their bicycles?', ans: 'cycle' },
            { before: "I haven't got a car, but I've got a", after: '.', ans: 'motorbike' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Present simple',
          title: '5. Write the positive (+) or negative (-) present simple form of the verbs.',
          hint: "Use short negative forms (don't / doesn't) or full forms (do not / does not).",
          items: [
            { before: 'I', after: 'music or films. (like -)', ans: ["don't like", 'do not like'] },
            { before: 'We', after: 'breakfast at 6.30. (have +)', ans: 'have' },
            { before: 'Jitka', after: 'a lot of films. (watch +)', ans: 'watches' },
            { before: 'We', after: 'in a big house. (live -)', ans: ["don't live", 'do not live'] },
            { before: 'They', after: 'work at 6 p.m. (finish +)', ans: 'finish' },
            { before: 'He', after: 'to work by bus. (go -)', ans: ["doesn't go", 'does not go'] },
            { before: 'Boris', after: 'up at 7 a.m. (get +)', ans: 'gets' },
            { before: 'You', after: 'golf. (play -)', ans: ["don't play", 'do not play'] },
            { before: 'Shu-fen', after: 'TV. (watch -)', ans: ["doesn't watch", 'does not watch'] },
            { before: 'She', after: 'maths at school. (study +)', ans: 'studies' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '6. Questions',
          title: '6. Choose the correct option in each question or answer.',
          hint: 'Focus on Do / Does and short answers.',
          items: [
            { before: '', options: ['Do', 'Does'], after: "you get up at 7 o'clock?", ans: 'Do' },
            { before: '', options: ['Alfons lives', 'Does Alfons live'], after: 'in the city?', ans: 'Does Alfons live' },
            { before: 'A: Does Karl check his emails in the morning?  B: No, he', options: ["doesn't", "isn't"], after: '.', ans: "doesn't" },
            { before: 'Does your sister', options: ['go', 'goes'], after: 'to work by bus?', ans: 'go' },
            { before: 'A: Do they start work at 8.30?  B: Yes, they', options: ['do', 'start'], after: '.', ans: 'do' },
            { before: 'A: Does Anita like this book?  B: Yes,', options: ['she', 'they'], after: 'does.', ans: 'she' },
            { before: 'A: Do Catarina and Tiago drive to work?  B:', options: ['Yes', 'No'], after: ", they don't.", ans: 'No' },
            { before: '', options: ['Do', 'Does'], after: 'he work in a hospital?', ans: 'Does' },
            { before: 'A: Do we go out a lot?  B: No, we', options: ["doesn't", "don't"], after: '.', ans: "don't" },
            { before: 'Do they', options: ['study', 'studies'], after: 'at the university?', ans: 'study' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. In a shop',
          title: '7. Complete the conversation with the words in the box.',
          hint: 'Drag or click each word into the correct gap.',
          bank: ['any', 'excuse', 'everything', 'much', 'need', 'take', 'thank', 'there'],
          lines: [
            { speaker: 'Customer', parts: [{ gap: '1' }, ' me. Do you have ', { gap: '2' }, ' notepads, please? I ', { gap: '3' }, ' two.'] },
            { speaker: 'Shop assistant', parts: ["Yes, they're over ", { gap: '4' }, '.'] },
            { speaker: 'Customer', parts: ['How ', { gap: '5' }, ' are they?'] },
            { speaker: 'Shop assistant', parts: ["They're £4.99."] },
            { speaker: 'Customer', parts: ["OK. I'll ", { gap: '6' }, ' them.'] },
            { speaker: 'Shop assistant', parts: ['Is that ', { gap: '7' }, '?'] },
            { speaker: 'Customer', parts: ['Yes, ', { gap: '8' }, ' you.'] }
          ],
          key: {
            '1': 'excuse', '2': 'any', '3': 'need', '4': 'there',
            '5': 'much', '6': 'take', '7': 'everything', '8': 'thank'
          }
        }
      ]
    }
  ]
};
