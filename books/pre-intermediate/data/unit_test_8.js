// Oxford Navigate Pre-Intermediate (B1) — Unit Test 8A: Language and learning (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 8,
  title: 'Language and learning',
  lessons: [
    {
      code: 'UT8',
      title: 'Unit Test 8: Language and learning',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Unit Test 8A covering phone clarification dialogue, University of Bologna cloze, skills & education vocabulary, school notices reading, modal verbs of obligation & ability, and make/do collocations (Listening sections 1–2 excluded).',
      exercises: [
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '3. Phone dialogue',
          title: "3. Complete the dialogue with phrases in the box. There are two phrases that you don't need.",
          hint: 'Drag, tap or type the correct clarification phrase into each gap.',
          bank: [
            'What do you mean by',
            'Sorry, what did you say',
            "Sorry, it's too noisy in here",
            "Sorry, I'm a bit lost",
            'I keep losing the signal',
            "Sorry, it's too noisy there",
            'Please could you speak up'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Good afternoon, Erne Business School. How can I help you?' },
            { speaker: 'B', side: 'b', text: "Oh, hello. I'd like some information about your business courses for beginners, please." },
            { speaker: 'A', side: 'a', text: "Yes, of course. Well, we have a new one starting on 3 June. It's in the evening from six until eight." },
            { speaker: 'B', side: 'b', text: '{{1}}?' },
            { speaker: 'A', side: 'a', text: 'I said we have a new course starting on 3 June from six until eight in the evening.' },
            { speaker: 'B', side: 'b', text: 'OK, and does the school provide the books for the students?' },
            { speaker: 'A', side: 'a', text: 'Yes, we do.' },
            { speaker: 'B', side: 'b', text: '{{2}}? I can hardly hear you.' },
            { speaker: 'A', side: 'a', text: 'Is that better?' },
            { speaker: 'B', side: 'b', text: 'Yes, much better … I can hear you now. So, how much does the course cost?' },
            { speaker: 'A', side: 'a', text: "Well, it's a fixed advance fee." },
            { speaker: 'B', side: 'b', text: '{{3}} a fixed advance fee?' },
            { speaker: 'A', side: 'a', text: 'That means you have to pay the full amount before you start the course, and there are no refunds.' },
            { speaker: 'B', side: 'b', text: "{{4}}. So, are you saying I won't get any money back if I don't finish the course?" },
            { speaker: 'A', side: 'a', text: "I'm sorry?" },
            { speaker: 'B', side: 'b', text: "I was asking about getting money back if I don't finish the course. Hang on, {{5}}, so I'm going outside." },
            { speaker: 'A', side: 'a', text: 'Can you hear me now?' },
            { speaker: 'B', side: 'b', text: "Yes, that's better. Now let's talk about the fee again." }
          ],
          key: {
            '1': 'Sorry, what did you say',
            '2': 'Please could you speak up',
            '3': 'What do you mean by',
            '4': ["Sorry, I'm a bit lost", 'Sorry, I am a bit lost'],
            '5': 'I keep losing the signal'
          }
        },
        {
          type: 'fill_blank',
          category: 'Grammar & Vocabulary',
          shortTitle: '4. Bologna cloze',
          title: '4. Complete the text. Use one or two words in each space.',
          hint: 'Read the passage about the University of Bologna and write one or two words in each gap.',
          items: [
            { before: 'The University of Bologna in Italy is one of the oldest universities in Europe. The', after: 'classes were taught there in 1088. Nowadays, the university has 33 departments and approximately 85,000 students.', ans: 'first' },
            { before: 'It offers around 100 different degrees, and you', after: 'have to speak Italian to study there', ans: ["don't", 'do not'] },
            { before: '', after: 'some classes are taught in English.', ans: ['because', 'as', 'since'] },
            { before: 'More', after: '2,000 international students from various countries go to the University of Bologna on the Erasmus programme.', ans: 'than' },
            { before: 'This is a student exchange programme', after: 'allows European students to study at universities in different European countries.', ans: ['which', 'that'] }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '5. Abilities match',
          title: "5. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Match each sentence start (1–5) to the correct ending (a–f).',
          left: [
            { n: 1, text: 'Marcelo is good at remembering facts,' },
            { n: 2, text: 'My dad is quite good at understanding how things work,' },
            { n: 3, text: "Hideki's useless at map reading," },
            { n: 4, text: "David's OK at making speeches at work events" },
            { n: 5, text: 'My boyfriend is brilliant at fixing things in the house' }
          ],
          right: [
            { l: 'a', text: "but in general his brother's more interesting to listen to." },
            { l: 'b', text: "so that's useful when he does exams." },
            { l: 'c', text: 'but he can take care of him.' },
            { l: 'd', text: "but he's terrible at cooking and cleaning." },
            { l: 'e', text: 'so my dad often calls him for help.' },
            { l: 'f', text: "so don't ask him how to get there." }
          ],
          key: { 1: 'b', 2: 'd', 3: 'f', 4: 'a', 5: 'e' }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Education vocab',
          title: '6. Complete each mini-dialogue with a suitable word. The first letters have been given.',
          hint: 'Type the complete word using the given first letter.',
          items: [
            {
              head: '1 — A: What did you do when you left school?',
              blanks: [
                { speaker: 'B', before: 'I went to university and did a', after: 'in history. (d...)', ans: 'degree' }
              ]
            },
            {
              head: "2 — A: What's Sam doing at the moment?",
              blanks: [
                { speaker: 'B', before: "He's", after: 'as a mechanic in a local garage. (t...)', ans: 'training' }
              ]
            },
            {
              head: '3 — A: How can I get a better job?',
              blanks: [
                { speaker: 'B', before: 'Well, the first thing you should do is get some more', after: '. (q...)', wide: true, ans: 'qualifications' }
              ]
            },
            {
              head: '4 — A: Were your teachers easy-going when you were at school?',
              blanks: [
                { speaker: 'B', before: 'No, they were really', after: '. (s...)', ans: 'strict' }
              ]
            },
            {
              head: '5 — A: Did you attend a private school?',
              blanks: [
                { speaker: 'B', before: 'I went to a', after: 'school, actually. (s...)', ans: 'state' }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Reading',
          shortTitle: '7. School notices',
          title: '7. Read the notices and choose the best answer for each question.',
          hint: 'Read each notice carefully and select a, b or c.',
          items: [
            {
              stem: 'NOTICE — School Canteen Hours: Open Weekdays: 7.30 a.m. – 2.00 p.m. | Saturdays: 10.00 a.m. – 12.30 p.m.  —  The canteen …',
              options: ['opens later on Sundays.', 'closes earlier on Saturdays.', 'serves students seven days a week.'],
              ans: 'b'
            },
            {
              stem: 'NOTICE — Mobile Phones: It is forbidden to use mobile phones in the library at all times. Thank you.  —  Which sentence is true?',
              options: ['You must not use your phone here.', 'You can use your phone here sometimes.', 'You should use your phone in this area only.'],
              ans: 'a'
            },
            {
              stem: "NOTICE — Exam Results: This year's exam results will be available online from Thursday 12 June. Do not telephone the office as the secretaries will be very busy with registrations then.  —  How can students get their exam results?",
              options: ['by going to the office', 'by calling the secretary', 'by checking the school website'],
              ans: 'c'
            },
            {
              stem: 'NOTICE — Please follow the instructions below for downloading the language software. If you have a problem, press the red button and call extension 4681 for help.  —  What do students have to do first?',
              options: ['speak to someone', 'read something', 'push something'],
              ans: 'b'
            },
            {
              stem: 'NOTICE — School entrance ahead. Slow down.  —  Who is this sign meant for?',
              options: ['teachers', 'children', 'drivers'],
              ans: 'c'
            }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '8. School rules',
          title: "8. Complete the sentences with must / mustn't, have to / don't have to or can / can't.",
          hint: 'Choose the correct modal verb for each rule at the two schools.',
          options: ['must', "mustn't", 'have to', "don't have to", 'can', "can't"],
          items: [
            { before: 'Not all schools around the world are the same. At the School of the Future in Philadelphia, a lot of the rules are ones you might expect. Students', after: 'behave badly to others,', ans: ["mustn't", 'must not'] },
            { before: 'and there are certain kinds of clothes they', after: 'wear to school, such as shorts.', ans: ["mustn't", 'must not'] },
            { before: 'They', after: 'arrive on time for all classes', ans: ['must', 'have to'] },
            { before: 'and', after: 'be late for any.', ans: ["mustn't", 'must not'] },
            { before: 'They', after: 'read for 30 minutes every day outside class', ans: ['must', 'have to'] },
            { before: 'and they also', after: 'do homework every day.', ans: ['must', 'have to'] },
            { before: 'At the Brooklyn Free School in New York City, things are quite different. Students', after: 'choose the classes they go to', ans: 'can' },
            { before: 'and they', after: "go to any if they don't want to!", ans: ["don't have to", 'do not have to'] },
            { before: 'The students', after: 'make the rules instead of the teachers.', ans: 'can' },
            { before: 'And their parents', after: "pay for lessons if they don't have enough money!", ans: ["don't have to", 'do not have to'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '9. can / be able to',
          title: "9. Complete the sentences with can, can't, or be able to and the correct form of the verbs in brackets.",
          hint: 'Include the main verb in brackets in your answer (e.g. "will be able to prevent").',
          items: [
            { before: 'Scientists hope they', after: 'many serious illnesses one day. (prevent)', wide: true, ans: ['will be able to prevent', "'ll be able to prevent"] },
            { before: 'Midori', after: "French yet, but she's learning. (speak)", wide: true, ans: ["can't speak", 'cannot speak', "isn't able to speak", 'is not able to speak'] },
            { before: 'We hope you', after: 'us soon. (visit)', wide: true, ans: ['can visit', 'will be able to visit', "'ll be able to visit", 'are able to visit'] },
            { before: 'Most people', after: 'a mobile phone these days. (use)', wide: true, ans: ['can use', 'are able to use'] },
            { before: 'I', after: "the lecture next Monday because I'm going to the dentist's. (attend)", wide: true, ans: ["can't attend", 'cannot attend', "won't be able to attend", 'will not be able to attend', "'m not able to attend", 'am not able to attend'] },
            { before: 'If you', after: "your door by yourself, I'll come round and help you. (fix)", wide: true, ans: ["can't fix", 'cannot fix', "aren't able to fix", 'are not able to fix'] },
            { before: 'Rosalita', after: "the children tomorrow because she's on holiday. She won't need a babysitter. (take care of)", wide: true, ans: ['can take care of', 'will be able to take care of', "'ll be able to take care of", 'is able to take care of', "'s able to take care of"] },
            { before: 'My boyfriend', after: "a map, but he won't admit that! (read)", wide: true, ans: ["can't read", 'cannot read', "isn't able to read", 'is not able to read'] },
            { before: 'Computers', after: 'what people think. (understand)', wide: true, ans: ["can't understand", 'cannot understand', "aren't able to understand", 'are not able to understand'] },
            { before: "If you explain it clearly, I'm sure I", after: 'it. (do)', wide: true, ans: ['can do', 'will be able to do', "'ll be able to do"] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '10. make or do',
          title: "10. Complete the sentences with the correct form of make or do, and a word or phrase in the box. There are three words or phrases that you don't need.",
          hint: 'Use the correct tense of make or do together with a phrase from the box.',
          tip: 'Box: a mess | a lot of money | a meal | homework | noise | a decision | nothing | a mistake | a course',
          items: [
            { before: "EXAMPLE: Oh no! I've spilt the milk and", example: 'made a mess', after: '.' },
            { before: "Leo's worried about his exam results. He thinks he", after: 'with one of the questions.', wide: true, ans: 'made a mistake' },
            { before: "Let's go out. I've", after: "all day, so I'm bored.", wide: true, ans: 'done nothing' },
            { before: 'Goran is going to', after: 'at the local college next year.', wide: true, ans: 'do a course' },
            { before: 'Sophia', after: 'when she worked in Dubai so she bought a beautiful house near the beach.', wide: true, ans: 'made a lot of money' },
            { before: 'Hurry up and', after: '! Which one do you prefer?', wide: true, ans: 'make a decision' }
          ]
        }
      ]
    }
  ]
};
