// Oxford Navigate Intermediate (B1+) — Unit Test 7A: Ambitions (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 7,
  title: 'Ambitions',
  lessons: [
    {
      code: 'UT7',
      title: 'Unit Test 7: Ambitions',
      desc: 'Official Oxford Navigate Intermediate (B1+) Unit Test 7A covering job-interview clarification dialogue, work vocabulary, charity challenge word formation & reading (T/F/NG), used to, ambition vocabulary, direct/indirect questions, near synonyms, and work collocations.',
      exercises: [
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '1. Job interview',
          title: "1. Complete the dialogue with phrases from the box. There is one phrase that you don't need.",
          hint: 'Drag, tap or type the right phrase into each gap in the job interview.',
          bank: [
            'Could you explain what you mean',
            'Do you mean',
            'For instance',
            "I'm not sure I understand",
            'let me see',
            "what's the word again"
          ],
          lines: [
            { speaker: 'Mr Khan', side: 'a', text: 'Welcome, Dimitar. Please, sit down.' },
            { speaker: 'Dimitar', side: 'b', text: 'Thank you.' },
            { speaker: 'Mr Khan', side: 'a', text: "I have your CV somewhere ... {{1}} ... ah, here it is. So, you're here about the position in customer service? It says on your CV that you work well with people. {{2}} by that, please?" },
            { speaker: 'Dimitar', side: 'b', text: "Well, I've worked in shops in the past. {{3}}, I spent three years at a large department store. I had to talk to customers a lot there and I really liked that." },
            { speaker: 'Mr Khan', side: 'a', text: 'I see. And it also says here that you are a self-starter.' },
            { speaker: 'Dimitar', side: 'b', text: "That's right." },
            { speaker: 'Mr Khan', side: 'a', text: '{{4}} what you mean by that. Can you give me some examples?' },
            { speaker: 'Dimitar', side: 'b', text: "I often find the solutions to problems by myself. I don't always need a manager to tell me what to do, so I'd say I'm ... {{5}}? Proactive, that's it – yes, I'd call myself proactive. For example, when I was at the department store, I made a display of a new product to help it to sell better. That was all my own idea." }
          ],
          key: {
            '1': 'let me see',
            '2': 'Could you explain what you mean',
            '3': 'For instance',
            '4': ["I'm not sure I understand", 'I am not sure I understand'],
            '5': ["what's the word again", 'what is the word again']
          }
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Working abroad',
          title: '2. Choose the correct answer from the words in italics.',
          hint: 'Tap the correct work-related word or phrase in each sentence.',
          items: [
            {
              before: 'For many people, the Middle East is a great place to work and there are a number of reasons why. The average',
              options: ['occupation', 'salary'],
              after: 'is very high, which means that you can save a lot of money even if you only work there for a few years.',
              ans: 'salary'
            },
            {
              before: 'Some jobs come with rent-free',
              options: ['accommodation', 'qualification'],
              after: ", so you don't need to worry about finding somewhere to live.",
              ans: 'accommodation'
            },
            {
              before: 'The',
              options: ['working conditions', 'working hours'],
              after: 'are usually from 9 a.m. to 6 p.m. from Sundays to Thursdays, with Fridays and Saturdays free.',
              ans: 'working hours'
            },
            {
              before: 'If, for some reason, your company decides that they can no longer keep you in your job and make you',
              options: ['redundant', 'unemployed'],
              after: ', there are certain laws to protect you.',
              ans: 'redundant'
            },
            {
              before: "It's easy to see why employees report a good level of",
              options: ['career prospects', 'job satisfaction'],
              after: 'and recommend the Middle East to others considering working abroad!',
              ans: 'job satisfaction'
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Vocabulary',
          shortTitle: '3. Charity word forms',
          title: '3. Read the text about charity challenges. Then complete the text using the correct form of the words in brackets.',
          hint: 'Type the correct form of each word in brackets for gaps (1)–(5).',
          passageTitle: 'The charity challenge',
          passage: [
            "People have always done all sorts of activities to raise money for charity, from cooking enormous cakes to doing thrilling parachute jumps. Planning to do a (1) ___ (danger) or difficult activity or challenge is a great way of encouraging friends and family to donate money to a charity of your choice, if you are (2) ___ (success) in your attempt. And nowadays, there's a growing popularity for more and more unusual charity challenges, helped of course by the internet, where they can go viral and quickly spread from person to person.",
            'One of the most popular recent viral challenges is the Ice Bucket Challenge: this involves people tipping buckets of ice water over their heads. Each person then names other friends or family members, who have to take up the challenge; they are supposed to do it within twenty-four hours or make a donation to charity. The most successful viral activities tend to be the simplest and most (3) ___ (expense) ones, so that lots of people end up taking part without spending much money. Unfortunately, sometimes people just do the challenge without actually raising any money at all!',
            "Of course charities want to encourage as many people as they can to get involved and one good way of doing this is to set up challenges that can be done in groups. Not everyone is a natural risk-taker, and some of us just feel more comfortable and enthusiastic sharing a challenge with a group of other people. This doesn't mean that the challenges have to turn into a (4) ___ (compete), but everyone can motivate each other, and, just as importantly, have a great time while they do it.",
            "So whether you fancy the idea of running a marathon on your own, or climbing Kilimanjaro with a group of friends, the charity challenge can be an excellent way of trying something new, and getting a real sense of (5) ___ (achieve), as well as the satisfaction of knowing that you've raised money for a good cause."
          ],
          items: [
            { q: '(1) Planning to do a ___ (danger) or difficult activity or challenge...', input: true, ans: 'dangerous' },
            { q: '(2) ...if you are ___ (success) in your attempt.', input: true, ans: 'successful' },
            { q: '(3) ...the simplest and most ___ (expense) ones, so that lots of people end up taking part without spending much money.', input: true, ans: 'inexpensive' },
            { q: "(4) This doesn't mean that the challenges have to turn into a ___ (compete)...", input: true, ans: 'competition' },
            { q: '(5) ...getting a real sense of ___ (achieve)...', input: true, ans: 'achievement' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '4. Charity T/F/NG',
          title: "4. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Read "The charity challenge" carefully and choose T, F or NG for sentences 1–5.',
          passageTitle: 'The charity challenge',
          passage: [
            "People have always done all sorts of activities to raise money for charity, from cooking enormous cakes to doing thrilling parachute jumps. Planning to do a dangerous or difficult activity or challenge is a great way of encouraging friends and family to donate money to a charity of your choice, if you are successful in your attempt. And nowadays, there's a growing popularity for more and more unusual charity challenges, helped of course by the internet, where they can go viral and quickly spread from person to person.",
            'One of the most popular recent viral challenges is the Ice Bucket Challenge: this involves people tipping buckets of ice water over their heads. Each person then names other friends or family members, who have to take up the challenge; they are supposed to do it within twenty-four hours or make a donation to charity. The most successful viral activities tend to be the simplest and most inexpensive ones, so that lots of people end up taking part without spending much money. Unfortunately, sometimes people just do the challenge without actually raising any money at all!',
            "Of course charities want to encourage as many people as they can to get involved and one good way of doing this is to set up challenges that can be done in groups. Not everyone is a natural risk-taker, and some of us just feel more comfortable and enthusiastic sharing a challenge with a group of other people. This doesn't mean that the challenges have to turn into a competition, but everyone can motivate each other, and, just as importantly, have a great time while they do it.",
            "So whether you fancy the idea of running a marathon on your own, or climbing Kilimanjaro with a group of friends, the charity challenge can be an excellent way of trying something new, and getting a real sense of achievement, as well as the satisfaction of knowing that you've raised money for a good cause."
          ],
          items: [
            { q: "The way that charities raise money hasn't really changed over the years.", options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Viral challenges make the most money for charity.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: "Group challenges can encourage people to try something they wouldn't do alone.", options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Charity challenges are as much about having fun as raising money.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Most charities now get more money from the public than they used to.', options: ['T', 'F', 'NG'], ans: 'NG' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. used to',
          title: '5. Complete the sentences with use to / used to and the correct form of the verb in brackets.',
          hint: "Use positive (used to), negative (didn't use to) or question (Did ... use to) forms as appropriate.",
          items: [
            { before: 'When he was younger, my uncle', after: 'my grandfather in his shop every Saturday. (help)', wide: true, ans: 'used to help' },
            { before: 'I', after: 'a computer until my parents bought me one for my fifteenth birthday. (have)', wide: true, ans: ["didn't use to have", 'did not use to have'] },
            { before: '', after: 'to the same school as your brother, or a different one? (go)', wide: true, ans: 'Did you use to go' },
            { before: 'Raj', after: 'in a bank, but left to become a teacher. (work)', wide: true, ans: 'used to work' },
            { before: 'If you', after: "sweets as a child, you'll probably have stronger, healthier teeth as an adult. (eat)", wide: true, ans: ["didn't use to eat", 'did not use to eat'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Success & fame',
          title: '6. Complete the sentences with one or two words. The first letter of each answer has been given.',
          hint: 'Type the complete word (or two words) starting with the given letter.',
          items: [
            { before: 'The Austrian composer Mozart was very', after: 'from an early age; he could play the piano at two years old and started writing music aged five.', placeholder: 't...', ans: 'talented' },
            { before: 'Surely everyone has heard of Lionel Messi – he must be one of the most', after: 'footballers in the world!', placeholder: 'f...', ans: 'famous' },
            { before: 'Some politicians are so', after: 'that they will do absolutely anything to succeed in their career.', placeholder: 'a...', ans: 'ambitious' },
            { before: 'Professor Robert Winston has studied child development for so many years that he is considered to be a world', after: 'on the subject.', placeholder: 'e...', ans: 'expert' },
            { before: 'The film Gravity was such a good film that it won seven', after: 'in 2014, including one for best director.', placeholder: 'a...', ans: 'awards' },
            { before: 'It seems that many teenagers today think that they could get instant', after: 'just by appearing on TV, rather than working hard.', placeholder: 'f...', ans: 'fame' },
            { before: 'Roger Federer, the', after: 'tennis player, has been amongst the top ten players in the world since 2002.', placeholder: 'c...', ans: ['champion', 'championship-winning'] },
            { before: "I wasn't a very", after: 'student at school; I hardly ever did my homework and often missed lessons!', placeholder: 'h...', ans: ['hard-working', 'hardworking'] },
            { before: 'Surely the invention of the internet must be one of the greatest', after: 'of the twentieth century?', placeholder: 'a...', ans: 'achievements' },
            { before: "Most people probably recognize the actor Martin Sheen, but they may not have heard of his brother Joe Estevez, who's less", after: '.', placeholder: 'w...', ans: ['well known', 'well-known'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '7. Indirect questions',
          title: '7. Complete the direct or indirect questions for these answers.',
          hint: 'Use the reply given below each question to complete the direct or indirect question.',
          items: [
            { prompt: 'Answer: "I started my first business when I was sixteen years old."', before: 'When', after: '?', wide: true, ans: 'did you start your first business' },
            { prompt: 'Answer: "My role model is definitely Richard Branson!"', before: 'Could you tell me', after: '?', wide: true, ans: 'who your role model is' },
            { prompt: 'Answer: "Yes, of course I enjoy my job. It\'s exciting and challenging."', before: 'Would you mind telling me', after: '?', wide: true, ans: ['if you enjoy your job', 'whether you enjoy your job'] },
            { prompt: 'Answer: "No, I don\'t regret anything I\'ve done."', before: "I'd like to know", after: '?', wide: true, ans: ["if you regret anything you've done", "whether you regret anything you've done", 'if you regret anything you have done', 'whether you regret anything you have done'] },
            { prompt: 'Answer: "No, I can\'t tell you how much money I earn!"', before: 'Could you', after: '?', wide: true, ans: 'tell me how much money you earn' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Vocabulary',
          shortTitle: '8. Similar meanings',
          title: '8. In each sentence, choose the word or phrase which has a similar meaning to the highlighted words and phrases.',
          hint: 'Find the word or phrase in each sentence that matches the meaning of the quoted expression.',
          items: [
            {
              q: 'Similar to "doesn\'t always choose the safest option": "Jonah is the kind of person who doesn\'t always choose the safest option. He owns his own small company and likes extreme sports, so he takes risks that I\'d never take!"',
              options: ['owns his own small company', 'likes extreme sports', 'takes risks'],
              ans: 'takes risks'
            },
            {
              q: 'Similar to "think of new and original ideas": "Being creative is a useful skill because it means you can think of new and original ideas."',
              options: ['Being creative', 'a useful skill', 'means you can'],
              ans: 'Being creative'
            },
            {
              q: 'Similar to "admire": "I look up to people who are patient and helpful in the workplace. I admire them because many jobs are very stressful these days."',
              options: ['look up to', 'patient and helpful', 'very stressful'],
              ans: 'look up to'
            },
            {
              q: 'Similar to "unemployed": "Rob has been out of work for six months. He doesn\'t like being unemployed so he\'s going back to college to retrain in a new career."',
              options: ['out of work', 'going back to college', 'retrain in a new career'],
              ans: 'out of work'
            },
            {
              q: 'Similar to "blame myself": "I blame myself for not getting the job. I didn\'t prepare well enough for the interview and I feel it was my fault."',
              options: ['not getting the job', "didn't prepare well enough", 'I feel it was my fault'],
              ans: 'I feel it was my fault'
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Near synonyms',
          title: '9. Find the near synonyms in the text for each numbered word or phrase (1–5).',
          hint: 'Look earlier in the text to find the word or phrase that each numbered expression refers to.',
          passageTitle: 'Is ambition born or made?',
          passage: [
            "Many psychologists traditionally thought that ambition was something we are born with. They looked at animals like wolves and noticed that when they are young, they sort themselves into more dominant alpha wolves and more passive (1) individuals. Most significantly for these (2) scientists, the wolves stay in these roles throughout their adult lives. However, many people have questioned if the same can be said of humans. Environmental factors in childhood are now thought to play a more important role in the development of ambition. Take the case of American twins Gregg and Drew McArthur. Their father owned a very successful company which sold advertising space in newspapers and magazines, and the brothers had a very comfortable (3) upbringing with everything they wanted, plus the promise of (4) a healthy business to run after they left school. For this reason, they didn't study terribly hard. But when their father sold his company before the brothers graduated, they quickly realized that they'd have to make their own money in order to maintain the (5) wealthy lifestyle they had always known. So they started a luxury gym company and although they're now very successful, they are both still ambitious and want to expand the company further."
          ],
          items: [
            { q: '(1) near synonym in the text for "individuals":', input: true, ans: ['wolves', 'animals like wolves'] },
            { q: '(2) near synonym in the text for "scientists":', input: true, ans: ['psychologists', 'Many psychologists'] },
            { q: '(3) near synonym in the text for "upbringing":', input: true, ans: 'childhood' },
            { q: '(4) near synonym in the text for "a healthy business":', input: true, ans: ['a very successful company', 'a successful company', 'very successful company'] },
            { q: '(5) near synonym in the text for "wealthy":', input: true, ans: ['very comfortable', 'comfortable'] }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '10. Work collocations',
          title: "10. Complete the sentences with words from the box. There are two words that you don't need.",
          hint: 'Drag or tap the right word into each sentence.',
          bank: [
            'best',
            'completely',
            'creatively',
            'ideas',
            'obey',
            'positions',
            'progress',
            'promoted',
            'risks',
            'temporary',
            'satisfaction',
            'supervises'
          ],
          items: [
            { before: 'He finally managed to solve the problem by thinking', after: '.', ans: 'creatively' },
            { before: "It seems that he lost his job because he didn't", after: 'the rules.', ans: 'obey' },
            { before: 'The most successful business people have to be prepared to take', after: 'sometimes.', ans: 'risks' },
            { before: 'My company', after: 'all new employees for the first six months before they are given any responsibility.', ans: 'supervises' },
            { before: "I haven't made any", after: "with this report, even though I've been working on it all week!", ans: 'progress' },
            { before: 'For some people, a good salary is less important than job', after: '.', ans: 'satisfaction' },
            { before: 'When my boss retired last year, I got', after: 'and now do her old job.', ans: 'promoted' },
            { before: "If you don't do your", after: 'at your job, other people are likely to find out eventually.', ans: 'best' },
            { before: "Unless you're someone who can come up with", after: "easily, I wouldn't consider becoming a designer.", ans: 'ideas' },
            { before: 'Sometimes a', after: 'job can turn into a permanent one.', ans: 'temporary' }
          ]
        }
      ]
    }
  ]
};
