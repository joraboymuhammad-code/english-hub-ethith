// Oxford Navigate Pre-Intermediate (B1) — Unit Test 5A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 5,
  title: 'Stuff and things',
  lessons: [
    {
      code: 'UT5',
      title: 'Unit Test 5: Stuff and things',
      desc: 'Useful objects, quantifiers, money vocabulary, reason & result linkers, articles, describing objects, suffixes & cloze reading.',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '1. Useful "c" objects',
          title: "1. Read the descriptions of some things that people find useful, then complete the word. Each word begins with the letter 'c'.",
          hint: "Write the full word or phrase beginning with 'c' (letter count is shown in brackets).",
          items: [
            { before: 'These are used for paying for small, cheap things in a shop:', after: '(5 letters)', placeholder: 'c _ _ _ _', ans: 'coins' },
            { before: 'You can work on this or play games on it:', after: '(8 letters)', placeholder: 'c _ _ _ _ _ _ _', ans: 'computer' },
            { before: 'Many people use this when they are shopping online:', after: '(6 + 4 letters)', placeholder: 'c _ _ _ _ _  c _ _ _', wide: true, ans: 'credit card' },
            { before: 'People light these if there is no electricity:', after: '(7 letters)', placeholder: 'c _ _ _ _ _ _', ans: 'candles' },
            { before: 'Boxes, bottles and jars are all examples of these:', after: '(10 letters)', placeholder: 'c _ _ _ _ _ _ _ _ _', ans: 'containers' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '2. Quantifiers',
          title: '2. Complete the sentences with a, b or c.',
          hint: 'Choose the correct quantifier for each sentence.',
          items: [
            {
              stem: "A: Have you got ___________ free time next week?  B: Yes, I'm not busy at all.",
              options: ['a few', 'too many', 'any'],
              ans: 'c'
            },
            {
              stem: 'Steffi ate ___________ sweets and now she feels sick.',
              options: ['lots of', 'too much', 'a little'],
              ans: 'a'
            },
            {
              stem: "I don't think it's warm ___________ in here. Can you turn the heat up, please?",
              options: ['some', 'enough', 'many'],
              ans: 'b'
            },
            {
              stem: "I'll be there in ___________ minutes. I just need to finish this.",
              options: ['a few', 'a lot of', 'a little'],
              ans: 'a'
            },
            {
              stem: "I don't want ___________ salad with my meal, thanks.",
              options: ['any', 'some', 'enough'],
              ans: 'a'
            }
          ]
        },
        {
          type: 'dialogue',
          category: 'Vocabulary',
          shortTitle: '3. Money dialogue',
          title: '3. Complete the dialogue. Use one word or phrase in each space. The first letter has been given.',
          hint: 'Type the complete word or phrase for each gap (use the first-letter clue shown in brackets).',
          lines: [
            { speaker: 'Rakesh', side: 'a', text: "I'm going to start my own business. I'm tired of working for other people!" },
            { speaker: 'Dana', side: 'b', text: "That's a great idea! But how can you {{1}} (a...) to do it? I mean, you're not exactly rich, are you?" },
            { speaker: 'Rakesh', side: 'a', text: "I'm not rich at all. I'm going to {{2}} (b...) some money from the bank." },
            { speaker: 'Dana', side: 'b', text: "And then you'll pay back a certain amount every month for several years. Right?" },
            { speaker: 'Rakesh', side: 'a', text: "Yes, but hopefully I'll be able to pay it back quickly if the business does well. I don't want to be {{3}} (i... d...) for a long time." },
            { speaker: 'Dana', side: 'b', text: "Sure. Well, I'm going to start {{4}} (s... u...) to buy my own apartment. I want to live alone now ... I'm fed up with sharing with my friends." },
            { speaker: 'Rakesh', side: 'a', text: 'Oh, that reminds me! I {{5}} (o...) you £10. I can give you that now.' },
            { speaker: 'Dana', side: 'b', text: 'Thanks. I forgot all about that, actually. Perhaps we should use it to buy a few lottery tickets.' },
            { speaker: 'Rakesh', side: 'a', text: 'Yeah ... we might get lucky!' }
          ],
          key: {
            '1': 'afford',
            '2': 'borrow',
            '3': 'in debt',
            '4': 'saving up',
            '5': 'owe'
          }
        },
        {
          type: 'word_classify',
          category: 'Writing',
          shortTitle: '4. Reason & result linkers',
          title: '4. Put the linkers into the correct group.',
          hint: 'Drag or click each linker into Group 1 (Reason) or Group 2 (Result).',
          buckets: [
            '1. Linkers that give us the reason for something',
            '2. Linkers that tell us the result of something'
          ],
          words: [
            { word: 'so', bucket: 1 },
            { word: 'therefore', bucket: 1 },
            { word: 'as', bucket: 0 },
            { word: 'as a result', bucket: 1 },
            { word: 'since', bucket: 0 },
            { word: 'because', bucket: 0 }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Writing',
          shortTitle: '5. Linkers in context',
          title: '5. Read the text and choose the correct answer from the words in italics.',
          hint: 'Click the correct reason or result linker in each sentence.',
          items: [
            { before: "I'm so tired", options: ['so', 'because'], after: "I've just spent the whole day cleaning the apartment!", ans: 'because' },
            { before: 'It was my birthday yesterday,', options: ['as', 'so'], after: 'we invited a few friends round.', ans: 'so' },
            { before: 'I work in another city most of the time.', options: ['Therefore', 'Since'], after: "I can't see my friends as often as I'd like to.", ans: 'Therefore' },
            { before: 'Anyway, we had a big party last night.', options: ['Because', 'As a result'], after: ', our apartment was in a terrible mess this morning.', ans: 'As a result' },
            { before: 'Still, it was worth it', options: ['as', 'therefore'], after: 'we had a really good time.', ans: 'as' },
            { before: "I'm going to bed now,", options: ['as a result', 'since'], after: 'I have to get up early for work in the morning.', ans: 'since' },
            { before: "I've got a busy week,", options: ['so', 'as'], after: 'I need to have a good rest.', ans: 'so' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '6. Articles (a/an/the/--)',
          title: '6. Read the following text and choose the correct answer: the word/s in italics or -- (no article).',
          hint: 'Click the correct article or -- (no article) in each sentence.',
          items: [
            { before: 'When I was a child, I had', options: ['a', 'the'], after: 'favourite toy.', ans: 'a' },
            { before: 'It was', options: ['a', '--'], after: 'small, soft toy animal', ans: 'a' },
            { before: 'and my father bought it for me on', options: ['--', 'the'], after: 'day I was born.', ans: 'the' },
            { before: "It wasn't", options: ['an', '--'], after: 'expensive toy, but it was special to me.', ans: 'an' },
            { before: 'I called', options: ['a', 'the'], after: 'toy Joe, and I took it everywhere with me until I was seven years old.', ans: 'the' },
            { before: 'After that, Joe lived on', options: ['--', 'a'], after: 'shelf in my room.', ans: 'a' },
            { before: 'Years later, I went off to university and when I came back home in the holidays, I always felt happy when I saw Joe sitting there on', options: ['the', 'a'], after: 'shelf.', ans: 'the' },
            { before: "I'm married now and have", options: ['a', '--'], after: 'children of my own,', ans: '--' },
            { before: "but they're not into", options: ['--', 'the'], after: 'soft toys.', ans: '--' },
            { before: 'Joe is still with us, though. He lives in', options: ['the', '--'], after: 'garage now!', ans: 'the' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '7. Types of adjectives',
          title: "7. Read the sentences and decide which type of adjective the highlighted word is. Choose from A–G. There are two types that you don't need.",
          hint: 'Match each highlighted adjective (in quotes) on the left to its adjective category A–G on the right.',
          left: [
            { n: 1, text: 'A: There are some beautiful vases here, aren\'t there?  B: My favourite\'s that "antique" blue one in the corner.' },
            { n: 2, text: 'A: Have you seen Karl\'s new car?  B: I don\'t think it\'s anything "special" – it\'s just a second-hand car.' },
            { n: 3, text: 'A: Oh no! The grass is wet.  B: Don\'t worry. I\'ve got a "large" plastic sheet here. We can sit on that.' },
            { n: 4, text: 'A: Is that a new bracelet?  B: Yes, it\'s made of "gold".' },
            { n: 5, text: 'A: Shall I give you a hand with that big box?  B: Thanks, it\'s not as "light" as I thought it was.' }
          ],
          right: [
            { l: 'A', text: 'material' },
            { l: 'B', text: 'age' },
            { l: 'C', text: 'size' },
            { l: 'D', text: 'colour' },
            { l: 'E', text: 'weight' },
            { l: 'F', text: 'shape' },
            { l: 'G', text: 'opinion' }
          ],
          key: { 1: 'B', 2: 'G', 3: 'C', 4: 'A', 5: 'E' }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '8. Word formation',
          title: "8. Complete the blog with the correct form of words in the box. There are four words that you don't need.",
          hint: 'Change the form of a word from the box (add a suffix such as -ful, -er, -ation, -ment, -able) to fit each gap.',
          tip: 'Box: decide, inform, digit, suit, possess, buy, equip, arrange, stress',
          items: [
            { before: "I'm moving house soon. I realize I have far too much stuff, so I think now's the perfect time to get rid of some of it. Or a lot of it! So, I've made a decision – I'm going to keep only the things which I really need. Everyone knows that moving house is a very", after: 'thing. So why make it more difficult by taking things with me which I don\'t even need?', ans: 'stressful' },
            { before: "I started by selling some stuff – it wasn't hard to find a", after: 'for my furniture.', ans: 'buyer' },
            { before: 'Then, I contacted a local company called Eazy Clear and got some', after: "about what they do. They go to people's houses and take away all the things they don't want and give them to people who need them.", ans: 'information' },
            { before: "I've made an", after: "with them, and their lorry will be here at ten o'clock tomorrow morning.", ans: 'arrangement' },
            { before: 'I think this is a', after: "solution to the problem because everyone wins – the people who don't want some of their things anymore and the people who need them!", ans: 'suitable' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Speaking',
          shortTitle: '9. Explaining words',
          title: "9. Complete the dialogues with phrases in the box. There are two phrases that you don't need.",
          hint: 'Drag or click the correct phrase from the box to complete each mini-dialogue.',
          bank: [
            "it's round",
            "what's it called",
            'exactly',
            'you use it to',
            "it's a thing which",
            'it looks like',
            'do you know what I mean'
          ],
          items: [
            { before: "A: What's a grapefruit?  B: Well,", after: "an orange, but it's not as round. And it's more yellow.", ans: 'it looks like' },
            { before: "A: What's a kettle for?  B:", after: 'boil water.', ans: 'You use it to' },
            { before: "A: In Spanish, it's agua.", after: "in English?  B: It's water.", ans: "What's it called" },
            { before: 'A: I think Kasia has some money problems.', after: '?  B: Yes, I do and I agree with you.', ans: 'Do you know what I mean' },
            { before: "A: So, you're looking for a black leather wallet?  B:", after: "! The one I've got is so old.", ans: 'Exactly' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Reading',
          shortTitle: '10. Trunki cloze',
          title: '10. Read the text and complete the sentences. Use one word in each space.',
          hint: 'Write ONE word in each gap to complete the text about Trunki.',
          items: [
            { before: 'Trunki is a hand-luggage suitcase for children. It was designed by', after: 'Englishman called Rob Law.', ans: 'an' },
            { before: 'Trunki is made', after: 'strong plastic, usually in a bright colour, and has four wheels.', ans: 'of' },
            { before: "Trunki is special because children can sit on it and move along. Parents love it because it means they don't have to", after: 'tired children around an airport –', ans: 'carry' },
            { before: 'they', after: "pull them instead. And they don't have to worry about carrying their children's stuff because it's in the case.", ans: 'can' },
            { before: "Trunki was first produced in the UK in 2006, but it's on sale in many countries around the world now. If you're a parent, you might want to", after: 'some money on one yourself!', ans: 'spend' }
          ]
        }
      ]
    }
  ]
};
