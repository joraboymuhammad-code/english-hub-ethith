// Oxford Navigate Elementary (A2) — Unit Test 4A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 4,
  title: 'Places and things',
  lessons: [
    {
      code: 'UT4',
      title: 'Unit Test 4: Places and things',
      desc: 'Places in a town, prepositions of place, opposite adjectives, there is/are, articles, asking for directions, pronoun reference & reading.',
      exercises: [
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '1. Places in a town',
          title: '1. Complete the sentences with the words in the box.',
          hint: 'Drag or click the correct place to complete each sentence.',
          bank: [
            'airport',
            'chemist',
            'cinema',
            'hospital',
            'hotel',
            'library',
            'museum',
            'railway station',
            'restaurant',
            'theatre'
          ],
          items: [
            { before: 'You eat lunch or dinner in a', after: '.', ans: 'restaurant' },
            { before: 'You go to the', after: 'when you are sick or when you have an accident.', ans: 'hospital' },
            { before: 'You buy medicine from a', after: '.', ans: 'chemist' },
            { before: 'You see a film in a', after: '.', ans: 'cinema' },
            { before: 'You find books in a', after: '.', ans: 'library' },
            { before: 'You stay in a', after: 'on holiday.', ans: 'hotel' },
            { before: 'You take a train from a', after: '.', ans: 'railway station' },
            { before: 'You see a play or an opera at a', after: '.', ans: 'theatre' },
            { before: 'You take a plane from the', after: '.', ans: 'airport' },
            { before: 'You learn about history in a', after: '.', ans: 'museum' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '2. Prepositions of place',
          title: '2. Choose the correct preposition in italics.',
          hint: 'Read Toby (1–5) and Vanessa (6–10) and click the correct preposition.',
          items: [
            { before: "[Toby] My favourite room is the living room. It is a very relaxing place to spend time. There's a sofa", options: ['next to', 'on', 'between'], after: 'the window.', ans: 'next to' },
            { before: 'The TV is', options: ['behind', 'in front of', 'under'], after: 'the sofa.', ans: 'in front of' },
            { before: 'There is also a table', options: ['between', 'on', 'under'], after: 'the door and the sofa.', ans: 'between' },
            { before: 'I love plants so I always have some flowers', options: ['under', 'on', 'above'], after: 'the table.', ans: 'on' },
            { before: 'I have a picture of my family', options: ['opposite', 'behind', 'on'], after: 'the wall.', ans: 'on' },
            { before: '[Vanessa] My favourite room in my house is the kitchen. It is big and full of light. There is a sink', options: ['on', 'behind', 'under'], after: 'the window and I can see the garden when I do the dishes.', ans: 'under' },
            { before: 'I have a big fridge', options: ['between', 'under', 'above'], after: 'the sink and the cooker.', ans: 'between' },
            { before: 'The table is', options: ['on', 'next to', 'between'], after: 'the cooker.', ans: 'next to' },
            { before: 'My cat likes to sleep in his bed', options: ['under', 'above', 'between'], after: 'the table!', ans: 'under' },
            { before: '', options: ['Under', 'Above', 'Opposite'], after: 'the table is the door to the living room.', ans: 'Opposite' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Opposite adjectives',
          title: '3. Write an adjective with an opposite meaning.',
          hint: 'Type the opposite adjective for each word.',
          items: [
            { before: 'bad ->', after: '', ans: 'good' },
            { before: 'noisy ->', after: '', ans: 'quiet' },
            { before: 'tidy ->', after: '', ans: ['messy', 'untidy'] },
            { before: 'beautiful ->', after: '', ans: 'ugly' },
            { before: 'modern ->', after: '', ans: ['old-fashioned', 'old', 'old fashioned'] },
            { before: 'difficult ->', after: '', ans: 'easy' },
            { before: 'expensive ->', after: '', ans: 'cheap' },
            { before: 'dirty ->', after: '', ans: 'clean' },
            { before: 'heavy ->', after: '', ans: 'light' },
            { before: 'short ->', after: '', ans: ['long', 'tall'] }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '4. There is / There are',
          title: '4. Complete the conversation. Use there + be in the correct form.',
          hint: "Type the positive, negative, or question form of there + be (e.g. Is there, there isn't, there are, There's).",
          lines: [
            { speaker: 'Dani', side: 'a', text: "I'm new here. {{1}} a cinema in the town?" },
            { speaker: 'Emile', side: 'b', text: 'No, {{2}}, but {{3}} two cinemas in the next town. The bus there takes about fifteen minutes.' },
            { speaker: 'Dani', side: 'a', text: 'OK, thanks, and {{4}} any supermarkets here?' },
            { speaker: 'Emile', side: 'b', text: "Yes, {{5}}. There's a small one at the end of this road and a big one next to the school. {{6}} a really good restaurant near the school too. It's called Karli's." },
            { speaker: 'Dani', side: 'a', text: 'Great! I love eating in restaurants. {{7}} lots of restaurants?' },
            { speaker: 'Emile', side: 'b', text: 'No, {{8}} lots of restaurants - only about two or three, but {{9}} plenty of cafés.' },
            { speaker: 'Dani', side: 'a', text: "Thanks. Oh, look, {{10}} my friend, Xavi! Let's go and say hello to him." }
          ],
          key: {
            '1': 'Is there',
            '2': ["there isn't", "there's not", 'there is not'],
            '3': 'there are',
            '4': 'are there',
            '5': 'there are',
            '6': ["There's", 'There is'],
            '7': 'Are there',
            '8': ["there aren't", 'there are not'],
            '9': 'there are',
            '10': ["there's", 'there is']
          }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. Articles',
          title: '5. Choose the correct article (a / an / the / –).',
          hint: 'Click a, b, or c for each sentence (– means no article).',
          items: [
            { stem: 'Sanjay lives in _____ middle of New Delhi.', options: ['–', 'a', 'the'], ans: 'c' },
            { stem: 'I live in _____ apartment next to the river.', options: ['a', 'an', '–'], ans: 'b' },
            { stem: "Rani's flat is on _____ 8th floor.", options: ['the', '–', 'an'], ans: 'a' },
            { stem: 'Tomas lives in _____ Istanbul.', options: ['the', 'an', '–'], ans: 'c' },
            { stem: 'Rebecca lives in a big house with lots of other _____ students.', options: ['the', '–', 'a'], ans: 'b' },
            { stem: "My sister's flat is in _____ city centre.", options: ['a', 'the', '–'], ans: 'b' },
            { stem: "There are _____ shops and restaurants near Danila's house.", options: ['–', 'a', 'the'], ans: 'a' },
            { stem: 'Gao lives near _____ airport in Beijing.', options: ['a', '–', 'an'], ans: 'c' },
            { stem: 'Last year, Mary moved to _____ USA.', options: ['a', '–', 'the'], ans: 'c' },
            { stem: 'We have _____ offices in many cities all over the country.', options: ['–', 'the', 'an'], ans: 'a' }
          ]
        },
        {
          type: 'word_order',
          category: 'Speaking',
          shortTitle: '6. Asking for directions',
          title: '6. Put the words in the correct order to complete the conversation.',
          hint: 'Inghar: "Excuse me. Is there (1) ___?" | Silvia: "Yes, (2) ___ to the end of this street then turn right." | Inghar: "OK." | Silvia: "It\'s (3) ___." | Inghar: "Thank you. And (4) ___ the library?" | Silvia: "Well, (5) ___ and it\'s on the left."',
          items: [
            { words: ['near', 'chemist', 'here', 'a'], ans: ['a chemist near here', 'a chemist near here?'] },
            { words: ['on', 'go', 'straight'], ans: 'go straight on' },
            { words: ['road', 'end', 'the', 'of', 'at', 'the'], ans: 'at the end of the road' },
            { words: ['get', 'how', 'I', 'to', 'do'], ans: 'how do I get to' },
            { words: ['past', 'go', 'chemist', 'the'], ans: 'go past the chemist' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. Granada headings',
          title: '7. Read the tourist guide for Granada. Match a heading a–e to a paragraph 1–5.',
          hint: 'Choose the best heading letter (a, b, c, d, or e) for each paragraph.',
          passageTitle: 'Granada Tourist Guide',
          passage: [
            "Granada is a city in the south-east of Spain. It's near the sea and next to the mountains. A lot of the centre of the city is very old and beautiful. There is a lot to do for everyone in Granada!",
            'Paragraph 1: You can find hundreds of restaurants in Granada. They serve excellent food called tapas (small plates of food). Enjoy tapas in one of the many street restaurants.',
            "Paragraph 2: The Alhambra is a fantastic old building by the mountains. It was the King's home in the past. It is very popular with tourists.",
            'Paragraph 3: The houses are beautiful and often have small gardens inside. You can take a tour inside a lot of them - just ask at the tourist information office.',
            'Paragraph 4: Spain is famous for flamenco dancing. Watch the dancing in the evenings while you eat at the two famous flamenco restaurants in the city.',
            'Paragraph 5: Granada is a good place to buy gifts. You can buy lots of things here - from traditional food to jewellery to plates!',
            'Headings:  a = Eat great food  |  b = See some local homes  |  c = Dinner and a show  |  d = Visit a famous place  |  e = Go shopping'
          ],
          items: [
            { q: 'Paragraph 1', options: ['a', 'b', 'c', 'd', 'e'], ans: 'a' },
            { q: 'Paragraph 2', options: ['a', 'b', 'c', 'd', 'e'], ans: 'd' },
            { q: 'Paragraph 3', options: ['a', 'b', 'c', 'd', 'e'], ans: 'b' },
            { q: 'Paragraph 4', options: ['a', 'b', 'c', 'd', 'e'], ans: 'c' },
            { q: 'Paragraph 5', options: ['a', 'b', 'c', 'd', 'e'], ans: 'e' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Granada: True/False',
          title: '8. Read the tourist guide again. Decide if the sentences are true (T) or false (F).',
          hint: 'Choose True or False for each statement about Granada.',
          passageTitle: 'Granada Tourist Guide',
          passage: [
            "Granada is a city in the south-east of Spain. It's near the sea and next to the mountains. A lot of the centre of the city is very old and beautiful. There is a lot to do for everyone in Granada!",
            '1. You can find hundreds of restaurants in Granada. They serve excellent food called tapas (small plates of food). Enjoy tapas in one of the many street restaurants.',
            "2. The Alhambra is a fantastic old building by the mountains. It was the King's home in the past. It is very popular with tourists.",
            '3. The houses are beautiful and often have small gardens inside. You can take a tour inside a lot of them - just ask at the tourist information office.',
            '4. Spain is famous for flamenco dancing. Watch the dancing in the evenings while you eat at the two famous flamenco restaurants in the city.',
            '5. Granada is a good place to buy gifts. You can buy lots of things here - from traditional food to jewellery to plates!'
          ],
          items: [
            { q: 'Granada is a modern city.', options: ['True', 'False'], ans: 'False' },
            { q: 'There are a lot of places to eat in Granada.', options: ['True', 'False'], ans: 'True' },
            { q: 'The King lives in the Alhambra.', options: ['True', 'False'], ans: 'False' },
            { q: 'You can visit gardens in all the houses.', options: ['True', 'False'], ans: 'False' },
            { q: 'You can see flamenco dancing in every restaurant in the city.', options: ['True', 'False'], ans: 'False' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Reading',
          shortTitle: '9. Pronoun reference',
          title: '9. Match the pronoun in [square brackets] to the correct noun a, b or c.',
          hint: 'Choose which noun the pronoun in [square brackets] refers to.',
          items: [
            {
              q: "I live in a big house. There are five bedrooms, a big kitchen and a lovely garden. I go to work in an office by bus every day. [It]'s in the city centre. I moved here five years ago. It's a good place to live.",
              options: ['house', 'bus', 'office'],
              ans: 'office'
            },
            {
              q: 'My parents are retired and they now live by the sea. But my brothers live in the same city as me. [They] share a flat near the station and have two dogs.',
              options: ['parents', 'brothers', 'dogs'],
              ans: 'brothers'
            },
            {
              q: "My friends and I study at a very famous university. It has some wonderful buildings like the library and the theatre. The library is very old. [It]'s really beautiful.",
              options: ['library', 'university', 'theatre'],
              ans: 'library'
            },
            {
              q: 'My town has a lot of things to do. There are some tennis courts, a small museum and two parks. There are also lots of shops. I often visit [them] on Saturday mornings.',
              options: ['tennis courts', 'parks', 'shops'],
              ans: 'shops'
            },
            {
              q: 'I love clothes and I go shopping every week. I also have lots of shoes. I keep [them] in three big boxes under the bed in my bedroom.',
              options: ['clothes', 'shoes', 'boxes'],
              ans: 'shoes'
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Two unusual houses',
          title: '10. Read the blog post. Decide if the sentences are true (T) or false (F).',
          hint: 'Read "Two unusual houses" and choose True or False.',
          passageTitle: 'Two unusual houses',
          passage: [
            "There are some very unusual houses in the world and last year, I went to see two of them. In the UK, there's a very small house in a village called Conwyn. It only has two rooms but thousands of tourists visit the house every year. The whole house is the same size as my bedroom! The other one I went to was Keret House. It's a very thin house in Warsaw in Poland. In some places, it's less than one metre wide! It's a very simple place, with only a bed, a desk, a bathroom and a very small kitchen. Nobody lives there all the time, but artists often stay there and they draw and paint in it. They enjoy working there because there isn't any noise. There are lots of other houses like this where artists can go and stay for free all over the world. Art-lovers pay for these houses so artists can think about their work. It's a great idea because it's unusual for them to earn a lot of money."
          ],
          items: [
            { q: 'Keret House is in the UK.', options: ['True', 'False'], ans: 'False' },
            { q: 'Artists come to work in Keret House.', options: ['True', 'False'], ans: 'True' },
            { q: "Artists like the house because it's small.", options: ['True', 'False'], ans: 'False' },
            { q: 'Art-lovers pay to stay in Keret House.', options: ['True', 'False'], ans: 'False' },
            { q: "Most artists don't earn a lot of money.", options: ['True', 'False'], ans: 'True' }
          ]
        }
      ]
    }
  ]
};
