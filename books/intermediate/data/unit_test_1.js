// Oxford Navigate Intermediate (B1+) — Unit Test 1A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 1,
  title: 'Trends',
  lessons: [
    {
      code: 'UT1',
      title: 'Unit Test 1: Trends',
      desc: 'Giving opinions, noun suffixes, friendship phrasal verbs, present tenses, shopping vocabulary, state vs action verbs & reading comprehension.',
      exercises: [
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '3. E-books dialogue',
          title: '3. Complete the dialogue between Boubacar (B) and Rosie (R) with words from the box.',
          hint: "Drag, click, or type a word from the box into each gap. Note: 'What' is used twice (type it directly into the second gap).",
          bank: ['about', 'According', 'concerned', 'convinced', 'far', 'If', 'people', 'views', 'What'],
          lines: [
            { speaker: 'Boubacar', side: 'a', text: 'Hi, Rosie. What are you reading?' },
            { speaker: 'Rosie', side: 'b', text: "Oh, it's an article about e-books. {{1}} to recent research, sales are falling and traditional books are becoming more popular again. {{2}} are your {{3}} on e-books?" },
            { speaker: 'Boubacar', side: 'a', text: "{{4}} you ask me, e-books are much more convenient. Who wants to carry lots of heavy books on holiday, for example? With an e-reader, you can have as many books as you like – that's the main reason why they're so popular. {{5}} do you think {{6}} that?" },
            { speaker: 'Rosie', side: 'b', text: 'Good point, but some {{7}} like the feel of a book in their hands, and others say they can read more easily from a page than from a screen.' },
            { speaker: 'Boubacar', side: 'a', text: "As {{8}} as I'm {{9}} people like that are just old-fashioned! Everyone needs to be able to read from a screen nowadays." },
            { speaker: 'Rosie', side: 'b', text: "Well I'm {{10}} that both traditional books and e-books will continue to be part of everyone's lives, so maybe we can have the best of both worlds." }
          ],
          key: {
            '1': 'According',
            '2': 'What',
            '3': 'views',
            '4': 'If',
            '5': 'What',
            '6': 'about',
            '7': 'people',
            '8': 'far',
            '9': 'concerned',
            '10': 'convinced'
          }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Noun suffixes',
          title: '4. Complete the sentences with the correct form of the words from the box.',
          hint: 'Change each word from the box into the correct noun form to complete the sentence.',
          tip: "EXAMPLE: I want to join a gym but the membership price is £40 per month! That's a lot of money!   |   Box: able, achieve, communicate, connect, employ, fit, friend, happy, inform, member, secure",
          items: [
            { before: 'It can be difficult to keep a', after: 'going if you live a long way from each other.', ans: 'friendship' },
            { before: 'Some people believe that money can buy', after: ", but for me it's about good health and the people you love.", ans: 'happiness' },
            { before: "Karl hasn't had a job for three months, so he's learning a new language to help him find", after: '.', ans: 'employment' },
            { before: 'Nearly all airports carry out a number of', after: 'checks nowadays – apart from a passport check, your luggage will be examined and X-rayed.', ans: 'security' },
            { before: 'A slow internet', after: 'is really annoying as it can take ages to do anything.', ans: 'connection' },
            { before: "You'll find your", after: 'levels improve if you do regular exercise like walking or cycling.', ans: 'fitness' },
            { before: "Margot's", after: 'to type has improved a lot since she did an online course.', ans: 'ability' },
            { before: 'Some older forms of', after: ', like writing letters, have largely been replaced by more modern technology.', ans: 'communication' },
            { before: "Hiro's greatest", after: 'at school was coming top of his year in maths.', ans: 'achievement' },
            { before: 'You should find all the', after: 'you need in this document, but let me know if you need more help.', ans: 'information' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Friendship phrases',
          title: '5. Complete the sentences with a word/phrase from the box and the correct form of the verb in brackets.',
          hint: 'Combine the correct tense/form of the verb in brackets with the right word or phrase from the box.',
          tip: 'Box: a lot in common   |   in touch   |   on well   |   out   |   up',
          items: [
            { before: 'Nina is very popular so she', after: 'with everybody in her language class. (get)', wide: true, ans: 'gets on well' },
            { before: 'We try to', after: 'with our best friends every weekend to have dinner together. (meet)', wide: true, ans: 'meet up' },
            { before: 'I', after: 'with my brother; he loves sport and music but I prefer reading and the cinema. (have)', wide: true, ans: ["don't have a lot in common", 'do not have a lot in common'] },
            { before: 'Pat is feeling sad because he', after: 'with his friend Raul. (fall)', wide: true, ans: ["'s fallen out", 'has fallen out'] },
            { before: 'Since my girlfriend has been away, I', after: 'with her every day by email. (keep)', wide: true, ans: ["'ve kept in touch", 'have kept in touch', "'ve been keeping in touch", 'have been keeping in touch'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '6. Present tenses',
          title: '6. Complete the sentences with the present simple, present continuous or present perfect form of the verb in brackets.',
          hint: 'Write the correct verb form in each gap. Contractions (e.g. \'ve known, \'s spending) and full forms are both accepted.',
          items: [
            { before: 'I', after: '(know) Ahmet for three years. We met when we were at school together.', wide: true, ans: ["'ve known", 'have known'] },
            { before: "Tariq isn't at home because he", after: "(spend) all day at the beach and won't be back until later.", wide: true, ans: ["'s spending", 'is spending'] },
            { before: "Ana's quite shy and so she", after: '(not/like) loud people.', wide: true, ans: ["doesn't like", 'does not like'] },
            { before: 'Our friend Yun travels a lot for his new job and', after: '(go) to eight different countries since he started.', wide: true, ans: ['has been', 'has gone', "'s been", "'s gone"] },
            { before: 'Some people', after: "(talk) with their friends every day, even if it's only through social media sites.", ans: 'talk' },
            { before: "Sorry, but you've missed Daniel – he", after: '(just/go) for lunch with his brother.', wide: true, ans: ["'s just gone", 'has just gone'] },
            { before: 'Ellen', after: "(call) last night to say that unfortunately she can't come to the cinema tomorrow.", ans: 'called' },
            { before: 'Piotr and Yulia had an argument yesterday and they', after: '(not/speak) to each other since.', wide: true, ans: ["haven't spoken", 'have not spoken'] },
            { before: 'I', after: "(not/meet) my colleague Johanne because we only communicate through email so I don't know what he looks like.", wide: true, ans: ["haven't met", 'have not met'] },
            { before: 'Fernando is at his French class. He', after: '(learn) the language for his trip to France next month.', wide: true, ans: ["'s learning", 'is learning'] }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '7. Shopping vocabulary',
          title: '7. Choose the correct option a–c to complete the sentences.',
          hint: 'Select the best shopping word to complete each sentence.',
          items: [
            { stem: 'Last week this shirt cost £12, but today it was _____, so I only paid £6.', options: ['bargain', 'half-price', 'deal'], ans: 'b' },
            { stem: "Why don't you get this tablet? There's a 20% _____ on it at the moment.", options: ['discount', 'consumer', 'purchase'], ans: 'a' },
            { stem: 'Would you like me to help you carry your _____? It looks heavy!', options: ['special offer', 'item', 'shopping'], ans: 'c' },
            { stem: "They didn't spend long in the shop as they only needed four _____.", options: ['deals', 'purchasers', 'items'], ans: 'c' },
            { stem: 'Sadiq bought three books for the price of one – what a _____!', options: ['bargain', 'customer', 'consumer'], ans: 'a' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Meeting again (T/F/NG)',
          title: "8. Read the article about meeting people on the internet. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Read both stories carefully and select T (true), F (false), or NG (not given).',
          passageTitle: 'Meeting again… on the internet!',
          passage: [
            'For most people, the internet is part of our daily lives. There are so many things it can be used for; from shopping online to studying for a degree, or researching your family history. But for some people, sites like Facebook or YouTube have had a much more dramatic effect. Here are the stories of two people whose lives have been dramatically changed through the power of the internet.',
            "Tomoko's story: Tomoko was one of two twin girls born in Tokyo in 1987, but separated at birth and adopted by two different families. When she was four years old, Tomoko moved with her new parents to Scotland. Years later, while she was studying there at university, she received a strange phone call from one of her friends. It turned out that he'd seen a girl that he'd thought was Tomoko on a YouTube video. The similarities were astonishing, apart from the fact that the other girl spoke with an Australian accent. When Tomoko watched the video for herself, she was amazed, and decided to find out more about this intriguing 'double'. She eventually discovered that Jade, the girl in the film, is a singer, and had recently moved to the United States. Like Tomoko, she had been born in Tokyo, on exactly the same day. The girls finally met up in London a few months later, and medical tests proved that they are actually sisters.",
            "Annie's story: Imagine meeting your daughter again after a gap of sixty-eight years. Hard to believe, but that's exactly what happened to Annie Walberg from Connecticut, USA. Annie was only sixteen when she gave birth to her precious daughter and was unable to keep her, so one-day-old Fiona was given to another family in 1945. For the next twenty-five years, Annie wrote hundreds of letters to the daughter she missed so badly, but Fiona's new family thought it was best not to pass them on to her. Naturally, as she grew up, Fiona assumed that her real mother didn't want to know her or have any contact with her, but nearly seventy years later she received a friend request on Facebook … from an eighty-four-year-old! After many years, Annie had finally managed to find her daughter by searching the internet, and using the few details she knew about the family who had given her a new home. They have now met several times and are in regular contact. The lost letters cannot be replaced, but they can now talk about all the lost years."
          ],
          items: [
            { q: 'The internet has helped thousands of people find lost friends and relatives.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Tomoko has made a video to try to find her sister.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: "It isn't certain yet if Jade is Tomoko's twin.", options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Annie had been looking for her daughter for a long time.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Fiona found her real mother through reading a letter.', options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Meeting again (details)',
          title: '9. Read the article again and complete the sentences. Use one, two or three words from the text for each answer.',
          hint: 'Type one, two, or three words taken directly from the article.',
          passageTitle: 'Meeting again… on the internet!',
          passage: [
            'For most people, the internet is part of our daily lives. There are so many things it can be used for; from shopping online to studying for a degree, or researching your family history. But for some people, sites like Facebook or YouTube have had a much more dramatic effect. Here are the stories of two people whose lives have been dramatically changed through the power of the internet.',
            "Tomoko's story: Tomoko was one of two twin girls born in Tokyo in 1987, but separated at birth and adopted by two different families. When she was four years old, Tomoko moved with her new parents to Scotland. Years later, while she was studying there at university, she received a strange phone call from one of her friends. It turned out that he'd seen a girl that he'd thought was Tomoko on a YouTube video. The similarities were astonishing, apart from the fact that the other girl spoke with an Australian accent. When Tomoko watched the video for herself, she was amazed, and decided to find out more about this intriguing 'double'. She eventually discovered that Jade, the girl in the film, is a singer, and had recently moved to the United States. Like Tomoko, she had been born in Tokyo, on exactly the same day. The girls finally met up in London a few months later, and medical tests proved that they are actually sisters.",
            "Annie's story: Imagine meeting your daughter again after a gap of sixty-eight years. Hard to believe, but that's exactly what happened to Annie Walberg from Connecticut, USA. Annie was only sixteen when she gave birth to her precious daughter and was unable to keep her, so one-day-old Fiona was given to another family in 1945. For the next twenty-five years, Annie wrote hundreds of letters to the daughter she missed so badly, but Fiona's new family thought it was best not to pass them on to her. Naturally, as she grew up, Fiona assumed that her real mother didn't want to know her or have any contact with her, but nearly seventy years later she received a friend request on Facebook … from an eighty-four-year-old! After many years, Annie had finally managed to find her daughter by searching the internet, and using the few details she knew about the family who had given her a new home. They have now met several times and are in regular contact. The lost letters cannot be replaced, but they can now talk about all the lost years."
          ],
          items: [
            { q: 'Tomoko has spent most of her life living in _____.', input: true, ans: 'Scotland' },
            { q: 'The girl in the video looked like Tomoko but her _____ was different.', input: true, ans: 'accent' },
            { q: 'Jade travelled from _____ to meet Tomoko.', input: true, ans: ['the United States', 'United States'] },
            { q: "Fiona's _____ didn't let her read Annie's letters.", input: true, ans: ['family', 'new family'] },
            { q: "It wasn't true that Annie wanted no _____ with her daughter.", input: true, ans: 'contact' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '10. State & action verbs',
          title: '10. Choose the correct answer from the words in italics.',
          hint: 'Click the correct simple or continuous verb form in each sentence.',
          items: [
            { before: 'Excuse me, but that bag', options: ['belongs', 'is belonging'], after: 'to me!', ans: 'belongs' },
            { before: 'We asked several people but none of them', options: ['was knowing', 'knew'], after: 'where the post office was.', ans: 'knew' },
            { before: 'Unfortunately, most local shops', options: ['are', 'are being'], after: 'more expensive than supermarkets.', ans: 'are' },
            { before: 'A: How was your trip to Venice last month? — B: It was fabulous! We', options: ['really loved', 'were really loving'], after: 'it!', ans: 'really loved' },
            { before: 'If you', options: ['think', 'are thinking'], after: 'about getting a new car, you should take advice from someone first.', ans: 'are thinking' },
            { before: 'She bought the red shirt because the blue one', options: ["didn't feel", "wasn't feeling"], after: 'as comfortable to wear.', ans: "didn't feel" },
            { before: "I might be at the shops for most of tomorrow because I'll", options: ['be looking', 'look'], after: 'for some new shoes for work.', ans: 'be looking' },
            { before: "A: Why didn't you answer when I called you earlier? — B: Sorry, I must have been studying and I", options: ["didn't hear", "wasn't hearing"], after: 'the phone ring.', ans: "didn't hear" },
            { before: '', options: ["Doesn't it seem", "Isn't it seeming"], after: 'unusual that no one else has turned up for the meeting?', ans: "Doesn't it seem" },
            { before: 'If we', options: ['owned', 'were owning'], after: "a bigger house, I'd fill it with beautiful furniture!", ans: 'owned' }
          ]
        }
      ]
    }
  ]
};
