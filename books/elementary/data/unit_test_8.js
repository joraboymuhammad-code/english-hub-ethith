// Oxford Navigate Elementary (A2) — Unit Test 8A: Travel and transport (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 8,
  title: 'Travel and transport',
  lessons: [
    {
      code: 'UT8',
      title: 'Unit Test 8: Travel and transport',
      desc: 'Collocations with get/take/have, transport & holiday vocabulary, past simple questions, should/shouldn\'t/have to, buying train tickets & reading comprehension (Listening excluded).',
      exercises: [
        {
          type: 'quick_choice',
          category: 'Vocabulary',
          shortTitle: '3. get, take or have',
          title: '3. Complete the sentences with the correct form of get, take or have.',
          hint: 'Click or type get, take or have for each sentence.',
          options: ['get', 'take', 'have'],
          items: [
            { before: 'I', after: 'a lot of text messages from my best friend.', ans: 'get' },
            { before: 'When we get home from work, we always', after: 'something to eat.', ans: 'have' },
            { before: 'Kati and Lina', after: 'a long time to get dressed before a party.', ans: 'take' },
            { before: 'You should', after: 'a taxi late at night.', ans: ['take', 'get'] },
            { before: 'I used my new camera to', after: 'photos on holiday.', ans: 'take' },
            { before: 'Siri likes to', after: 'a shower in the evening.', ans: ['have', 'take'] },
            { before: "When I'm with my sister, we always", after: 'a lot of fun.', ans: 'have' },
            { before: 'My grandmother likes to', after: 'a sleep after lunch in the afternoon.', ans: 'have' },
            { before: 'They always', after: 'a good time on holiday.', ans: 'have' },
            { before: 'I', after: 'hundreds of emails at work every day.', ans: 'get' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '4. Transport matching',
          title: '4. Match 1-10 to a-j to make complete sentences.',
          hint: 'Connect each sentence beginning on the left with its matching ending on the right.',
          left: [
            { n: 1, text: 'Amsterdam is a good city for cycling so' },
            { n: 2, text: 'In big cities, people use public transport because' },
            { n: 3, text: 'To help improve traffic problems, everyone should' },
            { n: 4, text: 'A good way to travel in Tokyo' },
            { n: 5, text: "I don't like flying so" },
            { n: 6, text: "When it's raining, I go" },
            { n: 7, text: 'I was late for a meeting yesterday so I' },
            { n: 8, text: 'The fastest way to go from London to Madrid' },
            { n: 9, text: 'I got up late so' },
            { n: 10, text: "I can't park near my office so" }
          ],
          right: [
            { l: 'a', text: 'took a taxi.' },
            { l: 'b', text: 'use public transport.' },
            { l: 'c', text: 'I always take the train.' },
            { l: 'd', text: 'a lot of people go by bike to work.' },
            { l: 'e', text: 'I never go by plane.' },
            { l: 'f', text: 'is by plane.' },
            { l: 'g', text: 'driving or taking a taxi is too slow.' },
            { l: 'h', text: 'I missed the bus.' },
            { l: 'i', text: 'to work by car.' },
            { l: 'j', text: 'is by metro.' }
          ],
          key: { 1: 'd', 2: 'g', 3: 'b', 4: 'j', 5: 'e', 6: 'i', 7: 'a', 8: 'f', 9: 'h', 10: 'c' }
        },
        {
          type: 'dialogue',
          category: 'Vocabulary',
          shortTitle: '5. Holiday words',
          title: '5. Complete the conversations with the words in the box.',
          hint: 'Drag, click or type the holiday words into the gaps.',
          bank: ['an apartment', 'art galleries', 'the beach', 'cheap hotels', 'local people', 'museums', 'sightseeing', 'swimming', 'a tour', 'a trek'],
          lines: [
            { speaker: 'Sunil', side: 'a', text: "I'm so excited about my holiday." },
            { speaker: 'Tamara', side: 'b', text: 'Are you going to go to {{1}} again? I hear the sea is very warm at the moment.' },
            { speaker: 'Sunil', side: 'a', text: "No, I'm going to the Himalaya Mountains in Nepal. There are lots of {{2}} to stay in and I'm going on {{3}}, you know, walking through the mountains for a few days. You can meet the {{4}} because you walk through beautiful mountain villages and they're very friendly. After the trek, I also want to go on {{5}} of the capital, Kathmandu. There are hundreds of beautiful old temples there." },
            { speaker: 'Tamara', side: 'b', text: 'It sounds great!' },
            { speaker: 'Nancy', side: 'a', text: 'Where are you going on holiday, Patrick?' },
            { speaker: 'Patrick', side: 'b', text: "To Rio de Janeiro. My friend lives in {{6}} there so I'm staying with him. I want to do lots of {{7}} and visit all the famous places and buildings. I'd also like to learn more about Brazilian painting and drawing, and the history of the place too, so I can't wait to go to the {{8}} and {{9}}. And I hope to go {{10}} in the sea - Rio is really famous for its beaches." }
          ],
          key: {
            '1': 'the beach',
            '2': 'cheap hotels',
            '3': 'a trek',
            '4': 'local people',
            '5': 'a tour',
            '6': 'an apartment',
            '7': 'sightseeing',
            '8': ['art galleries', 'museums'],
            '9': ['museums', 'art galleries'],
            '10': 'swimming'
          }
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '6. Past simple questions',
          title: '6. Complete the conversation with questions.',
          hint: 'Write the missing question words and auxiliary verbs in the past simple.',
          lines: [
            { speaker: 'Sergei', side: 'a', text: '{{1}} go on holiday?' },
            { speaker: 'Nuala', side: 'b', text: 'I went to Germany.' },
            { speaker: 'Sergei', side: 'a', text: '{{2}} like it?' },
            { speaker: 'Nuala', side: 'b', text: 'Yes, I did. It was really interesting.' },
            { speaker: 'Sergei', side: 'a', text: '{{3}} do there?' },
            { speaker: 'Nuala', side: 'b', text: 'I went to the countryside and visited lots of castles.' },
            { speaker: 'Sergei', side: 'a', text: 'That sounds nice. {{4}} go with?' },
            { speaker: 'Nuala', side: 'b', text: 'I went with my parents.' },
            { speaker: 'Sergei', side: 'a', text: '{{5}} like it too?' },
            { speaker: 'Nuala', side: 'b', text: 'Yes, they liked it a lot. We all want to go back next year.' }
          ],
          key: {
            '1': 'Where did you',
            '2': 'Did you',
            '3': 'What did you',
            '4': 'Who did you',
            '5': 'Did they'
          }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '7. should / have to',
          title: '7. Complete the sentences. Choose the correct answer a, b or c.',
          hint: 'Choose the best modal verb (should, shouldn\'t, have to, don\'t have to, has to).',
          items: [
            { stem: "You ___ take the bus. It takes a really long time so it's not a good idea.", options: ['should', 'have to', "shouldn't"], ans: 'c' },
            { stem: 'Most museums in London are free so you ___ pay.', options: ['have to', "don't have to", "shouldn't"], ans: 'b' },
            { stem: 'People ___ take a break when they drive for a long time.', options: ['should', 'have to', "shouldn't"], ans: 'a' },
            { stem: "Children ___ wear a seat belt in the back seat. It's the law.", options: ["don't have to", 'have to', 'should'], ans: 'b' },
            { stem: 'I think old people ___ have someone to take care of them.', options: ['should', "shouldn't", "don't have to"], ans: 'a' },
            { stem: 'Tourists from other countries ___ show their passports at the airport when they arrive.', options: ['should', 'have to', "don't have to"], ans: 'b' },
            { stem: 'You ___ get the train because it is quicker than the bus.', options: ['have to', 'should', "shouldn't"], ans: 'b' },
            { stem: "You ___ show your passport and be under sixteen to buy a child's ticket.", options: ['have to', "don't have to", 'should'], ans: 'a' },
            { stem: "Passengers ___ get a ticket before they get on the bus because they can't buy one from the driver.", options: ['have to', "don't have to", "shouldn't"], ans: 'a' },
            { stem: 'My brother ___ get up early tomorrow for a very important job interview at 9.00 a.m.', options: ['should', "doesn't have to", 'has to'], ans: 'c' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '8. Buying a ticket',
          title: '8. Complete the conversation with questions.',
          hint: 'TS = ticket seller, C = customer. Complete the polite travel questions.',
          lines: [
            { speaker: 'Ticket seller', side: 'a', text: 'Hello. Can {{1}}?' },
            { speaker: 'Customer', side: 'b', text: "Yes, please. I'd like a ticket to Tokyo, please." },
            { speaker: 'Ticket seller', side: 'a', text: '{{2}} like to travel?' },
            { speaker: 'Customer', side: 'b', text: 'Tomorrow morning, please.' },
            { speaker: 'Ticket seller', side: 'a', text: 'OK.' },
            { speaker: 'Customer', side: 'b', text: '{{3}} a second class single cost?' },
            { speaker: 'Ticket seller', side: 'a', text: "It's Y 5,000." },
            { speaker: 'Customer', side: 'b', text: '{{4}} it take?' },
            { speaker: 'Ticket seller', side: 'a', text: 'About two and a half hours.' },
            { speaker: 'Customer', side: 'b', text: 'OK, thanks. {{5}} does it leave from?' },
            { speaker: 'Ticket seller', side: 'a', text: 'Platform 2.' }
          ],
          key: {
            '1': 'I help you',
            '2': 'When would you',
            '3': 'How much does',
            '4': 'How long does',
            '5': 'Which platform'
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Reading Q&A',
          title: '9. Read the text and answer the questions. Use one or two words from the text for each answer.',
          hint: 'Write short answers using words from the text.',
          passageTitle: 'Eight Feet in the Andes',
          passage: [
            "My favourite travel book is called Eight Feet in the Andes. It is a true story about a journey in Peru, in South America. The story is about a mother and her daughter who travel 2,000 kilometres across the Andes Mountains with a horse. The 'eight feet' in the title are two for the writer, Dervla, two for Rachael, her daughter, and four for the horse! They started the journey in the north of the country and went south for nine months on foot. Sometimes they stayed with local people in villages, but most of the time they slept under the stars.",
            "Because the air is so thin in the high mountains, the journey was slow. The journey was sometimes dangerous because of the weather. They were very high up in the mountains - over 3,000 metres most of the time - so there were many storms and a lot of rain. It was important to find food for the horse every day because it carried their things. So, at times, Dervla and Rachael didn't have any food for themselves.",
            'You should read this book if you like travel adventures.'
          ],
          items: [
            { q: 'How far did they walk?', input: true, ans: ['2,000 kilometres', '2000 kilometres', '2,000 km', '2000 km', 'two thousand kilometres', 'two thousand km'] },
            { q: 'How long did the journey take?', input: true, ans: ['nine months', '9 months'] },
            { q: 'How did they travel?', input: true, ans: 'on foot' },
            { q: 'What did the horse need every day?', input: true, ans: 'food' },
            { q: 'What made the journey dangerous?', input: true, ans: ['the weather', 'weather'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Reading T/F/NG',
          title: "10. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: 'Eight Feet in the Andes',
          passage: [
            "My favourite travel book is called Eight Feet in the Andes. It is a true story about a journey in Peru, in South America. The story is about a mother and her daughter who travel 2,000 kilometres across the Andes Mountains with a horse. The 'eight feet' in the title are two for the writer, Dervla, two for Rachael, her daughter, and four for the horse! They started the journey in the north of the country and went south for nine months on foot. Sometimes they stayed with local people in villages, but most of the time they slept under the stars.",
            "Because the air is so thin in the high mountains, the journey was slow. The journey was sometimes dangerous because of the weather. They were very high up in the mountains - over 3,000 metres most of the time - so there were many storms and a lot of rain. It was important to find food for the horse every day because it carried their things. So, at times, Dervla and Rachael didn't have any food for themselves.",
            'You should read this book if you like travel adventures.'
          ],
          items: [
            { q: 'They began their journey in the south of Peru.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'They often slept outside.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'There were some dangerous animals in the mountains.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'The trip was slow because Dervla and Rachael carried everything.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'This book is good for people who like history.', options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        }
      ]
    }
  ]
};
