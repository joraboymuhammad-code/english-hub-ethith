window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 10,
  title: 'Food',
  subtitle: 'Describing food, uses of the -ing form, food containers, present & past simple passive, words with more than one meaning, restaurant problems, reviews & making chocolate',
  lessons: [
    // ==================== 10.1 ====================
    {
      code: '10.1',
      title: 'Eating well',
      pages: '66-67',
      desc: 'Vocabulary (describing food) & Grammar (uses of the -ing form: as subject, after prepositions, after certain verbs)',
      ican: [
        'describe the taste, texture and preparation of different dishes.',
        'use the -ing form accurately as a subject, after prepositions and after specific verbs.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ta’m va tuzilish sifatlari',
          category: 'Vocabulary · describing food',
          title: '1. Sort the food adjectives into Taste / Flavour and Texture / Preparation.',
          hint: 'Ta’mni bildiruvchi sifatlarni birinchi qutiga, tuzilish yoki pishirish usulini bildiruvchi sifatlarni ikkinchi qutiga joylashtiring.',
          buckets: ['Taste / Flavour', 'Texture / Preparation'],
          words: [
            { word: 'spicy', bucket: 0, example: true },
            { word: 'crispy', bucket: 1, example: true },
            { word: 'bitter', bucket: 0 },
            { word: 'creamy', bucket: 1 },
            { word: 'sour', bucket: 0 },
            { word: 'raw', bucket: 1 },
            { word: 'sweet', bucket: 0 },
            { word: 'baked', bucket: 1 },
            { word: 'salty', bucket: 0 },
            { word: 'fried', bucket: 1 },
            { word: 'mild', bucket: 0 },
            { word: 'juicy', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Taomlarni tasvirlash',
          category: 'Vocabulary · describing food in context',
          title: '2. Complete the menu descriptions with the adjectives from the box.',
          hint: 'Tepadagi taom sifatlarini menyu tavsiflaridagi mos joylarga qo‘ying.',
          bank: [
            { text: 'creamy', example: true },
            'spicy', 'crispy', 'bitter', 'sour', 'juicy', 'raw', 'mild'
          ],
          items: [
            { before: 'Our mushroom risotto is rich and', example: 'creamy', after: 'with freshly grated parmesan.' },
            { before: 'If you enjoy hot food, try the', ans: 'spicy', after: 'Thai red curry with fresh chillies.' },
            { before: 'The roast potatoes are soft inside and golden and', ans: 'crispy', after: 'on the outside.' },
            { before: 'Dark chocolate with 85% cocoa tastes quite', ans: 'bitter', after: 'compared to milk chocolate.' },
            { before: 'Fresh lemon juice gives the salad dressing a pleasant', ans: 'sour', after: 'kick.' },
            { before: 'In July, local peaches are wonderfully sweet and', ans: 'juicy', after: '.' },
            { before: 'Traditional Japanese sushi is often made with slices of fresh', ans: 'raw', after: 'fish.' },
            { before: 'Children usually prefer this', ans: 'mild', after: 'tomato soup because it has no chilli pepper.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: '-ing shakli qoidalari',
          category: 'Grammar · uses of the -ing form',
          title: '3. Circle the correct form in each sentence.',
          hint: 'Gap boshida ega sifatida, predloglardan keyin va enjoy, avoid, mind, suggest, finish kabi fe’llardan keyin -ing shakli ishlatiladi.',
          items: [
            { before: '', options: ['Cook', 'Cooking'], after: 'fresh meals at home saves both money and calories.', ans: 'Cooking', example: true },
            { before: 'My brother really enjoys', options: ['trying', 'try'], after: 'street food whenever he travels.', ans: 'trying' },
            { before: 'She is very good at', options: ['make', 'making'], after: 'traditional pastries from scratch.', ans: 'making' },
            { before: 'Doctors often recommend avoiding', options: ['eat', 'eating'], after: 'heavy meals right before midnight.', ans: 'eating' },
            { before: 'Thank you for', options: ['inviting', 'invite'], after: 'us to such a wonderful dinner.', ans: 'inviting' },
            { before: 'Would you mind', options: ['passing', 'pass'], after: 'me the olive oil and black pepper?', ans: 'passing' },
            { before: '', options: ['Grow', 'Growing'], after: 'herbs on your balcony is surprisingly easy.', ans: 'Growing' },
            { before: 'We are thinking about', options: ['opening', 'open'], after: 'a small bakery near the university.', ans: 'opening' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: '-ing shaklini yozish',
          category: 'Grammar · -ing form practice',
          title: '4. Complete the sentences with the -ing form of the verbs in brackets.',
          hint: 'Qavs ichidagi fe’llarning to‘g‘ri imloli -ing shaklini yozing.',
          items: [
            { prompt: '(eat)', before: '', example: 'Eating', after: 'five portions of fruit and vegetables a day is great for your health.' },
            { prompt: '(shop)', before: 'I hate', ans: 'shopping', after: 'in crowded supermarkets on Saturday mornings.' },
            { prompt: '(bake)', before: 'Before', ans: 'baking', after: 'the bread, leave the dough in a warm place for an hour.' },
            { prompt: '(waste)', before: 'Our café is focused on not', ans: 'wasting', after: 'any unsold food at the end of the day.' },
            { prompt: '(cut)', before: 'Be careful when', ans: 'cutting', after: 'onions with a very sharp knife.' },
            { prompt: '(share)', before: 'I love', ans: 'sharing', after: 'different starter dishes with friends around a big table.' },
            { prompt: '(drink)', before: 'Instead of', ans: 'drinking', after: 'fizzy soda, try sparkling water with mint.' }
          ]
        }
      ]
    },

    // ==================== 10.2 ====================
    {
      code: '10.2',
      title: 'Food production',
      pages: '68-69',
      desc: 'Vocabulary (food containers) & Grammar (the passive: present simple passive and past simple passive)',
      ican: [
        'name common food containers and packaging.',
        'use the present simple passive and past simple passive to describe processes and food history.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Oziq-ovqat idishlari',
          category: 'Vocabulary · food containers',
          title: '1. Match each food container (1-6) with the food item it usually holds (a-f).',
          hint: 'Chapdagi oziq-ovqat idishini o‘ngdagi mos mahsulot bilan juftlang.',
          left: [
            { n: 1, text: 'a jar of', example: true },
            { n: 2, text: 'a tin of' },
            { n: 3, text: 'a carton of' },
            { n: 4, text: 'a packet of' },
            { n: 5, text: 'a tube of' },
            { n: 6, text: 'a bunch of' }
          ],
          right: [
            { l: 'a', text: 'orange juice or milk' },
            { l: 'b', text: 'tomato paste' },
            { l: 'c', text: 'honey or strawberry jam', example: true },
            { l: 'd', text: 'fresh bananas or grapes' },
            { l: 'e', text: 'biscuits or dry pasta' },
            { l: 'f', text: 'baked beans or tuna' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'b', 6: 'd' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Majhul nisbat (Passive)',
          category: 'Grammar · present and past simple passive',
          title: '2. Circle the correct passive or active form in each sentence.',
          hint: 'Hozirgi zamon majhul nisbat (am/is/are + V3) va o‘tgan zamon majhul nisbat (was/were + V3) shakllarini to‘g‘ri tanlang.',
          items: [
            { before: 'Millions of tonnes of rice', options: ['grow', 'are grown'], after: 'in Asia every year.', ans: 'are grown', example: true },
            { before: 'The first tin cans', options: ['were invented', 'invented'], after: 'in Britain in the early nineteenth century.', ans: 'were invented' },
            { before: 'Olive oil', options: ['is produced', 'was produce'], after: 'in Mediterranean countries like Spain and Greece.', ans: 'is produced' },
            { before: 'Potatoes', options: ['brought', 'were brought'], after: 'to Europe from South America in the 16th century.', ans: 'were brought' },
            { before: 'In this factory, all glass jars', options: ['are washed', 'were wash'], after: 'and filled automatically every day.', ans: 'are washed' },
            { before: 'That famous ice cream recipe', options: ['created', 'was created'], after: 'by an Italian chef in 1924.', ans: 'was created' },
            { before: 'Farmers in this region', options: ['harvest', 'are harvested'], after: 'apricots by hand every June.', ans: 'harvest' },
            { before: 'How many plastic bottles', options: ['recycle', 'are recycled'], after: 'in your city each month?', ans: 'are recycled' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Passive shaklini yasash',
          category: 'Grammar · passive forms in food production',
          title: '3. Complete the sentences with the present simple passive or past simple passive of the verbs in brackets.',
          hint: 'Hozirgi faktlar uchun is/are + V3, o‘tgan zamon voqealari uchun was/were + V3 shaklini yozing.',
          items: [
            { prompt: '(make)', before: 'Traditional yoghurt', example: 'is made', after: 'by adding live cultures to warm milk.' },
            { prompt: '(grow)', before: 'Coffee beans', ans: 'are grown', after: 'in tropical countries near the equator.' },
            { prompt: '(discover)', before: 'Tea', ans: 'was discovered', after: 'in ancient China thousands of years ago.' },
            { prompt: '(pack)', before: 'After roasting, the nuts', ans: 'are packed', after: 'into airtight foil bags.' },
            { prompt: '(build)', before: 'This organic cheese dairy', ans: 'was built', after: 'in 1998 by two local families.' },
            { prompt: '(not use)', before: 'Artificial colours', ans: ['are not used', 'aren\'t used'], after: 'in our natural fruit juices.' },
            { prompt: '(sell)', before: 'Over 5,000 loaves of sourdough bread', ans: 'were sold', after: 'at the food festival last weekend.' }
          ]
        }
      ]
    },

    // ==================== 10.3 ====================
    {
      code: '10.3',
      title: 'Vocabulary development',
      pages: '70',
      desc: 'Vocabulary development (words with more than one meaning: course, light, dish, diet, charge, fair, order)',
      ican: [
        'understand common English words that have more than one meaning.',
        'use context clues to identify the right meaning of a word.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Ko‘p ma’noli so‘zlar',
          category: 'Vocabulary · words with more than one meaning',
          title: '1. Match the underlined word in each sentence (1-6) with its correct meaning (a-f).',
          hint: 'Chapdagi gapda ishlatilgan so‘zning aynan shu kontekstdagi ma’nosini o‘ngdan toping.',
          left: [
            { n: 1, text: 'We ordered grilled fish for our main COURSE.', example: true },
            { n: 2, text: 'She signed up for a six-week Italian cookery COURSE.' },
            { n: 3, text: 'I prefer a LIGHT lunch like soup or salad.' },
            { n: 4, text: 'Could you switch on the kitchen LIGHT, please?' },
            { n: 5, text: 'Plov is probably the most famous national DISH here.' },
            { n: 6, text: 'Please put the baked apples in a large glass DISH.' }
          ],
          right: [
            { l: 'a', text: 'a series of lessons or classes on a subject' },
            { l: 'b', text: 'a shallow container used for cooking or serving food' },
            { l: 'c', text: 'a part of a meal, such as a starter or dessert', example: true },
            { l: 'd', text: 'a lamp or electric device that makes a room bright' },
            { l: 'e', text: 'small in amount and easy to digest' },
            { l: 'f', text: 'food prepared in a particular way as part of a meal' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'd', 5: 'f', 6: 'b' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kontekstga mos so‘z',
          category: 'Vocabulary · multi-meaning words in context',
          title: '2. Complete each sentence with the correct word from the box.',
          hint: 'Har bir so‘z bir nechta ma’noga ega — gap mazmuniga mosini tanlab qo‘ying.',
          bank: [
            { text: 'charge', example: true },
            'fair', 'diet', 'order', 'course', 'light', 'dish'
          ],
          items: [
            { before: 'Does the café', example: 'charge', after: 'extra for oat milk in a latte?' },
            { before: 'Splitting the restaurant bill equally seemed completely', ans: 'fair', after: 'to everyone.' },
            { before: 'The doctor advised him to follow a low-salt', ans: 'diet', after: 'for three months.' },
            { before: 'The coffee machine is out of', ans: 'order', after: ', so we can only serve tea today.' },
            { before: 'Of', ans: 'course', after: 'we have gluten-free bread — let me bring you some.' },
            { before: 'This suitcase is very', ans: 'light', after: ', so I can easily carry it up the stairs.' },
            { before: 'My favourite vegetarian', ans: 'dish', after: 'is roasted aubergine with yoghurt sauce.' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Ma’noni aniqlash',
          category: 'Vocabulary · meaning in context',
          title: '3. Choose the correct meaning of the capitalized word in each sentence.',
          hint: 'Gapdagi bosh harflar bilan yozilgan so‘z aynan qaysi ma’noda kelganini tanlang.',
          items: [
            { q: 'I need to CHARGE my phone before I take photos of the food market.', options: ['ask someone to pay money', 'put electrical power into a battery', 'run forward quickly'], ans: 'put electrical power into a battery' },
            { q: 'Every autumn, the town hosts an international street food FAIR.', options: ['a public outdoor event with stalls and activities', 'reasonable and equal', 'light in colour'], ans: 'a public outdoor event with stalls and activities' },
            { q: 'The waiter wrote down our ORDER and brought fresh water immediately.', options: ['a neat arrangement of things', 'a request for food or drink in a restaurant', 'a strict instruction from a boss'], ans: 'a request for food or drink in a restaurant' },
            { q: 'Pandas have a DIET that consists almost entirely of bamboo.', options: ['a temporary plan to lose weight', 'the food a person or animal normally eats', 'a list of restaurant prices'], ans: 'the food a person or animal normally eats' },
            { q: 'The chef uses a LIGHT touch with spices so the fish flavour still shines.', options: ['gentle and not heavy', 'bright like sunshine', 'a match or flame'], ans: 'gentle and not heavy' },
            { q: 'My sister has quite FAIR hair and burns easily in summer.', options: ['just and honest', 'pale or blonde in colour', 'an annual festival'], ans: 'pale or blonde in colour' }
          ]
        }
      ]
    },

    // ==================== 10.4 ====================
    {
      code: '10.4',
      title: 'Speaking and writing',
      pages: '71',
      desc: 'Speaking (problems in a restaurant) & Writing (a restaurant review)',
      ican: [
        'complain politely and deal with problems in a restaurant.',
        'write a balanced and informative restaurant review.'
      ],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Restorandagi muammolar',
          category: 'Speaking · problems in a restaurant',
          title: '1. Put the words in the correct order to make polite restaurant expressions.',
          hint: 'So‘zlarni to‘g‘ri tartibda joylashtirib, restoranda muammoni muloyim aytish va hal qilish gaplarini tuzing.',
          items: [
            { words: ['afraid', 'I\'m', 'soup', 'is', 'cold.', 'this'], example: 'I\'m afraid this soup is cold.' },
            { words: ['me,', 'Excuse', 'I', 'ordered', 'the', 'salmon.'], ans: 'Excuse me, I ordered the salmon.' },
            { words: ['there\'s', 'think', 'I', 'a', 'mistake', 'in', 'the', 'bill.'], ans: 'I think there\'s a mistake in the bill.' },
            { words: ['very', 'I\'m', 'sorry', 'that.', 'about'], ans: 'I\'m very sorry about that.' },
            { words: ['replace', 'immediately.', 'I\'ll', 'it', 'for', 'you'], ans: 'I\'ll replace it for you immediately.' },
            { words: ['been', 'We\'ve', 'waiting', 'for', 'forty', 'minutes.'], ans: 'We\'ve been waiting for forty minutes.' },
            { words: ['Would', 'like', 'you', 'something', 'else', 'instead?'], ans: 'Would you like something else instead?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Restoranda murojaat',
          category: 'Speaking · dealing with restaurant problems',
          title: '2. Complete the dialogue in a restaurant with phrases from the box.',
          hint: 'Tepadagi iboralarni mijoz va ofitsiant o‘rtasidagi suhbatga moslab qo‘ying.',
          bank: [
            { text: 'Excuse me', example: true },
            'I\'m afraid',
            'really sorry',
            'bring you',
            'anything else',
            'a mistake in',
            'take that off',
            'thank you very much'
          ],
          lines: [
            { speaker: 'Customer', side: 'a', text: '{{ex:Excuse me}}, could I have a quick word, please?' },
            { speaker: 'Waiter', side: 'b', text: 'Of course, madam. Is everything alright with your meal?' },
            { speaker: 'Customer', side: 'a', text: 'Well, {{1}} my pasta is quite cold, and I asked for no cheese on top.' },
            { speaker: 'Waiter', side: 'b', text: 'Oh, I\'m {{2}} about that. Let me take it back to the kitchen and {{3}} a fresh plate right away.' },
            { speaker: 'Customer', side: 'a', text: 'That would be great, thank you.' },
            { speaker: 'Waiter', side: 'b', text: 'Later: Here is your bill. Was there {{4}} I can get you?' },
            { speaker: 'Customer', side: 'a', text: 'Actually, I think there is {{5}} the bill. We were charged for two desserts, but we only had one.' },
            { speaker: 'Waiter', side: 'b', text: 'My apologies! I\'ll {{6}} the bill immediately and bring a corrected copy.' },
            { speaker: 'Customer', side: 'a', text: 'No problem at all — {{7}}.' }
          ],
          key: {
            1: 'I\'m afraid',
            2: 'really sorry',
            3: 'bring you',
            4: 'anything else',
            5: 'a mistake in',
            6: 'take that off',
            7: 'thank you very much'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Restoran taqrizi',
          category: 'Writing · a restaurant review',
          title: '3. Circle the best word or phrase to complete each sentence from a restaurant review.',
          hint: 'Restoran haqida taqriz (review) yozishda ishlatiladigan tabiiy iboralarni tanlang.',
          items: [
            { stem: 'The Olive Garden is a cosy family-run bistro ___ in the old town.', options: ['located', 'charged', 'boiled'], ans: 'a', example: true },
            { stem: 'The ___ was warm and lively, with soft jazz music playing in the background.', options: ['container', 'atmosphere', 'ingredient'], ans: 'b' },
            { stem: 'For starters, I ___ the roasted pepper soup, which arrived piping hot.', options: ['built', 'invented', 'chose'], ans: 'c' },
            { stem: 'The staff were polite and helpful, ___ the service was a little slow at peak time.', options: ['although', 'because', 'so'], ans: 'a' },
            { stem: 'At £18 for two courses, the lunch menu is excellent ___ for money.', options: ['price', 'value', 'bill'], ans: 'b' },
            { stem: 'Overall, I would ___ this restaurant to anyone looking for fresh Mediterranean food.', options: ['complain', 'avoid', 'highly recommend'], ans: 'c' }
          ]
        }
      ]
    },

    // ==================== 10.5 ====================
    {
      code: '10.5',
      title: 'Review & Reading',
      pages: '72-73',
      desc: 'Reading (Chocolate - Making chocolate) & Review: Units 9 & 10',
      ican: [
        'read an informative article about how chocolate is made for main ideas and specific details.',
        'review key grammar and vocabulary from Units 9 and 10.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Shokolad tayyorlash',
          category: 'Reading · Chocolate - Making chocolate',
          title: '1. Read the article about making chocolate and decide if the sentences are True or False.',
          hint: 'Matnni diqqat bilan o‘qing (muhim joylarni marker bilan belgilashingiz mumkin) va har bir gap uchun True yoki False ni tanlang.',
          passageTitle: 'From Cacao Pod to Chocolate Bar: Making Chocolate',
          passage: [
            'Chocolate is enjoyed by millions of people every day, yet very few of us stop to think about the long journey behind a single bar. Everything begins on tropical cacao trees, which are grown mainly in West Africa, South America and Southeast Asia. These trees produce large, colourful pods that grow directly out of the trunk and thickest branches rather than at the tips of small twigs.',
            'When the pods are ripe, they are harvested carefully by hand using sharp knives so the tree is not damaged. Each pod contains between thirty and fifty pale seeds — known as cacao beans — surrounded by a sweet, white pulp. Immediately after harvesting, the beans and pulp are piled together and covered with banana leaves for about five to seven days. During this fermentation stage, the beans turn dark brown and develop the rich aroma that chocolate lovers recognize.',
            'Next, the fermented beans are spread out in the sun to dry before being packed into sacks and shipped to chocolate factories around the world. At the factory, the beans are cleaned and roasted at carefully controlled temperatures. Roasting brings out the deep flavour and loosens the thin outer shells, which are then removed to leave small crunchy pieces called cacao nibs.',
            'Finally, the nibs are ground into a thick, warm liquid called cocoa liquor, which is mixed with sugar, extra cocoa butter and, for milk chocolate, powdered milk. The mixture is stirred smoothly for hours in a process called conching until it becomes silky rather than gritty. Once cooled and poured into moulds, the finished bars are wrapped and sent to shops — completing a craft that blends tropical farming with precision engineering.'
          ],
          items: [
            { q: 'Cacao pods grow only at the very tips of small branches.', options: ['True', 'False'], ans: 'False', example: true },
            { q: 'Ripe cacao pods are usually picked by hand to avoid harming the tree.', options: ['True', 'False'], ans: 'True' },
            { q: 'A single cacao pod normally holds between thirty and fifty cacao beans.', options: ['True', 'False'], ans: 'True' },
            { q: 'Fermentation takes roughly five to seven days and helps create the chocolate aroma.', options: ['True', 'False'], ans: 'True' },
            { q: 'Cacao beans are roasted on the farm before they are dried in the sun.', options: ['True', 'False'], ans: 'False' },
            { q: 'After the outer shells are taken off, the remaining pieces are called cacao nibs.', options: ['True', 'False'], ans: 'True' },
            { q: 'Conching is the stage that makes the chocolate mixture smooth and silky.', options: ['True', 'False'], ans: 'True' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: '9-10 bo‘lim grammatikasi',
          category: 'Grammar · Review Units 9 & 10',
          title: '2. Review Units 9 & 10: Cross out the ONE incorrect option in each sentence.',
          hint: '9 va 10-bo‘limlardagi grammatik qoidalarga zid keladigan bitta noto‘g‘ri variantni chizib tashlang.',
          items: [
            { before: 'If you', pair: ['eat', 'will eat', 'have'], after: 'too much sugar late at night, you won\'t sleep well.', wrongIdx: 1, example: true },
            { before: 'I will text you as soon as dinner', pair: ['is', 'will be', 'gets'], after: 'ready.', wrongIdx: 1 },
            { before: 'She really enjoys', pair: ['baking', 'cooking', 'bake'], after: 'fresh bread on Sunday mornings.', wrongIdx: 2 },
            { before: 'Thousands of cacao beans', pair: ['are packed', 'are sorted', 'pack'], after: 'into large sacks at the farm every week.', wrongIdx: 2 },
            { before: 'This traditional recipe', pair: ['was written', 'created', 'was created'], after: 'more than a hundred years ago.', wrongIdx: 1 },
            { before: 'Do not turn off the oven until the cake', pair: ['turns', 'will turn', 'becomes'], after: 'golden brown.', wrongIdx: 1 },
            { before: 'We are looking forward to', pair: ['trying', 'visiting', 'try'], after: 'that new seafood restaurant.', wrongIdx: 2 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: '9-10 bo‘lim lug‘ati',
          category: 'Vocabulary · Review Units 9 & 10',
          title: '3. Review Units 9 & 10: Choose the correct answer.',
          hint: '9 va 10-bo‘limlarda o‘rganilgan so‘z va iboralardan to‘g‘risini tanlang.',
          items: [
            { q: 'Which verb means to make your muscles longer before or after exercise?', options: ['yawn', 'stretch', 'whisper'], ans: 'stretch' },
            { q: 'Which preposition follows "succeed" in "She succeeded ___ learning Italian"?', options: ['on', 'at', 'in'], ans: 'in' },
            { q: 'Which adjective describes food that makes a pleasant crunching sound when you bite it?', options: ['crispy', 'creamy', 'sour'], ans: 'crispy' },
            { q: 'Which container do you usually buy strawberry jam or honey in?', options: ['a tube', 'a jar', 'a bunch'], ans: 'a jar' },
            { q: 'Which phrase is used to complain politely in a restaurant?', options: ['Yours faithfully,', 'I\'m afraid this dish is cold.', 'What seems to be the problem?'], ans: 'I\'m afraid this dish is cold.' },
            { q: 'Which preposition follows "depend" in "Our health depends ___ good sleep"?', options: ['on', 'to', 'of'], ans: 'on' },
            { q: 'In "The meal had three courses", what does "course" mean?', options: ['a series of lessons', 'a sports field', 'a separate part of a meal'], ans: 'a separate part of a meal' }
          ]
        }
      ]
    }
  ]
};
