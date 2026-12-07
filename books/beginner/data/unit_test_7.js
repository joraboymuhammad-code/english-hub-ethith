// Oxford Navigate Beginner (A1) — Unit Test 7A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 7,
  mode: 'unit_test',
  title: 'Skills and interests — Unit Test 7',
  lessons: [
    {
      code: 'UT7',
      title: 'Unit Test 7: Skills and interests',
      desc: 'Scanning adverts, skills & verbs, adverbs of manner, hobbies, can/can\'t, like/love + -ing & simple requests (Listening excluded).',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '1. Scanning advert',
          title: '1. Scan the advert and answer the questions.',
          hint: 'Write short, exact answers from the text.',
          passageTitle: 'Amazing computer for sale!',
          passage: [
            "I've got a blue Lenovo laptop for sale. It's a small, fast computer and it works really well. Bought in 2015. $150 or near offer - I need money to travel! I'm in New York.",
            'Call David on 07700 900745.'
          ],
          items: [
            { q: 'What make is the laptop?', input: true, ans: ['Lenovo', 'a Lenovo'] },
            { q: 'Is it a big computer?', input: true, ans: ['No', "No, it isn't", "No, it's small", 'no it is not'] },
            { q: 'How much is it?', input: true, ans: ['$150', '150 dollars', '150'] },
            { q: 'Where is it?', input: true, ans: ['New York', 'in New York'] },
            { q: "What is the person's name?", input: true, ans: 'David' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Skill verbs',
          title: '2. Choose the correct verb.',
          hint: 'Click the verb that matches each skill.',
          items: [
            { before: 'This artist', options: ['paints', 'drives'], after: 'pictures of buildings.', ans: 'paints' },
            { before: "I don't", options: ['speak', 'understand'], after: 'the instructions.', ans: 'understand' },
            { before: 'Aisha', options: ['drives', 'rides'], after: 'a car to work.', ans: 'drives' },
            { before: 'My brother', options: ['plays', 'uses'], after: 'the piano at school.', ans: 'plays' },
            { before: 'Can you', options: ['play', 'remember'], after: 'faces?', ans: 'remember' },
            { before: 'We', options: ['ride', 'drive'], after: 'our bikes every day.', ans: 'ride' },
            { before: 'Does Naomi', options: ['speak', 'remember'], after: 'Japanese at home?', ans: 'speak' },
            { before: 'Can Koko', options: ['play', 'use'], after: 'a paintbrush?', ans: 'use' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '3. Adverbs',
          title: '3. Choose the sentence with the same meaning.',
          hint: 'Example: Shu-fen is a bad swimmer. -> She swims badly.',
          items: [
            { q: 'Jacek is a fast driver.', options: ['He drives fast.', 'He drives well.'], ans: 'He drives fast.' },
            { q: 'Kristian is a good basketball player.', options: ['He plays basketball well.', 'He plays basketball slowly.'], ans: 'He plays basketball well.' },
            { q: 'My grandfather is a slow walker.', options: ["He can't walk slowly.", "He can't walk fast."], ans: "He can't walk fast." },
            { q: 'My sister is a slow writer.', options: ['She writes slowly.', 'She writes well.'], ans: 'She writes slowly.' },
            { q: 'They are bad singers.', options: ["They don't sing fast.", "They don't sing well."], ans: "They don't sing well." }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Free time verbs',
          title: '4. Complete the sentences with the verbs in the box.',
          hint: 'Drag or click each verb into the matching gap.',
          bank: ['cook', 'go', 'listen', 'play', 'read', 'shop', 'take', 'travel', 'watch', 'work'],
          items: [
            { before: 'I usually', after: "dinner at seven o'clock.", ans: 'cook' },
            { before: 'Do you', after: 'on Facebook at work?', ans: 'go' },
            { before: 'I always', after: 'TV at the weekend.', ans: 'watch' },
            { before: 'Does she', after: 'online for new clothes?', ans: 'shop' },
            { before: 'They often', after: 'to music on the radio.', ans: 'listen' },
            { before: 'Dalia wants to', after: 'to other countries.', ans: 'travel' },
            { before: 'We', after: 'books in the evening.', ans: 'read' },
            { before: 'Do you', after: 'photos on your mobile phone?', ans: 'take' },
            { before: "They don't", after: 'in the garden.', ans: 'work' },
            { before: 'When do you', after: 'video games?', ans: 'play' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Can / Can\'t',
          title: "5. Look at the chart and complete with can / can't and the correct verb.",
          hint: 'Chart — You: play tennis (YES), use a computer (YES), speak Arabic (NO) | Omar: play tennis (NO), use a computer (YES), speak Arabic (YES) | Eliska & Lenka: play tennis (NO), use a computer (YES), speak Arabic (YES).',
          items: [
            { before: 'Omar', after: 'a computer. (YES -> can + verb)', ans: 'can use' },
            { before: 'Eliska and Lenka', after: 'tennis. (NO -> can\'t + verb)', ans: ["can't play", 'cannot play'] },
            {
              blanks: [
                { before: 'A:', after: 'you', ans: 'Can' },
                { before: '', after: 'a computer?', ans: 'use' },
                { before: 'B: Yes, I', after: '.', ans: 'can' }
              ]
            },
            { before: 'Eliska and Lenka', after: 'Arabic. (YES -> can + verb)', ans: 'can speak' },
            {
              blanks: [
                { before: 'A:', after: 'Omar', ans: 'Can' },
                { before: '', after: 'tennis?', ans: 'play' },
                { before: 'B: No, he', after: '.', ans: ["can't", 'cannot'] }
              ]
            }
          ]
        },
        {
          type: 'word_order',
          category: 'Grammar',
          shortTitle: '6. Like / love + -ing',
          title: '6. Put the words in order to make sentences and questions.',
          hint: 'Click the words in the right order.',
          items: [
            { words: ['films', 'they', 'watching', 'like'], ans: ['They like watching films', 'They like watching films.'] },
            { words: ['like', "don't", 'I', 'coffee'], ans: ["I don't like coffee", "I don't like coffee."] },
            { words: ['football', 'playing', 'we', 'love'], ans: ['We love playing football', 'We love playing football.'] },
            { words: ['you', 'like', 'do', 'cats'], ans: ['Do you like cats', 'Do you like cats?'] },
            { words: ["doesn't", 'cooking', 'Maria', 'like'], ans: ["Maria doesn't like cooking", "Maria doesn't like cooking."] },
            { words: ['Alfie', 'like', 'does', 'swimming'], ans: ['Does Alfie like swimming', 'Does Alfie like swimming?'] }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Speaking',
          shortTitle: '7. Simple requests',
          title: '7. Choose the correct word in each request and reply.',
          hint: 'Click the natural phrase in each line.',
          items: [
            { before: "1A: I'm really thirsty. Can I", options: ['have', 'use'], after: 'a drink?', ans: 'have' },
            { before: '1B: Here you', options: ['can', 'are'], after: '.', ans: 'are' },
            { before: "2A: I don't understand. Can you speak", options: ['slowly', 'well'], after: ', please?', ans: 'slowly' },
            { before: '2B:', options: ['No', 'Not'], after: 'problem.', ans: 'No' },
            { before: "3A: I'm lost. Can you", options: ['tell', 'help'], after: 'me the way to the station, please?', ans: 'tell' },
            { before: '3B:', options: ['Sure', 'Sorry'], after: ". It's this way.", ans: 'Sure' },
            { before: '4A: Can you', options: ['call', 'take'], after: 'me a taxi?', ans: 'call' },
            { before: '4B:', options: ['On', 'Of'], after: 'course.', ans: 'Of' },
            { before: '5A: Excuse me. Can', options: ['I', 'it'], after: 'take this chair?', ans: 'I' },
            { before: "5B: Sorry, it's", options: ['busy', 'taken'], after: '.', ans: 'taken' }
          ]
        }
      ]
    }
  ]
};
