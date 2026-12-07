// Oxford Navigate Beginner (A1) — Progress Test 3A: Units 8-10 (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 3,
  mode: 'progress_test',
  title: 'Units 8-10 — Progress Test 3',
  lessons: [
    {
      code: 'PT3',
      title: 'Progress Test 3: Units 8-10',
      desc: 'Comprehensive A1 review of Units 8-10: past simple (regular/irregular), object pronouns, ago, going to, would like, reading & invitations (Listening excluded).',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '1. Past & future plans',
          title: "1. Look at Helmut's diary (Today = Monday 1 July) and choose the correct options.",
          hint: 'Fri 28 Jun: beach with Sandi | Sat 29 Jun: cinema | Sun 30 Jun: study for exam | Mon 1 Jul (TODAY): English exam | Tue 2 Jul: call parents | Wed 3 Jul: dinner with Caroline | Thu 4 Jul: holiday in Stuttgart.',
          items: [
            { before: '1a.', options: ['Last', 'Next'], after: 'week, he and Sandi went to the beach.', ans: 'Last' },
            { before: '1b. Last week, he and Sandi', options: ['went', 'go'], after: 'to the beach.', ans: 'went' },
            { before: '2. He saw a film', options: ['two days ago', 'for two days'], after: '.', ans: 'two days ago' },
            { before: '3a.', options: ['In', 'On'], after: "Sunday he didn't go to the cinema.", ans: 'On' },
            { before: '3b. On Sunday he', options: ["didn't", "wasn't"], after: 'go to the cinema.', ans: "didn't" },
            { before: '4. Yesterday he', options: ['studies', 'studied'], after: 'for an English exam.', ans: 'studied' },
            { before: '5. Tomorrow he', options: ["isn't going to", "doesn't go to"], after: 'call Caroline.', ans: "isn't going to" },
            { before: '6a.', options: ['Tomorrow', 'The day after tomorrow'], after: 'he and Caroline are going to have dinner.', ans: 'The day after tomorrow' },
            { before: '6b. The day after tomorrow he and Caroline', options: ['is going to', 'are going to'], after: 'have dinner.', ans: 'are going to' },
            { before: '7. On the 4', options: ['th', 'rd'], after: "of July he's on holiday.", ans: 'th' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary & Grammar',
          shortTitle: '2. Complete words',
          title: '2. Complete the missing words using the first-letter clues.',
          hint: 'Write the FULL word(s) in each blank.',
          items: [
            { before: 'I slept (b _ _ _ _)', after: "last night, so I'm tired today.", ans: 'badly' },
            { before: 'My grandmother (w _ _  b _ _ _)', after: 'in 1934.', ans: 'was born' },
            { before: 'He arrived late to work because he (m _ _ _ _ _)', after: 'his train.', ans: 'missed' },
            { before: 'This film has an (u _ _ _ _ _ _)', after: "story. It's very different.", ans: 'unusual' },
            { before: "Tom's going to (c _ _ _ _ _)", after: "jobs. He doesn't like working at the supermarket.", ans: 'change' },
            { before: '(W _ _ _ _)', after: 'you like an orange juice?', ans: 'Would' },
            { before: 'He (s _ _ _)', after: 'his old car last month, and then he bought a motorbike.', ans: 'sold' },
            { before: '(W _ _ _)', after: 'your parents at home yesterday?', ans: 'Were' },
            { before: 'Our teacher gives (u _)', after: 'a lot of work!', ans: 'us' },
            { before: "I like juice, but I don't like drinking (m _ _ _)", after: '.', ans: 'milk' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '3. Reading Q&A',
          title: '3. Read the text about Jose Mujica and answer the questions.',
          hint: 'Write short, clear answers based on the text.',
          passageTitle: 'Jose Mujica — "The poor president"',
          passage: [
            "Jose Mujica was president of Uruguay from 2010 to 2015. Mujica was born in 1935, so he was an old man when he was president. He was an unusual president, because he didn't wear smart clothes and he didn't have a big house. He gave his money to charity, so people called him 'the poor president.'",
            "Mujica lives on a small farm near Montevideo. Many people visit him there. They like talking to him. He loves animals and he's got an old dog called Manuela."
          ],
          items: [
            { q: 'When was Jose Mujica president?', input: true, ans: ['from 2010 to 2015', '2010 to 2015', '2010-2015'] },
            { q: 'Did Mujica wear casual clothes to work?', options: ['Yes, he did.', "No, he didn't."], ans: 'Yes, he did.' },
            { q: "Why did people call Mujica 'the poor president'?", options: ['Because he gave his money to charity.', 'Because he lost his job.', 'Because he had no food.'], ans: 'Because he gave his money to charity.' },
            { q: 'Where does Mujica live now?', input: true, ans: ['on a small farm near Montevideo', 'a small farm near Montevideo', 'near Montevideo', 'on a farm near Montevideo', 'on a small farm'] },
            { q: "What is his dog's name?", input: true, ans: 'Manuela' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Reading & Vocabulary',
          shortTitle: '4. Summer blog',
          title: '4. Complete the blog post with the phrases in the box.',
          hint: 'There is one phrase you do not need.',
          bank: ['five years', 'move abroad', 'my friends', 'our bikes', 'raise money', 'really excited'],
          lines: [
            { speaker: 'Summer Blog', parts: ["I've got great plans for this summer, and I'm ", { gap: '1' }, "! I'm going to fly to Japan and visit ", { gap: '2' }, '. They live in Osaka. We were at school together, but the last time I saw them was ', { gap: '3' }, ' ago.'] },
            { speaker: 'Plans', parts: ["We're going to travel to Fuji-Hakone-Izu Park. It's a beautiful park, and we're going to ride ", { gap: '4' }, " there. It isn't going to be easy! We're also going to ", { gap: '5' }, ' for a charity. The charity helps a hospital in Osaka. We want to raise $1,500.'] }
          ],
          key: {
            '1': 'really excited', '2': 'my friends', '3': 'five years', '4': 'our bikes', '5': 'raise money'
          }
        },
        {
          type: 'circle_opt',
          category: 'Writing & Reading',
          shortTitle: '5. Invitation emails',
          title: '5. Choose the correct option in Hana\'s invitation and Anja\'s reply.',
          hint: 'Click the word that makes sense in each sentence.',
          items: [
            { before: 'Dear Anja, Please', options: ['join', 'come'], after: 'us for our town festival on Saturday.', ans: 'join' },
            { before: "It's going to be", options: ['boring', 'amazing'], after: '! This year, there is music and dancing.', ans: 'amazing' },
            { before: '', options: ['Then', 'That'], after: ', there is a funny film ...', ans: 'Then' },
            { before: '... there is a', options: ['hard', 'funny'], after: 'film,', ans: 'funny' },
            { before: 'and', options: ['after', 'from'], after: 'that there is a BBQ.', ans: 'after' },
            { before: 'The weather is going to be warm and', options: ['snowy', 'sunny'], after: '.', ans: 'sunny' },
            { before: 'Can you', options: ['run', 'come'], after: '?  Hana', ans: 'come' },
            { before: 'Hi Hana,', options: ['Many', 'A lot'], after: 'thanks for the invitation.', ans: 'Many' },
            { before: 'The festival', options: ['sounds', 'sees'], after: 'great!', ans: 'sounds' },
            { before: "I'm so", options: ['difficult', 'sorry'], after: ", but I can't come because I'm going to a birthday party.", ans: 'sorry' }
          ]
        }
      ]
    }
  ]
};
