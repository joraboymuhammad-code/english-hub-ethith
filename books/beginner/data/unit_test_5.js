// Oxford Navigate Beginner (A1) — Unit Test 5A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 5,
  mode: 'unit_test',
  title: 'Style and design — Unit Test 5',
  lessons: [
    {
      code: 'UT5',
      title: 'Unit Test 5: Style and design',
      desc: 'Linking words (and/but/because), adjectives, colours & clothes, adverbs of frequency, wh-questions & travel info (Listening excluded).',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Reading & Grammar',
          shortTitle: '1. and/but/because',
          title: '1. Choose the correct linking word in "Fashion in Tokyo".',
          hint: 'Read each sentence carefully and click the right connector.',
          items: [
            { before: 'Harajuku is in Tokyo, Japan. People come to Harajuku', options: ['but', 'because'], after: 'they love fashion.', ans: 'because' },
            { before: 'Young people here have unusual clothes', options: ['and', 'but'], after: 'they wear colourful shoes and hats.', ans: 'and' },
            { before: 'My sister, Keiko, is a student', options: ['because', 'and'], after: 'she lives near Harajuku.', ans: 'and' },
            { before: 'She loves the shops there', options: ['because', 'but'], after: 'they get new clothes every week.', ans: 'because' },
            { before: 'She always goes to Harajuku at the weekend,', options: ['and', 'but'], after: "she doesn't often buy clothes. They're very expensive.", ans: 'but' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Adjectives',
          title: '2. Complete the sentences with the missing adjectives.',
          hint: 'Write the complete adjective for each clue.',
          items: [
            { before: 'Hardeep lives in a new, (mo _ _ _ _)', after: 'flat.', ans: 'modern' },
            { before: 'I love their small, (be _ _ _ _ _ _ _)', after: 'house.', ans: 'beautiful' },
            { before: 'Buenos Aires is an old city with a lot of (in _ _ _ _ _ _ _ _ _)', after: 'buildings.', ans: 'interesting' },
            { before: "Gaudi's house in Barcelona is very (un _ _ _ _ _)", after: '.', ans: 'unusual' },
            { before: 'This building is (di _ _ _ _ _ _ _)', after: ", but I don't like it.", ans: 'different' },
            { before: 'The Pompidou in Paris is an (ex _ _ _ _ _ _)', after: 'museum.', ans: 'exciting' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Colours & clothes',
          title: '3. Complete the sentences with colours and clothes.',
          hint: 'Write the complete colour and clothing word in each blank.',
          items: [
            {
              blanks: [
                { before: 'My husband often wears a (gr _ _)', after: '', ans: ['grey', 'gray'] },
                { before: '(ja _ _ _ _)', after: 'to work.', ans: 'jacket' }
              ]
            },
            {
              blanks: [
                { before: 'Clara always has a (ye _ _ _ _)', after: '', ans: 'yellow' },
                { before: '(t _ _)', after: 'and brown trousers.', ans: 'top' }
              ]
            },
            {
              blanks: [
                { before: 'Our grandmother has a long (gr _ _ _)', after: '', ans: 'green' },
                { before: '(sk _ _ _)', after: '.', ans: 'skirt' }
              ]
            },
            {
              blanks: [
                { before: 'When we play football we wear (r _ _)', after: '', ans: 'red' },
                { before: '(tra _ _ _ _ _)', after: '.', ans: 'trainers' }
              ]
            },
            {
              blanks: [
                { before: 'I usually wear casual clothes - blue jeans and a (w _ _ _ _)', after: '', ans: 'white' },
                { before: '(T-s _ _ _ _)', after: '.', ans: ['T-shirt', 't-shirt'] }
              ]
            },
            {
              blanks: [
                { before: 'We need to wear (bl _ _ _)', after: '', ans: 'black' },
                { before: '(sh _ _ _)', after: 'at work.', ans: 'shoes' }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '4. Frequency adverbs',
          title: '4. Complete with the correct adverb of frequency and verb form.',
          hint: '100% = always, 90% = usually, 70% = often, 30% = sometimes, 0% = never. Remember word order with "be"!',
          items: [
            { before: 'We', after: '(go, 30%) shopping on Saturday morning.', ans: 'sometimes go' },
            { before: 'Your dad', after: '(work, 0%) at the weekend.', ans: 'never works' },
            { before: 'Boris', after: '(be, 100%) happy!', ans: ['is always', "'s always"] },
            { before: 'I', after: '(read, 90%) a book on the train.', ans: 'usually read' },
            { before: 'They', after: '(wear, 70%) casual clothes.', ans: 'often wear' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '5. Wh-questions',
          title: '5. Choose the correct answer to each question.',
          hint: 'Select a, b, or c for each question.',
          items: [
            { q: 'Where does Aaron wear smart clothes?', options: ['At work.', "Because he's a doctor.", 'From Monday to Friday.'], ans: 'At work.' },
            { q: 'When is the film?', options: ['At the Verdi Cinema.', "It's Superman.", 'At eight thirty.'], ans: 'At eight thirty.' },
            { q: 'Why do you go to work by bus?', options: ['From 7.00 to 7.30.', "Because I haven't got a car.", 'To the hospital.'], ans: "Because I haven't got a car." },
            { q: 'What sports do you play?', options: ['Football and rugby.', 'At the weekend.', 'Because I like basketball.'], ans: 'Football and rugby.' },
            { q: 'When does Fatma work?', options: ["She's a doctor.", 'In a big university.', "From nine o'clock to six o'clock."], ans: "From nine o'clock to six o'clock." }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Speaking',
          shortTitle: '6. Travel dialogues',
          title: '6. Put the lines in the correct order (write numbers 1-5 for Conv. 1, 1-4 for Conv. 2).',
          hint: 'Conversation 1 starts with line 1: "Excuse me, where do I buy a ticket?"',
          items: [
            { before: '[Conv 1] OK, thank you. Goodbye. -> Line #', after: '', ans: '5' },
            { before: '[Conv 1] It goes from Perin Nariman Street. -> Line #', after: '', ans: '4' },
            { before: '[Conv 1] You buy your ticket on the bus. -> Line #', after: '', ans: '2' },
            { before: '[Conv 1] Where does the bus go from? -> Line #', after: '', ans: '3' },
            { before: '[Conv 2] It leaves at 7.45. -> Line #', after: '', ans: '2' },
            { before: "[Conv 2] It's $30. -> Line #", after: '', ans: '4' },
            { before: '[Conv 2] How much is it to Taipei? -> Line #', after: '', ans: '3' },
            { before: '[Conv 2] Hello. What time is the next train to Taipei? -> Line #', after: '', ans: '1' }
          ]
        }
      ]
    }
  ]
};
