// Oxford Navigate Elementary (A2) — Unit Test 10A: The world around us (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 10,
  title: 'The world around us',
  lessons: [
    {
      code: 'UT10',
      title: 'Unit Test 10: The world around us',
      desc: 'Weather & geography vocabulary, comparing words, adjective-noun collocations, comparatives, superlatives, giving reasons & reading comprehension.',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '1. Weather words',
          title: '1. Choose the correct word in italics.',
          hint: 'Click the grammatically correct weather word.',
          items: [
            { before: 'Yesterday it', options: ['snowed', 'snowy'], after: 'a lot so we went outside and made a snowman.', ans: 'snowed' },
            { before: 'The weather in England is often', options: ['rain', 'wet'], after: 'in the winter.', ans: 'wet' },
            { before: 'You should drive carefully when the roads are', options: ['ice', 'icy'], after: '.', ans: 'icy' },
            { before: 'Today started sunny but then it became', options: ['cloudy', 'cloud'], after: '.', ans: 'cloudy' },
            { before: "The town where I live has good weather and it's", options: ['sun', 'dry'], after: 'most of the year.', ans: 'dry' },
            { before: 'Last night, there was a storm with lots of', options: ['wind', 'windy'], after: '.', ans: 'wind' },
            { before: "We're having a picnic by the river tomorrow, so I hope it doesn't", options: ['rainy', 'rain'], after: '.', ans: 'rain' },
            { before: 'It was very', options: ['windy', 'wind'], after: 'this morning and my umbrella broke on my way to work.', ans: 'windy' },
            { before: "The ship couldn't leave because it was so", options: ['fog', 'foggy'], after: '.', ans: 'foggy' },
            { before: 'The temperature was very low last night and it was', options: ['freezing', 'freeze'], after: 'this morning.', ans: 'freezing' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Comparing words',
          title: '2. Choose the correct answer from the words in italics.',
          hint: 'Select the comparison word that fits the meaning.',
          items: [
            { before: 'Ramala scored 90% in the English test but Sareena scored', options: ['less', 'the same'], after: '.', ans: 'less' },
            { before: 'Juan plays football and tennis well but he plays tennis', options: ['better', 'the same'], after: '.', ans: 'better' },
            { before: 'The food in India and France is very', options: ['similar', 'different'], after: '.', ans: 'different' },
            { before: 'Where I live during the winter, December is cold and January is', options: ['different', 'the same'], after: '.', ans: 'the same' },
            { before: 'We took some water on our picnic but it was hot so we needed to buy some', options: ['more', 'less'], after: '.', ans: 'more' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Reading',
          shortTitle: '3. Mini-texts Yes/No',
          title: '3. Read the texts and answer the questions. Circle Yes or No.',
          hint: 'Read each short text carefully and choose Yes or No.',
          items: [
            { q: 'Rebecca likes to go on holiday alone, but her best friend Naomi is different. She likes group holidays. — Do Rebecca and Naomi go on holiday alone?', options: ['Yes', 'No'], ans: 'No' },
            { q: 'Rebecca always goes on holiday for a month, but Naomi always goes for less because of her job. — Does Naomi go on holiday for a month?', options: ['Yes', 'No'], ans: 'No' },
            { q: 'Rebecca prefers adventure holidays but Naomi likes them less. — Do Rebecca and Naomi both like adventure holidays?', options: ['Yes', 'No'], ans: 'No' },
            { q: 'Rebecca and Naomi sometimes like doing the same activities on holiday, like walking and taking photos of animals. — Do Rebecca and Naomi like walking on holiday?', options: ['Yes', 'No'], ans: 'Yes' },
            { q: 'Rebecca and Naomi sometimes go to the beach but Naomi likes it more. — Does Rebecca like the beach a lot?', options: ['Yes', 'No'], ans: 'No' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Geography words',
          title: '4. Complete the texts with the words in the boxes.',
          hint: 'Boris (1-5): desert, mountains, north, rainforest, waterfall  |  Annabel (6-10): beaches, coast, islands, lake, west.',
          bank: ['desert', 'mountains', 'north', 'rainforest', 'waterfall', 'beaches', 'coast', 'islands', 'lake', 'west'],
          items: [
            { before: '[Boris] I went to Peru for my holiday and visited some amazing places. I travelled from one end of the country to the other. I started in the', after: 'of the country.', ans: 'north' },
            { before: 'It is very dry there and I visited a large', after: '.', ans: 'desert' },
            { before: 'I like trekking so we went on a four-day walk in the', after: '. The views were wonderful.', ans: 'mountains' },
            { before: 'Then, we went to the', after: 'where the weather is very wet and tropical.', ans: 'rainforest' },
            { before: 'We walked to see a beautiful', after: 'and we went for a swim in the pool at the bottom.', ans: 'waterfall' },
            { before: '[Annabel] I had a great holiday last year. I decided to go to the', after: "side of Scotland. It's famous for lots of reasons.", ans: 'west' },
            { before: 'There are lots of long, golden, sandy', after: ", although the sea was quite cold so I didn't have a swim!", ans: 'beaches' },
            { before: 'And there are lots of small', after: 'out in the sea.', ans: 'islands' },
            { before: 'You can take a boat from the', after: 'to visit some of them.', ans: 'coast' },
            { before: 'I wanted to go on a boat trip, but not on the sea. So I decided to go to the middle of Scotland and visited a', after: 'by a castle. The boat trip was much more relaxing than going on the sea!', ans: 'lake' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Collocations',
          title: '5. Complete the sentences. Make adjective and noun collocations with the words in the boxes.',
          hint: 'Adjectives: close, deep, high, low, strong  |  Nouns: friend, salary, score, sleeper, winds.',
          items: [
            { before: 'I really hope I get a', after: 'in my English test.', wide: true, ans: 'high score' },
            { before: 'Natasha is a', after: 'of Juliet at work. Juliet talks to her when she has problems with her boss.', wide: true, ans: 'close friend' },
            { before: 'This weekend, there will be', after: 'in the north of the country.', wide: true, ans: 'strong winds' },
            { before: 'I find it hard to pay all my bills because I have a', after: '.', wide: true, ans: 'low salary' },
            { before: "I'm a really", after: '. I have three alarm clocks to wake me up!', wide: true, ans: 'deep sleeper' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '6. Comparatives',
          title: '6. Complete the sentences with the comparative form of the word in (brackets).',
          hint: 'Write the comparative adjective for each word in brackets (e.g. better, hotter, more comfortable).',
          lines: [
            { speaker: 'Keiran', side: 'a', text: "Junko, what's the weather like in Japan compared to Ireland?" },
            { speaker: 'Junko', side: 'b', text: "Well, I think it's {{1}} (good) in general because Japan is {{2}} (hot) than Ireland in summer, but it is {{3}} (bad) in winter because it is {{4}} (cold)." },
            { speaker: 'Kieran', side: 'a', text: 'Does it rain a lot?' },
            { speaker: 'Junko', side: 'b', text: 'Actually, I think that Ireland is {{5}} (wet) than Japan except in the rainy season.' },
            { speaker: 'Kieran', side: 'a', text: 'Really? And do you prefer winter or summer time in Japan?' },
            { speaker: 'Junko', side: 'b', text: 'For me, winter is {{6}} (nice) than summer because it is {{7}} (dry).' },
            { speaker: 'Kieran', side: 'a', text: 'What about spring and autumn?' },
            { speaker: 'Junko', side: 'b', text: 'They are {{8}} (comfortable) because they are {{9}} (cool) than summer, but not too cold. Spring is a {{10}} (popular) season than autumn with many people because they like to see the cherry blossom.' },
            { speaker: 'Kieran', side: 'a', text: "It sounds lovely. I'd love to visit one day." }
          ],
          key: {
            '1': 'better',
            '2': 'hotter',
            '3': 'worse',
            '4': 'colder',
            '5': 'wetter',
            '6': 'nicer',
            '7': 'drier',
            '8': 'more comfortable',
            '9': 'cooler',
            '10': 'more popular'
          }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '7. Superlatives',
          title: '7. Complete the sentences with the superlative form of the word in (brackets).',
          hint: 'Include "the" with each superlative (e.g. the most beautiful, the cheapest).',
          items: [
            { before: 'People say the Taj Mahal is', after: '(beautiful) building in the world.', wide: true, ans: 'the most beautiful' },
            { before: 'This hotel is', after: '(cheap) in the city.', wide: true, ans: 'the cheapest' },
            { before: 'The USA has some of', after: '(dangerous) snakes in the world.', wide: true, ans: 'the most dangerous' },
            { before: 'Stonehenge is one of', after: '(old) tourist attractions in England.', wide: true, ans: 'the oldest' },
            { before: '', after: '(near) station is 5 kilometres from here in the next town.', wide: true, ans: 'The nearest' },
            { before: 'Last year,', after: '(wet) month was April.', wide: true, ans: 'the wettest' },
            { before: 'There are many ways to travel around Europe, but', after: '(easy) way is by train.', wide: true, ans: 'the easiest' },
            { before: 'In my opinion,', after: '(interesting) place in the city is the Museum of Science.', wide: true, ans: 'the most interesting' },
            { before: 'Tokyo is probably', after: '(busy) city in the world.', wide: true, ans: 'the busiest' },
            { before: 'James lives near', after: '(big) national park in the country.', wide: true, ans: 'the biggest' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '8. Preferences & reasons',
          title: '8. Complete the conversation with the phrases in the box.',
          hint: 'Drag, click or type the phrases into the conversation.',
          bank: ['are more important than', 'I think we should', "I'd prefer to", 'is a better idea than', 'the most important things are'],
          lines: [
            { speaker: 'Oleg', side: 'a', text: 'Where should we go at the weekend, Jamila?' },
            { speaker: 'Jamila', side: 'b', text: '{{1}} go skiing in the mountains.' },
            { speaker: 'Oleg', side: 'a', text: "Really? I'm not very good at skiing. {{2}} go walking instead." },
            { speaker: 'Jamila', side: 'b', text: "I'm not sure. It might be a bit boring." },
            { speaker: 'Oleg', side: 'a', text: "I don't think so. Walking is really peaceful and relaxing. And I had a bad accident the last time we went skiing." },
            { speaker: 'Jamila', side: 'b', text: 'OK, then. Walking {{3}} skiing. What do we need to take?' },
            { speaker: 'Oleg', side: 'a', text: 'Well, {{4}} a waterproof jacket, strong boots and a compass in case we get lost.' },
            { speaker: 'Jamila', side: 'b', text: "Yes, but a waterproof jacket and strong boots {{5}} a compass. I don't want to go to the middle of a forest and get lost so can we just stay on the paths?" },
            { speaker: 'Oleg', side: 'a', text: "OK, sure. Well, let's start packing then!" }
          ],
          key: {
            '1': 'I think we should',
            '2': ["I'd prefer to", 'I would prefer to'],
            '3': 'is a better idea than',
            '4': 'the most important things are',
            '5': 'are more important than'
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Reading Q&A',
          title: '9. Read the text and answer the questions. Use no more than three words from the text for each answer.',
          hint: 'Write short answers (1 to 3 words) from the text.',
          passageTitle: 'The Beauty of Marmore Falls',
          passage: [
            "Everyone knows that the highest waterfall in the world is Angel Falls in Venezuela. But there's another waterfall that many people don't know. It's called Marmore Falls in Italy and it's the highest manmade* waterfall. Although Angel Falls is more famous, Marmore Falls is very beautiful and has lots of visitors. The Romans made the waterfall, so it is over 2,000 years old. The water in Marmore Falls is used to create electric power. This means the water turns on and off. So before you visit, the most important thing to do is check what time the water turns on.",
            "August is the worst time to visit Marmore Falls because there are too many tourists. August is the hottest month and most people in Italy take their holiday then. It's better to go in July or September. At this time, you can get a better view and you can take nicer photos. There are many restaurants in the area, but the best is in the Hotel Cursula. It serves really good local food. It's more expensive than the others but the pasta is fantastic.",
            '* manmade: people make this thing; it is not from nature'
          ],
          items: [
            { q: "Where is the world's highest waterfall?", input: true, ans: ['Venezuela', 'in Venezuela'] },
            { q: 'What type of waterfall is Marmore Falls?', input: true, ans: ['manmade', 'a manmade waterfall', 'manmade waterfall', 'highest manmade waterfall'] },
            { q: 'Who built Marmore Falls?', input: true, ans: ['the Romans', 'Romans'] },
            { q: 'When is the best time to visit Marmore Falls?', input: true, ans: ['July or September', 'in July or September'] },
            { q: 'Where can you eat Italian food from the region around Marmore Falls?', input: true, ans: ['Hotel Cursula', 'the Hotel Cursula', 'in Hotel Cursula', 'in the Hotel Cursula'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Reading T/F/NG',
          title: "10. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: 'The Beauty of Marmore Falls',
          passage: [
            "Everyone knows that the highest waterfall in the world is Angel Falls in Venezuela. But there's another waterfall that many people don't know. It's called Marmore Falls in Italy and it's the highest manmade* waterfall. Although Angel Falls is more famous, Marmore Falls is very beautiful and has lots of visitors. The Romans made the waterfall, so it is over 2,000 years old. The water in Marmore Falls is used to create electric power. This means the water turns on and off. So before you visit, the most important thing to do is check what time the water turns on.",
            "August is the worst time to visit Marmore Falls because there are too many tourists. August is the hottest month and most people in Italy take their holiday then. It's better to go in July or September. At this time, you can get a better view and you can take nicer photos. There are many restaurants in the area, but the best is in the Hotel Cursula. It serves really good local food. It's more expensive than the others but the pasta is fantastic.",
            '* manmade: people make this thing; it is not from nature'
          ],
          items: [
            { q: 'Marmore Falls is the most famous waterfall in Italy.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'The waterfall does not work all of the time.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'The views of the waterfall are better in early or late summer.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Most of the tourists at Marmore Falls are Italian.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'The Hotel Cursula serves the cheapest food in the area.', options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        }
      ]
    }
  ]
};
