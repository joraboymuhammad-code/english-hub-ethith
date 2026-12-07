// Oxford Navigate Beginner (A1) — Unit Test 8A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 8,
  mode: 'unit_test',
  title: 'Our past — Unit Test 8',
  lessons: [
    {
      code: 'UT8',
      title: 'Unit Test 8: Our past',
      desc: 'Pronoun reference, was born / died, past time expressions, past simple regular & be, object pronouns & responding to news (Listening excluded).',
      exercises: [
        {
          type: 'match_lines',
          category: 'Reading',
          shortTitle: '1. Pronoun reference',
          title: '1. Read the Alan Turing text and match pronouns 1-6 to the people or things A-F.',
          hint: 'Text: "Alan Turing was born in London in 1912. When (1) he was a child, Turing\'s parents were in India. Turing lived in the UK without (2) them. Turing loved maths, and he studied (3) it at university. After university, he worked with a group of very clever people. In 1939 (4) they started to make a computer. They finished the computer in 1940, and (5) it changed the world for people today. (6) We have computers now because of Alan Turing\'s work."',
          left: [
            { n: '1', t: '(1) he', example: true },
            { n: '2', t: '(2) them' },
            { n: '3', t: '(3) it (studied it)' },
            { n: '4', t: '(4) they (started)' },
            { n: '5', t: '(5) it (changed the world)' },
            { n: '6', t: '(6) We' }
          ],
          right: [
            { l: 'A', t: 'Alan Turing' },
            { l: 'B', t: 'maths' },
            { l: 'C', t: 'people today' },
            { l: 'D', t: "Turing's parents" },
            { l: 'E', t: 'the computer' },
            { l: 'F', t: 'a group of people' }
          ],
          key: { '1': 'A', '2': 'D', '3': 'B', '4': 'F', '5': 'E', '6': 'C' }
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Born & died',
          title: '2. Read the biographies and choose "was born" or "died".',
          hint: 'Agatha Christie (15 Sep 1890 - 12 Jan 1976) | Pedro Nel Gomez (4 Jul 1899 - 6 Jun 1984) | Bruce Lee (27 Nov 1940 - 20 Jul 1973) | Florence Nightingale (12 May 1820 - 13 Aug 1910) | Lev Yashin (22 Oct 1929 - 20 Mar 1990).',
          items: [
            { before: 'Florence Nightingale', options: ['was born', 'died'], after: 'in 1910.', ans: 'died' },
            { before: 'Lev Yashin', options: ['was born', 'died'], after: 'in 1929.', ans: 'was born' },
            { before: 'Agatha Christie', options: ['was born', 'died'], after: 'on 15th September.', ans: 'was born' },
            { before: 'Pedro Nel Gomez', options: ['was born', 'died'], after: 'on 6th June.', ans: 'died' },
            { before: 'Bruce Lee', options: ['was born', 'died'], after: 'when he was thirty-two.', ans: 'died' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Past time phrases',
          title: '3. Complete the past time expressions.',
          hint: 'Write the full missing word(s) in each blank.',
          items: [
            { before: 'We travelled to Russia (l _ _ _  y _ _ _)', after: '.', ans: 'last year' },
            { before: 'He walked to work', after: 'Monday. (preposition)', ans: 'on' },
            { before: '(L _ _ _  n _ _ _ _)', after: 'I shopped online.', ans: 'Last night' },
            { before: 'She started her new job', after: 'September. (preposition)', ans: 'in' },
            { before: 'They visited Brazil', after: '2013. (preposition)', ans: 'in' },
            { before: 'I listened to music (t _ _ _  m _ _ _ _ _ _)', after: '.', ans: 'this morning' },
            { before: 'She talked to her parents (y _ _ _ _ _ _ _ _)', after: '.', ans: 'yesterday' },
            { before: '(L _ _ _  w _ _ _)', after: 'we cooked dinner.', ans: 'Last week' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '4. Past simple',
          title: '4. Complete the sentences with the past simple of the verbs in brackets.',
          hint: 'Use was/were/wasn\'t/weren\'t or regular -ed forms.',
          items: [
            { before: 'The film', after: '(finish) at 9.30.', ans: 'finished' },
            { before: 'My grandmother', after: '(work) in that hospital.', ans: 'worked' },
            { before: '', after: '(they / be) at home on Wednesday?', ans: 'Were they' },
            { before: 'I', after: '(study) science at university.', ans: 'studied' },
            { before: 'Muhammed', after: '(be) in Indonesia on holiday.', ans: 'was' },
            { before: 'They', after: "(play) tennis at 4 o'clock.", ans: 'played' },
            { before: 'A: Were you at that restaurant?  B: No, I', after: '(not be).', ans: ["wasn't", 'was not'] },
            { before: 'A famous artist', after: '(paint) this picture.', ans: 'painted' },
            { before: 'I', after: '(watch) that film on Saturday.', ans: 'watched' },
            { before: 'Frank and Diane', after: '(not be) at the party.', ans: ["weren't", 'were not'] }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Grammar',
          shortTitle: '5. Object pronouns',
          title: '5. Complete the sentences with the object pronouns in the box.',
          hint: 'There is one pronoun you do not need.',
          bank: ['her', 'him', 'it', 'me', 'them', 'us', 'you'],
          items: [
            { before: "My father has got a tablet, but he can't use", after: '.', ans: 'it' },
            { before: 'Our teacher is nice. She helps', after: 'a lot.', ans: 'us' },
            { before: 'Lucia is my best friend. She calls', after: 'every day.', ans: 'me' },
            { before: 'My son likes sport. I often play basketball with', after: '.', ans: 'him' },
            { before: "Anna's grandparents live near her flat. They sometimes visit", after: 'at the weekend.', ans: 'her' },
            { before: "Your brother isn't very friendly. He doesn't talk to", after: 'a lot.', ans: 'you' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Speaking',
          shortTitle: '6. Responding',
          title: '6. Choose the correct response.',
          hint: 'Select the natural expression for each situation.',
          items: [
            { before: "1A: I've got a test on Wednesday.  B:", options: ['Congratulations!', 'Good luck!'], after: '', ans: 'Good luck!' },
            { before: "2A: Alesha's grandfather died on Tuesday.  B:", options: ["I'm sorry to hear that.", 'Cheers!'], after: '', ans: "I'm sorry to hear that." },
            { before: "3A: I'm twenty-five on Saturday.  B:", options: ['Happy birthday!', 'Never mind.'], after: '', ans: 'Happy birthday!' },
            { before: "4A: We've got a lovely new flat.  B:", options: ['Never mind.', "That's great!"], after: '', ans: "That's great!" },
            { before: "5A: Salim can swim, but he can't ride a bike.  B:", options: ['Really?', 'Good luck!'], after: '', ans: 'Really?' },
            { before: "6A: Sorry, I don't like this film.  B:", options: ['Never mind.', "That's great!"], after: '', ans: 'Never mind.' },
            { before: "7A: I've got a new job.  B:", options: ["I'm sorry to hear that.", 'Congratulations!'], after: '', ans: 'Congratulations!' },
            { before: "8. Here's to your birthday, Misa.", options: ['Cheers!', 'Really?'], after: '', ans: 'Cheers!' }
          ]
        }
      ]
    }
  ]
};
