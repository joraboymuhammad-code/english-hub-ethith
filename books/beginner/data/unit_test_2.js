// Oxford Navigate Beginner (A1) — Unit Test 2A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 2,
  mode: 'unit_test',
  title: 'Questions — Unit Test 2',
  lessons: [
    {
      code: 'UT2',
      title: 'Unit Test 2: Questions',
      desc: 'Subject pronouns, jobs, prepositions of place, numbers 11-100, this/that/these/those & telling the time (Listening excluded).',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading & Grammar',
          shortTitle: '1. Pronouns',
          title: '1. Read the text and write the correct subject pronoun for each person or thing.',
          hint: 'Use: he, she, it, we, or they.',
          passageTitle: 'My friends Zeynep and Bruno',
          passage: [
            "In the photo are my friends, Zeynep and Bruno. We're on holiday in the photo. Zeynep is from Turkey. She's an English teacher in a school. Bruno is from Denmark. He's a doctor at a hospital in Antalya. It's next to Zeynep's school. They live in a flat in Antalya."
          ],
          items: [
            { q: 'Bruno ->', input: true, ans: 'he' },
            { q: 'Zeynep, Bruno and I ->', input: true, ans: 'we' },
            { q: 'the hospital ->', input: true, ans: 'it' },
            { q: 'Zeynep ->', input: true, ans: 'she' },
            { q: 'Zeynep and Bruno ->', input: true, ans: 'they' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '2. Jobs',
          title: '2. Complete the sentences with the jobs in the box.',
          hint: 'There are two jobs you do not need.',
          bank: ['engineer', 'nurse', 'shop assistant', 'student', 'taxi driver', 'teacher', 'waiter'],
          items: [
            { before: 'Juan is a', after: 'at Basurto Hospital.', ans: 'nurse' },
            { before: "I'm a", after: 'at a Russian restaurant.', ans: 'waiter' },
            { before: "She's here to study. She's a", after: 'at the university.', ans: 'student' },
            { before: 'Eva is an English', after: 'at a language school in Dubai.', ans: 'teacher' },
            { before: 'A: Is Cedric a', after: '?  B: Yes, at a bookshop on Melton Street.', ans: 'shop assistant' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Grammar',
          shortTitle: '3. Place phrases',
          title: '3. Match beginnings 1-5 with endings A-E.',
          hint: 'Click a left phrase, then click its matching right ending.',
          left: [
            { n: '1', t: 'The museum is on' },
            { n: '2', t: 'Big Ben is in' },
            { n: '3', t: 'We are near' },
            { n: '4', t: 'Stefan is at a restaurant' },
            { n: '5', t: 'Your flat is next' }
          ],
          right: [
            { l: 'A', t: 'London.' },
            { l: 'B', t: 'in Chinatown.' },
            { l: 'C', t: 'the station.' },
            { l: 'D', t: 'to the hospital.' },
            { l: 'E', t: 'Jerrold Street.' }
          ],
          key: { '1': 'E', '2': 'A', '3': 'C', '4': 'B', '5': 'D' }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Numbers',
          title: '4. Write the numbers in words.',
          hint: 'Hyphen or space both accepted (e.g. sixty-six / sixty six).',
          items: [
            { before: '100 ->', after: '', ans: ['one hundred', 'a hundred'] },
            { before: '66 ->', after: '', ans: ['sixty-six', 'sixty six'] },
            { before: '13 ->', after: '', ans: 'thirteen' },
            { before: '47 ->', after: '', ans: ['forty-seven', 'forty seven'] },
            { before: '17 ->', after: '', ans: 'seventeen' },
            { before: '81 ->', after: '', ans: ['eighty-one', 'eighty one'] },
            { before: '50 ->', after: '', ans: 'fifty' },
            { before: '74 ->', after: '', ans: ['seventy-four', 'seventy four'] }
          ]
        },
        {
          type: 'match_lines',
          category: 'Grammar',
          shortTitle: '5. Questions & answers',
          title: '5. Match questions 1-6 with answers A-F.',
          hint: 'Connect each question to the matching response.',
          left: [
            { n: '1', t: "What's this in English?" },
            { n: '2', t: 'What are those in English?' },
            { n: '3', t: 'Is he a doctor?' },
            { n: '4', t: 'Is Maria in Spain?' },
            { n: '5', t: 'Are these your friends?' },
            { n: '6', t: 'Is that a wallet?' }
          ],
          right: [
            { l: 'A', t: "They're keys." },
            { l: 'B', t: 'Yes, she is.' },
            { l: 'C', t: 'Yes, they are.' },
            { l: 'D', t: "No, it isn't." },
            { l: 'E', t: "No, he isn't." },
            { l: 'F', t: "It's a tablet." }
          ],
          key: { '1': 'F', '2': 'A', '3': 'E', '4': 'B', '5': 'C', '6': 'D' }
        },
        {
          type: 'word_order',
          category: 'Speaking',
          shortTitle: '6. Telling the time',
          title: '6. Put the words in order to ask and tell the time.',
          hint: 'Click the words in the right order.',
          items: [
            { words: ["time's", 'what', 'film', 'the'], ans: ["What time's the film", "What time's the film?"] },
            { words: ['at', 'thirty', 'eight', "it's"], ans: ["It's at eight thirty", "It's at eight thirty."] },
            { words: ['is', 'time', 'party', 'what', 'the'], ans: ['What time is the party', 'What time is the party?'] },
            { words: ['it', 'excuse me,', 'time', 'what', 'is'], ans: ['Excuse me, what time is it', 'Excuse me, what time is it?'] },
            { words: ['to', 'from', "eleven o'clock", 'nine thirty', "it's"], ans: ["It's from nine thirty to eleven o'clock", "It's from nine thirty to eleven o'clock."] }
          ]
        }
      ]
    }
  ]
};
