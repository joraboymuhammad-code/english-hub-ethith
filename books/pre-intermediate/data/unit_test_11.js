// Oxford Navigate Pre-Intermediate (B1) — Unit Test 11A: World (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 11,
  title: 'World',
  lessons: [
    {
      code: 'UT11',
      title: 'Unit Test 11: World',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Unit Test 11A covering global issues, phrasal verbs, news & media vocabulary, second conditional, World Food Programme reading, expressing opinions dialogue, key-word transformations, and used to (Listening sections 1–2 excluded).',
      exercises: [
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '3. Global issues',
          title: "3. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each sentence beginning (1–5) with the right ending (a–f).',
          left: [
            { n: 1, text: 'As the population of the world increases,' },
            { n: 2, text: 'There was a huge rise in unemployment here' },
            { n: 3, text: 'There is still no cure for cancer,' },
            { n: 4, text: 'Many countries have hotter summers now' },
            { n: 5, text: "Pollution in many of the world's largest cities" }
          ],
          right: [
            { l: 'a', text: 'when several IT companies moved to other countries.' },
            { l: 'b', text: 'because of global warming.' },
            { l: 'c', text: 'scientists must think about how to feed everyone.' },
            { l: 'd', text: 'is one of the biggest problems governments have to deal with.' },
            { l: 'e', text: 'because it has spread all over the world.' },
            { l: 'f', text: 'but scientists are trying hard to develop one.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'f', 4: 'b', 5: 'd' }
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '4. Phrasal verbs',
          title: '4. Complete the sentences with a, b or c.',
          hint: 'Choose the correct phrasal verb for each sentence.',
          items: [
            { stem: "I don't want to work for my boss any more. I think I'll __________ my own business.", options: ['take up', 'set up', 'give up'], ans: 'b' },
            { stem: "I was shocked when I saw Hans recently. He's __________ a lot of weight!", options: ['put down', 'carried on', 'put on'], ans: 'c' },
            { stem: "Learning a new language isn't easy, but you shouldn't __________. It'll get easier!", options: ['carry on', 'give up', 'find out'], ans: 'b' },
            { stem: 'The artist asked me to take the ice sculptures and __________ carefully on the table.', options: ['put them down', 'set them up', 'put them on'], ans: 'a' },
            { stem: "If you'd like to __________ more about global warming, check this website.", options: ['give up', 'find out', 'grow up'], ans: 'b' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '5. Journalism blog',
          title: "5. Complete the blog with the words or phrases in the box. There are four words or phrases that you don't need.",
          hint: 'Drag or tap the right news and media word or phrase into each space.',
          bank: ['natural disaster', 'car crash', 'report', 'spread', 'reach', 'social media', 'article', 'weekly', 'up to date'],
          items: [
            { before: 'My dad was a journalist, so from an early age I used to watch him getting ready to', after: 'the news in our local area.', ans: 'report' },
            { before: 'Seeing him do his job was one of the main reasons I decided to become a journalist myself, and I was lucky enough to get a job with one of our national newspapers. I was nervous about writing my first', after: '.', ans: 'article' },
            { before: "Unfortunately, it wasn't a very happy story. It was about a", after: '– the huge forest fires in California in the US in 2011.', ans: 'natural disaster' },
            { before: "Since then, I've written about all sorts of events. Nowadays, of course, the great thing is that people can always be", after: "with the news and what's happening in the world.", ans: 'up to date' },
            { before: 'Thanks to', after: ", people can find out what's happening in other countries before newspapers have time to print the story. Still, I'm sure newspapers will always be popular.", ans: 'social media' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '6. Second conditional',
          title: '6. Complete the sentences with the correct form of the verbs in brackets to make second conditional sentences.',
          hint: 'Use the past simple in the if-clause and would / wouldn\'t + infinitive in the main clause.',
          items: [
            {
              blanks: [
                { before: 'If I', after: '(earn) more money, I', ans: 'earned' },
                { before: '', after: '(not work) such long hours.', wide: true, ans: ["wouldn't work", 'would not work'] }
              ]
            },
            {
              blanks: [
                { before: 'Jan', after: '(go) to dance classes if he', ans: ['would go', "'d go"] },
                { before: '', after: '(have) more free time.', ans: 'had' }
              ]
            },
            {
              blanks: [
                { before: 'Kazumi', after: '(save) time if she', ans: ['would save', "'d save"] },
                { before: '', after: '(not have to) drive to work every day.', wide: true, ans: ["didn't have to", 'did not have to'] }
              ]
            },
            {
              blanks: [
                { before: 'If you', after: '(move) to another country,', ans: 'moved' },
                { before: '', after: '(you miss) your family?', wide: true, ans: 'would you miss' }
              ]
            },
            {
              blanks: [
                { before: 'If people', after: '(not be) so clever, there', ans: ["weren't", 'were not', "wasn't", 'was not'] },
                { before: '', after: '(not be) so many advances in science and medicine.', wide: true, ans: ["wouldn't be", 'would not be'] }
              ]
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. World Food Prog.',
          title: "7. Read the article about the World Food Programme. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: 'The World Food Programme',
          passage: [
            'The World Food Programme, or WFP, is part of a larger organization called the United Nations. The WFP was started in 1961, and its aim is to provide food for people all over the world, who, for a number of reasons, do not have enough to eat. The WFP is managed by a group of people from 36 member states, and the organization itself employs almost 12,000 people.',
            'Natural disasters mean that people can lose everything they own in minutes. The WFP tries to save lives and protect communities during natural disasters by providing food and helping people to rebuild their communities. A warning flag is the best way of saving lives when a natural disaster takes place, and the WFP has a very advanced system for collecting and looking at information on natural and man-made dangers. When the WFP sees that an emergency is not far off, it can order extra of anything it needs and move these products by lorry and ship, instead of by air. This saves time, money and lives.',
            "The WFP's projects also allow people to stop worrying about their next meal and build a future for themselves and their families. The organization educates people by showing them how to plant crops such as rice, and also how to look after them. It goes even further by helping farmers connect to reliable markets where they can get good prices for their goods when they sell them."
          ],
          items: [
            { q: 'The people who manage the WFP come mainly from European countries.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'After a natural disaster takes place, the WFP feeds people in the area.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'The WFP is unable to predict when a natural disaster will happen.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Air travel is the only type of transport used by the WFP.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'The WFP teaches farmers how to grow crops.', options: ['T', 'F', 'NG'], ans: 'T' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '8. Expressing opinions',
          title: '8. Complete the dialogue with suitable phrases for expressing opinions. The first letter of each word in the phrase has been given.',
          hint: 'Use the first-letter hints in brackets to type each complete opinion phrase.',
          lines: [
            { speaker: 'Markus', side: 'a', text: "I'm getting ready for my presentation next week." },
            { speaker: 'Angeliki', side: 'b', text: "Oh, what's it about?" },
            { speaker: 'Markus', side: 'a', text: 'Social media and the problems it causes.' },
            { speaker: 'Angeliki', side: 'b', text: "Well, {{1}} (i... m... o...) it doesn't cause too many problems." },
            { speaker: 'Markus', side: 'a', text: 'I think it does, actually. People spend far too much time these days posting stuff on Facebook or Twitter – often paying no attention to their families while doing so!' },
            { speaker: 'Angeliki', side: 'b', text: 'I {{2}} (t... y... p...) about people posting stuff, but you have to look at the bigger picture.' },
            { speaker: 'Markus', side: 'a', text: 'What do you mean?' },
            { speaker: 'Angeliki', side: 'b', text: "Well, social media's great for communicating with people all over the world. Sometimes it's the only way of letting people know what's going on, actually." },
            { speaker: 'Markus', side: 'a', text: "{{3}} (T..., b...) what about people's private lives? Is nothing private anymore? And another thing, I really don't need to know if my ex-classmate is 'feeling excited' because he's going to a rock concert!" },
            { speaker: 'Angeliki', side: 'b', text: "Oh, come on, don't take it so seriously! {{4}} (T... a g... p...) about people and their private lives, though. But actually, it's their choice, isn't it?" },
            { speaker: 'Markus', side: 'a', text: "{{5}} (T... r...). It is. But haven't you heard on the news about the increase in crime … all because people keep telling everyone in their 'status updates' they're at the airport just about to fly off for two weeks' holiday! That's the kind of thing I'm talking about." },
            { speaker: 'Angeliki', side: 'b', text: "I'm afraid we'll have to agree to disagree on this!" }
          ],
          key: {
            '1': 'in my opinion',
            '2': 'take your point',
            '3': ['True, but', 'True but'],
            '4': ["That's a good point", 'That is a good point'],
            '5': ["That's right", 'That is right']
          }
        },
        {
          type: 'fill_blank',
          category: 'Grammar & Vocabulary',
          shortTitle: '9. Key word rewrite',
          title: '9. Rewrite the following sentences so that the second sentence has the same meaning as the first, using the word given. Do not change the word given. Use between two and four words, including the word given.',
          hint: 'Write 2–4 words in each gap, including the key word in CAPITALS without changing it.',
          items: [
            { prompt: "You don't know what's going on because you don't watch the news.  [MIGHT]", before: 'If you watched the news,', after: "what's going on.", wide: true, ans: 'you might know' },
            { prompt: "You're always hungry by ten o'clock because you never eat breakfast.  [ATE]", before: "You wouldn't always be hungry by ten o'clock", after: '.', wide: true, ans: 'if you ate breakfast' },
            { prompt: 'Thanks to social media, news can now travel around the world in seconds.  [SPREAD]', before: 'Nowadays,', after: 'all over the world in seconds thanks to social media.', wide: true, ans: 'news can spread' },
            { prompt: 'Hideki continued to go to the gym after he hurt his shoulder.  [CARRIED]', before: 'Hideki', after: 'the gym after he hurt his shoulder.', wide: true, ans: 'carried on going to' },
            { prompt: "I think you're never too old to begin a new hobby.  [TAKE]", before: "I don't think you're ever too old", after: 'a new hobby.', wide: true, ans: 'to take up' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '10. used to',
          title: "10. Complete the text with the correct form of the verbs in brackets. Use used to, didn't use to, or Did … use to?",
          hint: 'Include the main verb in brackets (e.g. "used to write").',
          items: [
            { before: 'Computers', after: '(be) as small and light as they are now.', wide: true, ans: ["didn't use to be", 'did not use to be'] },
            { before: 'Early computers were large and heavy, and people', after: '(carry) them around.', wide: true, ans: ["didn't use to carry", 'did not use to carry'] },
            { before: '', after: '(you use) one of those? Then, after the invention of the internet, people began to use computers for other purposes.', wide: true, ans: 'Did you use to use' },
            { before: 'Long before the days of email, people', after: '(write) letters and send them to friends or relatives on the other side of the world.', wide: true, ans: 'used to write' },
            { before: 'People also', after: '(phone) their friends using large old-fashioned phones, but the invention of the smartphone changed all that.', wide: true, ans: 'used to phone' }
          ]
        }
      ]
    }
  ]
};
