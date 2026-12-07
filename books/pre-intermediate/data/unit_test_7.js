// Oxford Navigate Pre-Intermediate (B1) — Unit Test 7A: Travel (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 7,
  title: 'Travel',
  lessons: [
    {
      code: 'UT7',
      title: 'Unit Test 7: Travel',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Unit Test 7A covering The Icehotel reading, indefinite pronouns, transport & travel vocabulary, will / might predictions, -ed/-ing adjectives, hotel check-in dialogue, helicopters cloze, and text reference.',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '1. The Icehotel',
          title: '1. Read the article about a hotel and answer the questions. Use only words from the text. Use no more than three words for each answer.',
          hint: 'Write short answers (1–3 words) using only words from the article.',
          passageTitle: 'The Icehotel',
          passage: [
            'The Icehotel is a hotel made each year from snow and ice in the village of Jukkasjärvi in northern Sweden. Jukkasjärvi is about seventeen kilometres from Kiruna, the place in northern Sweden where the original ice hotel was built.',
            'Since its first opening, the hotel has been rebuilt each year and is open from December to April. The hotel, including all the chairs and beds, is built from snow and ice blocks taken from the Torne River. Artists are invited to create different rooms and decorations for them, so all the rooms are different. As well as the bedrooms, there is a bar, with glasses made of ice, and an ice church, which is popular with couples who want to have a wedding with a difference. The bedroom temperatures are always around -5°C (23°F), and guests sleep in special sleeping bags.',
            'The ice bedrooms do not have any bathrooms, but there are bathrooms in a warm building close by. There is also warm accommodation available next to the hotel for any guests who find the temperatures too cold.',
            'The Icehotel has guests from many countries, and they usually fly into Kiruna Airport. When spring comes, the building melts away and returns to the Torne River. Building starts all over again in October, and the chosen artists work hard to get the hotel ready for opening in December.'
          ],
          items: [
            { q: 'EXAMPLE: What is Jukkasjärvi?', input: true, example: true, ans: 'a village' },
            { q: "Where exactly was the world's first hotel made of ice built?", input: true, ans: ['Kiruna', 'in Kiruna'] },
            { q: 'Where does the ice used to build the hotel come from?', input: true, ans: ['the Torne River', 'Torne River', 'from Torne River', 'a river', 'the River Torne', 'River Torne', 'from River Torne'] },
            { q: 'Who designs the individual rooms in the Icehotel?', input: true, ans: ['artists', 'artists do', 'artists create them'] },
            { q: 'What is missing from the bedrooms in the Icehotel?', input: true, ans: ['bathrooms', 'bathrooms are', 'a bathroom', 'bathroom'] },
            { q: 'When do the artists begin work on the hotel each year?', input: true, ans: ['in October', 'October', 'each October'] }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '2. Indefinite pronouns',
          title: '2. Complete the sentences with a, b or c.',
          hint: 'Choose the correct indefinite pronoun to complete each sentence.',
          items: [
            { stem: 'We spent ages looking for my passport, but ____________ found it.', options: ['everybody', 'somebody', 'nobody'], ans: 'c' },
            { stem: "This year I want to go ____________ for my holidays that's not too hot.", options: ['someone', 'somewhere', 'something'], ans: 'b' },
            { stem: 'If ____________ needs the name of a good hotel, just ask me.', options: ['nobody', 'somebody', 'anybody'], ans: 'c' },
            { stem: "Wow! I've never seen ____________ like that before.", options: ['anything', 'nothing', 'something'], ans: 'a' },
            { stem: "I'd like to buy ____________ smart to wear on my trip.", options: ['anything', 'something', 'everything'], ans: 'b' },
            { stem: 'Have you been ____________ on a work trip this year?', options: ['somewhere', 'anywhere', 'nowhere'], ans: 'b' },
            { stem: "You'll see lots of red taxis ____________ you go in Hong Kong.", options: ['somewhere', 'everywhere', 'anywhere'], ans: 'b' },
            { stem: 'The hotel staff were fantastic; ____________ was always there to help us.', options: ['someone', 'no one', 'anyone'], ans: 'a' },
            { stem: 'We stayed for two weeks to see ____________ mentioned in the guidebook.', options: ['nothing', 'anything', 'everything'], ans: 'c' },
            { stem: "There's ____________ more delicious to eat than Chinese dim sum.", options: ['nothing', 'everything', 'anything'], ans: 'a' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '3. Transport text',
          title: "3. Complete the text with the words or phrases in the box. There are four words or phrases that you don't need.",
          hint: 'Drag or tap the correct transport word or phrase into each space.',
          bank: ['traffic jams', 'main roads', 'fares', 'fuel', 'pollution', 'parking spaces', 'public transport', 'convenient', 'in advance'],
          items: [
            { before: 'Nowadays, towns and cities in most countries in the world are trying to improve their transport. Many people use', after: "to get to college or work, and a common complaint about these buses and trains is that they're too crowded.", ans: 'public transport' },
            { before: 'In some countries, such as the UK,', after: "are expensive, so passengers think it's very unfair that they have to pay a lot of money to travel on a train where they can't even sit down.", ans: 'fares' },
            { before: 'People who prefer to drive to work often complain about sitting in', after: 'every day,', ans: 'traffic jams' },
            { before: 'as this wastes their time and', after: '.', ans: 'fuel' },
            { before: 'Governments are also trying to find a way to deal with the amount of', after: 'in towns and cities, to create a greener environment.', ans: 'pollution' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '4. Travel matching',
          title: "4. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each sentence beginning (1–5) to its matching ending (a–f).',
          left: [
            { n: 1, text: 'Buy some foreign currency before you travel' },
            { n: 2, text: "It's a good idea to read online reviews" },
            { n: 3, text: 'Many people hire a car at their destination' },
            { n: 4, text: "Some people don't enjoy lying by the pool all day" },
            { n: 5, text: 'Booking flights far in advance' }
          ],
          right: [
            { l: 'a', text: 'because they want to travel around and explore the area.' },
            { l: 'b', text: "so they didn't need to apply for a visa." },
            { l: 'c', text: 'because you might need it as soon as you arrive.' },
            { l: 'd', text: 'is one way of getting them at a cheaper price.' },
            { l: 'e', text: 'and would rather do something active like going sightseeing.' },
            { l: 'f', text: 'to help you choose your holiday accommodation.' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'd' }
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '5. Predictions email',
          title: "5. Complete the email with will, won't, might or might not.",
          hint: "Read Lilia's email to Arek and choose will, won't, might or might not for each gap.",
          options: ['will', "won't", 'might', 'might not'],
          items: [
            { before: "Hi Arek, I was thinking about our journey to the airport tomorrow morning. I know we said we'd leave at 8.30, but don't forget our flight leaves at 10.30. I think we", after: 'get there on time if we leave at 8.30. You know how busy it is in this town in the mornings!', ans: ['will', "won't", 'might not'] },
            { before: "But if we leave at 7.30, I'm sure we", after: 'have any problem. What do you think?', ans: ["won't", 'will not'] },
            { before: 'My sister says she', after: 'come to the airport with us to say goodbye.', ans: ['might', 'will'] },
            { before: 'But then again, she', after: '! You know how she changes her mind every five minutes!', ans: 'might not' },
            { before: 'Anyway, I', after: 'see you in the morning. Let me know what you think. Lilia', ans: ['will', "'ll"] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. -ed / -ing adjectives',
          title: '6. Complete the text with suitable adjectives in the correct form: -ed or -ing.',
          hint: 'Type the complete adjective for each gap using the given first letter.',
          items: [
            { before: 'I love travelling and am always', after: 'about visiting a new country.', placeholder: 'e...', ans: 'excited' },
            { before: 'When I visited Turkey last year, I visited a', after: "place called Göreme. It's in an area called Cappadocia, a historical region of the country.", placeholder: 'f...', ans: 'fascinating' },
            { before: "The online reviews of the area were very good, and I definitely wasn't", after: 'when I got there.', placeholder: 'd...', ans: 'disappointed' },
            { before: 'Göreme is special because there are lots of rocks of different shapes there. Some of these shapes are very', after: '.', placeholder: 's...', ans: 'surprising' },
            { before: "The rocks are called 'fairy chimneys', and I think they're one of the most", after: "things I've ever seen!", placeholder: 'a...', ans: 'amazing' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Functional Language',
          shortTitle: '7. Hotel check-in',
          title: '7. Complete the dialogue in a hotel. Choose the correct answer from the words in italics.',
          hint: 'R = Receptionist; G = Guest. Choose the correct phrase for each turn.',
          items: [
            { before: 'R: Good afternoon, madam. Can I help you?  |  G: Hello.', options: ['Do you have a reservation', "I'd like to check in"], after: ', please.', ans: "I'd like to check in" },
            { before: 'R: Certainly.', options: ['Could you fill in the registration form?', 'Do you have a reservation?'], after: "  |  G: Yes, I have. I booked online. My name's Ligotti.", ans: 'Do you have a reservation?' },
            { before: "R: Let's have a look. Sorry,", options: ['Could I check out?', 'What was the name?'], after: '  |  G: Carla Ligotti. L-I-G-O-T-T-I.', ans: 'What was the name?' },
            { before: 'R: Ah yes, here it is.', options: ['Is Wi-Fi available in the room?', 'Could you fill in the registration form, please?'], after: '  |  G: Sure. Could I just check a few things with you as well?  |  R: Of course.  |  G: What time does room service end?  |  R: We provide 24-hour room service.', ans: 'Could you fill in the registration form, please?' },
            { before: 'G:', options: ['Could I check out', 'Is there a charge for'], after: "internet access?  |  R: Our Wi-Fi's free.  |  G: Oh, that's excellent! Thank you.", ans: 'Is there a charge for' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar & Vocabulary',
          shortTitle: '8. Helicopters cloze',
          title: '8. Complete the text. Use one word in each space.',
          hint: 'Write exactly ONE word in each gap.',
          items: [
            { before: "The word 'helicopter' means 'curved wing' and it's this feature that allows them to move in ways that other aircraft can't. This is why they're ideal for certain situations. For example, they're often", after: 'by the rescue services.', ans: 'used' },
            { before: 'If there', after: "been an accident and it's not easy for an ambulance to get there,", ans: 'has' },
            { before: 'a helicopter', after: 'arrive quickly and land in difficult places.', ans: 'can' },
            { before: 'The helicopter then becomes an air ambulance and', after: 'the injured person to hospital.', ans: ['takes', 'flies'] },
            { before: "Although helicopters can go up and down, forwards and backwards, and hover in one position, their main disadvantage is speed – they can't travel as", after: 'as other aircraft, such as planes.', ans: ['fast', 'quickly'] }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Reading',
          shortTitle: '9. Reference words',
          title: '9. Read the sentences and decide which word or phrase in the second sentence refers to the highlighted word in the first sentence.',
          hint: 'Type the exact word or phrase from the second sentence that refers to the bracketed word in the first sentence.',
          items: [
            { prompt: 'Many people like staying in [luxury hotels]. However, not everyone can afford this kind of accommodation.', before: 'Refers to "luxury hotels":', after: '', wide: true, ans: ['this kind of accommodation', 'accommodation'] },
            { prompt: 'I had a fantastic time in [San Francisco]. This west-coast city has everything a tourist in the US could possibly want.', before: 'Refers to "San Francisco":', after: '', wide: true, ans: ['west-coast city', 'this west-coast city'] },
            { prompt: 'Make sure your [luggage] is not too heavy. Some airlines will ask you to pay extra if your suitcase is more than about 20kg.', before: 'Refers to "luggage":', after: '', ans: ['suitcase', 'your suitcase'] },
            { prompt: "Most people recognize [the Pyramids] in Egypt. They're among the world's most photographed monuments.", before: 'Refers to "the Pyramids":', after: '', ans: 'monuments' },
            { prompt: "Don't forget your [driver's licence]. You won't be able to hire a car without this document.", before: 'Refers to "driver\'s licence":', after: '', ans: ['document', 'this document'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Budget Airlines',
          title: '10. Read the article. For each numbered phrase, find a word or phrase later in the article that refers to the same thing. Do not include pronouns (them, they, etc.) in your answer.',
          hint: 'Find the matching non-pronoun word or phrase later in the text for each numbered item (1–5).',
          passageTitle: 'Budget Airlines',
          passage: [
            "(1) [Budget airlines] are so called because they offer flights at (2) [low fares]. Love them or hate them, we use them because they can save us a lot of money. But how are these companies able to offer such good prices? Well, they usually don't land at and take off from the (3) [biggest airports] in a country, which means that they pay less tax. Those main travel centres charge airlines high amounts to use their buildings. Secondly, budget airlines don't provide (4) [food and drinks]. However, hungry passengers can choose from a selection of snacks that are usually sold at high prices. I recently paid more than three times the usual price for a sandwich and a very small cup of coffee. Next time I take an early flight, I'll make sure I have breakfast at home. Finally, ticket prices are fixed, which means that the airline doesn't offer (5) [refunds]. If you have to cancel your flight, you won't be able to get your money back – another lesson I've learnt the hard way! But it's these business techniques that allow budget airlines to make so much money."
          ],
          items: [
            { q: '(1) Budget airlines', input: true, ans: ['companies', 'these companies'] },
            { q: '(2) low fares', input: true, ans: ['good prices', 'such good prices'] },
            { q: '(3) biggest airports', input: true, ans: ['main travel centres', 'those main travel centres'] },
            { q: '(4) food and drinks', input: true, ans: ['snacks', 'a selection of snacks'] },
            { q: '(5) refunds', input: true, ans: ['money back', 'your money back'] }
          ]
        }
      ]
    }
  ]
};
