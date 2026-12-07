// Oxford Navigate Elementary (A2) — Progress Test 2A: Units 4–6 (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'progress_test',
  unit: 2,
  title: 'Units 4–6',
  lessons: [
    {
      code: 'PT2',
      title: 'Progress Test 2: Units 4–6',
      desc: 'Comprehensive A2 review of Units 4–6: imperatives, past simple & places cloze, and reading comprehension on the history of Macy\'s (Listening & free writing/speaking excluded).',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. Holiday instructions',
          title: '3. Read the instructions for having a good holiday. Choose the correct answer from the words in italics.',
          hint: 'Select the positive or negative imperative that makes sense.',
          items: [
            { before: '', options: ['Always lose', "Don't lose"], after: 'your money, credit cards and passport.', ans: "Don't lose" },
            { before: '', options: ["Don't stay", 'Stay'], after: 'in the sun all day long.', ans: "Don't stay" },
            { before: '', options: ['Drink', "Don't drink"], after: "lots of water when it's hot.", ans: 'Drink' },
            { before: '', options: ['Take', "Don't take"], after: "a tourist guide book and map so you don't get lost.", ans: 'Take' },
            { before: '', options: ["Don't arrive", 'Arrive'], after: 'at the airport at least an hour before your flight.', ans: 'Arrive' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Grammar & Vocabulary',
          shortTitle: '4. Text completion',
          title: '4. Choose the best answers to complete the text.',
          hint: 'Read "An old friend" and choose the best answer for each gap.',
          passageTitle: 'An old friend',
          passage: [
            "Last week, I received an email from my old friend Yang and I (1) ___ very surprised. The last time we saw each other was twenty years ago because my family (2) ___ house when we were children. I remember he (3) ___ draw and paint very well, but there (4) ___ so many things I don't know about him now. Maybe he has (5) ___ children. What's his job? I have so many questions for him!",
            "I emailed him yesterday and said he could visit (6) ___. I hope he likes my house. It's small but (7) ___. It's in the centre of my town and there are many things to do. I want to take him to my favourite restaurant (8) ___ my house. There's also an interesting (9) ___ about the history of the town. Maybe we can go there. I'm (10) ___ excited about his visit - I just can't wait!"
          ],
          items: [
            { q: '(1) ...and I ___ very surprised.', options: ['are', 'were', 'was'], ans: 'was' },
            { q: '(2) ...because my family ___ house when we were children.', options: ['prepared', 'changed', 'moved'], ans: 'moved' },
            { q: '(3) I remember he ___ draw and paint very well...', options: ['could', "can't", 'can'], ans: 'could' },
            { q: "(4) ...but there ___ so many things I don't know about him now.", options: ['are', 'is', 'were'], ans: 'are' },
            { q: '(5) Maybe he has ___ children.', options: ['a', 'an', '– (no article)'], ans: '– (no article)' },
            { q: '(6) I emailed him yesterday and said he could visit ___.', options: ['last week', 'next month', 'a week ago'], ans: 'next month' },
            { q: "(7) It's small but ___.", options: ['modern', 'noisy', 'dirty'], ans: 'modern' },
            { q: '(8) I want to take him to my favourite restaurant ___ my house.', options: ['under', 'between', 'opposite'], ans: 'opposite' },
            { q: "(9) There's also an interesting ___ about the history of the town.", options: ['chemist', 'museum', 'airport'], ans: 'museum' },
            { q: "(10) I'm ___ excited about his visit - I just can't wait!", options: ['really', 'quite', 'a bit'], ans: 'really' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '5. Reading Q&A',
          title: '5. Read the text and answer the questions. Use one or two words or a number from the text for each answer.',
          hint: 'Write short answers using words or numbers from the text.',
          passageTitle: "Macy's",
          passage: [
            "The shop Macy's in New York is very famous all over the world, but it started as a small shop where people could buy dried foods. Rowland Hussey Macy was a businessman who wanted to make money. He opened a few more shops, but they didn't make much money and they all closed. But he was a strong personality and he believed that he could become rich. In 1858 at the age of thirty-six he opened Macy's on Sixth Avenue in New York. He decided on a red star as the shop's sign because he was a sailor before he owned Macy's. On the first day he didn't have many customers and at the end of the day he had just $11.06. But his shop started to become more popular and at the end of the year he made about $85,000. Macy died in 1877 but the shop continued to be in the Macy family until 1895.",
            "Macy's changed shopping in many ways. First, it introduced new products such as the tea bag and coloured bath towels. Also, it was the first shop to give one of the senior management jobs to a woman, Margaret Getchell. By 1902 Macy's was very large so it moved to Broadway. Macy's continued to be very popular and in 1918 its total sales were $36 million.",
            "The company gave jobs to many people from all over the world. It helped them to start a new life in New York and earn money for their families. In 1924 all the workers at Macy's organized a 'Thanksgiving Day Parade'. The workers dressed in colourful clothes and walked through the city singing and dancing to say thank you to their new country. Today the parade still happens and Macy's has shops all over the USA."
          ],
          items: [
            { q: "What did Macy's sell at first?", input: true, ans: ['dried foods', 'dried food'] },
            { q: "What happened to Macy's first shops?", input: true, ans: ['they closed', 'all closed', 'closed'] },
            { q: 'What picture did R. H. Macy choose for the outside of his shop?', input: true, ans: ['red star', 'a red star'] },
            { q: 'How much money did he make in the first year?', input: true, ans: ['$85,000', 'about $85,000', '85,000', '85000', '$85000'] },
            { q: 'When did the Macy family sell the shop?', input: true, ans: ['1895', 'in 1895'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '6. Reading T/F/NG',
          title: "6. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: "Macy's",
          passage: [
            "The shop Macy's in New York is very famous all over the world, but it started as a small shop where people could buy dried foods. Rowland Hussey Macy was a businessman who wanted to make money. He opened a few more shops, but they didn't make much money and they all closed. But he was a strong personality and he believed that he could become rich. In 1858 at the age of thirty-six he opened Macy's on Sixth Avenue in New York. He decided on a red star as the shop's sign because he was a sailor before he owned Macy's. On the first day he didn't have many customers and at the end of the day he had just $11.06. But his shop started to become more popular and at the end of the year he made about $85,000. Macy died in 1877 but the shop continued to be in the Macy family until 1895.",
            "Macy's changed shopping in many ways. First, it introduced new products such as the tea bag and coloured bath towels. Also, it was the first shop to give one of the senior management jobs to a woman, Margaret Getchell. By 1902 Macy's was very large so it moved to Broadway. Macy's continued to be very popular and in 1918 its total sales were $36 million.",
            "The company gave jobs to many people from all over the world. It helped them to start a new life in New York and earn money for their families. In 1924 all the workers at Macy's organized a 'Thanksgiving Day Parade'. The workers dressed in colourful clothes and walked through the city singing and dancing to say thank you to their new country. Today the parade still happens and Macy's has shops all over the USA."
          ],
          items: [
            { q: "Macy's had many new ideas about shopping.", options: ['T', 'F', 'NG'], ans: 'T' },
            { q: "Macy's gave the most important job in the shop to a woman.", options: ['T', 'F', 'NG'], ans: 'F' },
            { q: "People with lots of different nationalities worked for Macy's.", options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'The Thanksgiving Day Parade was for new workers only.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'At Thanksgiving the company gave thank-you presents to all its workers.', options: ['T', 'F', 'NG'], ans: 'NG' }
          ]
        }
      ]
    }
  ]
};
