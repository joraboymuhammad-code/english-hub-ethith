// Oxford Navigate Beginner (A1) — Unit Test 6A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 6,
  mode: 'unit_test',
  title: 'Places and facilities — Unit Test 6',
  lessons: [
    {
      code: 'UT6',
      title: 'Unit Test 6: Places and facilities',
      desc: 'Homophones, places in town, hotel facilities, rooms & furniture, there is/are, all/each & hotel problems (Listening excluded).',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Reading & Spelling',
          shortTitle: '1. Word pairs',
          title: '1. Complete the holiday home text with the correct word from each pair.',
          hint: 'Pairs: (bad/bed), (form/from), (for/four), (see/sea), (their/there), (too/two). Example 1: four.',
          items: [
            { before: 'The kitchen and dining area are here, with a table and four chairs. (their / there):', after: 'is only one bedroom,', ans: 'There' },
            { before: "but we've got a (bad / bed)", after: 'in the living room.', ans: 'bed' },
            { before: 'The house is on the beach, next to the (see / sea)', after: '.', ans: 'sea' },
            { before: "It's got a garden, (too / two)", after: '.', ans: 'too' },
            { before: 'We usually go there (form / from)', after: "20 July to 10 August. It's a lovely home.", ans: 'from' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '2. Places in town',
          title: '2. Complete the sentences with the words in the box.',
          hint: 'There are two words you do not need.',
          bank: ['cinema', 'bank', 'hotel', 'park', 'restaurant', 'supermarket', 'theatre', 'museum'],
          items: [
            { before: 'We usually play football in the', after: '.', ans: 'park' },
            { before: 'They make good pizza at that', after: '.', ans: 'restaurant' },
            { before: 'We go to a big', after: 'every week to buy food and drink.', ans: 'supermarket' },
            { before: 'On holiday we stay in a', after: 'next to the beach.', ans: 'hotel' },
            { before: 'We like the Science', after: '. There are a lot of interesting things there.', ans: 'museum' },
            { before: "Do you like films? There's a small", after: 'in this town.', ans: 'cinema' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Vocabulary',
          shortTitle: '3. Hotel facilities',
          title: '3. Complete the text about Alexandra Hotel with the words in the box.',
          hint: 'Drag or click each word into the correct gap.',
          bank: ['air conditioning', 'bath', 'car park', 'gym', 'lift', 'refreshments', 'restaurant', 'safe', 'towels', 'Wi-fi'],
          lines: [
            { speaker: 'Hotel Guide', parts: ["Alexandra Hotel is a nice hotel in Barcelona, Spain. It's got six floors, but there isn't a ", { gap: '1' }, '. Each room has got a TV and free ', { gap: '2' }, ' so you can check emails any time.'] },
            { speaker: 'Rooms', parts: ["There's a ", { gap: '3' }, " in the room for your money and passports, and there's also a minibar with ", { gap: '4' }, ". The rooms are never too hot because there's ", { gap: '5' }, '.'] },
            { speaker: 'Bathrooms', parts: ['The bathrooms have got a shower and a ', { gap: '6' }, ', and there are always clean ', { gap: '7' }, ' in the cupboard.'] },
            { speaker: 'Facilities', parts: ["There's breakfast every morning in the hotel ", { gap: '8' }, ". The hotel hasn't got a ", { gap: '9' }, ", but there's a fitness centre nearby. If you drive to the hotel, you pay €25 to use the ", { gap: '10' }, '.'] }
          ],
          key: {
            '1': 'lift', '2': 'Wi-fi', '3': 'safe', '4': 'refreshments', '5': 'air conditioning',
            '6': 'bath', '7': 'towels', '8': 'restaurant', '9': 'gym', '10': 'car park'
          }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Rooms & furniture',
          title: '4. Complete the names of the rooms and furniture.',
          hint: 'Write the complete word in each blank.',
          items: [
            { before: 'dining area: (t _ _ _ _)', after: ', chairs', ans: 'table' },
            {
              blanks: [
                { before: '(k _ _ _ _ _ _)', after: ': microwave,', ans: 'kitchen' },
                { before: '(f _ _ _ _ _)', after: '', ans: 'fridge' }
              ]
            },
            {
              blanks: [
                { before: '(l _ _ _ _ _)', after: 'room: TV,', ans: 'living' },
                { before: '(s _ _ _)', after: '', ans: 'sofa' }
              ]
            },
            {
              blanks: [
                { before: '(b _ _ _ _ _ _ _)', after: ': bath,', ans: 'bathroom' },
                { before: '(s _ _ _ _ _)', after: '', ans: 'shower' }
              ]
            },
            { before: '(b _ _ _ _ _ _)', after: ': bed', ans: 'bedroom' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. There is / are',
          title: '5. Choose the correct option in each gap.',
          hint: 'Pay attention to singular vs plural and positive vs question.',
          items: [
            { before: "A: I want to go to London with my friends, but it's expensive!", options: ["There isn't", "There aren't"], after: 'any cheap hotels.', ans: "There aren't" },
            { before: 'B: No, but', options: ["there's", 'is there'], after: "a website with cheap rooms. They are in people's homes.", ans: "there's" },
            { before: '', options: ['There are', "There's"], after: 'lots of rooms in London.', ans: 'There are' },
            { before: 'A: Great!', options: ['There are', 'Are there'], after: 'any rooms for four or five people?', ans: 'Are there' },
            { before: 'B: No,', options: ["there aren't", "there isn't"], after: '. You need a flat, not a room!', ans: "there aren't" },
            { before: 'But', options: ['they are', 'there are'], after: 'flats on the website, too.', ans: 'there are' },
            { before: 'A: OK.', options: ['Is there', "There's"], after: 'a flat in Soho? We want to stay there.', ans: 'Is there' },
            { before: 'B: Yes,', options: ['it is', 'there is'], after: '. Look!', ans: 'there is' },
            { before: '', options: ["There're", 'There are'], after: 'two sofas in the living room,', ans: 'There are' },
            { before: 'but', options: ["there isn't", "it isn't"], after: 'a TV.', ans: "there isn't" }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '6. Each & all',
          title: '6. Choose the correct ending to complete each sentence.',
          hint: 'Remember: each + singular noun; all the + plural noun.',
          items: [
            { q: 'All the ...', options: ['houses on our street have a garden', 'house on our street has a garden'], ans: 'houses on our street have a garden' },
            { q: "There's a TV in each ...", options: ['the bedrooms in the flat', 'bedroom in the flat'], ans: 'bedroom in the flat' },
            { q: 'Do all the ...?', options: ['people here have a car', 'person here has a car'], ans: 'people here have a car' },
            { q: 'There are five balconies - one balcony for ...', options: ['each room', 'all the rooms'], ans: 'each room' },
            { q: 'Is there a table for each ...?', options: ['students in the class', 'student in the class'], ans: 'student in the class' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. Hotel problems',
          title: '7. Complete the conversations with the words in the box.',
          hint: 'Drag or click each word into the correct gap.',
          bank: ['air', 'broken', 'code', 'hot', "it's", 'noisy', 'someone', 'sorry', 'towels', 'try'],
          lines: [
            { speaker: '1A', parts: ['The TV in our room is ', { gap: '1' }, '.'] },
            { speaker: '1B', parts: ["I'll send ", { gap: '2' }, ' to look at it.'] },
            { speaker: '2A', parts: ["I don't know the ", { gap: '3' }, ' for the door.'] },
            { speaker: '2B', parts: [{ gap: '4' }, ' TH875.'] },
            { speaker: '3A', parts: ["Our room is very ", { gap: '5' }, ". It's near the street, and there are a lot of people."] },
            { speaker: '3B', parts: ["I'm ", { gap: '6' }, '. You can have another room.'] },
            { speaker: '4A', parts: ["There aren't any ", { gap: '7' }, ' in the bathroom.'] },
            { speaker: '4B', parts: [{ gap: '8' }, ' in the cupboard next to the bed.'] },
            { speaker: '5A', parts: ['The bedroom is very ', { gap: '9' }, '.'] },
            { speaker: '5B', parts: ['The room has ', { gap: '10' }, " conditioning. There's a switch near the bathroom."] }
          ],
          key: {
            '1': 'broken', '2': 'someone', '3': 'code', '4': "it's", '5': 'noisy',
            '6': 'sorry', '7': 'towels', '8': 'try', '9': 'hot', '10': 'air'
          }
        }
      ]
    }
  ]
};
