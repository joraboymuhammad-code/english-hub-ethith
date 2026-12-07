// Oxford Navigate Elementary (A2) — Unit Test 6A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 6,
  title: 'The past',
  lessons: [
    {
      code: 'UT6',
      title: 'Unit Test 6: The past',
      desc: 'Past simple regular verbs, past time expressions, was/were, adverbs of degree, showing interest & reading about Florence Nightingale (Listening excluded).',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '1. Past simple text',
          title: '1. Complete the text with the correct past simple form of the verbs in the box.',
          hint: 'Type the past simple (-ed) form of the verbs in the box.',
          tip: 'Verbs: enter, finish, move, visit, work',
          items: [
            { before: "Jacob is a sports car driver and he lives in California, but he was born in the Czech Republic. When Jacob was young, his parents", after: "on their farm there, but they're retired now and they live in a small town near their old farm.", ans: 'worked' },
            { before: 'Jacob', after: 'to California last year to learn more about driving.', ans: 'moved' },
            { before: 'Last month, he', after: 'his first big race.', ans: 'entered' },
            { before: "Jacob's parents", after: 'California for the first time to watch him.', ans: 'visited' },
            { before: 'He', after: 'in third place - a very good result. His parents were very pleased for him.', ans: 'finished' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Past time expressions',
          title: '2. Choose the correct answer from the words in italics.',
          hint: 'Click the correct past time expression in each sentence.',
          items: [
            { before: "I was at my friend's house for dinner", options: ['the last night', 'last night'], after: '.', ans: 'last night' },
            { before: 'I was still at school', options: ['at 2008', 'in 2008'], after: '.', ans: 'in 2008' },
            { before: 'My sister was in Paris', options: ['in last December', 'last December'], after: '.', ans: 'last December' },
            { before: 'Trudi was at work', options: ['at 2.00 p.m. yesterday', 'in 2.00 p.m. yesterday'], after: '.', ans: 'at 2.00 p.m. yesterday' },
            { before: 'My brother was born', options: ['five years ago', 'ago five years'], after: '.', ans: 'five years ago' },
            { before: "I'm thirty-three now so I finished university", options: ['about ten years ago', 'in ten years ago'], after: '.', ans: 'about ten years ago' },
            { before: 'I passed my driving test', options: ['in 1999', 'last 1999'], after: '.', ans: 'in 1999' },
            { before: 'The last time I watched a film was', options: ['two weeks ago', 'in last two weeks'], after: '.', ans: 'two weeks ago' },
            { before: 'I visited the Amalfi coast', options: ['in the last summer', 'last summer'], after: '.', ans: 'last summer' },
            { before: 'Computers started to change the world', options: ['in the 20th century', 'last 20th century'], after: '.', ans: 'in the 20th century' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '3. was / were',
          title: "3. Complete the conversation with was / wasn't / were / weren't.",
          hint: "Type was, wasn't, were, or weren't in each gap.",
          lines: [
            { speaker: 'Liu', side: 'a', text: 'Hi Susie. How are you?' },
            { speaker: 'Susie', side: 'b', text: "I'm fine, thanks." },
            { speaker: 'Liu', side: 'a', text: 'Where {{1}} you last night, Susie?' },
            { speaker: 'Susie', side: 'b', text: 'I {{2}} at the cinema.' },
            { speaker: 'Liu', side: 'a', text: '{{3}} Rami and Sasha with you?' },
            { speaker: 'Susie', side: 'b', text: "No, they {{4}}. They {{5}} at Jemma's party. {{6}} you at Jemma's party too?" },
            { speaker: 'Liu', side: 'a', text: "No, I {{7}}. I {{8}} at my parents' house last night. My dad cooked his favourite meal, a big chicken curry with lots of rice, so we {{9}} very full afterwards. I stayed until midnight so I {{10}} tired when I got home." }
          ],
          key: {
            '1': 'were',
            '2': 'was',
            '3': 'Were',
            '4': ["weren't", 'were not'],
            '5': 'were',
            '6': 'Were',
            '7': ["wasn't", 'was not'],
            '8': 'was',
            '9': 'were',
            '10': 'was'
          }
        },
        {
          type: 'quick_choice',
          category: 'Vocabulary',
          shortTitle: '4. Adverbs of degree',
          title: '4. Read each pair of sentences a and b. Complete the sentences with the words shown.',
          hint: 'Click one of the two options (or type it) to complete each sentence in pairs 1–5.',
          items: [
            { before: '1a. Usually the weather is very warm in the summer but yesterday was a little windy so it felt', after: 'cold.', options: ['a bit', 'very'], ans: 'a bit' },
            { before: '1b. I decided to wear my winter coat, a hat, a scarf and gloves because it was', after: 'cold yesterday.', options: ['a bit', 'very'], ans: 'very' },
            { before: '2a. The train station is', after: 'close to my office. It takes two minutes to walk.', options: ['quite', 'very'], ans: 'very' },
            { before: '2b. I live', after: 'close to the sea. I can drive there in about an hour.', options: ['quite', 'very'], ans: 'quite' },
            { before: "3a. My uncle's house has ten bedrooms, five bathrooms and two large living rooms. It's", after: 'big.', options: ['a bit', 'really'], ans: 'really' },
            { before: "3b. These shoes are size 8 but they're", after: 'big for me. Do you have a pair in size 7?', options: ['a bit', 'really'], ans: 'a bit' },
            { before: '4a. Yesterday we went to a', after: "good restaurant. The food was fantastic and it was brilliant value. You'd like it, I think!", options: ['quite', 'very'], ans: 'very' },
            { before: '4b. The food was', after: 'good but not great. The view was the best thing about the café.', options: ['quite', 'very'], ans: 'quite' },
            { before: '5a. That book was', after: 'boring but I finished it anyway.', options: ['a bit', 'very'], ans: 'a bit' },
            { before: '5b. The film was', after: 'boring so we left the cinema before the end.', options: ['a bit', 'very'], ans: 'very' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Regular past verbs',
          title: '5. Complete the sentences with the past simple form of the verbs in the box.',
          hint: 'Choose the right verb from the box and write its past simple (-ed) form.',
          tip: 'Verbs: cook, enter, move, post, receive, shout, visit, wait, walk, work',
          items: [
            { before: 'Last week I', after: 'a competition to win a car.', ans: 'entered' },
            { before: 'We always', after: 'our cousins by the sea in the summer holidays when I was at school.', ans: 'visited' },
            { before: 'My parents', after: 'from the city to the countryside when I was born.', ans: 'moved' },
            { before: 'I', after: 'for a computer company for many years before I retired.', ans: 'worked' },
            { before: 'My daughter', after: 'a letter to her friend in Mexico.', ans: 'posted' },
            { before: 'I', after: 'Indian food for the first time yesterday.', ans: 'cooked' },
            { before: 'I', after: 'a phone call from my bank manager this morning.', ans: 'received' },
            { before: 'My friend and I', after: 'to the beach every day on holiday.', ans: 'walked' },
            { before: 'My wife', after: 'at me last night. It was her birthday and I totally forgot about it!', ans: 'shouted' },
            { before: 'I', after: 'for a very long time at the bus stop.', ans: 'waited' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Speaking',
          shortTitle: '6. Showing interest',
          title: '6. Complete the conversations with the words in the box.',
          hint: 'Drag or click the best reaction phrase for each conversation.',
          bank: ['awful', 'brilliant', 'nightmare', 'poor you', 'really'],
          items: [
            { before: 'A: "I passed my driving test yesterday. I\'m so happy."  B: "Wow, that\'s', after: '!"', ans: 'brilliant' },
            { before: 'A: "It took me two hours to get to work this morning."  B: "Oh no, what a', after: '!"', ans: 'nightmare' },
            { before: 'A: "I wasn\'t at work last week because I was sick."  B: "Oh,', after: '!"', ans: 'poor you' },
            { before: 'A: "My mobile phone was stolen from a café last week."  B: "Oh dear, that\'s', after: '!"', ans: 'awful' },
            { before: 'A: "I won the lottery yesterday!"  B: "No way,', after: '?"', ans: 'really' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. Reading questions',
          title: '7. Read the text. Complete the answers with no more than three words or a year from the text.',
          hint: 'Use exact words or a year from "The Lady with the Lamp".',
          passageTitle: 'The Lady with the Lamp',
          passage: [
            'Florence Nightingale was born in Italy in 1820. She was from a rich family. When she was just one year old, her family moved to England. Her life changed when she met a man called Sidney Herbert. Most women at that time were wives and mothers, but Florence wanted to look after the sick, so with his help, she decided to become a nurse. Sidney was an important man in the British government and he asked Florence to go to the war in Crimea by the Black Sea and help the sick soldiers. Florence arrived there in 1854 and started to work in a hospital. She worked for twenty hours a day. She cleaned the hospital, cooked food and cared for the sick men.',
            "At night, Florence talked to the men and wrote letters for them when they were too sick to write themselves. She carried a lamp at night so newspapers back in the UK called her 'The Lady with the Lamp'. Florence returned to the UK in 1856 and met the Queen. People were very pleased with her work and many gave her money, so in 1860, she started a school for nurses. Her teaching helped many nurses and improved hospitals all over the world."
          ],
          items: [
            { q: "Where did Florence Nightingale's family go when she was very young?", input: true, ans: ['England', 'to England'] },
            { q: 'Who helped her decide to be a nurse?', input: true, ans: ['Sidney Herbert', 'Sidney'] },
            { q: 'When did she go to Crimea?', input: true, ans: ['1854', 'in 1854'] },
            { q: 'Who did Florence meet after the war?', input: true, ans: ['the Queen', 'Queen'] },
            { q: 'What did she do in 1860?', input: true, ans: ['started a school', 'she started a school', 'started a school for nurses'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Florence timeline',
          title: '8. Read the text again. Complete the timeline for Florence Nightingale using words or numbers from the text.',
          hint: 'Type one word or year from the passage for each gap.',
          passageTitle: 'The Lady with the Lamp',
          passage: [
            'Florence Nightingale was born in Italy in 1820. She was from a rich family. When she was just one year old, her family moved to England. Her life changed when she met a man called Sidney Herbert. Most women at that time were wives and mothers, but Florence wanted to look after the sick, so with his help, she decided to become a nurse. Sidney was an important man in the British government and he asked Florence to go to the war in Crimea by the Black Sea and help the sick soldiers. Florence arrived there in 1854 and started to work in a hospital. She worked for twenty hours a day. She cleaned the hospital, cooked food and cared for the sick men.',
            "At night, Florence talked to the men and wrote letters for them when they were too sick to write themselves. She carried a lamp at night so newspapers back in the UK called her 'The Lady with the Lamp'. Florence returned to the UK in 1856 and met the Queen. People were very pleased with her work and many gave her money, so in 1860, she started a school for nurses. Her teaching helped many nurses and improved hospitals all over the world."
          ],
          items: [
            { q: '_____ - born in Italy  (1821 - family left Italy)', input: true, ans: '1820' },
            { q: '1854 - _____ in Crimea...', input: true, ans: 'arrived' },
            { q: '...and _____ for the men in the hospital.', input: true, ans: 'cared' },
            { q: 'She worked for twenty hours every _____.', input: true, ans: 'day' },
            { q: '1856 - _____ to the UK', input: true, ans: 'returned' }
          ]
        }
      ]
    }
  ]
};
