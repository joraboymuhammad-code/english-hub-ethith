// Oxford Navigate Beginner (A1) — Unit Test 3A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 3,
  mode: 'unit_test',
  title: 'People and possessions — Unit Test 3',
  lessons: [
    {
      code: 'UT3',
      title: 'Unit Test 3: People and possessions',
      desc: 'Parts of speech, adjectives & opposites, irregular plurals, have got, possessives & everyday expressions (Listening excluded).',
      exercises: [
        {
          type: 'word_classify',
          category: 'Reading & Vocabulary',
          shortTitle: '1. Word types',
          title: '1. Read the text and match the target words to the correct category.',
          hint: 'Text: "Tariq is a nurse, and he lives in a small flat in Mumbai. He hasn\'t got a car, but he\'s got a bicycle. His neighbours are his brothers, Hassan and Ali... Ali and his wife have got three young children, and they\'ve got a lovely house."',
          buckets: ['Noun (things)', 'Noun (people)', 'Noun (place)', 'Adjective'],
          words: [
            { word: 'car', bucket: 0 },
            { word: 'bicycle', bucket: 0 },
            { word: 'neighbours', bucket: 1 },
            { word: 'children', bucket: 1 },
            { word: 'Mumbai', bucket: 2 },
            { word: 'lovely', bucket: 3 }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Adjectives',
          title: '2. Choose the correct adjective.',
          hint: 'Click the adjective that fits the meaning.',
          items: [
            { before: "Enzo is at university. He's a", options: ['clever', 'hard'], after: 'man.', ans: 'clever' },
            { before: "Watch this! It's a", options: ['funny', 'friendly'], after: 'film.', ans: 'funny' },
            { before: 'Doctors have a', options: ['hard', 'clever'], after: 'job.', ans: 'hard' },
            { before: 'Cristina has got a', options: ['hard', 'friendly'], after: 'dog.', ans: 'friendly' },
            { before: 'This is a', options: ['great', 'clever'], after: "book. It's my favourite.", ans: 'great' },
            { before: 'Lisbon is a', options: ['funny', 'lovely'], after: 'city. I like it.', ans: 'lovely' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Opposites',
          title: '3. Complete the sentences with a/an + the opposite of the adjective.',
          hint: 'Example: Brazil is a hot country. (not cold) — write "a/an + opposite adjective".',
          items: [
            { before: "He's", after: 'man. (opposite of sad)', ans: 'a happy' },
            { before: "I've got", after: 'bicycle. (opposite of new)', ans: 'an old' },
            { before: "It's", after: 'country. (opposite of poor)', ans: 'a rich' },
            { before: 'Is that', after: 'mobile phone? (opposite of cheap)', ans: 'an expensive' },
            { before: "She hasn't got", after: 'car. (opposite of small)', ans: 'a big' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '4. Irregular plurals',
          title: '4. Complete the sentences with a singular or plural form of: child, man, person, woman.',
          hint: 'Example: Isak and Elias are brothers. They are clever men.',
          items: [
            { before: 'My', after: "work in a hospital. My son's a doctor and my daughter's a nurse.", ans: 'children' },
            { before: 'My father is a friendly', after: '.', ans: 'man' },
            { before: 'I like Anna and David. They are lovely', after: '.', ans: 'people' },
            { before: 'Elke has got one', after: ". His name is Johan, and he's six.", ans: 'child' },
            { before: 'Her grandmother is a funny', after: '.', ans: 'woman' },
            { before: 'My neighbours are three', after: '. They are sisters.', ans: 'women' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Correct have got',
          title: '5. Correct the underlined mistake in each sentence.',
          hint: 'Example: I got lovely friends. -> I\'ve',
          items: [
            { before: "[We's] got a dog. ->", after: 'got a dog.', ans: ["We've", 'We have'] },
            { before: "[You've got] sisters? ->", after: 'sisters?', ans: 'Have you got' },
            { before: "Their flat's very small, and they [aren't] got a pet. ->", after: 'got a pet.', ans: ["haven't", 'have not'] },
            { before: '[Have] she got a car? ->', after: 'she got a car?', ans: 'Has' },
            { before: "He's poor. He [not] got a job. ->", after: 'got a job.', ans: ["hasn't", 'has not'] },
            { before: 'A: Have they got a brother?  B: Yes, they [has]. ->', after: '', ans: 'have' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '6. Possessives',
          title: "6. Complete with a possessive determiner (her, his, my, our, their, your) and 's.",
          hint: "Example: This is Sylvia. Her husband's name is Alex.",
          items: [
            {
              blanks: [
                { before: 'Chen and Yan are at', after: 'grandfather', ans: 'their' },
                { before: '', after: 'house.', ans: "'s" }
              ]
            },
            {
              blanks: [
                { before: "You've got Sanjay", after: "book. It's in", ans: "'s" },
                { before: '', after: 'bag.', ans: 'your' }
              ]
            },
            {
              blanks: [
                { before: "We've got", after: 'brother', ans: 'our' },
                { before: '', after: 'keys.', ans: "'s" }
              ]
            },
            {
              blanks: [
                { before: 'David', after: 'wife has got', ans: "'s" },
                { before: '', after: 'car today.', ans: 'his' }
              ]
            },
            {
              blanks: [
                { before: "I don't know", after: 'friend', ans: 'my' },
                { before: '', after: 'address.', ans: "'s" }
              ]
            }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Speaking',
          shortTitle: '7. Everyday phrases',
          title: '7. Complete the conversations with the words in the box.',
          hint: 'Drag or click each word into the correct gap.',
          bank: ['bless', 'course', 'excuse', 'know', 'please', 'thanks', 'welcome', 'worry'],
          items: [
            { before: "A: Where's the museum?  B: Sorry, I don't", after: '.', ans: 'know' },
            { before: 'A: Tea?  B: Yes,', after: '.', ans: 'please' },
            { before: 'A: Can I sit here?  B: Yes, of', after: '.', ans: 'course' },
            { before: "A: Sorry I'm late.  B: That's OK. Don't", after: '.', ans: 'worry' },
            { before: 'A: Atishoo!  B:', after: 'you!', ans: 'bless' },
            { before: 'A:', after: "me. That's my seat.  B: I'm so sorry.", ans: 'excuse' },
            { before: "A: Thank you.  B: You're", after: '.', ans: 'welcome' },
            { before: 'A: After you.  B:', after: '.', ans: 'thanks' }
          ]
        }
      ]
    }
  ]
};
