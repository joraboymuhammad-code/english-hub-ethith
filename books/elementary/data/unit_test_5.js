// Oxford Navigate Elementary (A2) — Unit Test 5A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 5,
  title: 'Clothes and shopping',
  lessons: [
    {
      code: 'UT5',
      title: 'Unit Test 5: Clothes and shopping',
      desc: 'Shopping vocabulary, clothes, adjectives & adverbs, can/could, present continuous vs present simple, shopping dialogue & product reviews (Listening excluded).',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Shopping vocabulary',
          title: '1. Complete the text with the words in the box.',
          hint: 'Drag or click the correct word from the box into each gap.',
          bank: [
            "baker's",
            "butcher's",
            'cash',
            'discount',
            "newsagent's",
            'online',
            'return',
            'sales',
            'shopping centre',
            'spend'
          ],
          items: [
            { before: 'I usually shop for clothes', after: 'because I can do it from my house.', ans: 'online' },
            { before: 'I go shopping in my local town every Saturday morning. I go to the', after: 'to buy bread', ans: "baker's" },
            { before: 'and the', after: 'to buy meat.', ans: "butcher's" },
            { before: 'There is a large', after: 'near the town with lots of different shops.', ans: 'shopping centre' },
            { before: 'I sometimes buy clothes there in the', after: 'because they are cheap.', ans: 'sales' },
            { before: "Also it's easy to", after: "something I don't like", ans: 'return' },
            { before: 'and I can get a', after: "in some shops there because I'm a student.", ans: 'discount' },
            { before: "I don't like to", after: 'a lot of money.', ans: 'spend' },
            { before: 'I buy milk and magazines from a', after: 'near my house.', ans: "newsagent's" },
            { before: 'I pay for them with', after: "because they don't take credit cards.", ans: 'cash' }
          ]
        },
        {
          type: 'word_classify',
          category: 'Vocabulary',
          shortTitle: '2. Clothes & body',
          title: '2. Match the clothes to the part of the body.',
          hint: 'Sort each clothing item into Head, Body, Hands, or Feet.',
          buckets: ['Head', 'Body', 'Hands', 'Feet'],
          words: [
            { word: 'coat', bucket: 1 },
            { word: 'dress', bucket: 1 },
            { word: 'glasses', bucket: 0 },
            { word: 'gloves', bucket: 2 },
            { word: 'hat', bucket: 0 },
            { word: 'hoodie', bucket: 1 },
            { word: 'shoes', bucket: 3 },
            { word: 'socks', bucket: 3 },
            { word: 'top', bucket: 1 },
            { word: 'trainers', bucket: 3 }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. Adjectives & adverbs',
          title: '3. Choose the correct word in italics.',
          hint: 'Click the correct adjective or adverb in each sentence.',
          items: [
            { before: 'My father is a good driver. He drives', options: ['careful', 'carefully'], after: '.', ans: 'carefully' },
            { before: 'Susan lives in a very', options: ['quiet', 'quietly'], after: 'village.', ans: 'quiet' },
            { before: 'The city can be', options: ['dangerous', 'dangerously'], after: 'for people on bicycles because of the traffic.', ans: 'dangerous' },
            { before: 'Well done, all your answers are', options: ['correct', 'correctly'], after: '.', ans: 'correct' },
            { before: "I like running but I can't run very", options: ['fast', 'fastly'], after: '.', ans: 'fast' },
            { before: "Mario can't speak German", options: ['fluent', 'fluently'], after: '.', ans: 'fluently' },
            { before: 'My brothers can play football very', options: ['good', 'well'], after: '.', ans: 'well' },
            { before: "I can't understand my teacher because she speaks", options: ['quick', 'quickly'], after: '.', ans: 'quickly' },
            { before: 'Andy plays the piano really', options: ['bad', 'badly'], after: '.', ans: 'badly' },
            { before: 'Edith is a good student. She studies', options: ['hard', 'hardly'], after: '.', ans: 'hard' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '4. can / could',
          title: "4. Complete the conversation with can / can't / could / couldn't.",
          hint: "Type can, can't, could, or couldn't in each gap.",
          lines: [
            { speaker: 'Denis', side: 'a', text: 'What was your city like in the past, Stefan?' },
            { speaker: 'Stefan', side: 'b', text: 'When I was young, children {{1}} play in the park more often. And they {{2}} walk to school because there was less traffic. But shopping was more difficult. People needed to carry cash because they {{3}} buy things with a credit card.' },
            { speaker: 'Denis', side: 'a', text: 'And is life different now?' },
            { speaker: 'Stefan', side: 'b', text: "Oh yes, it's very different. Now things are much easier. You {{4}} shop online and buy many things in the supermarket. But you {{5}} travel around the place very quickly because there is so much traffic." }
          ],
          key: {
            '1': 'could',
            '2': 'could',
            '3': ["couldn't", 'could not'],
            '4': 'can',
            '5': ["can't", 'cannot', 'can not']
          }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. Present continuous / simple',
          title: '5. Choose the correct answer from the words in italics.',
          hint: 'Choose between present continuous and present simple.',
          items: [
            { before: 'Kate: "What\'s on TV, John?"  John: "', options: ["I'm watching", 'I watch'], after: 'the tennis."', ans: "I'm watching" },
            { before: '', options: ['I eat', "I'm eating"], after: 'salad for lunch every day.', ans: 'I eat' },
            { before: "It's hot so Juan", options: ['is wearing', 'wears'], after: 'a T-shirt and shorts today.', ans: 'is wearing' },
            { before: 'Janette: "Where are the children?"  Robert: "In the garden.', options: ["They're playing", 'They play'], after: 'football."', ans: "They're playing" },
            { before: 'At the weekends,', options: ['I spend', "I'm spending"], after: 'time playing computer games and going to the gym.', ans: 'I spend' },
            { before: 'Farouk: "What', options: ['do you do', 'are you doing'], after: '?"  Abdi: "Some work on my essay."', ans: 'are you doing' },
            { before: "They're on holiday so they", options: ["don't work", "aren't working"], after: '.', ans: "aren't working" },
            { before: 'Novak', options: ['wears', 'is wearing'], after: 'a suit to work every day.', ans: 'wears' },
            { before: '', options: ["I'm driving", 'I drive'], after: 'to work on Fridays.', ans: 'I drive' },
            { before: 'Antonio', options: ['learns', 'is learning'], after: 'to play the guitar.', ans: 'is learning' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '6. Shopping dialogue',
          title: '6. Complete the conversation with one or two words.',
          hint: 'C = customer, A = assistant. Type one or two words in each gap.',
          lines: [
            { speaker: 'Customer', side: 'a', text: 'Hello.' },
            { speaker: 'Assistant', side: 'b', text: 'Hi. Can I help you?' },
            { speaker: 'Customer', side: 'a', text: 'Can I {{1}} on please?' },
            { speaker: 'Assistant', side: 'b', text: 'Of course, the changing rooms are over there.' },
            { speaker: 'Customer', side: 'a', text: 'I think I like it. {{2}} is it?' },
            { speaker: 'Assistant', side: 'b', text: "It's £19.99." },
            { speaker: 'Customer', side: 'a', text: "Hmm, it's a little expensive. Do you do a student {{3}}?" },
            { speaker: 'Assistant', side: 'b', text: 'Yes, we do. You get 10% off.' },
            { speaker: 'Customer', side: 'a', text: 'Great! {{4}} pay by credit card?' },
            { speaker: 'Assistant', side: 'b', text: 'Yes, you can.' },
            { speaker: 'Customer', side: 'a', text: 'And can I have a receipt, {{5}}?' },
            { speaker: 'Assistant', side: 'b', text: 'Of course. Here you are.' }
          ],
          key: {
            '1': ['try this', 'try it'],
            '2': 'How much',
            '3': 'discount',
            '4': ['Can I', 'Could I'],
            '5': 'please'
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. Product reviews',
          title: "7. Read the product reviews. Answer questions 1–5 with a person's name.",
          hint: 'Choose the reviewer who matches each statement.',
          passageTitle: 'Product reviews',
          passage: [
            "Gao: This bag is great. It looks expensive but it cost £35. I use it for university and the gym. It's big, light and has lots of pockets. It's good value.",
            "Mara: I'm very disappointed with this mobile phone. It's too small to watch films and it's difficult to use. It's not worth the money and I don't recommend it.",
            "Elki: These shoes are awful. When I wear them my feet hurt. They're too expensive - £75, but they look quite cheap. And they were one week late so my advice is don't buy them.",
            "Viktor: This is a great watch. It's comfortable, light and easy to use. I can also wear it when I'm swimming! It's definitely worth the money.",
            "Will: This shirt is poor value. It cost £50 but it is not worth the money. It's too big and doesn't look like the one on the website."
          ],
          items: [
            { q: "Who says it's/they're not comfortable?", options: ['Gao', 'Mara', 'Elki', 'Viktor', 'Will'], ans: 'Elki' },
            { q: "Who says it's/they're bad for watching TV?", options: ['Gao', 'Mara', 'Elki', 'Viktor', 'Will'], ans: 'Mara' },
            { q: "Who says it's/they're good in water?", options: ['Gao', 'Mara', 'Elki', 'Viktor', 'Will'], ans: 'Viktor' },
            { q: "Who says it's/they're not the same as the picture?", options: ['Gao', 'Mara', 'Elki', 'Viktor', 'Will'], ans: 'Will' },
            { q: "Who says it's/they're good for sports and studying?", options: ['Gao', 'Mara', 'Elki', 'Viktor', 'Will'], ans: 'Gao' }
          ]
        }
      ]
    }
  ]
};
