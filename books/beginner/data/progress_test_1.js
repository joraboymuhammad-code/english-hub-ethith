// Oxford Navigate Beginner (A1) — Progress Test 1A: Units 1-4 (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 1,
  mode: 'progress_test',
  title: 'Units 1-4 — Progress Test 1',
  lessons: [
    {
      code: 'PT1',
      title: 'Progress Test 1: Units 1-4',
      desc: 'Comprehensive A1 review of Units 1-4: vocabulary, grammar (be, have got, present simple), reading comprehension & writing accuracy (Listening excluded).',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Vocabulary',
          title: '1. Complete the sentences with the words in the box.',
          hint: 'Drag or click each word into the matching sentence.',
          bank: ['apple', 'Australia', 'bus', 'father', 'friendly', 'holiday', 'next', 'nurse', 'Sunday', 'watch'],
          items: [
            { before: 'Susan lives in Sydney in', after: '.', ans: 'Australia' },
            { before: 'My husband and I are here on', after: '.', ans: 'holiday' },
            { before: 'His', after: 'is a teacher at my school.', ans: 'father' },
            { before: 'Jan goes to work by', after: '.', ans: 'bus' },
            { before: "I'm a", after: 'in a hospital.', ans: 'nurse' },
            { before: 'The hotel is', after: 'to the cinema.', ans: 'next' },
            { before: "I have lunch at two o'clock every", after: '.', ans: 'Sunday' },
            { before: 'Our neighbours have got a', after: 'dog.', ans: 'friendly' },
            { before: 'After dinner I', after: 'TV.', ans: 'watch' },
            { before: "I've got an", after: 'in my bag.', ans: 'apple' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '2. Grammar choice',
          title: '2. Choose the correct option (a, b, or c).',
          hint: 'Select the grammatically correct answer for each gap.',
          items: [
            { q: '___ is your phone number?', options: ['How', 'What', 'Where'], ans: 'What' },
            { q: 'Is ___ your sister?', options: ['that', 'these', 'he'], ans: 'that' },
            { q: 'You ___ got any brothers.', options: ["doesn't", "haven't", "hasn't"], ans: "haven't" },
            { q: 'Elijah and his friends like ___ school.', options: ['they', 'there', 'their'], ans: 'their' },
            { q: 'Mathias and Max ___ engineers.', options: ['are', 'is', 'be'], ans: 'are' },
            { q: 'Where ___ from?', options: ["she's", 'is she', 'she is'], ans: 'is she' },
            { q: 'Ishmael ___ go to work by train.', options: ["isn't", "doesn't", "don't"], ans: "doesn't" },
            { q: 'A: Do you live in Bogota?  B: No, I ___.', options: ["don't", "doesn't", 'do'], ans: "don't" },
            { q: 'Have ___ a cat at home?', options: ['got you', 'you got', 'you get'], ans: 'you got' },
            { q: '___ live in Jakarta.', options: ["Carla's friend's", "Carlas friend's", "Carla's friends"], ans: "Carla's friends" }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '3. Reading Q&A',
          title: '3. Read the interview with Devlet and answer the questions.',
          hint: 'Write short, exact answers from the interview.',
          passageTitle: 'Interview with Devlet Boran',
          passage: [
            "A: Hello. What's your name?  B: I'm Devlet Boran.",
            "A: Are you here on business?  B: No, I'm here to study Spanish. I'm only twenty.",
            "A: Where are you from?  B: I'm from Assos. It's a small town in Turkey. It's nice, but it hasn't got a university.",
            "A: Do you live here in Santander?  B: Yes, I do. I live in a flat with two people, Marta and Alex. They're nurses at Valdecilla Hospital.",
            "A: Is your flat near the hospital?  B: Yes, but it isn't near the university. We live at sixteen Gloria Street.",
            "A: Do you go to university by car?  B: No, I don't. Alex has got a car, but I haven't. I usually go by bicycle, or by bus. I want to get a motorbike, but I haven't got the money."
          ],
          items: [
            { q: "What is the man's first name?", input: true, ans: 'Devlet' },
            { q: "What's his last name?", input: true, ans: 'Boran' },
            { q: "What's his age?", input: true, ans: ['20', 'twenty'] },
            { q: 'What country is he from?', input: true, ans: 'Turkey' },
            { q: "What's his street number on Gloria Street?", input: true, ans: ['16', 'sixteen', '16 Gloria Street', 'sixteen Gloria Street'] },
            { q: "What's his job / role?", input: true, ans: ['student', 'a student'] },
            { q: 'What two types of transport does he use? (e.g. ___ and ___)', input: true, ans: ['bicycle and bus', 'bus and bicycle', 'a bicycle and a bus', 'bike and bus'] }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Reading',
          shortTitle: '4. Reading fill',
          title: '4. Complete the sentences about Devlet with the words in the box.',
          hint: 'There is one word you do not need.',
          bank: ['student', 'car', 'Spanish', 'nurse', 'study', "Devlet's", 'university'],
          items: [
            { before: 'Devlet is in Spain to', after: '.', ans: 'study' },
            { before: 'Devlet studies', after: '.', ans: 'Spanish' },
            { before: "Assos hasn't got a", after: '.', ans: 'university' },
            { before: 'Three people live in', after: 'flat.', ans: "Devlet's" },
            { before: "Marta isn't a", after: '.', ans: 'student' },
            { before: "Devlet hasn't got a", after: '.', ans: 'car' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Writing & Accuracy',
          shortTitle: '5. Accuracy check',
          title: '5. Choose the correct option (capital letters, contractions, punctuation & connectors).',
          hint: 'Click the exact correct form in each sentence.',
          items: [
            { before: 'Their flat is on', options: ['walton street', 'Walton Street'], after: '.', ans: 'Walton Street' },
            { before: '', options: ["Theyn't", "They aren't"], after: 'from Indonesia.', ans: "They aren't" },
            { before: 'I like this hotel,', options: ['and', 'but'], after: "it's very expensive.", ans: 'but' },
            { before: 'A: Is Jacek from Poland?  B: Yes,', options: ['he', 'He'], after: 'is.', ans: 'he' },
            { before: '', options: ['Were', "We're"], after: 'from Toronto in Canada.', ans: "We're" },
            { before: "I'm Marie, and I'm from", options: ['Austria?', 'Austria!'], after: '', ans: 'Austria!' },
            { before: 'Roberto is a', options: ['teacher', 'Teacher'], after: '.', ans: 'teacher' },
            { before: 'I get up at 7.30', options: ['and', 'but'], after: 'I check my emails.', ans: 'and' },
            { before: '', options: ["He's", 'Hes'], after: 'a waiter at that restaurant.', ans: "He's" },
            { before: 'She lives in', options: ['london', 'London'], after: 'with her husband.', ans: 'London' }
          ]
        }
      ]
    }
  ]
};
