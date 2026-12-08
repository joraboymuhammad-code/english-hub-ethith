// Oxford Navigate Intermediate (B1+) — Unit Test 3A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 3,
  title: 'Life skills',
  lessons: [
    {
      code: 'UT3',
      title: 'Unit Test 3: Life skills',
      desc: 'Work skills, giving instructions, compound adjectives, obligation & ability modals, identifying complex subjects & reading comprehension.',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '1. Helping disabled people',
          title: "1. Read the article about how technology is helping disabled people with their employment. Then match the summary sentences 1–6 to the correct paragraphs A–E. There is one summary sentence that you don't need.",
          hint: "Read paragraphs A–E and choose the matching paragraph letter for each summary sentence, or 'Not needed' for the extra one.",
          passageTitle: 'Helping disabled people to work',
          passage: [
            'A: Thanks to modern technology, many aspects of life are continuing to improve for disabled people, and this is especially true in terms of work. The job market is tough, and it can be even tougher for those living with disabilities. Too often, not only do they face ignorance and prejudice in finding jobs in the first place, but they can also encounter difficulties in getting to a place of work, and being mobile once there.',
            "B: Getting a job in the first place can be difficult if you are unable to travel easily to an interview. But there are now career fairs which people can visit on the internet. Participants can then 'meet' employers and have interviews in an online environment, rather than going to a face-to-face meeting.",
            "C: 'Meeting' an employer over the internet also means that people can be chosen for their skills and abilities without their disabilities being seen and prejudicing a potential employer. One man, for example, has limited speech and hasn't been able to hear since he was a child. However, after having an interview online, he was chosen for a particular job because of his excellent writing skills, and he now works as an editor for a magazine. Most of his work is focused on reading and writing online, and he communicates with colleagues and clients by email.",
            'D: For disabled people who do have jobs outside their own homes, travelling to and from work can present a real problem, especially if they have to use buses and trains. However, the development of driverless cars could make things much easier. Allowed on roads in the UK from 2015, these vehicles take control of functions such as steering, accelerating, indicating and braking, in a similar way to how planes are flown on autopilot. Computer vision looks out for pedestrians, cyclists and other potential dangers.',
            "E: And for some people, advances in technology are helping them get over the physical disability itself. For example, one company, called 'iWalk', provides people with robotic legs controlled by a computer. The company's chief technologist has personal experience of working with a disability. Following a climbing expedition in the early '80s, he had to have both legs removed below the knee because of frostbite. Thanks to his own technology, he is now even able to go climbing once more, and he is confident that many other people can be helped back to work using similar products."
          ],
          items: [
            { q: 'A transport revolution', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'D' },
            { q: 'The world of work in the past', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'Not needed' },
            { q: 'The many challenges facing disabled people', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'A' },
            { q: 'Someone who has created his own solution', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'E' },
            { q: 'A problem solved by the internet', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'B' },
            { q: 'Focusing on talents, not disabilities', options: ['A', 'B', 'C', 'D', 'E', 'Not needed'], ans: 'C' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '2. Technology & work (gaps)',
          title: '2. Read the article again and complete the sentences. Use one or two words from the text for each answer.',
          hint: 'Type one or two words from the article to complete each sentence.',
          passageTitle: 'Helping disabled people to work',
          passage: [
            'A: Thanks to modern technology, many aspects of life are continuing to improve for disabled people, and this is especially true in terms of work. The job market is tough, and it can be even tougher for those living with disabilities. Too often, not only do they face ignorance and prejudice in finding jobs in the first place, but they can also encounter difficulties in getting to a place of work, and being mobile once there.',
            "B: Getting a job in the first place can be difficult if you are unable to travel easily to an interview. But there are now career fairs which people can visit on the internet. Participants can then 'meet' employers and have interviews in an online environment, rather than going to a face-to-face meeting.",
            "C: 'Meeting' an employer over the internet also means that people can be chosen for their skills and abilities without their disabilities being seen and prejudicing a potential employer. One man, for example, has limited speech and hasn't been able to hear since he was a child. However, after having an interview online, he was chosen for a particular job because of his excellent writing skills, and he now works as an editor for a magazine. Most of his work is focused on reading and writing online, and he communicates with colleagues and clients by email.",
            'D: For disabled people who do have jobs outside their own homes, travelling to and from work can present a real problem, especially if they have to use buses and trains. However, the development of driverless cars could make things much easier. Allowed on roads in the UK from 2015, these vehicles take control of functions such as steering, accelerating, indicating and braking, in a similar way to how planes are flown on autopilot. Computer vision looks out for pedestrians, cyclists and other potential dangers.',
            "E: And for some people, advances in technology are helping them get over the physical disability itself. For example, one company, called 'iWalk', provides people with robotic legs controlled by a computer. The company's chief technologist has personal experience of working with a disability. Following a climbing expedition in the early '80s, he had to have both legs removed below the knee because of frostbite. Thanks to his own technology, he is now even able to go climbing once more, and he is confident that many other people can be helped back to work using similar products."
          ],
          items: [
            { q: 'People who have _____ can find it particularly hard to get a job.', input: true, ans: ['disabilities', 'a disability'] },
            { q: 'Disabled people looking for a job can now get in touch with _____ using the internet.', input: true, ans: ['employers', 'an employer'] },
            { q: "One man found employment with a _____ because he's very good at writing.", input: true, ans: ['magazine', 'disability magazine'] },
            { q: 'The introduction of _____ vehicles will help disabled people travel to work.', input: true, ans: 'driverless' },
            { q: "The chief technologist at iWalk knows from his own _____ what it's like to be disabled.", input: true, ans: 'experience' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Work skills',
          title: "3. Complete the sentences with the correct form of the phrases from the box. There are two phrases that you don't need.",
          hint: 'Change the verb in each phrase from the box to the correct form to fit the sentence.',
          tip: 'Box: be a good leader | be reliable | manage a team | solve problems | take responsibility | set goals | work well under pressure',
          items: [
            { before: 'Everyone thought Anton', after: 'because he treated all his employees the same.', wide: true, ans: 'was a good leader' },
            { before: 'Some people can', after: ', while others give in to stress quite easily.', wide: true, ans: 'work well under pressure' },
            { before: 'No one has', after: 'yet for all the mistakes that were made last month.', wide: true, ans: 'taken responsibility' },
            { before: "Why don't you ask Maria if you can't find the answer? She's good at", after: '.', wide: true, ans: 'solving problems' },
            { before: 'A: Have you ever', after: "before? — B: No, I've been used to working on my own in the past.", wide: true, ans: 'managed a team' }
          ]
        },
        {
          type: 'word_order',
          category: 'Speaking',
          shortTitle: '4. Giving instructions',
          title: '4. Read the dialogue between two friends. Put the words in italics into the correct order.',
          hint: 'Dialogue context — Nevin: "So, what have you got in that box?" Cath: "It\'s my new desk. It was delivered this morning but I didn\'t realize I\'d actually have to make it myself! I\'m not very good at this kind of thing. It\'s going to be a disaster!" | 1. Nevin: "Of course you can do it! ___ is read the instructions. They\'ll be in the box somewhere." | 2. Nevin: "___, clear a big space on the floor to work in." | 3. Cath: "That\'s the easy part. I can do all that, but then I have to actually build it! ___ know where all the parts go?" | 4 & 5. Nevin: "(4) ___. I\'ll find the instructions (5) ___ a space." | Cath: "OK, thanks … So what do we do next?" Nevin: "Well, I\'ve found the instructions but there\'s a problem – they\'re not in English! I think you should call the shop and tell them."',
          items: [
            { words: ['do', 'first', 'the', 'you', 'thing'], ans: 'The first thing you do' },
            { words: ['done', 'when', 'that', "you've"], ans: "When you've done that" },
            { words: ['do', 'how', 'you'], ans: 'How do you' },
            { words: ['show', 'let', 'you', 'me'], ans: 'Let me show you' },
            { words: ['clearing', "you're", 'while'], ans: "while you're clearing" }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '5. Challenges & choices',
          title: '5. Match 1–10 to a–j to make complete sentences.',
          hint: 'Connect each sentence beginning on the left to the correct ending on the right.',
          left: [
            { n: 1, text: "When Leila was on a diet, she still couldn't resist …" },
            { n: 2, text: "It's worth being patient when trying to achieve something …" },
            { n: 3, text: 'Because he has exams next month, Omar is trying hard not to give in to …' },
            { n: 4, text: 'If Marco can rise to the challenge this time …' },
            { n: 5, text: 'Surprisingly, not everyone makes an effort …' },
            { n: 6, text: 'I have sometimes found that if you wait for …' },
            { n: 7, text: "She couldn't avoid worrying about all the things …" },
            { n: 8, text: 'For many people, doing exercise such as yoga …' },
            { n: 9, text: 'Not everyone makes …' },
            { n: 10, text: 'If you work hard enough, I believe …' }
          ],
          right: [
            { l: 'a', text: 'that takes time and effort.' },
            { l: 'b', text: 'helps them to deal with everyday stress.' },
            { l: 'c', text: 'giving in to temptation sometimes.' },
            { l: 'd', text: 'the right choices if they decide things too quickly.' },
            { l: 'e', text: 'you can succeed at almost anything.' },
            { l: 'f', text: 'what you really want, it eventually happens.' },
            { l: 'g', text: 'he should find it much easier in the future.' },
            { l: 'h', text: 'invitations to go out with friends.' },
            { l: 'i', text: 'that might go wrong when making difficult decisions.' },
            { l: 'j', text: 'with their appearance at job interviews.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'h', 4: 'g', 5: 'j', 6: 'f', 7: 'i', 8: 'b', 9: 'd', 10: 'e' }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Compound adjectives',
          title: "6. Complete the sentences with compound adjectives. Use a word from A and a word from B for each answer. There are three words from each box that you don't need.",
          hint: 'Combine one word from Box A and one word from Box B to form a compound adjective.',
          tip: 'Box A: easy, full, good, hard, left, over, three, well   |   Box B: going, handed, hour, known, looking, priced, time, working',
          items: [
            { before: "Due to today's bad weather, there is a", after: 'delay for some flights at the airport.', ans: ['three-hour', 'three hour'] },
            { before: 'This part of the country is', after: 'for its beautiful beaches and unspoilt countryside.', ans: ['well known', 'well-known'] },
            { before: 'We complained to the manager, not only because the food was tasteless, but also because it was', after: '.', ans: ['overpriced', 'over-priced'] },
            { before: 'I remember Alex – he was a really', after: 'student, so he always did better in exams than I did!', ans: ['hard-working', 'hard working'] },
            { before: 'For people with children, it can sometimes be difficult to manage a', after: 'job as well.', ans: ['full-time', 'full time'] }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '7. Modals in dialogues',
          title: '7. Complete the dialogues with the correct form of can, could, must, have to or need to.',
          hint: 'Type the correct positive, negative, or question form of can, could, must, have to, or need to in each gap.',
          lines: [
            { speaker: 'Gilbert', side: 'a', text: 'When I first started living on my own, I found it really difficult. I {{1}} cook so I nearly always ate fast food!' },
            { speaker: 'Ellen', side: 'b', text: 'I think that happens to a lot of people! {{2}} you cook now?' },
            { speaker: 'Gilbert', side: 'a', text: 'Yes, I decided to go to cookery classes and now I {{3}} eat takeaway food all the time!' },
            { speaker: 'Mohammed', side: 'a', text: 'When I first started working here, I {{4}} keep a diary of everything I did each day.' },
            { speaker: 'Ali', side: 'b', text: 'Why {{5}} do that?' },
            { speaker: 'Mohammed', side: 'a', text: "Sometimes I {{6}} remember how to do all the new things I'd been shown. I still {{7}} look at my notes occasionally even now!" },
            { speaker: 'Fan', side: 'a', text: 'Thanks so much for the lovely present you sent me. You really {{8}} buy me anything though.' },
            { speaker: 'Bo', side: 'b', text: 'It was a pleasure – and we {{9}} go out and celebrate your birthday properly soon.' },
            { speaker: 'Fan', side: 'a', text: "That's a great idea. I {{10}} work this weekend but perhaps we can get together next week?" }
          ],
          key: {
            '1': ["couldn't", 'could not'],
            '2': 'Can',
            '3': ["don't have to", "don't need to", 'do not have to', 'do not need to'],
            '4': ['needed to', 'had to'],
            '5': ['did you need to', 'did you have to'],
            '6': ["couldn't", 'could not'],
            '7': ['have to', 'need to'],
            '8': ["didn't have to", "didn't need to", 'did not have to', 'did not need to'],
            '9': ['must', 'could', 'can'],
            '10': ['have to', 'need to']
          }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8. Subjects & main verbs',
          title: '8. Identify the subject and the main verb in each sentence.',
          hint: 'Type the complete subject in the first box and the main verb in the second box.',
          items: [
            {
              head: '1. The sales team for East Asia has developed a strategy for the new products.',
              blanks: [
                { speaker: 'Subject', before: '', after: '', wide: true, ans: 'The sales team for East Asia' },
                { speaker: 'Main verb', before: '', after: '', ans: 'has developed' }
              ]
            },
            {
              head: '2. Teenagers who regularly communicate with adults are more likely to do well at school.',
              blanks: [
                { speaker: 'Subject', before: '', after: '', wide: true, ans: 'Teenagers who regularly communicate with adults' },
                { speaker: 'Main verb', before: '', after: '', ans: 'are' }
              ]
            },
            {
              head: "3. One of the reasons why I decided to learn Spanish was that I'd like to live there one day.",
              blanks: [
                { speaker: 'Subject', before: '', after: '', wide: true, ans: 'One of the reasons why I decided to learn Spanish' },
                { speaker: 'Main verb', before: '', after: '', ans: 'was' }
              ]
            },
            {
              head: '4. Avoiding junk food and doing exercise is essential for good health.',
              blanks: [
                { speaker: 'Subject', before: '', after: '', wide: true, ans: 'Avoiding junk food and doing exercise' },
                { speaker: 'Main verb', before: '', after: '', ans: 'is' }
              ]
            },
            {
              head: '5. A big challenge for flight attendants is trying to look happy all the time at work.',
              blanks: [
                { speaker: 'Subject', before: '', after: '', wide: true, ans: 'A big challenge for flight attendants' },
                { speaker: 'Main verb', before: '', after: '', ans: 'is' }
              ]
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Subjects in text',
          title: '9. Read the text and write the complete subject of each of the numbered verbs (1–5).',
          hint: 'Find the full subject phrase for each numbered verb shown in [brackets] in the text.',
          passageTitle: 'Being successful',
          passage: [
            'Being successful means different things to different people. For people who value wealth, having a good job and being financially comfortable [1: is] the most important thing.',
            'However, not everyone agrees. Parents who want to spend time with their children [2: might choose] to work part time. For them, being with their children at breakfast time and after school [3: is] what being successful is all about. Then there are the goal getters. Achieving aims such as getting a job promotion or passing an exam [4: gives] them a feeling of success. Finally, for others, simply not failing is an achievement: getting home in time to watch their favourite TV programme [5: may] be what success is all about.',
            "And these could be the people who have the greatest chance of achieving success and happiness. They're simply less likely to be disappointed in life!"
          ],
          items: [
            { q: "Subject of verb 1 ('is'):", input: true, ans: 'having a good job and being financially comfortable' },
            { q: "Subject of verb 2 ('might choose'):", input: true, ans: 'Parents who want to spend time with their children' },
            { q: "Subject of verb 3 ('is'):", input: true, ans: 'being with their children at breakfast time and after school' },
            { q: "Subject of verb 4 ('gives'):", input: true, ans: 'Achieving aims such as getting a job promotion or passing an exam' },
            { q: "Subject of verb 5 ('may'):", input: true, ans: 'getting home in time to watch their favourite TV programme' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '10. Ability verbs',
          title: '10. Choose the correct answer from the words in italics.',
          hint: 'Click the correct verb of ability in each sentence.',
          items: [
            { before: 'Joaquin', options: ['could', 'managed to'], after: 'catch the bus in time to get to his appointment yesterday.', ans: 'managed to' },
            { before: 'How many times did you take your driving test before you', options: ['succeeded in passing', 'could pass'], after: 'it?', ans: 'succeeded in passing' },
            { before: 'Make sure you have your ticket with you; otherwise you', options: ["can't", "won't be able to"], after: 'get into the concert tomorrow.', ans: "won't be able to" },
            { before: 'My brother was terrible at learning languages but I', options: ['managed to', 'could'], after: 'speak French and Spanish well.', ans: 'could' },
            { before: 'Because of the internet, many people', options: ['will be able to work', 'will succeed in working'], after: 'from home in the future.', ans: 'will be able to work' },
            { before: 'Della', options: ["didn't manage to", "couldn't"], after: 'afford to buy a new car so she got a loan from the bank.', ans: "couldn't" },
            { before: 'Francois turns eighteen this month, so he', options: ['will succeed in voting', 'will be able to vote'], after: 'in the next election.', ans: 'will be able to vote' },
            { before: 'Not everyone', options: ['is able', 'manages'], after: "to swim, especially if they didn't learn as a child.", ans: 'is able' },
            { before: '', options: ['Could you find', 'Did you succeed in finding'], after: 'the answer to that question in the end?', ans: 'Did you succeed in finding' },
            { before: "If you keep calling him, I'm sure", options: ['you can eventually', "you'll eventually manage to"], after: 'find out where Marco is.', ans: "you'll eventually manage to" }
          ]
        }
      ]
    }
  ]
};
