// Oxford Navigate Elementary (A2) — Unit Test 3A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 3,
  title: 'The world of work',
  lessons: [
    {
      code: 'UT3',
      title: 'Unit Test 3: The world of work',
      desc: 'Jobs, work vocabulary, present simple questions & short answers, -er/-or job nouns, formal email, polite requests & reading (Listening excluded).',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Jobs',
          title: '1. Match 1–10 to the jobs in the box.',
          hint: 'Drag or click the matching job for each description.',
          bank: [
            'businesswoman',
            'dentist',
            'hairdresser',
            'journalist',
            'mechanic',
            'musician',
            'nurse',
            'photographer',
            'pilot',
            'student'
          ],
          items: [
            { before: 'I work at a hospital. I help sick people.', after: '', ans: 'nurse' },
            { before: 'I own my own company. I have a large office.', after: '', ans: 'businesswoman' },
            { before: 'I work with my hands. I repair cars.', after: '', ans: 'mechanic' },
            { before: 'I go to lots of different countries. I fly planes.', after: '', ans: 'pilot' },
            { before: 'I study history and geography at university.', after: '', ans: 'student' },
            { before: 'I play the guitar in a band.', after: '', ans: 'musician' },
            { before: "I keep people's teeth healthy.", after: '', ans: 'dentist' },
            { before: 'I work in lots of different places. I take pictures of people.', after: '', ans: 'photographer' },
            { before: "I cut people's hair and try to make them feel good.", after: '', ans: 'hairdresser' },
            { before: 'I work with a computer. I write for a newspaper.', after: '', ans: 'journalist' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '2. Work phrases',
          title: '2. Complete the sentences with the words and phrases in the box.',
          hint: 'Drag or click the correct word or phrase for each sentence.',
          bank: [
            'colleagues',
            'earn',
            'for a big company',
            'freelance',
            'from home',
            'long hours',
            'part-time',
            'retired',
            'salary',
            'unemployed'
          ],
          items: [
            { before: "Juan often doesn't leave his house all day. He works", after: '.', ans: 'from home' },
            { before: 'My', after: 'at work are nice people. They all work very hard.', ans: 'colleagues' },
            { before: 'Piotr works from 8.00 a.m. until 9.00 p.m.! He works very', after: '.', ans: 'long hours' },
            { before: "Linda enjoys her job but she doesn't", after: 'a lot of money.', ans: 'earn' },
            { before: 'Marcela works', after: 'in the mornings and then collects her children from school in the afternoons.', ans: 'part-time' },
            { before: "Xin doesn't work now he is seventy-five. He is", after: '.', ans: 'retired' },
            { before: 'Ozan works for a lot of different companies because he works', after: '.', ans: 'freelance' },
            { before: 'Mustafa has a very important job and he has a good', after: '.', ans: 'salary' },
            { before: 'Colin works', after: '. They have offices all over the world.', ans: 'for a big company' },
            { before: "Maryam doesn't have a job at the moment. She's", after: '.', ans: 'unemployed' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Grammar',
          shortTitle: '3. Questions & answers',
          title: '3. Match a question 1–5 to an answer a–e.',
          hint: 'Connect each question on the left to the correct answer on the right.',
          left: [
            { n: 1, text: "What's your job?" },
            { n: 2, text: 'Where do you work?' },
            { n: 3, text: 'Why do you work there?' },
            { n: 4, text: 'Who do you work with?' },
            { n: 5, text: 'How often do you go on holiday?' }
          ],
          right: [
            { l: 'a', text: 'Seven other teachers.' },
            { l: 'b', text: 'Because I enjoy working with children and my colleagues are very friendly.' },
            { l: 'c', text: 'Once a year, in the summer.' },
            { l: 'd', text: 'At a school near the city centre.' },
            { l: 'e', text: "I'm a teacher." }
          ],
          key: { 1: 'e', 2: 'd', 3: 'b', 4: 'a', 5: 'c' }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '4. Short answers',
          title: '4. Complete the positive and negative answers.',
          hint: 'Write the short positive and negative answer for each question (e.g. it is / it isn\'t).',
          layout: 'grid',
          items: [
            {
              head: '1. Is your job difficult?',
              blanks: [
                { before: 'Yes,', after: '.', ans: 'it is' },
                { before: 'No,', after: '.', ans: ["it isn't", "it's not", 'it is not'] }
              ]
            },
            {
              head: '2. Does Sylvia work in a hospital?',
              blanks: [
                { before: 'Yes,', after: '.', ans: 'she does' },
                { before: 'No,', after: '.', ans: ["she doesn't", 'she does not'] }
              ]
            },
            {
              head: '3. Do you work from home?',
              blanks: [
                { before: 'Yes,', after: '.', ans: 'I do' },
                { before: 'No,', after: '.', ans: ["I don't", 'I do not'] }
              ]
            },
            {
              head: '4. Are you a businessman?',
              blanks: [
                { before: 'Yes,', after: '.', ans: 'I am' },
                { before: 'No,', after: '.', ans: ["I'm not", 'I am not'] }
              ]
            },
            {
              head: '5. Does Helmut like his boss?',
              blanks: [
                { before: 'Yes,', after: '.', ans: 'he does' },
                { before: 'No,', after: '.', ans: ["he doesn't", 'he does not'] }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Verbs & -er nouns',
          title: '5. Complete the sentences with the correct word.',
          hint: 'Write the matching verb or noun ending in -er.',
          items: [
            { before: "I teach students. I'm a", after: '.', ans: 'teacher' },
            { before: "Dustin works on a farm. He's a", after: '.', ans: 'farmer' },
            { before: "Ellen bakes bread. She's a", after: '.', ans: 'baker' },
            { before: 'Carlos', after: "a bus. He's a bus driver.", ans: 'drives' },
            { before: "Nikolai manages lots of people. He's a", after: '.', ans: 'manager' },
            { before: 'Daniel', after: "pictures. He's a painter.", ans: 'paints' },
            { before: "Matt builds houses. He's a", after: '.', ans: 'builder' },
            { before: "This machine plays DVDs. It's a", after: '.', ans: 'DVD player' },
            { before: 'Ling', after: "books. She's a writer.", ans: 'writes' },
            { before: "Emma cleans offices. She's a", after: '.', ans: 'cleaner' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Writing',
          shortTitle: '6. Formal email',
          title: '6. Choose the best answers to complete the email.',
          hint: 'Read the job advert and email, then choose the best formal option for each gap.',
          passageTitle: 'CLEANERS WANTED! & Email to Mr Blanco',
          passage: [
            'CLEANERS WANTED! We need cleaners at our hotel in the holiday town of Benalmadre. You can work part-time (evenings only), or full-time. For more information, please contact Mr Blanco at manager@nicehoteles.com.',
            'TO: manager@nicehoteles.com | FROM: patricia@email.com | SUBJECT: Job advert for cleaners',
            '(1) _____ Mr Blanco,  (2) _____ about the advert for cleaners that you have at your hotel in Benalmadre. (3) _____ send me more information about it (4) _____?  (5) _____, Patricia Eche'
          ],
          items: [
            { q: 'Gap 1: _____ Mr Blanco,', options: ['Dear', 'Hello', 'Hi'], ans: 'Dear' },
            { q: 'Gap 2: _____ about the advert for cleaners that you have at your hotel in Benalmadre.', options: ['Can you let me know', "I'm writing", 'Can I ask you'], ans: "I'm writing" },
            { q: 'Gap 3: _____ send me more information about it...', options: ['You can', 'Can we', 'Could you'], ans: 'Could you' },
            { q: 'Gap 4: ...send me more information about it _____?', options: ['thanks', 'please', 'many thanks'], ans: 'please' },
            { q: 'Gap 5: _____, Patricia Eche', options: ['Yours sincerely', 'Love', 'All the best'], ans: 'Yours sincerely' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. Making requests',
          title: '7. Complete the conversation with the phrases in the box.',
          hint: 'Drag, click, or type the correct phrase into each gap.',
          bank: ['Can I', 'Can we', 'could you', "I'm afraid not", 'Of course'],
          lines: [
            { speaker: 'Yasir', side: 'a', text: 'Hi Ivan. How are you?' },
            { speaker: 'Ivan', side: 'b', text: 'Hi Yasir! Good thanks. {{1}} sit with you?' },
            { speaker: 'Yasir', side: 'a', text: '{{2}}. This seat is free. Did you do your homework?' },
            { speaker: 'Ivan', side: 'b', text: 'Yes, but {{3}} help me with this question please?' },
            { speaker: 'Yasir', side: 'a', text: 'Sure. Have a look at my answer.' },
            { speaker: 'Ivan', side: 'b', text: 'Oh, my answer is the same as yours! And what about this afternoon? {{4}} study together after lunch?' },
            { speaker: 'Yasir', side: 'a', text: 'Today? {{5}}. I have a class this afternoon.' }
          ],
          key: {
            '1': 'Can I',
            '2': 'Of course',
            '3': 'could you',
            '4': 'Can we',
            '5': ["I'm afraid not", 'I am afraid not']
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Reading: Jobs',
          title: '8. Read the text. Match the person 1–5 to a good thing about their job a–e.',
          hint: 'Choose the correct letter (a, b, c, d, or e) for each person.',
          passageTitle: 'What do you like about your job?',
          passage: [
            "Maria: Sometimes I do things alone at the office but sometimes my team works together in a group. I prefer to work in a group because you can help each other more and it's more fun.",
            "Bernard: My job is interesting because I give travel advice to so many different people every day. I work at the tourist information and ticket desk in a big train station. It's great to try to help people.",
            "Simone: I work in a small office and I work with computers. It's very busy and sometimes the work is quite difficult, but my boss always helps me. He teaches me a lot about the job.",
            "Naomi: I work for a holiday company. I travel all around the world looking for good hotels and restaurants. I talk to lots of different people and I really love this part of the job.",
            "Abdi: I'm a farmer. We mainly produce fruit and vegetables, but we keep cows and goats too. I love the fresh air. I wouldn't like to be in an office all day long. It's sometimes a hard job but it's never boring because every day is different.",
            'Options:  a = helping visitors  |  b = meeting people in new places  |  c = working outside  |  d = working with other people  |  e = learning from my manager'
          ],
          items: [
            { q: 'Maria', options: ['a', 'b', 'c', 'd', 'e'], ans: 'd' },
            { q: 'Bernard', options: ['a', 'b', 'c', 'd', 'e'], ans: 'a' },
            { q: 'Simone', options: ['a', 'b', 'c', 'd', 'e'], ans: 'e' },
            { q: 'Naomi', options: ['a', 'b', 'c', 'd', 'e'], ans: 'b' },
            { q: 'Abdi', options: ['a', 'b', 'c', 'd', 'e'], ans: 'c' }
          ]
        }
      ]
    }
  ]
};
