// Oxford Navigate Elementary (A2) — Unit Test 7A: Health and fitness (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 7,
  title: 'Health and fitness',
  lessons: [
    {
      code: 'UT7',
      title: 'Unit Test 7: Health and fitness',
      desc: 'Healthy lifestyle & sport verbs, easily confused verbs, past simple negative & irregular verbs, time sequencers, giving opinions & reading comprehension.',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Healthy lifestyle',
          title: '1. Complete the sentences with the words in the box.',
          hint: 'Drag or click each verb into the correct gap.',
          bank: ['do', 'do', 'go', 'take', 'walk'],
          items: [
            { before: 'My office is near my house and I usually', after: "to work, but I drive when it's raining.", ans: 'walk' },
            { before: 'Try to', after: 'the stairs, not the lift, so you can get some exercise.', ans: 'take' },
            { before: 'Phil likes to', after: 'to the gym three times a week. He even rides his bicycle there and back!', ans: 'go' },
            { before: "I'm quite healthy because I", after: 'lots of physical jobs around the house.', ans: 'do' },
            { before: 'At primary school, children', after: 'an hour of exercise each day.', ans: 'do' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Easily confused verbs',
          title: '2. Choose the correct word in italics.',
          hint: 'Click the correct verb in each sentence.',
          items: [
            { before: 'Can I', options: ['lend', 'borrow'], after: 'your phone to call my boss?', ans: 'borrow' },
            { before: 'Pippa', options: ['said', 'told'], after: 'she was tired.', ans: 'said' },
            { before: 'We', options: ['watched', 'looked at'], after: 'a great film at the cinema last week.', ans: 'watched' },
            { before: 'You can', options: ['come', 'go'], after: 'to my house for a coffee later.', ans: 'come' },
            { before: 'When you go out,', options: ['bring', 'take'], after: 'an umbrella with you.', ans: 'take' },
            { before: 'They', options: ['told', 'said'], after: 'me the way to the bank.', ans: 'told' },
            { before: 'Sonje', options: ['lent', 'borrowed'], after: 'me her suitcase when I went on holiday.', ans: 'lent' },
            { before: 'She', options: ['looked at', 'watched'], after: 'the map before she left the house.', ans: 'looked at' },
            { before: 'Do you want me to', options: ['take', 'bring'], after: 'anything to your birthday party on Friday?', ans: 'bring' },
            { before: "Let's", options: ['go', 'come'], after: 'for a walk.', ans: 'go' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '3. Sports & fitness',
          title: '3. Choose the correct word in italics.',
          hint: 'Click the correct sport or fitness phrase.',
          items: [
            { before: 'Michael', options: ['runs', 'swims', 'does judo'], after: '10 kilometres in the park every day.', ans: 'runs' },
            { before: 'We like to', options: ['play tennis', 'swim', 'play football'], after: 'in the sea when we go on holiday.', ans: 'swim' },
            { before: 'In France in the winter, people', options: ['do athletics', 'ski', 'swim'], after: "in the mountains because there's lots of snow.", ans: 'ski' },
            { before: 'Jim and Rui', options: ['play basketball', 'cycle', 'go fishing'], after: 'on the river most weekends.', ans: 'go fishing' },
            { before: 'I', options: ['do athletics', 'go to the gym', 'jog'], after: 'to use the exercise machines.', ans: 'go to the gym' },
            { before: 'There is a stadium in our town and a lot of people', options: ['do athletics', 'go fishing', 'ski'], after: 'there.', ans: 'do athletics' },
            { before: "Kate's doctor told her to", options: ['do judo', 'ski', 'do yoga'], after: 'because she has back pain.', ans: 'do yoga' },
            { before: 'We sometimes', options: ['play basketball', 'cycle', 'go fishing'], after: 'in the local sports centre.', ans: 'play basketball' },
            { before: 'I', options: ['play football', 'cycle', 'do athletics'], after: 'to work because the car parks in the city centre are very expensive.', ans: 'cycle' },
            { before: 'Dimitri', options: ['plays football', 'goes fishing', 'jogs'], after: 'for his university team.', ans: 'plays football' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '4. Past simple negative',
          title: '4. Complete the conversation with negative past tense verbs.',
          hint: "Use didn't + infinitive (e.g. didn't eat, didn't have, didn't go, didn't play, didn't do).",
          lines: [
            { speaker: 'Rani', side: 'a', text: 'Hi Pedro, how are you?' },
            { speaker: 'Pedro', side: 'b', text: 'A bit hungry actually. I {{1}} breakfast this morning.' },
            { speaker: 'Rani', side: 'a', text: 'Why not?' },
            { speaker: 'Pedro', side: 'b', text: 'I got up late so I {{2}} time.' },
            { speaker: 'Rani', side: 'a', text: 'Oh no! Well, do you want to come to the gym with me later?' },
            { speaker: 'Pedro', side: 'b', text: 'Yes, I do. I {{3}} to the gym yesterday so today is good for me. Also, we {{4}} tennis last week. Do you want to play on Saturday?' },
            { speaker: 'Rani', side: 'a', text: "Yes, I'd like that. I {{5}} any exercise last week so tennis is a good idea." }
          ],
          key: {
            '1': ["didn't eat", 'did not eat', "didn't have", 'did not have'],
            '2': ["didn't have", 'did not have'],
            '3': ["didn't go", 'did not go'],
            '4': ["didn't play", 'did not play'],
            '5': ["didn't do", 'did not do']
          }
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '5. Irregular past verbs',
          title: '5. Complete the conversations with the past form of the verbs in the boxes.',
          hint: 'Box 1 (gaps 1-5): do, drive, eat, make, take  |  Box 2 (gaps 6-10): come, have, sit, tell, write.',
          lines: [
            { speaker: 'Sophia', side: 'a', text: "So how's your new healthy lifestyle?" },
            { speaker: 'Ashun', side: 'b', text: "It's good, thanks. I feel a lot better. Yesterday I {{1}} salad for lunch and I {{2}} a healthy dinner for the family. And I {{3}} some exercise in the evening! But I {{4}} to work because I was a bit late. Tomorrow, I want to walk." },
            { speaker: 'Sophia', side: 'a', text: "That's great! I'm trying to be healthy too. Yesterday I {{5}} the stairs up to my office on the 10th floor!" },
            { speaker: 'Miki', side: 'a', text: 'Hi Raj, how was your evening?' },
            { speaker: 'Raj', side: 'b', text: 'It was good, thanks. I {{6}} some emails to a few friends and also {{7}} time to go for a run in the park. Then my wife {{8}} home and she {{9}} me about her day. Then we {{10}} on the sofa and watched TV.' },
            { speaker: 'Miki', side: 'a', text: 'It sounds very relaxing. I worked late at the office and then just went home to bed.' }
          ],
          key: {
            '1': 'ate',
            '2': 'made',
            '3': 'did',
            '4': 'drove',
            '5': 'took',
            '6': 'wrote',
            '7': 'had',
            '8': 'came',
            '9': 'told',
            '10': 'sat'
          }
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '6. Sequencers check',
          title: '6. Read the sentences and decide if they are right or wrong. Circle Right or Wrong.',
          hint: 'Check whether the time sequencers are used correctly.',
          items: [
            { q: 'I woke up and lastly I had a shower.', options: ['Right', 'Wrong'], ans: 'Wrong' },
            { q: 'Firstly, cut the fruit into pieces and then add the cream.', options: ['Right', 'Wrong'], ans: 'Right' },
            { q: 'We played tennis at 6.00 p.m. and then we went for dinner.', options: ['Right', 'Wrong'], ans: 'Right' },
            { q: 'The journey was long but we first arrived home.', options: ['Right', 'Wrong'], ans: 'Wrong' },
            { q: 'I arrived at work late this morning. After that, I checked my emails.', options: ['Right', 'Wrong'], ans: 'Right' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '7. Holiday memory test',
          title: '7. Choose the correct answer from the words in italics to complete the text.',
          hint: 'Select the right sequencer for each step of the memory test.',
          items: [
            { before: "Recently, scientists studied how older married couples can keep their brains healthy with some mental exercises. An example of an exercise was the 'holiday memory test'.", options: ['First', 'Next'], after: ', the couples wrote a list of all the holidays they had in their lives.', ans: 'First' },
            { before: '', options: ['Then', 'Finally'], after: ', they tried to remember details of each holiday.', ans: 'Then' },
            { before: '', options: ['Lastly', 'Next'], after: ", they asked about each other's favourite memories.", ans: 'Next' },
            { before: '', options: ['Finally', 'After that'], after: ', the scientists studied the information.', ans: 'After that' },
            { before: '', options: ['Finally', 'Next'], after: ", they decided this exercise helped older people's memories. The couples agreed and said the memory test helped them think about the past. Many couples decided to continue the exercise at home, e.g. with memories of their children, pets and houses they lived in before.", ans: 'Finally' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '8. Giving opinions',
          title: '8. Complete the conversation with the phrases in the box.',
          hint: 'Drag, click or type the opinion phrases into the conversation.',
          bank: ['For me', "I don't know about that", 'Yes, but', 'What do you think about', "What's your opinion"],
          lines: [
            { speaker: 'Debbie', side: 'a', text: 'I watched a TV programme about sports people and money yesterday. It was very interesting. {{1}} sports people that earn lots of money, Paul?' },
            { speaker: 'Paul', side: 'b', text: "{{2}}, it's OK. They are the best at their sport and they are a good example for young people. I don't mind that they earn a lot of money because they can only work for a short time." },
            { speaker: 'Debbie', side: 'a', text: "{{3}}. A lot of them think they're very important, but they just play a silly sport. There are more important things in life." },
            { speaker: 'Paul', side: 'b', text: '{{4}} a lot of them work with children and give their time to help other people too. {{5}} of that?' },
            { speaker: 'Debbie', side: 'a', text: "Well, I agree it's a good thing. Maybe teachers should have the same pay!" }
          ],
          key: {
            '1': 'What do you think about',
            '2': 'For me',
            '3': ["I don't know about that", 'I do not know about that'],
            '4': 'Yes, but',
            '5': ["What's your opinion", 'What is your opinion']
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Reading T/F/NG',
          title: "9. Read the article. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Read carefully and choose T, F or NG for each statement.',
          passageTitle: 'Five healthy foods that are bad for you!',
          passage: [
            '1. Dried fruit: This has lots of sugar in it. People usually eat it a lot because they snack on it when they are at work. Eating half a cup of dried banana is like eating nine slices of bread. They have the same energy. Half a cup of raisins has the same sugar content as fifteen slices of bread!',
            '2. Cereal: This is good for you before exercise like jogging or going to the gym because the sugar gives you energy. But it can be full of fat as well. One cup of cereal can have over 20 grams of fat.',
            "3. Fruit yogurt: Yogurt with fruit also has lots of sugar. Often the fruit is in a sauce and that is full of sugar, too. But it's fine to eat it after doing sport for some extra energy.",
            "4. Fruit juice: People think fruit juices are healthy, but this is not always true. Again, lots of them are full of sugar and don't have a lot of real fruit.",
            "5. Nuts: These are good for you but only eat a little. Nuts have a lot of energy but also lots of fat, so it's important not to eat them all the time."
          ],
          items: [
            { q: "You shouldn't eat dried banana with bread.", options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Cereal has sugar in it.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Yogurt without fruit has no sugar.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Fruit juice is very good for your health.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Eating lots of nuts is a good idea.', options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Reading gap-fill',
          title: '10. Read the article again. Complete the sentences with one or two words from the text.',
          hint: 'Use exact words from the article.',
          passageTitle: 'Five healthy foods that are bad for you!',
          passage: [
            '1. Dried fruit: This has lots of sugar in it. People usually eat it a lot because they snack on it when they are at work. Eating half a cup of dried banana is like eating nine slices of bread. They have the same energy. Half a cup of raisins has the same sugar content as fifteen slices of bread!',
            '2. Cereal: This is good for you before exercise like jogging or going to the gym because the sugar gives you energy. But it can be full of fat as well. One cup of cereal can have over 20 grams of fat.',
            "3. Fruit yogurt: Yogurt with fruit also has lots of sugar. Often the fruit is in a sauce and that is full of sugar, too. But it's fine to eat it after doing sport for some extra energy.",
            "4. Fruit juice: People think fruit juices are healthy, but this is not always true. Again, lots of them are full of sugar and don't have a lot of real fruit.",
            "5. Nuts: These are good for you but only eat a little. Nuts have a lot of energy but also lots of fat, so it's important not to eat them all the time."
          ],
          items: [
            { q: 'People like to eat dried fruit at ___.', input: true, ans: 'work' },
            { q: 'There is a lot of ___ in cereal.', input: true, ans: ['fat', 'sugar'] },
            { q: 'After doing exercise, you can eat ___ to have more energy.', input: true, ans: 'fruit yogurt' },
            { q: 'Fruit juices have only a little bit of ___.', input: true, ans: ['real fruit', 'fruit'] },
            { q: 'There is ___ and fat in nuts.', input: true, ans: 'energy' }
          ]
        }
      ]
    }
  ]
};
