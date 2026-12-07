window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 4,
  title: 'Places and things',
  subtitle: 'Places in towns and cities, there is/there are, rooms, furniture, articles, opposite adjectives, directions & Manhattan museums',
  lessons: [
    // ==================== 4.1 ====================
    {
      code: '4.1',
      title: 'In the city',
      pages: '24-25',
      desc: 'Vocabulary (places in towns and cities) & Grammar (there is / there are)',
      ican: [
        'name common places and facilities in a town or city.',
        'use there is / there are with some and any to describe places.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Shahar joylari',
          category: 'Vocabulary · places in towns and cities',
          title: '1. Match places 1-8 to what you can do there (a-h).',
          hint: 'Shahardagi joylarni ularning vazifasi bilan bog‘lang.',
          left: [
            { n: 1, text: 'a pharmacy', example: true },
            { n: 2, text: 'a library' },
            { n: 3, text: 'a railway station' },
            { n: 4, text: 'a museum' },
            { n: 5, text: 'a sports centre' },
            { n: 6, text: 'a theatre' },
            { n: 7, text: 'a post office' },
            { n: 8, text: 'a tourist information office' }
          ],
          right: [
            { l: 'a', text: 'watch a live play or musical' },
            { l: 'b', text: 'catch a train to another city' },
            { l: 'c', text: 'buy medicine and health products', example: true },
            { l: 'd', text: 'borrow books and study quietly' },
            { l: 'e', text: 'send parcels and buy stamps' },
            { l: 'f', text: 'get free city maps and sightseeing advice' },
            { l: 'g', text: 'see historical objects and art exhibitions' },
            { l: 'h', text: 'go swimming or play badminton' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'b', 4: 'g', 5: 'h', 6: 'a', 7: 'e', 8: 'f' }
        },
        {
          type: 'quick_choice',
          shortTitle: 'There is / are',
          category: 'Grammar · there is / there are',
          title: '2. Complete the sentences with There is, There are, Is there or Are there.',
          hint: 'Birlik ot bilan There is / Is there, ko‘plik ot bilan There are / Are there tanlang.',
          options: ['There is', 'There are', 'Is there', 'Are there'],
          items: [
            { before: '', example: 'There is', after: 'a large park behind the library.' },
            { before: '', ans: 'There are', after: 'three cafés on the main square.' },
            { before: '', ans: 'Is there', after: 'a cash machine near the supermarket?' },
            { before: '', ans: 'Are there', after: 'any good Italian restaurants in this area?' },
            { before: '', ans: 'There is', after: 'an old castle on top of the hill.' },
            { before: '', ans: 'There are', after: 'direct buses to the airport every twenty minutes.' },
            { before: '', ans: 'Is there', after: 'a chemist open on Sunday evening?' },
            { before: '', ans: 'Are there', after: 'many cycle lanes in your city?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Shahar tasviri',
          category: 'Grammar · there is/are + some/any',
          title: "3. Complete the description of York with 's, are, isn't, aren't, some or any.",
          hint: "Ijobiy gapda some, inkor va savol gapda any ishlatilishini eslang.",
          items: [
            { before: 'There', example: "'s", after: 'a famous historic cathedral in the centre.' },
            { before: 'There', ans: ['are'], after: 'many narrow medieval streets to explore.', width: 85 },
            { before: 'There', ans: ["isn't", 'is not'], after: 'an underground metro system in York.', width: 90 },
            { before: 'There are', ans: ['some'], after: 'wonderful tea rooms by the river.', width: 90 },
            { before: 'There', ans: ["aren't", 'are not'], after: 'any skyscrapers in the old town.', width: 95 },
            { before: 'Are there', ans: ['any'], after: 'free museums near the station?', width: 85 },
            { before: 'Yes, and there', ans: ['is', "'s"], after: 'a great railway museum too.', width: 85 }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Savol tuzish',
          category: 'Grammar · questions with there is/are',
          title: '4. Put the words in the correct order to make questions and sentences.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtiring.',
          items: [
            { words: ['there', 'Is', 'bank', 'here', 'a', 'near'], example: 'Is there a bank near here?' },
            { words: ['any', 'there', 'Are', 'hotels', 'quiet'], ans: 'Are there any quiet hotels?' },
            { words: ['a', 'is', 'cinema', 'There', 'the', 'opposite', 'park'], ans: 'There is a cinema opposite the park.' },
            { words: ['no', 'cars', 'in', 'are', 'the', 'There', 'square'], ans: 'There are no cars in the square.' },
            { words: ['a', 'station', 'Is', 'bus', 'there', 'nearby'], ans: 'Is there a bus station nearby?' },
            { words: ['two', 'are', 'bridges', 'river', 'over', 'the', 'There'], ans: 'There are two bridges over the river.' }
          ]
        }
      ]
    },

    // ==================== 4.2 ====================
    {
      code: '4.2',
      title: 'Rooms and spaces',
      pages: '26-27',
      desc: 'Vocabulary (rooms and furniture) & Grammar (articles: a/an, the, -)',
      ican: [
        'name rooms and common items of furniture in a home.',
        'use articles (a/an, the, or no article) accurately.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Xona va mebel',
          category: 'Vocabulary · rooms and furniture',
          title: '1. Sort the furniture and home items into the usual room.',
          hint: 'Jihozlarni ular odatda turadigan xonalarga ajrating.',
          buckets: ['Kitchen (Oshxona)', 'Living room (Mehmonxona)', 'Bedroom & Bathroom'],
          words: [
            { word: 'fridge', bucket: 0, example: true },
            { word: 'sofa', bucket: 1 },
            { word: 'wardrobe', bucket: 2 },
            { word: 'cooker', bucket: 0 },
            { word: 'armchair', bucket: 1 },
            { word: 'shower', bucket: 2 },
            { word: 'sink', bucket: 0 },
            { word: 'coffee table', bucket: 1 },
            { word: 'pillow', bucket: 2 },
            { word: 'microwave', bucket: 0 },
            { word: 'bookshelf', bucket: 1 },
            { word: 'towel', bucket: 2 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Artikllar',
          category: 'Grammar · articles a/an, the, -',
          title: '2. Circle the correct article (a, an, the) or - (no article).',
          hint: 'Birinchi marta tilga olinganda a/an, aniq buyum uchun the, umumiy ko‘plikda artiklsiz (-) ishlating.',
          items: [
            { before: 'We rent', options: ['a', 'an', 'the'], after: 'small flat on the third floor.', ans: 'a', example: true },
            { before: 'There is', options: ['a', 'an', '-'], after: 'armchair next to the window.', ans: 'an' },
            { before: 'I love', options: ['the', 'a', '-'], after: 'modern furniture in general.', ans: '-' },
            { before: 'Where are', options: ['a', 'the', '-'], after: 'keys to the front door?', ans: 'the' },
            { before: 'The kitchen has', options: ['a', 'an', 'the'], after: 'big table, and the table is made of oak.', ans: 'a' },
            { before: 'She always has breakfast in', options: ['a', 'the', '-'], after: 'kitchen.', ans: 'the' },
            { before: 'Is there', options: ['a', 'an', 'the'], after: 'old clock on the wall?', ans: 'an' },
            { before: 'Most people in this building own', options: ['a', 'the', '-'], after: 'bicycles.', ans: '-' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Mening uyim',
          category: 'Vocabulary · describing a flat',
          title: '3. Complete Clara’s description of her flat with the words in the box.',
          hint: 'Kvartira tasviridagi bo‘sh joylarga mos mebel va xona so‘zlarini qo‘ying.',
          bank: [
            { text: 'balcony', example: true },
            'armchair', 'wardrobe', 'fridge', 'carpet', 'curtains', 'mirror'
          ],
          items: [
            { before: 'My flat is on the fourth floor and has a sunny', example: 'balcony', after: 'with flowers.' },
            { before: 'In the living room, there is a soft blue', after: 'on the wooden floor.', ans: 'carpet' },
            { before: 'I sit in my comfortable', after: 'every evening to read.', ans: 'armchair' },
            { before: 'Long white', after: 'hang over the tall windows.', ans: 'curtains' },
            { before: 'In the bedroom, all my coats and shirts are inside the', after: '.', ans: 'wardrobe' },
            { before: 'There is a round', after: 'above the basin in the bathroom.', ans: 'mirror' },
            { before: 'Our kitchen is small, but the', after: 'is always full of fresh fruit.', ans: 'fridge' }
          ]
        }
      ]
    },

    // ==================== 4.3 ====================
    {
      code: '4.3',
      title: 'Vocabulary development',
      pages: '28',
      desc: 'Vocabulary development (opposite adjectives) & Unit 4 vocabulary review',
      ican: [
        'use pairs of opposite adjectives to describe cities, buildings and rooms.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Zid sifatlar',
          category: 'Vocabulary · opposite adjectives',
          title: '1. Match adjectives 1-8 to their opposites a-h.',
          hint: 'Har bir sifatni uning zid ma‘noli jufti (antonimi) bilan bog‘lang.',
          left: [
            { n: 1, text: 'noisy', example: true },
            { n: 2, text: 'modern' },
            { n: 3, text: 'clean' },
            { n: 4, text: 'cheap' },
            { n: 5, text: 'crowded' },
            { n: 6, text: 'safe' },
            { n: 7, text: 'light' },
            { n: 8, text: 'big' }
          ],
          right: [
            { l: 'a', text: 'dirty' },
            { l: 'b', text: 'expensive' },
            { l: 'c', text: 'quiet', example: true },
            { l: 'd', text: 'small' },
            { l: 'e', text: 'old' },
            { l: 'f', text: 'dark' },
            { l: 'g', text: 'dangerous' },
            { l: 'h', text: 'empty' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'a', 4: 'b', 5: 'h', 6: 'g', 7: 'f', 8: 'd' }
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri sifat',
          category: 'Vocabulary · adjectives in context',
          title: '2. Cross out the adjective that does NOT make sense in each sentence.',
          hint: 'Gap mazmuniga zid keladigan noto‘g‘ri sifat ustiga bosib o‘chiring.',
          items: [
            { before: 'The bedroom has three huge windows, so it is very', pair: ['light', 'dark'], after: 'in the morning.', wrongIdx: 1, example: true },
            { before: 'There is heavy traffic all night, so the street is really', pair: ['quiet', 'noisy'], after: '.', wrongIdx: 0 },
            { before: 'Only two people are on the beach today — it is almost', pair: ['empty', 'crowded'], after: '.', wrongIdx: 1 },
            { before: 'A five-star hotel in Manhattan is usually very', pair: ['cheap', 'expensive'], after: '.', wrongIdx: 0 },
            { before: 'They built this glass office tower last year; it looks very', pair: ['old', 'modern'], after: '.', wrongIdx: 0 },
            { before: 'You can walk through this neighbourhood at night — it is completely', pair: ['dangerous', 'safe'], after: '.', wrongIdx: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Antonim yozish',
          category: 'Vocabulary · writing opposites',
          title: '3. Write the opposite of the adjective in brackets to complete each sentence.',
          hint: 'Qavs ichidagi sifatning zid ma‘noli inglizcha shaklini yozing.',
          items: [
            { before: 'My new flat is very', example: 'quiet', after: '(noisy) because it faces a garden.' },
            { before: 'The old kitchen was', ans: ['dirty'], after: '(clean), so we painted the walls.', width: 100 },
            { before: 'Bus tickets in this city are quite', ans: ['cheap'], after: '(expensive).', width: 100 },
            { before: 'In winter, the hallway feels a bit', ans: ['dark'], after: '(light).', width: 95 },
            { before: 'The underground train is always', ans: ['crowded'], after: '(empty) at 8.30 a.m.', width: 110 },
            { before: 'They live in an', ans: ['old'], after: '(modern) cottage from 1890.', width: 90 },
            { before: 'Our bathroom is quite', ans: ['small'], after: '(big), so there is only a shower.', width: 100 }
          ]
        }
      ]
    },

    // ==================== 4.4 ====================
    {
      code: '4.4',
      title: 'Speaking and writing',
      pages: '29',
      desc: 'Speaking (asking for and giving directions) & Writing (imperatives for instructions)',
      ican: [
        'ask for and give clear street directions in a city.',
        'use positive and negative imperatives for directions and signs.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Yo‘l ko‘rsatish',
          category: 'Speaking · direction phrases',
          title: '1. Complete the directions with the words and phrases in the box.',
          hint: 'Yo‘nalish ko‘rsatuvchi iboralarni mos gaplarga joylashtiring.',
          bank: [
            { text: 'straight on', example: true },
            'turn left', 'past', 'opposite', 'on the corner', 'between', 'second right'
          ],
          items: [
            { before: 'Leave the station and go', example: 'straight on', after: 'for about 200 metres.' },
            { before: 'Walk', after: 'the bookshop and the post office.', ans: 'past' },
            { before: 'At the traffic lights,', after: 'into King Street.', ans: 'turn left' },
            { before: 'Then take the', after: 'after the bridge.', ans: 'second right' },
            { before: 'You will see a big white bakery', after: 'of Bridge Road.', ans: 'on the corner' },
            { before: 'The art gallery is directly', after: 'the main park.', ans: 'opposite' },
            { before: 'The café is', after: 'the gallery and the chemist.', ans: 'between' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Yo‘l so‘rash',
          category: 'Speaking · asking for directions',
          title: '2. Complete the street conversation between a tourist and a local resident.',
          hint: 'Yo‘l so‘rash va tushuntirish iboralari bilan suhbatni to‘ldiring.',
          bank: [
            { text: 'Excuse', example: true },
            'near', 'Go', 'past', 'turn', 'left', 'far', 'welcome'
          ],
          lines: [
            { speaker: 'Tourist', side: 'a', text: '{{ex:Excuse}} me! Is there an art museum {{2}} here?' },
            { speaker: 'Local', side: 'b', text: 'Yes, the City Art Gallery is just a short walk away.' },
            { speaker: 'Tourist', side: 'a', text: 'How do I get there?' },
            { speaker: 'Local', side: 'b', text: '{{3}} straight along this road and walk {{4}} the town hall.' },
            { speaker: 'Tourist', side: 'a', text: 'Okay, straight past the town hall. And then?' },
            { speaker: 'Local', side: 'b', text: 'At the roundabout, {{5}} right into Museum Avenue. It is on your {{6}}.' },
            { speaker: 'Tourist', side: 'a', text: 'How {{7}} is it from here?' },
            { speaker: 'Local', side: 'b', text: 'About five minutes on foot.' },
            { speaker: 'Tourist', side: 'a', text: 'Thank you very much!' },
            { speaker: 'Local', side: 'b', text: "You're {{8}}!" }
          ],
          key: {
            2: 'near',
            3: ['Go', 'go'],
            4: 'past',
            5: 'turn',
            6: 'left',
            7: 'far',
            8: 'welcome'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Buyruq mayli',
          category: 'Grammar & Writing · imperatives',
          title: '3. Choose the correct imperative form for directions and visitor signs.',
          hint: 'Buyruq mayli fe‘lning asosiy shakli bilan (Turn / Cross), inkori esa Don’t + fe‘l bilan yasaladi.',
          items: [
            { stem: '___ left at the next traffic lights.', options: ['Turn', 'Turns', 'Turning'], ans: 'a', example: true },
            { stem: '___ the road carefully at the zebra crossing.', options: ['Crossing', 'Cross', 'To cross'], ans: 'b' },
            { stem: '___ forget your umbrella — it often rains in April.', options: ['Not', 'No', "Don't"], ans: 'c' },
            { stem: '___ photos inside this exhibition room, please.', options: ["Don't take", 'Not take', "Doesn't take"], ans: 'a' },
            { stem: '___ the number 14 bus outside the station.', options: ['Takes', 'Taking', 'Take'], ans: 'c' },
            { stem: '___ quiet in the reading room.', options: ['Are', 'Be', 'Being'], ans: 'b' }
          ]
        }
      ]
    },

    // ==================== 4.5 ====================
    {
      code: '4.5',
      title: 'Review & Reading',
      pages: '30-31',
      desc: 'Reading (The museums of Manhattan) & Review of Units 3 and 4',
      ican: [
        'read and understand a travel guide about the museums of Manhattan.',
        'review key grammar and vocabulary from Units 3 and 4.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Manhattan muzeylari',
          category: 'Reading · The museums of Manhattan',
          title: '1. Read the guide to Manhattan’s museums and answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing, True/False belgilang va oxirgi savollarga aniq javob yozing.',
          passageTitle: 'The Museums of Manhattan',
          passage: [
            'New York City is one of the greatest cultural capitals in the world, and Manhattan is home to some of its most famous museums. Along the east side of Central Park, there is a famous stretch of Fifth Avenue known as "Museum Mile". In this single mile between 82nd Street and 105th Street, visitors can explore nine remarkable museums on foot.',
            'The largest and most visited is The Metropolitan Museum of Art — usually called "The Met". There are more than two million works of art inside, covering five thousand years of human history, from ancient Egyptian temples to European paintings and modern photography. Because the building is enormous, many travellers choose just two or three galleries to see in one afternoon.',
            'A short walk north along Fifth Avenue brings you to the Solomon R. Guggenheim Museum. Even before you step inside, the building itself is a work of art: designed by the architect Frank Lloyd Wright, it looks like a giant white spiral. Visitors take a lift to the top floor and walk slowly down a gentle ramp while looking at modern art on the curved walls.',
            'On the opposite side of Central Park, on the Upper West Side, stands the American Museum of Natural History. Families love its huge dinosaur halls, ocean life exhibition and planetarium. Most Manhattan museums open at 10.00 a.m., and many stay open late on Friday or Saturday evenings. Tip for travellers: buy tickets online before you go, and wear comfortable shoes!'
          ],
          items: [
            { q: 'Museum Mile is located along Fifth Avenue on the east side of Central Park.', options: ['True', 'False'], ans: 'True', example: true },
            { q: 'There are nineteen museums along Museum Mile.', options: ['True', 'False'], ans: 'False' },
            { q: 'The Metropolitan Museum of Art has over two million works of art.', options: ['True', 'False'], ans: 'True' },
            { q: 'Visitors at the Guggenheim Museum walk down a spiral ramp from the top floor.', options: ['True', 'False'], ans: 'True' },
            { q: 'The American Museum of Natural History is on Fifth Avenue.', options: ['True', 'False'], ans: 'False' },
            { q: 'Most Manhattan museums open at ten o’clock in the morning.', options: ['True', 'False'], ans: 'True' },
            { q: 'Who designed the Guggenheim Museum building? (three words)', input: true, ans: ['Frank Lloyd Wright'] },
            { q: 'What is the popular short name for The Metropolitan Museum of Art?', input: true, ans: ['The Met', 'Met'] }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Takrorlash 3-4',
          category: 'Review · Units 3 and 4 grammar',
          title: '2. Choose the correct option to review Units 3 and 4.',
          hint: '3 va 4-bo‘lim grammatikasini (Do/Does, Wh-, there is/are, artikllar, buyruq mayli) takrorlang.',
          items: [
            { stem: '___ your sister work in a hospital?', options: ['Do', 'Does', 'Is'], ans: 'b', example: true },
            { stem: '___ do you usually travel to the city centre? — By tram.', options: ['Who', 'What', 'How'], ans: 'c' },
            { stem: 'There ___ two cinemas and a theatre on High Street.', options: ['is', 'are', 'be'], ans: 'b' },
            { stem: 'Are there ___ cheap cafés near the museum?', options: ['some', 'a', 'any'], ans: 'c' },
            { stem: 'There is ___ armchair in the corner of my bedroom.', options: ['a', 'an', 'the'], ans: 'b' },
            { stem: 'Close ___ window, please — it is cold outside.', options: ['a', 'an', 'the'], ans: 'c' },
            { stem: '___ right at the bank and walk past the library.', options: ['Turn', 'Turns', 'Turning'], ans: 'a' },
            { stem: 'A person who designs buildings is an ___.', options: ['accountant', 'architect', 'electrician'], ans: 'b' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Yakuniy test',
          category: 'Review · Units 3 and 4 vocabulary & speaking',
          title: '3. Choose the best answer for each question.',
          hint: 'Har bir savolga eng to‘g‘ri va tabiiy inglizcha javobni tanlang.',
          items: [
            {
              q: 'Which word is the opposite of "crowded"?',
              options: ['empty', 'noisy', 'dirty'],
              ans: 'empty'
            },
            {
              q: 'Which item of furniture is normally in a kitchen?',
              options: ['wardrobe', 'cooker', 'pillow'],
              ans: 'cooker'
            },
            {
              q: 'A polite way to ask a colleague to check a document is:',
              options: ['Check this right now.', 'Could you check this document, please?', 'You check this document.'],
              ans: 'Could you check this document, please?'
            },
            {
              q: 'Which -er job noun has a doubled consonant before -er?',
              options: ['writer', 'teacher', 'swimmer'],
              ans: 'swimmer'
            },
            {
              q: 'Where do you go to buy stamps and send a parcel?',
              options: ['a pharmacy', 'a post office', 'a theatre'],
              ans: 'a post office'
            },
            {
              q: 'Which closing fits a formal email that begins with "Dear Mr Patel,"?',
              options: ['Yours sincerely,', 'See you tomorrow!', 'Bye!'],
              ans: 'Yours sincerely,'
            }
          ]
        }
      ]
    }
  ]
};
