// Oxford Navigate Pre-Intermediate (B1) — Unit Test 1A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 1,
  title: 'Time',
  lessons: [
    {
      code: 'UT1',
      title: 'Unit Test 1: Time',
      desc: 'Daily life & free-time collocations, likes & dislikes, verb-noun phrases, question forms, adverbs of frequency & reading comprehension.',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '1. Verb + noun phrases',
          title: '1. Complete the sentences with the correct form of a verb from A, and a noun/noun phrase from B.',
          hint: 'Type the verb (in the correct form) in the first gap and the noun or noun phrase in the second gap.',
          tip: 'Box A (verbs): make, have, do, eat, go, stay   |   Box B (nouns): housework, some exercise, a lie-in, homework, a to-do list, future plans, shopping, healthy food',
          items: [
            {
              blanks: [
                { before: 'My brother says he only', after: '', width: 100, ans: 'eats' },
                { before: '', after: ", but it's not true – I saw him in the park with an ice cream!", width: 150, ans: 'healthy food' }
              ]
            },
            {
              blanks: [
                { before: "I get up at 6.00 most days, so this Saturday I'm going to", after: '', width: 100, ans: 'have' },
                { before: '', after: 'and not get up till lunchtime.', width: 140, ans: 'a lie-in' }
              ]
            },
            {
              blanks: [
                { before: "I don't like", after: '', width: 100, ans: 'doing' },
                { before: '', after: ', but I have to if I want a clean home.', width: 140, ans: 'housework' }
              ]
            },
            {
              blanks: [
                { before: "There's no milk, no bread, no pasta – nothing. I need to", after: '', width: 100, ans: 'go' },
                { before: '', after: '.', width: 140, ans: 'shopping' }
              ]
            },
            {
              blanks: [
                { before: "I'm so busy this week, I don't know where to start! I'd better", after: '', width: 100, ans: 'make' },
                { before: '', after: 'so I remember everything!', width: 150, ans: 'a to-do list' }
              ]
            }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '2. Free-time activities',
          title: "2. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each sentence beginning on the left to the correct ending on the right.',
          left: [
            { n: 1, text: "It's really sunny. Shall we go ..." },
            { n: 2, text: 'I enjoy playing ...' },
            { n: 3, text: "I don't want to cook, so let's go ..." },
            { n: 4, text: "I've just started doing ..." },
            { n: 5, text: "I don't play ..." }
          ],
          right: [
            { l: 'a', text: 'out for a meal later.' },
            { l: 'b', text: "chess, but I'm not very good at it." },
            { l: 'c', text: 'yoga and I find it very enjoyable.' },
            { l: 'd', text: 'basketball, but I love watching it.' },
            { l: 'e', text: 'for a walk?' },
            { l: 'f', text: 'clubbing.' }
          ],
          key: { 1: 'e', 2: 'b', 3: 'a', 4: 'c', 5: 'd' }
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '3. Talking about likes',
          title: "3. Two colleagues are planning an evening with their visitor. Complete their conversation with a word/phrase from the box. There is one word/phrase you don't need.",
          hint: 'Drag, click, or type the correct word or phrase from the box into each gap.',
          bank: ['prefer', 'really into', "don't mind", "don't like", 'favourite', 'not that keen on'],
          lines: [
            { speaker: 'Yannis', side: 'a', text: 'Tomas is arriving at 4.00, and our meeting starts at 4.15.' },
            { speaker: 'Ivana', side: 'b', text: "That's right. Why don't we invite him to do something after the meeting?" },
            { speaker: 'Yannis', side: 'a', text: "Good idea! He's {{1}} music, so we could take him to the open-air concert in the park. It starts at 7.00." },
            { speaker: 'Ivana', side: 'b', text: "Yes, but it's a rock concert and I'm {{2}} rock music." },
            { speaker: 'Yannis', side: 'a', text: 'Oh, right. Well, what about a trip up the river? There are some good boat tours.' },
            { speaker: 'Ivana', side: 'b', text: "The weather forecast says there are going to be showers this evening. I {{3}} getting wet, but I'm not sure Tomas would like it." },
            { speaker: 'Yannis', side: 'a', text: 'There are lots of restaurants near the river, so we could take him for a nice meal. I can eat most things – the only food I {{4}} is fish.' },
            { speaker: 'Ivana', side: 'b', text: "Let's do that. I hate fish too, but I know that Tomas's {{5}} food is Italian." },
            { speaker: 'Yannis', side: 'a', text: 'Well then, we can go for a pizza!' },
            { speaker: 'Ivana', side: 'b', text: 'Great!' }
          ],
          key: {
            '1': 'really into',
            '2': 'not that keen on',
            '3': ["don't mind", 'do not mind'],
            '4': ["don't like", 'do not like'],
            '5': 'favourite'
          }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Similar meaning phrases',
          title: '4. Complete the second sentence so that it has a similar meaning to the first sentence.',
          hint: 'Use a phrase with have, make, or write to match the meaning of the first sentence.',
          tip: 'EXAMPLE: I filmed my party.  ->  I made a film of my party.',
          items: [
            {
              prompt: 'Sarah dreamt about flying last night.',
              before: 'Sarah',
              after: 'about flying last night.',
              wide: true,
              ans: 'had a dream'
            },
            {
              prompt: "We're going to plan what to do on each day of our trip.",
              before: "We're going to",
              after: 'of what to do on each day of our trip.',
              wide: true,
              ans: 'make a list'
            },
            {
              prompt: "I'll look at your new photos on Facebook later.",
              before: "I'll",
              after: 'at your new Facebook photos later.',
              wide: true,
              ans: 'have a look'
            },
            {
              prompt: 'I promised Nikos I would help him.',
              before: 'I',
              after: 'to Nikos that I would help him.',
              wide: true,
              ans: 'made a promise'
            },
            {
              prompt: 'Hahn is blogging about his round-the-world trip.',
              before: 'Hahn',
              after: 'about his round-the-world trip.',
              wide: true,
              ans: ['is writing a blog', "'s writing a blog"]
            }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. Question words',
          title: '5. Choose the correct answer from the words in italics.',
          hint: 'Click the correct question word or auxiliary verb in each mini-dialogue.',
          items: [
            { before: 'A', options: ['Why', 'Who', 'When'], after: 'did you move here? — B About a year ago.', ans: 'When' },
            { before: 'A', options: ['How much', 'How often', 'How many'], after: 'do you go out for a meal? — B A few times a month.', ans: 'How often' },
            { before: 'A', options: ['Are', 'Do', 'Did'], after: 'you use an online dictionary? — B Oh, all the time!', ans: 'Do' },
            { before: 'A', options: ['What kind', 'How often', 'How much'], after: 'of food can you cook? — B Mainly dishes from my own country.', ans: 'What kind' },
            { before: 'A', options: ['How often', 'How many', 'How much'], after: 'do you have an early night? — B Hardly ever!', ans: 'How often' },
            { before: 'A', options: ['What', 'When', 'Why'], after: 'are you so tired today? — B I went to bed late because I was finishing some work for university.', ans: 'Why' },
            { before: 'A', options: ['What', 'What time', 'Why'], after: 'did you get up today? — B Quite early. It was about seven.', ans: 'What time' },
            { before: 'A', options: ['What', 'When', 'Who'], after: 'do you talk to if you have a problem? — B My mum.', ans: 'Who' },
            { before: 'A', options: ['Where', 'Why', 'Who'], after: 'did you work when you left university? — B In a large computer software company in Mumbai, India.', ans: 'Where' },
            { before: 'A', options: ['Do', 'Did', 'Does'], after: 'your flatmate make dinner last night? — B Yes, and it was absolutely delicious!', ans: 'Did' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Blog cloze',
          title: '6. Complete the blog. Use one word in each space.',
          hint: 'Write only ONE word in each gap. Check your spelling carefully.',
          items: [
            { before: '', after: 'often do I go into the city centre?', ans: 'How' },
            { before: 'Well, I hardly', after: 'do that nowadays.', ans: 'ever' },
            { before: "I don't enjoy going", after: 'in the centre because the stores are always so busy.', ans: 'shopping' },
            { before: 'I', after: 'stand crowds, and I can buy what I need online.', ans: ["can't", 'cannot'] },
            { before: 'I only go into the centre when I have a/an', after: 'with my dentist.', ans: 'appointment' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. South East Asia',
          title: '7. Read the article from a travel magazine in which five people talk about their holiday in South East Asia. Which person ...',
          hint: 'Read all five travellers and choose the correct person for each question.',
          passageTitle: 'Holidays in South East Asia',
          passage: [
            "Katerina: My idea was to travel around South East Asia and visit two or three different countries. But when I got to Thailand, I didn't leave because it was so fabulous there. I really loved doing yoga on the beach each morning and then going for a swim. The weather was amazing, too. Things aren't too expensive in the markets, so I got a few souvenirs for my parents.",
            "Sanjeev: I arrived in Vietnam first. I was on a package tour, which meant that I didn't have a lot of freedom to go off on my own. There was an activity planned for us every minute of the day, and we saw some of the most beautiful scenery I've ever seen in my life. We were also taken on an 'island-hopping' trip to see the islands around there, and that was on a special type of Vietnamese boat called a junk.",
            "Aoife: I'd just won some money, so I decided to treat myself and my friend to a luxury holiday travelling around the islands of Indonesia. We were there for three weeks and travelled to about ten different islands during that time. I think Indonesia has the best beaches in the world! We had some really good meals, too, like ayam bakar, which is a delicious spicy chicken dish.",
            "Dimitris: I visited Cambodia, and it was, without a doubt, the holiday of a lifetime for me. What I remember most about my time there is the food. I've never tasted fish or vegetables like that before, and sadly I probably won't again unless I go back there. There was a dish called fish amok, which I had every other day because I loved it so much.",
            "Maya: I didn't have much money left by the time I got to the Philippines because it was the last place I visited. That wasn't a problem, though, and I had a great time. My favourite place was Banaue, which has lots of spectacular ancient rice terraces. I particularly enjoyed visiting the river markets, but of course I wasn't able to buy any souvenirs for my family and friends."
          ],
          items: [
            { q: "couldn't afford to do any shopping?", options: ['Katerina', 'Sanjeev', 'Aoife', 'Dimitris', 'Maya'], ans: 'Maya' },
            { q: 'thought the beaches were really fantastic?', options: ['Katerina', 'Sanjeev', 'Aoife', 'Dimitris', 'Maya'], ans: 'Aoife' },
            { q: 'used a kind of local transport?', options: ['Katerina', 'Sanjeev', 'Aoife', 'Dimitris', 'Maya'], ans: 'Sanjeev' },
            { q: 'thought the best thing about the trip was the exotic food?', options: ['Katerina', 'Sanjeev', 'Aoife', 'Dimitris', 'Maya'], ans: 'Dimitris' },
            { q: 'stayed in one place longer than they planned?', options: ['Katerina', 'Sanjeev', 'Aoife', 'Dimitris', 'Maya'], ans: 'Katerina' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Reading',
          shortTitle: '8. Photos prediction',
          title: '8. Look at the photos. What do they have in common? Choose TWO answers from the box.',
          hint: 'The test photos depict outdoor scenes across spring, summer, autumn and winter (sunshine, rain, wind, and snow). Drag or click the TWO matching phrases.',
          bank: [
            'summer holidays',
            'types of weather',
            'environmental issues',
            'different seasons',
            'things to do in winter'
          ],
          items: [
            { before: 'They all show', after: '', ans: ['types of weather', 'different seasons'] },
            { before: 'and', after: '.', ans: ['different seasons', 'types of weather'] }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Reading',
          shortTitle: '9. Headline prediction',
          title: '9. Read the newspaper headline. What is the article likely to be about? Choose a, b or c.',
          hint: 'Choose the best prediction based on the headline.',
          items: [
            {
              stem: 'The Truth about Weather and Feelings',
              options: [
                "how people's activities depend on the weather",
                'the connection between telling lies and the weather',
                "why people's moods change in some seasons"
              ],
              ans: 'c'
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Match headings',
          title: '10. Read the article. Choose the correct paragraph (A–E) for each heading 1–5.',
          hint: 'Read paragraphs A–E and match each heading 1–5 to the right paragraph letter.',
          passageTitle: 'The Truth about Weather and Feelings',
          passage: [
            "A: In many Asian countries, the reduced amount of sunlight during the rainy season can make people feel depressed. People in Europe can also feel unhappy during the autumn and winter months because they don't see much sun. The difference between the two places is that the rainy season doesn't last as long as autumn and winter.",
            'B: Scientists have tried to learn which people suffer most from depression related to the weather. After studying the problem, they found that it is more common for females to feel depressed than males.',
            'C: Nobody knows why people become depressed because of the weather, but doctors know what problems they can sometimes have. People want to sleep more and generally feel that they have no energy. They also want to eat more and so can put on weight.',
            'D: Doctors recommend that people eat a healthy, balanced diet and get plenty of exercise. Thinking positive thoughts also helps people to feel better about themselves. All of these things will be of great benefit to your body and mind.',
            'E: Using bright colours also makes a difference. Colours such as red, orange and yellow make us feel more alive. This can help us feel more energetic and likely to do some physical activity. Blue, grey and black, however, make us feel heavier and slower. This is something people should think about when they are choosing colours for their walls.'
          ],
          items: [
            { q: 'What the research tells us', options: ['A', 'B', 'C', 'D', 'E'], ans: 'B' },
            { q: 'Common signs of depression', options: ['A', 'B', 'C', 'D', 'E'], ans: 'C' },
            { q: 'Changes people can make to their homes', options: ['A', 'B', 'C', 'D', 'E'], ans: 'E' },
            { q: 'Different regions, different weather, same effect', options: ['A', 'B', 'C', 'D', 'E'], ans: 'A' },
            { q: 'The medical advice', options: ['A', 'B', 'C', 'D', 'E'], ans: 'D' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '11. Weather T/F/NG',
          title: "11. Read the article again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T (true), F (false), or NG (not given) for each statement.',
          passageTitle: 'The Truth about Weather and Feelings',
          passage: [
            "A: In many Asian countries, the reduced amount of sunlight during the rainy season can make people feel depressed. People in Europe can also feel unhappy during the autumn and winter months because they don't see much sun. The difference between the two places is that the rainy season doesn't last as long as autumn and winter.",
            'B: Scientists have tried to learn which people suffer most from depression related to the weather. After studying the problem, they found that it is more common for females to feel depressed than males.',
            'C: Nobody knows why people become depressed because of the weather, but doctors know what problems they can sometimes have. People want to sleep more and generally feel that they have no energy. They also want to eat more and so can put on weight.',
            'D: Doctors recommend that people eat a healthy, balanced diet and get plenty of exercise. Thinking positive thoughts also helps people to feel better about themselves. All of these things will be of great benefit to your body and mind.',
            'E: Using bright colours also makes a difference. Colours such as red, orange and yellow make us feel more alive. This can help us feel more energetic and likely to do some physical activity. Blue, grey and black, however, make us feel heavier and slower. This is something people should think about when they are choosing colours for their walls.'
          ],
          items: [
            { q: 'Some people feel depressed in winter because they hate cold weather.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: "When people become depressed, they usually don't want to speak to other people.", options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'The colours red and yellow make people feel more relaxed.', options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '12. Adverbs of frequency',
          title: '12. For each pair of sentences a and b, choose the sentence which does not contain a mistake.',
          hint: 'Click the sentence with the correct adverb of frequency position.',
          items: [
            {
              q: 'Pair 1',
              options: ['We go camping sometimes in summer.', 'We sometimes go camping in summer.'],
              ans: 'We sometimes go camping in summer.'
            },
            {
              q: 'Pair 2',
              options: ['Karl usually plays golf with his brothers on Saturdays.', 'Karl plays usually golf with his brothers on Saturdays.'],
              ans: 'Karl usually plays golf with his brothers on Saturdays.'
            },
            {
              q: 'Pair 3',
              options: ['At the weekends, I hardly ever think about work.', 'At the weekends, I think about work hardly ever.'],
              ans: 'At the weekends, I hardly ever think about work.'
            },
            {
              q: 'Pair 4',
              options: ['I listen never to CDs anymore. All my music is on my phone.', 'I never listen to CDs anymore. All my music is on my phone.'],
              ans: 'I never listen to CDs anymore. All my music is on my phone.'
            },
            {
              q: 'Pair 5',
              options: ['After a busy day at work, I often lie on the sofa watching TV.', 'After a busy day at work, I lie often on the sofa watching TV.'],
              ans: 'After a busy day at work, I often lie on the sofa watching TV.'
            },
            {
              q: 'Pair 6',
              options: ['Stefan every now and then drives to the office.', 'Every now and then Stefan drives to the office.'],
              ans: 'Every now and then Stefan drives to the office.'
            },
            {
              q: 'Pair 7',
              options: ['I most days try to do some studying for my English course.', 'I try to do some studying for my English course most days.'],
              ans: 'I try to do some studying for my English course most days.'
            },
            {
              q: 'Pair 8',
              options: ['Maria occasionally visits her relatives in Athens.', 'Maria visits occasionally her relatives in Athens.'],
              ans: 'Maria occasionally visits her relatives in Athens.'
            },
            {
              q: 'Pair 9',
              options: ['Zsuzsanna is nearly always happy.', 'Zsuzsanna nearly always is happy.'],
              ans: 'Zsuzsanna is nearly always happy.'
            },
            {
              q: 'Pair 10',
              options: ["I rarely go clubbing these days because it's too expensive.", "I go rarely clubbing these days because it's too expensive."],
              ans: "I rarely go clubbing these days because it's too expensive."
            }
          ]
        }
      ]
    }
  ]
};
