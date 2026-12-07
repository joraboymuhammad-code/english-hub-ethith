// Oxford Navigate Beginner (A1) — Unit Test 10A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 10,
  mode: 'unit_test',
  title: 'New places, new projects — Unit Test 10',
  lessons: [
    {
      code: 'UT10',
      title: 'Unit Test 10: New places, new projects',
      desc: 'Subjects in sentences, future time order, life changes, prepositions of time (in/on/at), going to, would like & ordering food (Listening excluded).',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading & Grammar',
          shortTitle: '1. Sentence subjects',
          title: '1. Read the text about Cesar. Are the numbered words the subject of the sentence?',
          hint: 'Choose "Subject" or "Not the subject" for each numbered word/phrase.',
          passageTitle: "Cesar's school project",
          passage: [
            "Cesar is from (1) Mali and he's twenty-two. (2) He's going to finish university next month. After university he wants to build a school, but he needs to raise £10,000.",
            "'I'm going to ride my (3) bike from Morocco to Ghana,' says Cesar. 'It's 4,500km. It isn't going to be easy.'",
            "People are going to give (4) Cesar money for the journey. After that, (5) Cesar and his friends are going to use the money to build a new school in Kati in Mali. 'Next year, (6) the new students are going to start at our school,' says Cesar."
          ],
          items: [
            { q: '(1) Mali', options: ['Subject', 'Not the subject'], ans: 'Not the subject' },
            { q: '(2) He', options: ['Subject', 'Not the subject'], ans: 'Subject' },
            { q: '(3) bike', options: ['Subject', 'Not the subject'], ans: 'Not the subject' },
            { q: '(4) Cesar (in "give Cesar money")', options: ['Subject', 'Not the subject'], ans: 'Not the subject' },
            { q: '(5) Cesar and his friends', options: ['Subject', 'Not the subject'], ans: 'Subject' },
            { q: '(6) the new students', options: ['Subject', 'Not the subject'], ans: 'Subject' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Future order',
          title: '2. Put the future events in chronological order (2 to 7).',
          hint: 'Event 1 is: "I\'d like to play video games today." Write numbers 2, 3, 4, 5, 6, or 7.',
          items: [
            { before: 'I want to go shopping tomorrow. -> Order #', after: '', ans: '3' },
            { before: "Next week I'm going to go on holiday. -> Order #", after: '', ans: '5' },
            { before: "In three days I'm going to have a party. -> Order #", after: '', ans: '4' },
            { before: 'I want to see a film this evening. -> Order #', after: '', ans: '2' },
            { before: "I'd like to buy a car next year. -> Order #", after: '', ans: '7' },
            { before: "Next month I'm going to change jobs. -> Order #", after: '', ans: '6' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '3. Life changes',
          title: '3. Match beginnings 1-6 to endings A-F.',
          hint: 'Connect each verb to its matching collocation.',
          left: [
            { n: '1', t: 'I want to learn' },
            { n: '2', t: "We're going to buy" },
            { n: '3', t: 'I really want to change' },
            { n: '4', t: 'Last month Ahmed finished' },
            { n: '5', t: "Next year Nuria's going to have" },
            { n: '6', t: "She's probably not going to move" }
          ],
          right: [
            { l: 'A', t: 'jobs.' },
            { l: 'B', t: 'school.' },
            { l: 'C', t: 'a baby.' },
            { l: 'D', t: 'abroad.' },
            { l: 'E', t: 'a house.' },
            { l: 'F', t: 'a new language.' }
          ],
          key: { '1': 'F', '2': 'E', '3': 'A', '4': 'B', '5': 'C', '6': 'D' }
        },
        {
          type: 'cross_out',
          category: 'Grammar',
          shortTitle: '4. In / on / at',
          title: '4. Cross out the INCORRECT time expression in each sentence.',
          hint: 'Click the ONE option that does NOT work with the preposition (in / on / at).',
          items: [
            { label: 'We often go on holiday IN ...', words: ['summer', 'July', 'the weekend'], wrongIdx: 2 },
            { label: 'Are you going to have a meeting ON ...', words: ['Friday', '9.30', '1st May'], wrongIdx: 1 },
            { label: 'She reads a lot IN ...', words: ['Saturday', 'the evening', 'winter'], wrongIdx: 0 },
            { label: "We're going to eat at that restaurant AT ...", words: ['the weekend', "8 o'clock", 'Monday'], wrongIdx: 2 },
            { label: 'Katja was born IN ...', words: ['1986', '21st September', 'June'], wrongIdx: 1 },
            { label: "She's going to visit her grandparents ON ...", words: ['summer', 'Sunday', '15th April'], wrongIdx: 0 }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. Going to',
          title: '5. Choose the correct option in each sentence.',
          hint: 'Focus on be + going to + base verb.',
          items: [
            { before: 'I', options: ['go', "'m going"], after: 'to travel to Dubai next month.', ans: "'m going" },
            { before: 'Susan probably', options: ["isn't", "doesn't"], after: 'going to take photos.', ans: "isn't" },
            { before: '', options: ["You're", 'Are you'], after: 'going to cook dinner?', ans: 'Are you' },
            { before: "They're going", options: ['work', 'to work'], after: 'in the garden.', ans: 'to work' },
            { before: 'Is Fatima', options: ['going to be', 'going to being'], after: 'a doctor?', ans: 'going to be' },
            { before: 'A: Are we going to see that film tonight?  B: Yes, we', options: ['are', "'re going"], after: '.', ans: 'are' },
            { before: "What's", options: ['going he', 'he going'], after: 'to do tomorrow?', ans: 'he going' },
            { before: 'Pedro and Tiago', options: ["aren't going", 'not are going'], after: 'to make pizza.', ans: "aren't going" },
            { before: 'When', options: ['is Olaf', 'Olaf is'], after: 'going to change schools?', ans: 'is Olaf' },
            { before: 'A: Is Salma going to buy a flat?  B: No, she', options: ['not going', "isn't"], after: '.', ans: "isn't" }
          ]
        },
        {
          type: 'word_order',
          category: 'Grammar',
          shortTitle: '6. Would like',
          title: '6. Put the words in order to make sentences and questions.',
          hint: 'Click the words in the right order.',
          items: [
            { words: ['coffee', 'I', 'a', "'d", 'like'], ans: ["I 'd like a coffee", "I'd like a coffee", "I'd like a coffee."] },
            { words: ['you', 'doughnut', 'like', 'Would', 'a'], ans: ['Would you like a doughnut', 'Would you like a doughnut?'] },
            { words: ['you', 'thank', 'No,'], ans: ['No, thank you', 'No, thank you.'] },
            { words: ['have', "'d", 'to', 'some water', 'He', 'like'], ans: ["He 'd like to have some water", "He'd like to have some water", "He'd like to have some water."] },
            { words: ['try', 'Would', 'like', 'you', 'to', 'the', 'cake'], ans: ['Would you like to try the cake', 'Would you like to try the cake?'] }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. Ordering food',
          title: '7. Complete both cafe conversations with the words in the box.',
          hint: 'Drag or click each word into the correct gap.',
          bank: ['bill', 'can', 'else', 'get', 'here', 'just', 'like', 'or', 'please', 'salad'],
          lines: [
            { speaker: '1A', parts: ['What would you like?'] },
            { speaker: '1B', parts: ['A ', { gap: '1' }, ', please.'] },
            { speaker: '1A', parts: ['Small ', { gap: '2' }, ' large?'] },
            { speaker: '1B', parts: ["I'd ", { gap: '3' }, ' a small one, please.'] },
            { speaker: '1A', parts: [{ gap: '4' }, ' you are.'] },
            { speaker: '1B', parts: ['Thank you. Can I have the ', { gap: '5' }, ', please?  A: Of course.'] },
            { speaker: '2A', parts: ['What can I ', { gap: '6' }, ' you?'] },
            { speaker: '2B', parts: [{ gap: '7' }, ' I have a croissant, ', { gap: '8' }, '?'] },
            { speaker: '2A', parts: ['Anything ', { gap: '9' }, '?'] },
            { speaker: '2B', parts: [{ gap: '10' }, ' the croissant, thanks.'] }
          ],
          key: {
            '1': 'salad', '2': 'or', '3': 'like', '4': 'here', '5': 'bill',
            '6': 'get', '7': 'can', '8': 'please', '9': 'else', '10': 'just'
          }
        }
      ]
    }
  ]
};
