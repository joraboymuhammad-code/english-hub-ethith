window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 4,
  title: 'Places and things',
  subtitle: 'Places in towns, there is/there are, rooms and furniture, prepositions, articles, opposite adjectives, directions & Review 3-4',
  lessons: [
    // ==================== 4.1 ====================
    {
      code: '4.1',
      title: 'Underground towns',
      pages: '24-25',
      desc: 'Vocabulary (places in towns and cities) & Grammar (there is / there are)',
      ican: [
        'talk about places in towns and cities.',
        'use there is/there are.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Lightning Ridge (1)',
          category: 'Vocabulary · places in towns and cities',
          title: '1. Read about Lightning Ridge (Population: 4,500) and replace the definitions with a word/phrase from the box.',
          hint: 'Har bir ta‘rifga mos shahar joyi nomini qutidan tanlab joylashtiring.',
          bank: [
            { text: 'school', example: true },
            'a cinema',
            'a hospital',
            'a library',
            'a railway station',
            'shops',
            'swimming pool',
            'the museum',
            'the roads',
            'the tourist information centre'
          ],
          items: [
            { before: 'Four thousand five hundred people live in Lightning Ridge — 400 of them are students at Lightning Ridge Central (place for children to learn) ->', example: 'school', after: '.' },
            { before: "There's (a place with doctors and nurses) ->", ans: 'a hospital', after: '...' },
            { before: '... and there are good (places to buy things) ->', ans: 'shops', after: ', including a chemist and a hairdresser\'s.' },
            { before: 'There are also nice restaurants and (a place to borrow books) ->', ans: 'a library', after: '.' },
            { before: "There isn't (a place to watch films) ->", ans: 'a cinema', after: '...' },
            { before: '... but the town has a theatre and a great (place to do sport in water) ->', ans: 'swimming pool', after: '.' },
            { before: "There isn't (a place for trains to arrive and leave) ->", ans: 'a railway station', after: 'near Lightning Ridge,' },
            { before: "but there's an airport and (the things for cars and buses to drive on) ->", ans: 'the roads', after: 'are good.' },
            { before: 'A lot of people visit the town and one place they visit is (the place for visitors to get a town map) ->', ans: 'the tourist information centre', after: '.' },
            { before: 'Tourists usually want to see the opal mines and (the place to learn about the history of the town) ->', ans: 'the museum', after: '.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Shahar xaritasi (2)',
          category: 'Vocabulary · places in towns and cities',
          title: '2. Look at the map of Lightning Ridge. Name places a-i.',
          hint: 'Xaritadagi a-i belgilariga qarab joy nomlarini yozing.',
          figureImg: 'assets/p24_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 24-bet · Lightning Ridge xaritasi (a-i)',
          items: [
            { prompt: 'a (masks icon) ->', before: '', example: 'theatre', after: '' },
            { prompt: 'b (tent icon) ->', before: '', ans: 'campsite', after: '', width: 150 },
            { prompt: 'c (bed icon) ->', before: '', ans: 'hotel', after: '', width: 140 },
            { prompt: 'd (aeroplane icon) ->', before: '', ans: 'airport', after: '', width: 145 },
            { prompt: 'e (fork and knife icon) ->', before: '', ans: 'restaurant', after: '', width: 155 },
            { prompt: 'f (columns building icon) ->', before: '', ans: 'museum', after: '', width: 150 },
            { prompt: 'g (H icon) ->', before: '', ans: 'hospital', after: '', width: 150 },
            { prompt: 'h (scissors and comb icon) ->', before: '', ans: ["hairdresser's", 'hairdressers'], after: '', width: 165 },
            { prompt: 'i (cross icon) ->', before: '', ans: ['chemist', "chemist's", 'pharmacy'], after: '', width: 150 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'So‘z urg‘usi (3a)',
          category: 'Pronunciation · word stress',
          title: '3a. Put the places from exercise 2 into the correct word-stress column.',
          hint: 'Joy nomlarini urg‘u 1-bo‘g‘inga yoki 2-bo‘g‘inga tushishiga qarab ajrating.',
          buckets: ['Stress on first syllable', 'Stress on second syllable'],
          words: [
            { word: 'theatre', bucket: 0, example: true },
            { word: 'campsite', bucket: 0 },
            { word: 'hotel', bucket: 1 },
            { word: 'airport', bucket: 0 },
            { word: 'restaurant', bucket: 0 },
            { word: 'museum', bucket: 1 },
            { word: 'hospital', bucket: 0 },
            { word: "hairdresser's", bucket: 0 },
            { word: 'chemist', bucket: 0 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'There is/are (4)',
          category: 'Grammar · there is/there are',
          title: '4. Match the beginnings (1-6) and endings (a-f) of the sentences.',
          hint: 'Birlik (There is / a / an) va ko‘plik (There are) mosligiga qarab gaplarni bog‘lang.',
          left: [
            { n: 1, text: 'There are', example: true },
            { n: 2, text: "There's an" },
            { n: 3, text: "There's a" },
            { n: 4, text: 'There' },
            { n: 5, text: 'There are seven' },
            { n: 6, text: 'There are' }
          ],
          right: [
            { l: 'a', text: 'night market in Hong Kong.' },
            { l: 'b', text: '91 universities in England.', example: true },
            { l: 'c', text: 'cities in Scotland.' },
            { l: 'd', text: '12 countries in South America.' },
            { l: 'e', text: 'are 1,250 million people in India.' },
            { l: 'f', text: 'underground town in Australia.' }
          ],
          key: { 1: 'b', 2: 'f', 3: 'a', 4: 'e', 5: 'c', 6: 'd' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Belchite (5)',
          category: 'Grammar · there is/there are',
          title: '5. Belchite is a small village in the north of Spain. Look at the photo and checklist, then write sentences using there is / there are.',
          hint: 'Jadvaldagi bor (Yes) va yo‘q (No) belgilarga qarab There is / There are / There isn’t / There aren’t gaplarini yozing.',
          figureImg: 'assets/p25_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 25-bet · Belchite qishlog‘i va jadval (1-9)',
          items: [
            { prompt: '1. a railway station (No)', example: "There isn't a railway station." },
            { prompt: '2. a museum (Yes)', ans: ["There's a museum.", 'There is a museum.'], full: true },
            { prompt: '3. restaurants — three (Yes)', ans: 'There are three restaurants.', full: true },
            { prompt: '4. a supermarket (Yes)', ans: ["There's a supermarket.", 'There is a supermarket.'], full: true },
            { prompt: '5. any big hotels (No)', ans: ["There aren't any big hotels.", 'There are not any big hotels.'], full: true },
            { prompt: '6. a hospital (No)', ans: ["There isn't a hospital.", 'There is not a hospital.'], full: true },
            { prompt: '7. old buildings (Yes)', ans: ['There are old buildings.', 'There are some old buildings.'], full: true },
            { prompt: '8. many people (No)', ans: ["There aren't many people.", 'There are not many people.'], full: true },
            { prompt: '9. a tourist information centre (Yes)', ans: ["There's a tourist information centre.", 'There is a tourist information centre.'], full: true }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Suhbatlar (6a)',
          category: 'Grammar · there is/there are questions',
          title: '6a. Circle the correct form to complete the six conversations.',
          hint: 'Savol va qisqa javoblarda to‘g‘ri shaklni aylana ichiga oling (qisqa ijobiy javobda there is / there are qisqartirilmaydi).',
          figureImg: 'assets/p25_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 25-bet · Shahar haqida so‘rash',
          items: [
            { before: '1A: Excuse me.', options: ['Is there', "There's"], after: 'a tourist information centre in the town?', ans: 'Is there', example: true },
            { before: '1B: Yes,', options: ['there is', "there's"], after: ". It's just near the railway station.", ans: 'there is' },
            { before: '2A:', options: ['Is there', 'Are there'], after: 'a cinema in the town centre?', ans: 'Is there' },
            { before: "2B: No, I'm sorry,", options: ["there isn't", "there aren't"], after: ". But there's a theatre.", ans: "there isn't" },
            { before: '3A:', options: ['Are there', 'Is there'], after: 'any nice restaurants near here?', ans: 'Are there' },
            { before: '3B: Yes,', options: ['there are', "there're"], after: ". There's the Lanterna Restaurant in Queen Street and Nico's in Westgate.", ans: 'there are' },
            { before: '4A:', options: ['Is there', 'Is there a'], after: 'campsite near the beach?', ans: 'Is there a' },
            { before: '4B: Yes,', options: ['there is', "there's"], after: '. The Sunny Days Campsite is near the beach.', ans: 'there is' },
            { before: '5A: Are there', options: ['a', 'any'], after: 'bookshops in the village?', ans: 'any' },
            { before: "5B: No, I'm afraid", options: ["there aren't", 'there are no'], after: '.', ans: "there aren't" },
            { before: '6A: Are there many', options: ['thing', 'things'], after: 'to see in the town?', ans: 'things' },
            { before: '6B: Yes,', options: ['are there', 'there are'], after: '. There are lots of things to see and do here.', ans: 'there are' }
          ]
        }
      ]
    },

    // ==================== 4.2 ====================
    {
      code: '4.2',
      title: 'Where I live',
      pages: '26-27',
      desc: 'Vocabulary (rooms and furniture, prepositions of place) & Grammar (articles a/an, the, -)',
      ican: [
        'talk about rooms and furniture.',
        'use prepositions of place.',
        'use articles.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Xonalar (1a)',
          category: 'Vocabulary · rooms and places in the home',
          title: '1a. Label the rooms and places (1-10) using words from the box.',
          hint: 'Chizmadagi 4-10 raqamli xonalar hamda 1-3 uy turlarini mos nom bilan to‘ldiring.',
          figureImg: 'assets/p26_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 26-bet · Kvartira chizmasi (4-10 xonalar)',
          bank: [
            { text: 'a house', example: true },
            'a bathroom',
            'a bedroom',
            'a dining room',
            'a flat',
            'a garage',
            'a kitchen',
            'a living room',
            'a toilet',
            'an office'
          ],
          items: [
            { before: '1 (a standalone family home) ->', example: 'a house', after: '' },
            { before: '2 (a building for a car next to the house) ->', ans: 'a garage', after: '' },
            { before: '3 (an apartment inside a multi-storey building) ->', ans: 'a flat', after: '' },
            { before: '4 (room 4 on the plan — with a bed) ->', ans: 'a bedroom', after: '' },
            { before: '5 (room 5 on the plan — with a cooker, sink and fridge) ->', ans: 'a kitchen', after: '' },
            { before: '6 (room 6 on the plan — small room with a toilet) ->', ans: 'a toilet', after: '' },
            { before: '7 (room 7 on the plan — with a sofa and TV) ->', ans: 'a living room', after: '' },
            { before: '8 (room 8 on the plan — with a bath and sink) ->', ans: 'a bathroom', after: '' },
            { before: '9 (room 9 on the plan — with a desk and computer) ->', ans: 'an office', after: '' },
            { before: '10 (room 10 on the plan — with a dining table and chairs) ->', ans: 'a dining room', after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Mebellar (2)',
          category: 'Vocabulary · furniture',
          title: '2. Complete the sentences with the correct word.',
          hint: 'Har bir gapda qaysi mebel yoki maishiy jihoz mos kelishini tanlang.',
          items: [
            { before: 'The children are asleep in their', options: ['beds', 'carpets'], after: '.', ans: 'beds', example: true },
            { before: 'The', options: ['toilet', 'cooker'], after: 'in the kitchen is old. We need a new one.', ans: 'cooker' },
            { before: 'Put the food in the', options: ['fridge', 'washing machine'], after: '.', ans: 'fridge' },
            { before: 'The', options: ['carpet', 'dishwasher'], after: 'in the bedroom is blue.', ans: 'carpet' },
            { before: 'Your dinner is on the', options: ['cooker', 'table'], after: 'in the dining room.', ans: 'table' },
            { before: "We don't have a", options: ['dishwasher', 'washing machine'], after: '— we take our clothes to the launderette.', ans: 'washing machine' },
            { before: "A: Where's the French dictionary? B: It's on the", options: ['sink', 'shelf'], after: 'in my office.', ans: 'shelf' },
            { before: "They don't have a dishwasher. They wash the dishes in the kitchen", options: ['sink', 'shower'], after: '.', ans: 'sink' },
            { before: 'In the evening, John likes to sit in the big', options: ['desk', 'armchair'], after: 'in the living room and watch television.', ans: 'armchair' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Predloglar (3)',
          category: 'Vocabulary · prepositions of place',
          title: '3. Look at pictures 1-8 and complete the prepositions of place.',
          hint: 'Har bir rasmda ko‘rsatilgan o‘rin-joy predlogini bosh harf yordamida to‘liq yozing.',
          figureImg: 'assets/p26_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 26-bet · Joylashuv predloglari (1-8)',
          items: [
            { prompt: '1. b _ _ _ _ _ (lamp and armchair) ->', before: '', example: 'behind', after: '' },
            { prompt: '2. o _ _ _ _ _ _ _ (door and window) ->', before: '', ans: 'opposite', after: '', width: 150 },
            { prompt: '3. n _ _ _  t _ (sink and cooker) ->', before: '', ans: 'next to', after: '', width: 145 },
            { prompt: '4. a _ _ _ _ (shelf and sink) ->', before: '', ans: 'above', after: '', width: 140 },
            { prompt: '5. i _  f _ _ _ _  o _ (armchair and TV) ->', before: '', ans: 'in front of', after: '', width: 155 },
            { prompt: '6. b _ _ _ _ _ _ (bowl, milk and jar) ->', before: '', ans: 'between', after: '', width: 145 },
            { prompt: '7. u _ _ _ _ (cup and chair) ->', before: '', ans: 'under', after: '', width: 140 },
            { prompt: '8. o _ (guitar and bed) ->', before: '', ans: 'on', after: '', width: 120 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Qayiq uy (4)',
          category: 'Vocabulary · prepositions of place',
          title: '4. Choose the correct preposition to complete "My houseboat".',
          hint: 'Amsterdamdagi qayiq-uy tasviriga mos joylashuv predlogini tanlang.',
          items: [
            { before: "Our home isn't a typical house. We live", options: ['on', 'above'], after: "a boat — it's one of 2,500 houseboats in Amsterdam.", ans: 'on', example: true },
            { before: 'We sleep in the bedroom and we have a place', options: ['in', 'under'], after: 'the bed for our clothes.', ans: 'under' },
            { before: "There's a window", options: ['behind', 'under'], after: 'the bed so we can look out at the river.', ans: 'behind' },
            { before: 'The bathroom is', options: ['between', 'in'], after: 'the bedroom and the living room.', ans: 'between' },
            { before: "It has a toilet and there's a small shower", options: ['above', 'in'], after: 'the toilet.', ans: 'above' },
            { before: "There's a table and two armchairs in the living room, and a small TV", options: ['on', 'above'], after: 'a shelf.', ans: 'on' },
            { before: '', options: ['In front of', 'On'], after: "the table there's a blue carpet.", ans: 'In front of' },
            { before: '', options: ['Next to', 'On'], after: 'the living room is the kitchen.', ans: 'Next to' },
            { before: 'We have a cooker and', options: ['under', 'opposite'], after: 'the cooker there is a sink.', ans: 'opposite' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'a / an artikli (5)',
          category: 'Grammar · articles a/an',
          title: '5. Rewrite the sentences with a or an in the correct place.',
          hint: 'Unli tovush oldidan an, undosh tovush oldidan a qo‘yib gapni to‘liq qayta yozing.',
          items: [
            { prompt: 'Mumbai is interesting city to visit.', example: 'Mumbai is an interesting city to visit.' },
            { prompt: 'Is there elevator in your building?', ans: 'Is there an elevator in your building?', full: true },
            { prompt: 'My parents have house near the beach.', ans: 'My parents have a house near the beach.', full: true },
            { prompt: 'I have big sofa in my living room.', ans: 'I have a big sofa in my living room.', full: true },
            { prompt: 'You can visit opal mine in Australia.', ans: 'You can visit an opal mine in Australia.', full: true },
            { prompt: 'Is there metro station near here?', ans: 'Is there a metro station near here?', full: true },
            { prompt: "There isn't airport in my town.", ans: ["There isn't an airport in my town.", 'There is not an airport in my town.'], full: true },
            { prompt: "There's park in the town centre.", ans: ["There's a park in the town centre.", 'There is a park in the town centre.'], full: true }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Ortiqcha the (6)',
          category: 'Grammar · articles (the / zero article)',
          title: '6. Read the sentences. Cross out the INCORRECT "the" in each sentence.',
          hint: 'Qit‘alar, shaharlar, hafta kunlari va umumiy ko‘plik otlar oldida the ishlatilmaydi. Xato the ustiga bosib o‘chiring.',
          items: [
            { before: 'The Nile River is in the Africa. — Cross out:', pair: ['The (Nile River)', 'the (Africa)'], after: '', wrongIdx: 1, example: true },
            { before: 'There are lots of the flats in the building. — Cross out:', pair: ['the (flats)', 'the (building)'], after: '', wrongIdx: 0 },
            { before: 'The capital of Thailand is the Bangkok. — Cross out:', pair: ['The (capital)', 'the (Bangkok)'], after: '', wrongIdx: 1 },
            { before: 'The Prado Museum is in the centre of the Madrid. — Cross out:', pair: ['The (Prado Museum)', 'the (centre)', 'the (Madrid)'], after: '', wrongIdx: 2 },
            { before: 'We go to the cinema on the Saturdays. — Cross out:', pair: ['the (cinema)', 'the (Saturdays)'], after: '', wrongIdx: 1 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Amsterdam (7)',
          category: 'Grammar · articles a/an, the, -',
          title: '7. Complete the web page "WHAT TO DO IN AMSTERDAM". Choose a, an, the or - (no article).',
          hint: 'Har bir bo‘sh o‘rin uchun a, an, the yoki - (artiklsiz) ni tanlang.',
          figureImg: 'assets/p27_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 27-bet · Niderlandiya va Amsterdam xaritasi',
          options: ['a', 'an', 'the', '-'],
          items: [
            { before: 'Amsterdam, the capital city of', example: 'the', after: 'Netherlands,' },
            { before: 'is', ans: 'a', after: 'great place to spend time.' },
            { before: "It's easy to travel to", ans: 'the', after: 'city ...' },
            { before: '... because it has', ans: 'a', after: 'big railway station ...' },
            { before: '... and', ans: 'an', after: 'airport ...' },
            { before: "... and it isn't difficult to find", ans: 'a', after: 'hotel.' },
            { before: "There's a lot to see and do here. There are", ans: '-', after: 'shops for people who enjoy shopping ...' },
            { before: '... and', ans: '-', after: 'restaurants with typical Dutch food, like stamppot or poffertjes.' },
            { before: 'Or you can go to one of', ans: 'the', after: 'museums,' },
            { before: 'such as', ans: 'the', after: 'Van Gogh Museum.' },
            { before: 'The best way to travel around', ans: '-', after: 'Amsterdam is on a bike — there are 747,000 people here and over 600,000 bikes!' },
            { before: 'After a busy day, a lot of', ans: '-', after: 'visitors ...' },
            { before: '... like to relax on', ans: 'a', after: 'boat tour ...' },
            { before: '... of', ans: 'the', after: 'city at night ...' },
            { before: '... or they enjoy', ans: 'a', after: "cup of coffee at one of Amsterdam's many koffiehuizen (coffee houses)." }
          ]
        }
      ]
    },

    // ==================== 4.3 ====================
    {
      code: '4.3',
      title: 'Vocabulary development',
      pages: '28',
      desc: 'Vocabulary development (opposite adjectives) & Vocabulary review (home and furniture)',
      ican: [
        'use opposite adjectives.',
        'review rooms, places and furniture vocabulary.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Sifatlar (1)',
          category: 'Vocabulary · opposite adjectives',
          title: '1. Circle the correct description for each picture (1-6).',
          hint: 'Qavsdagi rasm tasviriga mos sifatli iborani tanlang.',
          items: [
            { before: '(shiny new trainers)', options: ['dirty shoes', 'clean shoes'], after: '', ans: 'clean shoes', example: true },
            { before: '(a boy playing a loud drum)', options: ['a noisy child', 'a quiet child'], after: '', ans: 'a noisy child' },
            { before: '(a man struggling to lift a huge box)', options: ['a heavy box', 'a light box'], after: '', ans: 'a heavy box' },
            { before: '(papers and books all over the desk)', options: ['a tidy desk', 'a messy desk'], after: '', ans: 'a messy desk' },
            { before: '(a tiny puppy in hands)', options: ['a big dog', 'a small dog'], after: '', ans: 'a small dog' },
            { before: '(a shiny modern car)', options: ['a new car', 'an old car'], after: '', ans: 'a new car' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Gapda sifatlar (2)',
          category: 'Vocabulary · opposite adjectives',
          title: '2. Choose the correct adjective to complete the sentences.',
          hint: 'Gap mazmuniga mos sifatni aylana ichiga oling.',
          items: [
            { before: 'Mandy, put those', options: ['dirty', 'clean'], after: 'clothes in the washing machine!', ans: 'dirty', example: true },
            { before: 'A: Your baby is', options: ['beautiful', 'ugly'], after: '. B: Thank you.', ans: 'beautiful' },
            { before: 'The journey from the north to the south of Africa is very', options: ['long', 'short'], after: '.', ans: 'long' },
            { before: 'A: Did you enjoy the play? B: Yes, the actors were', options: ['terrible', 'fantastic'], after: '!', ans: 'fantastic' },
            { before: "We can't go to the beach if the weather is", options: ['bad', 'good'], after: '.', ans: 'bad' },
            { before: 'My mother is very', options: ['old-fashioned', 'modern'], after: ". She doesn't use a computer.", ans: 'old-fashioned' },
            { before: "A: Can you do this exercise? B: No, it's", options: ['easy', 'difficult'], after: '.', ans: 'difficult' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Uy guruhlari (4)',
          category: 'Vocabulary review · rooms and furniture',
          title: '4. Write the words in the correct column: Places to live, Places in the home, or Furniture.',
          hint: 'Barcha 20 ta so‘zni uchta tegishli ustunga ajrating.',
          buckets: ['Places to live', 'Places in the home', 'Furniture'],
          words: [
            { word: 'armchair', bucket: 2, example: true },
            { word: 'bathroom', bucket: 1 },
            { word: 'bed', bucket: 2 },
            { word: 'bedroom', bucket: 1 },
            { word: 'carpet', bucket: 2 },
            { word: 'cooker', bucket: 2 },
            { word: 'dining room', bucket: 1 },
            { word: 'dishwasher', bucket: 2 },
            { word: 'flat', bucket: 0 },
            { word: 'fridge', bucket: 2 },
            { word: 'garage', bucket: 1 },
            { word: 'house', bucket: 0 },
            { word: 'kitchen', bucket: 1 },
            { word: 'living room', bucket: 1 },
            { word: 'office', bucket: 1 },
            { word: 'shelf', bucket: 2 },
            { word: 'sink', bucket: 2 },
            { word: 'table', bucket: 2 },
            { word: 'toilet', bucket: 1 },
            { word: 'washing machine', bucket: 2 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Antonimlar (5)',
          category: 'Vocabulary review · opposite adjectives',
          title: '5. Write the opposite adjectives using words from the box.',
          hint: 'Quti: cheap, dirty, easy, fantastic, good, light, modern, new, noisy, short, small, tidy, ugly.',
          headers: ['Adjective', 'Opposite'],
          rows: [
            ['1. messy', { example: 'tidy' }],
            ['2. clean', { ans: 'dirty' }],
            ['3. long', { ans: 'short' }],
            ['4. expensive', { ans: 'cheap' }],
            ['5. quiet', { ans: 'noisy' }],
            ['6. difficult', { ans: 'easy' }],
            ['7. bad', { ans: 'good' }],
            ['8. beautiful', { ans: 'ugly' }],
            ['9. old', { ans: 'new' }],
            ['10. heavy', { ans: 'light' }],
            ['11. big', { ans: 'small' }],
            ['12. terrible', { ans: 'fantastic' }],
            ['13. old-fashioned', { ans: 'modern' }]
          ]
        }
      ]
    },

    // ==================== 4.4 ====================
    {
      code: '4.4',
      title: 'Speaking and writing',
      pages: '29',
      desc: 'Speaking (asking for and giving directions) & Writing (imperatives)',
      ican: [
        'use opposite adjectives.',
        'ask for and give directions.',
        'use the imperative to give instructions.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Yo‘nalishlar (1a)',
          category: 'Speaking · asking for and giving directions',
          title: '1a. Complete the directions. Use the words in the box.',
          hint: 'Yo‘l ko‘rsatish iboralarini qutidagi so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'left', example: true },
            'corner',
            'end',
            'first',
            'past',
            'straight',
            'take',
            'turn'
          ],
          items: [
            { before: 'on the', example: 'left', after: '' },
            { before: 'at the', ans: 'end', after: 'of the road' },
            { before: 'take the', ans: 'first', after: 'left' },
            { before: 'on the', ans: 'corner', after: '' },
            { before: '', ans: 'turn', after: 'right' },
            { before: 'go', ans: 'straight', after: 'on' },
            { before: '', ans: 'take', after: 'the second left' },
            { before: 'go', ans: 'past', after: 'the cinema' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Xarita bo‘ylab (2a)',
          category: 'Speaking · following directions',
          title: '2a. Find the tourist information centre ("You are here") on the map of Lightning Ridge. Follow the directions and complete each conversation with a place from the box.',
          hint: 'Xaritada "You are here" nuqtasidan boshlab ko‘rsatmalar bo‘ylab yuring va manzilni toping.',
          figureImg: 'assets/p29_2.jpg',
          figureCaption: 'Oxford Navigate A2 · 29-bet · Lightning Ridge ko‘chalari xaritasi',
          bank: [
            'an art gallery',
            'the caravan park',
            "a hairdresser's",
            'the hospital',
            'the Opal Centre',
            'the school',
            'the theatre'
          ],
          lines: [
            { speaker: '1A', side: 'a', text: 'Excuse me, how do we get to {{1}}?' },
            { speaker: '1B', side: 'b', text: "Go out of the main door and turn right. Go straight on, past the theatre. It's on the left." },
            { speaker: '2A', side: 'a', text: 'Excuse me, could you give us some directions, please? We want to get to {{2}}.' },
            { speaker: '2B', side: 'b', text: "OK, well go out of the tourist information centre and turn right. Take the second road on the right. Turn left at the end of the road into Harlequin Street. Go straight ahead for ten minutes. Take the third turning on the right. It's on Opal Street on the left." },
            { speaker: '3A', side: 'a', text: "Excuse me, where's {{3}}?" },
            { speaker: '3B', side: 'b', text: "Go out of the main door and turn right. Take the first road on the left, then turn right into Kaolin Street. Go straight on for ten minutes. It's on the corner of Kaolin Street and Opal Street." }
          ],
          key: {
            '1': 'the Opal Centre',
            '2': 'the hospital',
            '3': 'the school'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Uy qoidalari (3)',
          category: 'Writing · imperatives',
          title: '3. Complete the "House rules" note with the verbs in the box.',
          hint: 'Buyruq maylidagi fe‘llarni (positive va negative imperatives) uy qoidalariga joylashtiring.',
          bank: ['clean', "Don't forget", "Don't leave", "Don't use", 'take', 'wash'],
          items: [
            { before: '', ans: "Don't use", after: "the washing machine after 9 p.m. It's very noisy!" },
            { before: 'Please', ans: 'wash', after: 'your dishes.' },
            { before: '', ans: "Don't leave", after: 'your dirty cups and plates in the sink. There is no dishwasher!' },
            { before: 'Please', ans: 'clean', after: 'the shower after you use it ...' },
            { before: '... and', ans: 'take', after: 'your clothes to your bedroom.' },
            { before: '', ans: "Don't forget", after: 'five other people live here! Thanks, John' }
          ]
        }
      ]
    },

    // ==================== 4.5 ====================
    {
      code: '4.5',
      title: 'The museums of Manhattan & Review: Units 3-4',
      pages: '30-31',
      desc: '4.5 Reading for pleasure (The museums of Manhattan) & Review: Units 3 and 4 (Grammar, Vocabulary & Speaking)',
      ican: [
        'read and understand a text about museums in New York.',
        'review all grammar, vocabulary and speaking from Units 3 and 4.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Muzeylar (4.5 Ex 2-3)',
          category: 'Reading for pleasure · The museums of Manhattan',
          title: '4.5 Ex 2-3. Read the extract from Factfiles: New York and complete the notes with the answers from the box.',
          hint: 'Javoblar qutisi: modern art | Museum of Modern Art (MoMA) | Museum of the City of New York | statues | the USA.',
          passageTitle: 'The museums of Manhattan',
          passage: [
            'There are more than sixty museums in Manhattan. Some stay open late one or two evenings in the week, and some are free.',
            "The Metropolitan Museum of Art — '5,000 years of art' — is New York's biggest museum, and is on Fifth Avenue. It has three floors with thousands of paintings, statues and other things. Titian, El Greco, Monet, Cezanne, and Rousseau are just some of the names in the Metropolitan Museum. There is a garden of statues, too.",
            "Perhaps you are interested in American artists. At the Whitney Museum of American Art at 945 Madison Avenue you can see pictures by Edward Hopper, Georgia O'Keeffe, Jasper Johns, Willem de Kooning and many more American artists.",
            "The Museum of Modern Art (MoMA) is at 11 West 53rd Street. It has the world's biggest collection of modern art. There are six floors of pictures, photographs and statues. Two of the most famous pictures are Monet's Water Lilies and Picasso's Les Demoiselles d'Avignon.",
            'The Museum of the City of New York on Fifth Avenue, at 103rd Street, tells the story of New York from its beginning. Watch the Timescapes movie, and visit the exhibition Perform about the New York theatre.',
            'The Guggenheim Museum is also on Fifth Avenue, at 88th Street. The museum opened in 1959. You can see the work of Picasso, Kandinsky, Modigliani and other modern artists in this strange but wonderful museum.'
          ],
          items: [
            { q: '1. You can see ___ at the Guggenheim Museum.', input: true, example: true, ans: 'modern art' },
            { q: '2. The Metropolitan Museum has thousands of paintings and there are ___ outside in the museum garden.', input: true, ans: 'statues' },
            { q: '3. Go to the ___ to learn about New York from the past to the present.', input: true, ans: 'Museum of the City of New York' },
            { q: "4. One of Monet's most famous paintings is at the ___.", input: true, ans: ['Museum of Modern Art (MoMA)', 'Museum of Modern Art', 'MoMA'] },
            { q: '5. The Whitney Museum is a good place to see pictures by artists from ___.', input: true, ans: ['the USA', 'USA'] }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Review 1 (Grammar)',
          category: 'Review: Units 3 and 4 · Grammar',
          title: 'Review 1. Match questions (1-8) to answers (a-h).',
          hint: 'Har bir savolni mos javob bilan chiziq orqali bog‘lang.',
          figureImg: 'assets/p31_1.jpg',
          figureCaption: 'Oxford Navigate A2 · 31-bet · Review: Units 3 and 4',
          left: [
            { n: 1, text: 'Am I late?', example: true },
            { n: 2, text: 'Do your parents travel a lot?' },
            { n: 3, text: 'What does Les do?' },
            { n: 4, text: "Where's the tourist information centre?" },
            { n: 5, text: 'Is there a supermarket near here?' },
            { n: 6, text: 'Does Kerry like her job at the hospital?' },
            { n: 7, text: 'Who usually takes your children to school?' },
            { n: 8, text: 'When does the library open?' }
          ],
          right: [
            { l: 'a', text: "No, they don't." },
            { l: 'b', text: "Yes, there is. It's on High Road." },
            { l: 'c', text: 'My husband.' },
            { l: 'd', text: "It's next to the railway station." },
            { l: 'e', text: "No, you aren't.", example: true },
            { l: 'f', text: 'Yes, she does. She loves it.' },
            { l: 'g', text: 'At half past nine.' },
            { l: 'h', text: "He's a car mechanic." }
          ],
          key: { 1: 'e', 2: 'a', 3: 'h', 4: 'd', 5: 'b', 6: 'f', 7: 'c', 8: 'g' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Review 2 (Grammar)',
          category: 'Review: Units 3 and 4 · Grammar',
          title: 'Review 2. Circle the correct words to complete "Where I live".',
          hint: 'Artikllar (a/an/the/-) va there is/there are qoidalariga qarab to‘g‘ri variantni tanlang.',
          items: [
            { before: "It's difficult for young people to buy", options: ['a', 'an'], after: 'house ...', ans: 'a', example: true },
            { before: '... in', options: ['the', '-'], after: 'south of England because houses are very expensive.', ans: 'the' },
            { before: "We're very lucky because we have", options: ['the', 'an'], after: 'old house ...', ans: 'an' },
            { before: '... in', options: ['the', 'a'], after: 'centre of ...', ans: 'the' },
            { before: '... of', options: ['a', '-'], after: 'nice village,', ans: 'a' },
            { before: 'but the average price of', options: ['-', 'a'], after: 'small house in our village is 250,000 pounds.', ans: 'a' },
            { before: 'The village is small —', options: ['there are', 'there is'], after: 'one or two small shops,', ans: 'there are' },
            { before: 'but', options: ["there aren't", 'there are'], after: 'any restaurants ...', ans: "there aren't" },
            { before: '... and', options: ["there aren't", "there isn't"], after: 'a railway station here.', ans: "there isn't" },
            { before: 'Basingstoke has a shopping centre with lots of', options: ['the', '-'], after: 'shops and restaurants.', ans: '-' },
            { before: 'Opposite the shopping centre', options: ["there's", 'there are'], after: 'a railway station with fast trains ...', ans: "there's" },
            { before: '... to', options: ['the', '-'], after: 'London.', ans: '-' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review 3 (Vocab)',
          category: 'Review: Units 3 and 4 · Vocabulary',
          title: 'Review 3. Complete the words in the text about Javier and Maria.',
          hint: 'Qavsda berilgan boshlanishiga qarab to‘liq inglizcha so‘zni yozing.',
          items: [
            {
              head: 'Javier & Maria (Barcelona, Spain)',
              blanks: [
                { before: "My name's Javier and I live in Spain with my wife, Maria. I'm a", example: 'businessman', after: 'and I work for a car (comp...)' },
                { before: '', ans: ['company', 'any'], after: "in Barcelona. It's a (full-t...)", width: 115 },
                { before: '', ans: ['full-time', 'ime'], after: 'job — I work forty hours a week and I travel a lot, but I like it. The job is (well p...)', width: 115 },
                { before: '', ans: ['well paid', 'well-paid', 'aid'], after: 'and my (collea...)', width: 115 },
                { before: '', ans: ['colleagues', 'gues'], after: 'are very friendly. We work in an (off...)', width: 120 },
                { before: '', ans: ['office', 'ice'], after: 'near the centre of the city and we often go out together after work. Maria is a doctor at the (hosp...)', width: 105 },
                { before: '', ans: ['hospital', 'ital'], after: '. She works long hours, but she earns a good (sal...)', width: 115 },
                { before: '', ans: ['salary', 'ary'], after: 'and she loves her work.', width: 105 }
              ]
            }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Review 4 (Vocab)',
          category: 'Review: Units 3 and 4 · Vocabulary',
          title: 'Review 4. Circle the word that matches each definition.',
          hint: 'Ta‘rifga to‘liq mos keladigan bitta so‘zni tanlang.',
          items: [
            { stem: "It's a place where people make things, e.g. cars.", options: ['a factory', 'a manager', 'freelance', 'an office'], ans: 'a', example: true },
            { stem: "It's a great place for people who like books.", options: ['a road', 'a theatre', 'a library', 'a hotel'], ans: 'c' },
            { stem: "It's the room where people cook.", options: ['a bathroom', 'a toilet', 'a garage', 'a kitchen'], ans: 'd' },
            { stem: "It's the opposite of on.", options: ['between', 'under', 'next to', 'behind'], ans: 'b' },
            { stem: "It's something you often see in the bathroom.", options: ['a cooker', 'a dishwasher', 'a shower', 'a desk'], ans: 'c' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Review 5 (Speaking)',
          category: 'Review: Units 3 and 4 · Speaking',
          title: 'Review 5. Complete the five conversations with the phrases from the box.',
          hint: 'Qutidagi iboralarni suhbatdagi 1-9 bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: 'get to', example: true },
            'at the end of',
            'Can you',
            'Could I',
            'go past',
            'near here',
            "That's fine",
            'the right',
            'turn right',
            "where's"
          ],
          lines: [
            { speaker: '1A', side: 'a', text: 'Excuse me, how do I {{ex:get to}} the tourist information centre?' },
            { speaker: '1B', side: 'b', text: "Go straight on — it's {{1}} the road." },
            { speaker: '2A', side: 'a', text: '{{2}} have a day off on Friday, please?' },
            { speaker: '2B', side: 'b', text: '{{3}}. Let me make a note in my diary to remind me.' },
            { speaker: '3A', side: 'a', text: 'Excuse me, {{4}} the police station?' },
            { speaker: '3B', side: 'b', text: "It's on London Road. Take the first left and {{5}} the theatre. The police station is on {{6}}." },
            { speaker: '4A', side: 'a', text: '{{7}} lend me a pencil, please?' },
            { speaker: '4B', side: 'b', text: "Sure, there's one on my desk. Just take it." },
            { speaker: '5A', side: 'a', text: 'Excuse me, is there a bank {{8}}?' },
            { speaker: '5B', side: 'b', text: "Yes, there's one on West Street. Go to the end of this street and {{9}}. The bank is on the left." }
          ],
          key: {
            '1': 'at the end of',
            '2': 'Could I',
            '3': "That's fine",
            '4': "where's",
            '5': 'go past',
            '6': 'the right',
            '7': 'Can you',
            '8': 'near here',
            '9': 'turn right'
          }
        }
      ]
    }
  ]
};
