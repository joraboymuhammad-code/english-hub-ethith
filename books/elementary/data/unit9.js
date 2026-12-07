window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 9,
  title: 'Cooking and eating',
  subtitle: 'Food & drink, countable/uncountable nouns (a/an, some, any), cooking methods, quantifiers (much/many/a lot of), saying numbers & in a restaurant',
  lessons: [
    // ==================== 9.1 ====================
    {
      code: '9.1',
      title: 'Delicious recipes',
      pages: '60-61',
      desc: 'Vocabulary (food and drink) & Grammar (countable and uncountable nouns: a/an, some, any)',
      ican: ['talk about food and ingredients.', 'use countable and uncountable nouns with a/an, some and any.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Sanaladigan / Sanalmaydigan',
          category: 'Grammar · countable and uncountable nouns',
          title: '1. Sort the food and drink nouns into Countable and Uncountable.',
          hint: 'Sanaladigan otlarni (bir, ikki deb sanash mumkin) birinchi qutiga, sanalmaydiganlarni ikkinchi qutiga joylashtiring.',
          buckets: ['Countable (sanaladigan)', 'Uncountable (sanalmaydigan)'],
          words: [
            { word: 'mushroom', bucket: 0, example: true },
            { word: 'rice', bucket: 1, example: true },
            { word: 'lemon', bucket: 0 },
            { word: 'honey', bucket: 1 },
            { word: 'egg', bucket: 0 },
            { word: 'beef', bucket: 1 },
            { word: 'tomato', bucket: 0 },
            { word: 'pasta', bucket: 1 },
            { word: 'olive', bucket: 0 },
            { word: 'yoghurt', bucket: 1 },
            { word: 'potato', bucket: 0 },
            { word: 'olive oil', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Retsept masalliqlari',
          category: 'Vocabulary · food and drink',
          title: '2. Complete the recipe notes with the food words from the box.',
          hint: 'Tepadagi taom va masalliq nomlarini mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'garlic', example: true },
            'mushrooms', 'prawns', 'noodles', 'herbs', 'yoghurt', 'honey', 'lentils'
          ],
          items: [
            { before: 'Chop two cloves of', example: 'garlic', after: 'and fry them gently in olive oil.' },
            { before: 'I love Asian soup with soft', ans: 'noodles', after: 'and fresh vegetables.' },
            { before: 'Add some fresh', ans: 'herbs', after: 'like basil and parsley to give the sauce more flavour.' },
            { before: 'For a healthy breakfast, I eat natural', ans: 'yoghurt', after: 'with berries.' },
            { before: 'If you like sweet tea, put a spoon of', ans: 'honey', after: 'in your cup instead of sugar.' },
            { before: 'We made a warm vegetarian curry with red', ans: 'lentils', after: 'and tomatoes.' },
            { before: 'Slice the', ans: 'mushrooms', after: 'and cook them in butter for five minutes.' },
            { before: 'This seafood risotto has fresh', ans: 'prawns', after: 'and lemon juice in it.' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'a / an / some / any',
          category: 'Grammar · a/an, some, any',
          title: '3. Complete the sentences with a, an, some or any.',
          hint: 'Birlik sanaladigan otlar bilan a/an, darak ko‘plik va sanalmaydigan otlar bilan some, inkor va savolda any ishlating.',
          options: ['a', 'an', 'some', 'any'],
          items: [
            { before: 'Can I have', example: 'an', after: 'apple from the bowl, please?' },
            { before: 'There is', ans: 'some', after: 'fresh bread on the kitchen table.' },
            { before: "We haven't got", ans: 'any', after: 'milk left for our coffee.' },
            { before: 'Would you like', ans: 'a', after: 'slice of lemon in your water?' },
            { before: 'Is there', ans: 'any', after: 'cheese in the fridge?' },
            { before: 'I bought', ans: 'some', after: 'strawberries at the market this morning.' },
            { before: 'She always puts', ans: 'an', after: 'onion in her tomato sauce.' },
            { before: "I don't want", ans: 'any', after: 'sugar in my tea, thank you.' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Bozorlik suhbati',
          category: 'Grammar · a/an, some, any in conversation',
          title: '4. Complete the conversation about making dinner with a, an, some or any.',
          hint: 'Har bir bo‘sh joyga a, an, some yoki any so‘zlaridan mosini yozing.',
          lines: [
            { speaker: 'Maya', side: 'a', text: "Let's make pasta for dinner tonight. Have we got {{ex:any}} tomatoes?" },
            { speaker: 'Liam', side: 'b', text: "Yes, we have {{1}} fresh tomatoes and {{2}} red pepper, too." },
            { speaker: 'Maya', side: 'a', text: "Great! Is there {{3}} garlic in the cupboard?" },
            { speaker: 'Liam', side: 'b', text: "No, there isn't {{4}} garlic, and we don't have {{5}} olive oil either." },
            { speaker: 'Maya', side: 'a', text: "Okay, I can go to the corner shop. Do we need {{6}} onion?" },
            { speaker: 'Liam', side: 'b', text: "Yes, please! And could you buy {{7}} parmesan cheese as well?" }
          ],
          key: {
            1: 'some',
            2: 'a',
            3: 'any',
            4: 'any',
            5: 'any',
            6: 'an',
            7: 'some'
          }
        }
      ]
    },

    // ==================== 9.2 ====================
    {
      code: '9.2',
      title: 'Cooking methods',
      pages: '62-63',
      desc: 'Vocabulary (in the kitchen & cooking methods) & Grammar (much, many, a lot of, quantifiers)',
      ican: ['describe ways of cooking and kitchen equipment.', 'use much, many, a lot of, a little and a few.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Pishirish usullari',
          category: 'Vocabulary · cooking methods',
          title: '1. Match each cooking verb (1-6) with its correct meaning (a-f).',
          hint: 'Chapdagi oshpazlik fe’lini o‘ngdagi ta’rifiga chiziq tortib bog‘lang.',
          left: [
            { n: 1, text: 'boil', example: true },
            { n: 2, text: 'fry' },
            { n: 3, text: 'roast' },
            { n: 4, text: 'bake' },
            { n: 5, text: 'chop' },
            { n: 6, text: 'mix' }
          ],
          right: [
            { l: 'a', text: 'cook meat or vegetables in an oven with oil or fat' },
            { l: 'b', text: 'cut food into small pieces with a sharp knife' },
            { l: 'c', text: 'cook food in very hot water in a saucepan', example: true },
            { l: 'd', text: 'combine two or more ingredients together with a spoon' },
            { l: 'e', text: 'cook food in hot oil or butter in a frying pan' },
            { l: 'f', text: 'cook cakes, bread or biscuits inside an oven' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'a', 4: 'f', 5: 'b', 6: 'd' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'much / many / a lot of',
          category: 'Grammar · quantifiers',
          title: '2. Circle the correct quantifier in each sentence.',
          hint: 'Sanaladigan ko‘plik otlar bilan many / a few, sanalmaydigan otlar bilan much / a little, ikkalasi bilan a lot of ishlatiladi.',
          items: [
            { before: 'How', options: ['much', 'many'], after: 'water do you drink every day?', ans: 'much', example: true },
            { before: 'We do not eat', options: ['much', 'many'], after: 'fast food in our family.', ans: 'much' },
            { before: 'There are', options: ['a little', 'a few'], after: 'clean bowls in the cupboard.', ans: 'a few' },
            { before: 'How', options: ['much', 'many'], after: 'eggs do we need for the omelette?', ans: 'many' },
            { before: 'Just put', options: ['a little', 'a few'], after: 'salt on the potatoes, please.', ans: 'a little' },
            { before: 'My grandmother makes', options: ['much', 'a lot of'], after: 'delicious cakes on Sundays.', ans: 'a lot of' },
            { before: 'There are not', options: ['much', 'many'], after: 'vegetarian dishes on this menu.', ans: 'many' },
            { before: 'Can I have', options: ['a little', 'a few'], after: 'more milk in my coffee?', ans: 'a little' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘risini o‘chiring',
          category: 'Grammar · quantifiers accuracy',
          title: '3. Cross out the ONE incorrect word in each sentence.',
          hint: 'Grammatik jihatdan gapga tushmaydigan bitta so‘z ustiga bosib chizib tashlang.',
          items: [
            { before: 'I only need a', pair: ['little', 'few', 'bit of'], after: 'butter for this pan.', wrongIdx: 1, example: true },
            { before: 'How', pair: ['many', 'much', 'a lot of'], after: 'cups of tea do you have a day?', wrongIdx: 1 },
            { before: 'She bought a lot of', pair: ['peppers', 'carrots', 'rices'], after: 'at the supermarket.', wrongIdx: 2 },
            { before: 'There is not', pair: ['much', 'many', 'any'], after: 'soup left in the pot.', wrongIdx: 1 },
            { before: 'Add a few', pair: ['olives', 'slices', 'cheese'], after: 'to the top of the pizza.', wrongIdx: 2 },
            { before: 'We have got', pair: ['a lot of', 'lots of', 'many'], after: 'flour in the kitchen.', wrongIdx: 2 },
            { before: 'He does not eat', pair: ['much', 'many', 'any'], after: 'meat anymore.', wrongIdx: 1 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'How much / How many',
          category: 'Grammar · How much / How many questions',
          title: '4. Complete the questions with How much or How many.',
          hint: 'Sanalmaydigan otlar bilan How much, sanaladigan ko‘plik otlar bilan How many yozing.',
          items: [
            { before: '', example: 'How many', after: 'people are coming to dinner tonight?' },
            { before: '', ans: 'How much', after: 'sugar do you put in your baking?' },
            { before: '', ans: 'How many', after: 'saucepan lids have we got?' },
            { before: '', ans: 'How much', after: 'time does the chicken take to roast?' },
            { before: '', ans: 'How many', after: 'cloves of garlic are in this recipe?' },
            { before: '', ans: 'How much', after: 'olive oil should I pour into the frying pan?' },
            { before: '', ans: 'How many', after: 'slices of bread would you like?' }
          ]
        }
      ]
    },

    // ==================== 9.3 ====================
    {
      code: '9.3',
      title: 'Vocabulary development',
      pages: '64',
      desc: 'Vocabulary development (saying numbers: hundreds, thousands, fractions, decimals) & Unit 9 vocabulary review',
      ican: ['say large numbers, fractions and decimals accurately.', 'review food and kitchen vocabulary.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Sonlarni o‘qish',
          category: 'Vocabulary · saying numbers',
          title: '1. Match the numbers and fractions (1-6) with the way we say them (a-f).',
          hint: 'Raqam, kasr va o‘nli sonlarni inglizcha talaffuz shakli bilan juftlang.',
          left: [
            { n: 1, text: '2,500', example: true },
            { n: 2, text: '3/4' },
            { n: 3, text: '1.5' },
            { n: 4, text: '150,000' },
            { n: 5, text: '2/3' },
            { n: 6, text: '0.25' }
          ],
          right: [
            { l: 'a', text: 'one point five' },
            { l: 'b', text: 'three quarters' },
            { l: 'c', text: 'nought point two five' },
            { l: 'd', text: 'two thousand, five hundred', example: true },
            { l: 'e', text: 'two thirds' },
            { l: 'f', text: 'a hundred and fifty thousand' }
          ],
          key: { 1: 'd', 2: 'b', 3: 'a', 4: 'f', 5: 'e', 6: 'c' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Raqam va so‘zlar',
          category: 'Vocabulary · numbers, fractions and decimals',
          title: '2. Write the missing word to complete each number expression.',
          hint: 'Har bir son ifodasida yetishmayotgan inglizcha so‘zni yozing (half, quarter, point, hundred, thousand, million).',
          items: [
            { prompt: '1/2 kg of flour =', before: 'a', example: 'half', after: 'a kilo of flour' },
            { prompt: '2.8 litres =', before: 'two', ans: 'point', after: 'eight litres' },
            { prompt: '1/4 of a cup =', before: 'a', ans: 'quarter', after: 'of a cup' },
            { prompt: '600 grams =', before: 'six', ans: 'hundred', after: 'grams' },
            { prompt: '4,000 calories =', before: 'four', ans: 'thousand', after: 'calories' },
            { prompt: '3,000,000 people =', before: 'three', ans: 'million', after: 'people' },
            { prompt: '1/3 of the cake =', before: 'a', ans: 'third', after: 'of the cake' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Oshxona lug‘ati',
          category: 'Vocabulary · kitchen & food review',
          title: '3. Choose the best word to complete each kitchen sentence.',
          hint: 'Har bir gap mazmuniga mos oshxona buyumi yoki taom so‘zini tanlang.',
          items: [
            { q: 'You need a sharp ___ to chop carrots and onions.', options: ['spoon', 'knife', 'fork'], ans: 'knife' },
            { q: 'Put the pasta into a large ___ of boiling water.', options: ['saucepan', 'plate', 'oven'], ans: 'saucepan' },
            { q: 'Heat a little oil in a ___ before you cook the eggs.', options: ['bowl', 'frying pan', 'glass'], ans: 'frying pan' },
            { q: 'Bake the chocolate cake in a hot ___ for 35 minutes.', options: ['fridge', 'oven', 'kettle'], ans: 'oven' },
            { q: 'Serve the hot tomato soup in a deep ___.', options: ['bowl', 'fork', 'tray'], ans: 'bowl' },
            { q: 'Use a wooden ___ to stir the sauce slowly.', options: ['knife', 'spoon', 'cup'], ans: 'spoon' }
          ]
        }
      ]
    },

    // ==================== 9.4 ====================
    {
      code: '9.4',
      title: 'Speaking and writing',
      pages: '65',
      desc: 'Speaking (in a restaurant) & Writing (asking about and recommending food)',
      ican: ['order food and ask questions in a restaurant.', 'recommend local dishes clearly.'],
      exercises: [
        {
          type: 'word_order',
          shortTitle: 'Restoran iboralari',
          category: 'Speaking · in a restaurant',
          title: '1. Put the words in order to make polite restaurant phrases.',
          hint: 'So‘zlarni to‘g‘ri tartibda bosib, restoranda ishlatiladigan muloyim gaplar tuzing.',
          items: [
            { words: ['a', 'have', 'table', 'Could', 'two,', 'we', 'for', 'please?'], example: 'Could we have a table for two, please?' },
            { words: ['to', 'Are', 'order?', 'ready', 'you'], ans: 'Are you ready to order?' },
            { words: ['the', 'have', 'I', 'roasted', 'will', 'chicken,', 'please.'], ans: 'I will have the roasted chicken, please.' },
            { words: ['you', 'What', 'do', 'recommend?'], ans: 'What do you recommend?' },
            { words: ['in', 'What', 'the', 'soup?', 'is'], ans: 'What is in the soup?' },
            { words: ['the', 'Could', 'bill,', 'we', 'have', 'please?'], ans: 'Could we have the bill, please?' },
            { words: ['anything', 'Would', 'like', 'you', 'to', 'drink?'], ans: 'Would you like anything to drink?' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Restoranda buyurtma',
          category: 'Speaking · ordering and asking about food',
          title: '2. Complete the conversation in a restaurant with phrases from the box.',
          hint: 'Tepadagi restoran iboralarini suhbatdagi mos bo‘sh joylarga joylashtiring.',
          bank: [
            { text: 'table for two', example: true },
            'ready to order',
            'in the house salad',
            'do you recommend',
            'I will have',
            'still or sparkling',
            'anything for dessert',
            'the bill, please'
          ],
          lines: [
            { speaker: 'Customer', side: 'a', text: 'Good evening. Could we have a {{ex:table for two}}, please?' },
            { speaker: 'Waiter', side: 'b', text: 'Of course, follow me. Here are the menus. ... Are you {{1}} now?' },
            { speaker: 'Customer', side: 'a', text: 'Almost. Excuse me, what is {{2}}?' },
            { speaker: 'Waiter', side: 'b', text: 'It has grilled peppers, feta cheese, olives and fresh herbs.' },
            { speaker: 'Customer', side: 'a', text: 'That sounds lovely. And what {{3}} for the main course?' },
            { speaker: 'Waiter', side: 'b', text: 'The baked salmon with lemon rice is our most popular dish.' },
            { speaker: 'Customer', side: 'a', text: 'Great, {{4}} the house salad and the baked salmon, please.' },
            { speaker: 'Waiter', side: 'b', text: 'Certainly. Would you like water — {{5}}?' },
            { speaker: 'Customer', side: 'a', text: 'Just still water, please.' },
            { speaker: 'Waiter', side: 'b', text: 'Later: Would you like {{6}}?' },
            { speaker: 'Customer', side: 'a', text: 'No, thank you. Could we just have {{7}}?' }
          ],
          key: {
            1: 'ready to order',
            2: 'in the house salad',
            3: 'do you recommend',
            4: 'I will have',
            5: 'still or sparkling',
            6: 'anything for dessert',
            7: 'the bill, please'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Taom tavsiya qilish',
          category: 'Writing · recommending food',
          title: '3. Circle the best phrase to recommend or describe a dish.',
          hint: 'Taom haqida tavsiya berish va uni tasvirlash uchun eng mos variantni tanlang.',
          items: [
            { stem: 'You should definitely ___ the lamb plov when you visit Tashkent.', options: ['try', 'boil', 'bill'], ans: 'a', example: true },
            { stem: 'This dish is ___ rice, tender meat, carrots and sweet spices.', options: ['ordered by', 'made with', 'ready to'], ans: 'b' },
            { stem: 'It ___ really delicious with a fresh tomato and onion salad.', options: ['chops', 'cooks', 'tastes'], ans: 'c' },
            { stem: 'If you do not eat meat, I ___ the pumpkin pastries.', options: ['recommend', 'contain', 'fry'], ans: 'a' },
            { stem: 'Be careful — the red pepper sauce is quite ___.', options: ['sparkling', 'spicy', 'boiling'], ans: 'b' },
            { stem: 'The waiter brings the bread warm, straight from the ___.', options: ['menu', 'fork', 'oven'], ans: 'c' }
          ]
        }
      ]
    }
  ]
};
