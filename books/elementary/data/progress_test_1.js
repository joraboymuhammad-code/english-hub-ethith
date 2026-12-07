// Oxford Navigate Elementary (A2) — Progress Test 1A: Units 1–3 (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'progress_test',
  unit: 1,
  title: 'Units 1–3',
  lessons: [
    {
      code: 'PT1',
      title: 'Progress Test 1: Units 1–3',
      desc: 'Comprehensive A2 review of Units 1–3: linkers (and, but, because), jobs & daily routine cloze, and reading comprehension on multicultural families (Listening & free writing/speaking excluded).',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. Linkers',
          title: '3. Choose the correct word in italics.',
          hint: 'Choose and, but or because in each sentence.',
          items: [
            { before: 'Ruben works in a large company', options: ['but', 'because'], after: "he doesn't like it.", ans: 'but' },
            { before: 'I study English', options: ['but', 'because'], after: "it's important for my job.", ans: 'because' },
            { before: "Leila's mother speaks Arabic", options: ['but', 'and'], after: 'Italian.', ans: 'and' },
            { before: 'Harry likes playing football', options: ['and', 'but'], after: 'jogging in the park.', ans: 'and' },
            { before: 'I love my job', options: ['because', 'but'], after: 'I work with interesting people.', ans: 'because' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Grammar & Vocabulary',
          shortTitle: '4. Text completion',
          title: '4. Choose the best answers to complete the text.',
          hint: 'Read the text carefully and choose a, b or c for each numbered gap.',
          passageTitle: 'Rob and Diana',
          passage: [
            "My name is Rob and I'm Australian, but I live in the UK. I am a (1) ___. I decorate people's houses and other buildings like offices, too. People are happy when their houses look better. I (2) ___ freelance and I love my job because I often work outside. My job starts early in the morning, so I (3) ___ at six o'clock. I finish work at (4) ___ and go home.",
            "I'm married to Diana. She's from Canada and she's a (5) ___. She says (6) ___ job is very interesting. She (7) ___ start work early in the morning because she works in the afternoon and evening, so she never cooks in the evening. I (8) ___ make dinner. I like cooking and (9) ___ favourite dish is spaghetti. After dinner, I watch TV or listen (10) ___ music."
          ],
          items: [
            { q: '(1) I am a ___.', options: ['painter', 'paints', 'paint'], ans: 'painter' },
            { q: '(2) I ___ freelance and I love my job...', options: ['to work', 'work', 'works'], ans: 'work' },
            { q: "(3) ...so I ___ at six o'clock.", options: ['get up', 'gets up', 'to get up'], ans: 'get up' },
            { q: '(4) I finish work at ___ and go home.', options: ['past half four', 'half past four', 'four half past'], ans: 'half past four' },
            { q: "(5) She's from Canada and she's a ___.", options: ['photographer', 'photo', 'photograph'], ans: 'photographer' },
            { q: '(6) She says ___ job is very interesting.', options: ['hers', 'she', 'her'], ans: 'her' },
            { q: '(7) She ___ start work early in the morning...', options: ['does', 'not', "doesn't"], ans: "doesn't" },
            { q: '(8) I ___ make dinner.', options: ['sometimes', 'always', 'never'], ans: 'always' },
            { q: '(9) I like cooking and ___ favourite dish is spaghetti.', options: ['me', 'my', 'I'], ans: 'my' },
            { q: '(10) After dinner, I watch TV or listen ___ music.', options: ['to', 'with', 'at'], ans: 'to' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '5. Reading choice',
          title: '5. Read the text. Circle the correct answer a, b or c.',
          hint: 'Read "Multicultural families" and choose the best answer for each question.',
          passageTitle: 'Multicultural families',
          passage: [
            "People travel a lot more these days, so more and more people get married to someone from another country. Often couples meet through working in different countries. They usually speak different languages, but communicate in a common language. For example, Annika, from Denmark, is married to Pierre, from France. At home they speak German as their common language. In these multicultural families, the children often learn two or three languages from their mother and father. Annika and Pierre's children speak Danish, French and German, but the family also sometimes uses English and the children use it at school. In fact the children prefer speaking English because they say it is easy.",
            'Nowadays, millions of people speak international languages such as Arabic and Spanish, but English has the most speakers in the most countries around the world. It is a very important language for work, study and travel. There are about 350 million native speakers and about 850 million people speak it as a second language. Multicultural families use it for a number of reasons. Some families use English because it is easy for the children to learn just one main language. Also, children around the world hear lots of English in their daily lives. English is the language of films, pop music and many sports like football. Children are often interested in these things and speaking English makes it possible for them to understand them more easily. In multicultural families, children are often able to use English because the parents use it as a second language. Some people say that people use English too much, but it is difficult to tell people what language they should speak. Multicultural families are an interesting example of this in real life.'
          ],
          items: [
            { q: 'Married couples often meet because of their ___.', options: ['families', 'jobs', 'holidays'], ans: 'jobs' },
            { q: 'In their house Pierre and Annika talk to each other in ___.', options: ['Danish', 'French', 'German'], ans: 'German' },
            { q: 'Children in international families can learn more than one language ___.', options: ['from their parents', 'at school', 'from television'], ans: 'from their parents' },
            { q: "Annika and Pierre's children like to speak ___ the most.", options: ['English', 'German', 'French'], ans: 'English' },
            { q: 'Many people speak international languages like ___.', options: ['German', 'Danish', 'Arabic'], ans: 'Arabic' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '6. Reading T/F/NG',
          title: "6. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: 'Multicultural families',
          passage: [
            "People travel a lot more these days, so more and more people get married to someone from another country. Often couples meet through working in different countries. They usually speak different languages, but communicate in a common language. For example, Annika, from Denmark, is married to Pierre, from France. At home they speak German as their common language. In these multicultural families, the children often learn two or three languages from their mother and father. Annika and Pierre's children speak Danish, French and German, but the family also sometimes uses English and the children use it at school. In fact the children prefer speaking English because they say it is easy.",
            'Nowadays, millions of people speak international languages such as Arabic and Spanish, but English has the most speakers in the most countries around the world. It is a very important language for work, study and travel. There are about 350 million native speakers and about 850 million people speak it as a second language. Multicultural families use it for a number of reasons. Some families use English because it is easy for the children to learn just one main language. Also, children around the world hear lots of English in their daily lives. English is the language of films, pop music and many sports like football. Children are often interested in these things and speaking English makes it possible for them to understand them more easily. In multicultural families, children are often able to use English because the parents use it as a second language. Some people say that people use English too much, but it is difficult to tell people what language they should speak. Multicultural families are an interesting example of this in real life.'
          ],
          items: [
            { q: 'About 350 million people study English around the world.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'English is the main language of all sports.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Children around the world learn English by watching television.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Children in multicultural families can often practise English at home.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: "It's not possible to tell people what languages to speak.", options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        }
      ]
    }
  ]
};
