// Oxford Navigate Intermediate (B1+) — Unit Test 8A: Choices (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 8,
  title: 'Choices',
  lessons: [
    {
      code: 'UT8',
      title: 'Unit Test 8: Choices',
      desc: 'Official Oxford Navigate Intermediate (B1+) Unit Test 8A covering healthy lifestyle vocabulary, Being your own boss reading & s-definitions, personality adjectives, prefixes (in-/over-/mis-/re-), unreal conditionals, real conditionals (if/unless/will/won\'t), and presentation signposting (Listening excluded).',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '3. Healthy lifestyle',
          title: "3. Complete the text with words/phrases from the box. There are two words/phrases that you don't need.",
          hint: 'Drag or tap the right word or phrase into each space in the text.',
          bank: [
            'balanced diet',
            'cultural activities',
            'healthcare',
            'physical activity',
            'pollution',
            'strong economy',
            'volunteer'
          ],
          items: [
            {
              before: "In today's society, it can be difficult to stay healthy. Some of these reasons are internal: many people may have stressful jobs, for example. Other factors are external: for example, if you live in a city, then levels of",
              after: 'are likely to be high. But there are measures all of us can take to try to ensure a healthier lifestyle.',
              ans: 'pollution'
            },
            {
              before: 'Firstly, it always helps to have a',
              after: 'so that you get a good variety of different types of food.',
              ans: 'balanced diet'
            },
            {
              before: "It's important too to do some kind of",
              after: 'on a regular basis – even walking just an hour each day can make a big difference.',
              ans: 'physical activity'
            },
            {
              before: 'Studies have also shown that working as a',
              after: 'and helping others can actually improve your own health.',
              ans: 'volunteer'
            },
            {
              before: 'Finally, having an active social life is a positive thing. People who go out and enjoy',
              after: 'like the cinema or theatre tend to be less stressed than those who spend a lot of time alone.',
              ans: 'cultural activities'
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '4. Microbusinesses table',
          title: '4. Read the text about being your own boss. Then complete the table. Use one or two words from the text for each answer.',
          hint: 'Use 1 or 2 exact words from "Being your own boss" for each gap (1–5).',
          passageTitle: 'Being your own boss',
          passage: [
            "All over the world, people are choosing to leave large companies in order to start their own businesses. In the UK, for example, the number of people working for themselves has increased 30% in around the last ten years, which means that around 15% of the workforce are working for themselves. In a world where job security and money are generally considered of great importance, it is interesting to see such large numbers of people taking the decision to 'go it alone'.",
            "Many of these companies are known as 'microbusinesses', meaning they work on a very small scale, with few (if any) employees. There could be one or two people running a small business which they themselves own. Microbusinesses that don't have any employees avoid all of the complicated paperwork that would otherwise be needed. There are many other benefits to running a small business. For example, you are your own boss and don't have to answer to anyone else, so you can run things as you want to and make your own decisions. You can also organize your own workload and decide how many hours you want to work. There is also more flexibility in choosing when you work, which is ideal for people with young children, or for those who want to fit different things into the normal working week, including hobbies. In fact, many people choose to start their own business based on a hobby or interest that they want to develop further.",
            'Of course the disadvantages are that you are completely responsible for the success or failure of your business, and you may find yourself having to work long hours, especially at the beginning, to make any money. If the microbusiness is your only source of income, it could be a disaster if things go wrong. And the possible stress involved can affect your personal life and work–life balance. However, the majority of people running microbusinesses do say that they are happier and more satisfied, because they have more control, more freedom and get more meaning from their work.'
          ],
          items: [
            { q: '[Advantage] No (1) ___ if no employees.', input: true, ans: ['complicated paperwork', 'paperwork'] },
            { q: '[Advantage] Greater flexibility for parents of (2) ___.', input: true, ans: 'young children' },
            { q: '[Advantage] Able to fit in (3) ___ and other activities.', input: true, ans: 'hobbies' },
            { q: '[Disadvantage] Only you are (4) ___ if business fails.', input: true, ans: 'responsible' },
            { q: '[Disadvantage] May need to work a lot of (5) ___ at first.', input: true, ans: ['hours', 'long hours'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Vocabulary',
          shortTitle: '5. S-word definitions',
          title: "5. Read the text again. Then find words in the text that match these definitions. All of the words begin with 's'.",
          hint: 'Find the exact word beginning with "s" from the passage for each definition.',
          passageTitle: 'Being your own boss',
          passage: [
            "All over the world, people are choosing to leave large companies in order to start their own businesses. In the UK, for example, the number of people working for themselves has increased 30% in around the last ten years, which means that around 15% of the workforce are working for themselves. In a world where job security and money are generally considered of great importance, it is interesting to see such large numbers of people taking the decision to 'go it alone'.",
            "Many of these companies are known as 'microbusinesses', meaning they work on a very small scale, with few (if any) employees. There could be one or two people running a small business which they themselves own. Microbusinesses that don't have any employees avoid all of the complicated paperwork that would otherwise be needed. There are many other benefits to running a small business. For example, you are your own boss and don't have to answer to anyone else, so you can run things as you want to and make your own decisions. You can also organize your own workload and decide how many hours you want to work. There is also more flexibility in choosing when you work, which is ideal for people with young children, or for those who want to fit different things into the normal working week, including hobbies. In fact, many people choose to start their own business based on a hobby or interest that they want to develop further.",
            'Of course the disadvantages are that you are completely responsible for the success or failure of your business, and you may find yourself having to work long hours, especially at the beginning, to make any money. If the microbusiness is your only source of income, it could be a disaster if things go wrong. And the possible stress involved can affect your personal life and work–life balance. However, the majority of people running microbusinesses do say that they are happier and more satisfied, because they have more control, more freedom and get more meaning from their work.'
          ],
          items: [
            { q: '1. a guarantee that something is safe (s _ _ _ _ _ _ _)', input: true, ans: 'security' },
            { q: '2. the size of something (s _ _ _ _)', input: true, ans: 'scale' },
            { q: '3. the fact of achieving something that you want (s _ _ _ _ _ _)', input: true, ans: 'success' },
            { q: '4. pressure or worry caused by problems (s _ _ _ _ _)', input: true, ans: 'stress' },
            { q: '5. happy or pleased (s _ _ _ _ _ _ _ _)', input: true, ans: 'satisfied' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '6. Character adjectives',
          title: '6. Choose the correct answer from the words in italics.',
          hint: 'Tap the correct adjective in each sentence.',
          items: [
            { before: "I remember my father insisting on dancing with my friends at my sixteenth birthday party. I've never been so", options: ['embarrassed', 'educated'], after: 'in my life!', ans: 'embarrassed' },
            { before: 'It was so', options: ['kind', 'lucky'], after: "of our neighbours to offer to look after our pets while we're on holiday.", ans: 'kind' },
            { before: 'According to the news, an incredibly', options: ['brave', 'generous'], after: 'teenager jumped into the sea to rescue some children who had fallen out of a boat.', ans: 'brave' },
            { before: 'Very few people are', options: ['ordinary', 'lucky'], after: 'enough to ever win the lottery, but millions live in hope!', ans: 'lucky' },
            { before: "It must be very difficult for anyone who's", options: ['afraid', 'heroic'], after: 'of flying – most of us just take it for granted nowadays.', ans: 'afraid' },
            { before: "It's unlikely that anyone will ever find out who was really", options: ['responsible', 'honest'], after: 'for the crime.', ans: 'responsible' },
            { before: "Don't you think it was", options: ['calm', 'selfish'], after: 'of Marco not to offer you a lift home when you live in the same street?', ans: 'selfish' },
            { before: "If I were you, I'd be", options: ['ordinary', 'honest'], after: "if she asks your opinion; she'll only find out if you're lying.", ans: 'honest' },
            { before: 'When Artur got to the airport security desk, he was', options: ['embarrassed', 'generous'], after: "to find that he'd left his passport at home.", ans: 'embarrassed' },
            { before: 'Relaxing activities such as yoga may be helpful as a way of keeping', options: ['crazy', 'calm'], after: 'before interviews or exams.', ans: 'calm' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '7. Prefixes',
          title: "7. Complete the sentences with the correct form of the words from the box. Use the prefix in-, over-, mis- or re-. There are two words that you don't need.",
          hint: 'Add the right prefix (in-, over-, mis- or re-) and change the word form if necessary.',
          tip: 'Box: appear | arrange | behave | convenient | priced | spend | understand',
          items: [
            { before: 'You must have', after: "the directions. This is nowhere near the part of town where we're meant to be.", ans: 'misunderstood' },
            { before: "If you can't make the meeting on Monday morning, you'll just have to", after: 'it.', ans: 'rearrange' },
            { before: 'Our flight was cancelled due to bad weather, which was extremely', after: '.', ans: 'inconvenient' },
            { before: 'After going missing in 1926, the writer Agatha Christie', after: 'ten days later at a hotel, using a different name.', ans: 'reappeared' },
            { before: 'Many people are guilty of', after: "on things they don't really need, like clothes or jewellery.", ans: 'overspending' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Grammar',
          shortTitle: '8a. Conditional matching',
          title: '8a. Match 1–6 to a–f.',
          hint: 'Connect each sentence half (1–6) with its matching ending (a–f). Item 1 is an example.',
          left: [
            { n: 1, text: "If I didn't need it on Saturday ...", example: true },
            { n: 2, text: 'In a survey of 100 people, thirty-four of them said that if they won the lottery ...' },
            { n: 3, text: 'Gerard would choose Penelope Cruz ...' },
            { n: 4, text: 'The time it takes you to get to work would be shorter ...' },
            { n: 5, text: 'We could decorate the house ...' },
            { n: 6, text: "If people couldn't make their own choices ..." }
          ],
          right: [
            { l: 'a', text: '... ___ by bus. (go)' },
            { l: 'b', text: '... ___ more money. (have)' },
            { l: 'c', text: '... ___ their jobs. (not/leave)' },
            { l: 'd', text: '... ___ very unhappy. (be)' },
            { l: 'e', text: '... ___ anyone in the world. (meet)' },
            { l: 'f', text: '... I would lend you my car. (lend)', example: true }
          ],
          key: { 1: 'f', 2: 'c', 3: 'e', 4: 'a', 5: 'b', 6: 'd' }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8b. Unreal conditionals',
          title: '8b. Complete the matched sentences with an unreal conditional. Use the verbs in brackets.',
          hint: 'Include the subject (and "if" where needed) plus the correct unreal conditional verb form.',
          items: [
            { before: "If I didn't need it on Saturday,", after: 'you my car. (lend)', example: 'I would lend' },
            { before: 'In a survey of 100 people, thirty-four of them said that if they won the lottery,', after: 'their jobs. (not/leave)', wide: true, ans: ["they wouldn't leave", 'they would not leave'] },
            { before: 'Gerard would choose Penelope Cruz', after: 'anyone in the world. (meet)', wide: true, ans: ['if he could meet', 'if he met'] },
            { before: 'The time it takes you to get to work would be shorter', after: 'by bus. (go)', wide: true, ans: ['if you went', 'if you could go'] },
            { before: 'We could decorate the house', after: 'more money. (have)', wide: true, ans: 'if we had' },
            { before: "If people couldn't make their own choices,", after: 'very unhappy. (be)', wide: true, ans: ["they'd be", 'they would be'] }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: "9. if/unless & will/won't",
          title: "9. Complete the sentences with if/unless or will/won't.",
          hint: "Tap or type if, unless, will (or 'll), or won't for each sentence.",
          options: ['if', 'unless', 'will', "won't"],
          items: [
            { before: 'If you eat good food and do more exercise, you', after: 'be healthier.', ans: ['will', "'ll"] },
            { before: "Many people visit their families over the New Year's holiday,", after: 'they have to work.', ans: 'unless' },
            { before: 'If you walk everywhere instead of taking the bus, your fitness', after: 'improve.', ans: ['will', "'ll"] },
            { before: 'Unless pollution is reduced significantly, air quality', after: 'get better.', ans: ["won't", 'will not'] },
            { before: 'At this company, you can earn more money', after: 'you work longer hours.', ans: 'if' },
            { before: 'It', after: 'really help the environment if recycling becomes more common.', ans: ['will', "'ll"] },
            { before: 'This government will remain very unpopular', after: 'taxes are lowered.', ans: 'unless' },
            { before: 'Do you believe that if people are happy at work, they', after: 'be happier in general?', ans: ['will', "'ll"] },
            { before: 'The president has promised to improve education', after: 'he stays in power next year.', ans: 'if' },
            { before: 'You', after: "find out what you're capable of achieving unless you try.", ans: ["won't", 'will not'] }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Functional Language',
          shortTitle: '10. Study habits talk',
          title: "10. Complete the talk about study habits with words/phrases from the box. There are five words/phrases that you don't need.",
          hint: 'Drag or tap the right presentation signposting phrase into each gap.',
          bank: [
            'Does anyone have any questions',
            'Finally',
            'Firstly',
            'Hello, everyone',
            "I'd like to finish with",
            "I'm here to talk to you about",
            "let's move on now to look at",
            'Now',
            "So, we've looked at",
            "the first point I'd like to talk about"
          ],
          items: [
            {
              before: 'Good morning, ladies and gentlemen. My name is Fritz Schmidt and today',
              after: "study habits. To start with, I'll tell you about some good habits and then we'll look at some common problems, as well as some tools that can help you.",
              ans: "I'm here to talk to you about"
            },
            {
              before: 'So,',
              after: 'is good habits. Good study habits come from being organized, studying regularly and taking breaks.',
              ans: "the first point I'd like to talk about"
            },
            {
              before: 'This is easier said than done in many cases, so',
              after: "what can stop you from being an effective student. There really are three key problems. The main one is what's known as 'procrastination'. This is when you find reasons for not starting your work. Secondly, context. A busy or stressful environment can prevent you from studying. And the third problem is distraction, which can be a major problem for many people, and usually comes in the form of Facebook or Twitter!",
              ans: "let's move on now to look at"
            },
            {
              before: '',
              after: "the problems – what about some solutions? If you are guilty of making excuses not to start working, try the Pomodoro timer: this times you for twenty-five minutes and then allows you to have a break, so it helps you to organize your time better. If you're a social networking addict, then try the 'Cold Turkey' app. This shuts down your social networks when you are studying. Again, this can be such a time-saver.",
              ans: "So, we've looked at"
            },
            {
              before: "Well, I'm afraid this has been a very quick look at study tips, but we've now run out of time. Thank you for listening.",
              after: '?',
              ans: 'Does anyone have any questions'
            }
          ]
        }
      ]
    }
  ]
};
