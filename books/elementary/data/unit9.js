window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 9,
  title: 'Cooking and eating',
  subtitle: 'Food & drink, countable/uncountable nouns (a/an, some, any), in the kitchen, much/many & quantifiers, saying numbers & in a restaurant',
  lessons: [
    // ==================== 9.1 ====================
    {
      code: '9.1',
      title: 'Food and drink',
      pages: '60-61',
      desc: 'Vocabulary (food and drink) & Grammar (countable and uncountable nouns: a/an, some, any)',
      ican: [
        'talk about food and drink.',
        'use countable/uncountable nouns with some/any.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'So‘z yasash',
          category: 'Vocabulary · food and drink',
          title: '1. Put the letters in the right order to make the food and drink words.',
          hint: 'Aralash harflarni to‘g‘ri tartibga keltirib, oziq-ovqat va ichimlik nomlarini yozing.',
          items: [
            { prompt: 'ardbe', before: '', example: 'bread', after: '' },
            { prompt: 'maj', before: '', ans: 'jam', after: '' },
            { prompt: 'nhyoe', before: '', ans: 'honey', after: '' },
            { prompt: 'yguhotr', before: '', ans: ['yoghurt', 'yogurt'], after: '' },
            { prompt: 'febe', before: '', ans: 'beef', after: '' },
            { prompt: 'moroshums', before: '', ans: 'mushrooms', after: '' },
            { prompt: 'ecri', before: '', ans: 'rice', after: '' },
            { prompt: 'lmenadoe', before: '', ans: 'lemonade', after: '' },
            { prompt: 'daals', before: '', ans: 'salad', after: '' },
            { prompt: 'lioevs', before: '', ans: 'olives', after: '' },
            { prompt: 'aatsp', before: '', ans: 'pasta', after: '' },
            { prompt: 'spare', before: '', ans: 'pears', after: '' },
            { prompt: 'kiccnhe', before: '', ans: 'chicken', after: '' },
            { prompt: 'rosecentw', before: '', ans: 'sweetcorn', after: '' },
            { prompt: 'loonsed', before: '', ans: 'noodles', after: '' },
            { prompt: 'meolns', before: '', ans: 'lemons', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ta’riflar',
          category: 'Vocabulary · food and drink',
          title: '2. Match the definitions to a word from exercise 1.',
          hint: 'Har bir ta’rifga mos oziq-ovqat yoki ichimlik so‘zini qutidan tortib qo‘ying.',
          bank: [
            { text: 'olives', example: true },
            'beef', 'bread', 'chicken', 'jam', 'lemonade', 'mushrooms',
            'pasta', 'pears', 'rice', 'sweetcorn', 'yoghurt'
          ],
          items: [
            { before: 'A small fruit that is black or green. You can eat them or make oil with them to use in salads or to fry food in:', example: 'olives', after: '' },
            { before: 'A type of red meat:', ans: 'beef', after: '' },
            { before: 'A cold drink you can buy in a shop or café:', ans: 'lemonade', after: '' },
            { before: 'A yellow vegetable:', ans: 'sweetcorn', after: '' },
            { before: 'You use it to make toast:', ans: 'bread', after: '' },
            { before: 'An animal and a type of meat:', ans: 'chicken', after: '' },
            { before: 'A popular type of food from Italy:', ans: 'pasta', after: '' },
            { before: 'A type of food made from milk. It often contains fruit:', ans: 'yoghurt', after: '' },
            { before: "It's made from sugar and fruit and you eat it on bread or toast:", ans: 'jam', after: '' },
            { before: 'A type of fruit that can be green, yellow or red:', ans: 'pears', after: '' },
            { before: 'Small vegetables that are usually brown or white:', ans: 'mushrooms', after: '' },
            { before: 'A popular type of food that grows in India and China:', ans: 'rice', after: '' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Countable / Uncountable',
          category: 'Grammar · countable and uncountable nouns',
          title: '3. Are the nouns countable (C) or uncountable (U)?',
          hint: 'Sanaladigan (C) va sanalmaydigan (U) otlarni tegishli guruhlarga ajrating.',
          buckets: ['Countable (C)', 'Uncountable (U)'],
          words: [
            { word: 'yoghurt', bucket: 1, example: true },
            { word: 'a lemon', bucket: 0, example: true },
            { word: 'toast', bucket: 1 },
            { word: 'pears', bucket: 0 },
            { word: 'food', bucket: 1 },
            { word: 'honey', bucket: 1 },
            { word: 'sweetcorn', bucket: 1 },
            { word: 'pasta', bucket: 1 },
            { word: 'a vegetable', bucket: 0 },
            { word: 'olives', bucket: 0 },
            { word: 'an egg', bucket: 0 },
            { word: 'bread', bucket: 1 },
            { word: 'beef', bucket: 1 },
            { word: 'drinks', bucket: 0 },
            { word: 'mushrooms', bucket: 0 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'a / an / -',
          category: 'Grammar · countable and uncountable nouns',
          title: '4. Complete the text with a/an or (-).',
          hint: 'Birlik sanaladigan otlar oldidan a yoki an, ko‘plik va sanalmaydigan otlar oldidan (-) tanlang.',
          options: ['a', 'an', '-'],
          items: [
            { before: "On a typical working day I'm usually in a hurry and there's only time for", example: '-', after: 'coffee' },
            { before: 'and', ans: '-', after: 'yoghurt at home.' },
            { before: "I'm trying to eat more", ans: '-', after: 'fruit,' },
            { before: 'so I take', ans: 'an', after: 'apple' },
            { before: 'or', ans: 'a', after: 'pear to eat in the car.' },
            { before: "I work in a busy newspaper office and there isn't time for a long lunch. I get", ans: 'a', after: 'sandwich' },
            { before: 'and', ans: 'a', after: 'bottle of water from the staff canteen and I have them at my desk.' },
            { before: 'I try not to eat between meals, but people often bring', ans: '-', after: "cakes to work when it's their birthday," },
            { before: 'so sometimes I have', ans: 'a', after: 'cake' },
            { before: 'and', ans: 'a', after: 'cup of coffee.' },
            { before: "Dinner is my main meal of the day. That's usually something like", ans: '-', after: 'chicken' },
            { before: 'with', ans: '-', after: 'salad' },
            { before: 'or', ans: '-', after: 'vegetables.' },
            { before: "I don't eat after dinner, but I do occasionally have", ans: 'a', after: 'glass of milk before I go to bed because I think it helps me to sleep.' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'some / any suhbat',
          category: 'Grammar · some and any',
          title: '5. Complete the conversation between Elizabeth (E) and the assistant (A) with some or any.',
          hint: 'Har bir bo‘sh o‘ringa some yoki any so‘zini yozing.',
          figureImg: 'assets/p61_1.jpg',
          figureCaption: 'Page 61 · Exercise 5: At the sandwich shop',
          lines: [
            { speaker: 'E', side: 'a', text: 'Hi, two chicken sandwiches on brown bread, please.' },
            { speaker: 'A', side: 'b', text: "Sorry, we don't have {{ex:any}} chicken today." },
            { speaker: 'E', side: 'a', text: 'Do you have {{2}} beef?' },
            { speaker: 'A', side: 'b', text: "Let me check ... Yes, there's {{3}} beef. What would you like with it?" },
            { speaker: 'E', side: 'a', text: "I'd like {{4}} salad, please. But please don't put {{5}} tomatoes or onions in the sandwiches." },
            { speaker: 'A', side: 'b', text: 'Anything else?' },
            { speaker: 'E', side: 'a', text: 'Yes, can I have {{6}} mushroom soup?' },
            { speaker: 'A', side: 'b', text: 'Of course. And would you like {{7}} drinks?' },
            { speaker: 'E', side: 'a', text: 'Two bottles of Coke, please.' },
            { speaker: 'A', side: 'b', text: "I'm sorry, we haven't got {{8}} cola – just water or lemonade." },
            { speaker: 'E', side: 'a', text: 'Two bottles of lemonade then.' }
          ],
          key: {
            2: 'any',
            3: 'some',
            4: 'some',
            5: 'any',
            6: 'some',
            7: 'any',
            8: 'any'
          }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Gap tuzish',
          category: 'Grammar · a/an, some, any',
          title: "6. Put the words in the right order to make sentences. Each sentence has one extra word that you don't need.",
          hint: 'Bitta ortiqcha so‘zni chiqarib tashlab, qolgan so‘zlardan to‘g‘ri gap tuzing.',
          items: [
            { prompt: "like / I'd / please / some / sandwich, / a .", example: "I'd like a sandwich, please.", full: true },
            { prompt: 'some / there / Are / noodles / any ?', ans: 'Are there any noodles?', full: true },
            { prompt: "an / don't / eggs / We / any / have .", ans: ["We don't have any eggs.", 'We do not have any eggs.'], full: true },
            { prompt: 'bottles of water / some / They / a / need .', ans: 'They need some bottles of water.', full: true },
            { prompt: 'yesterday / Mark / any / made / cakes / some .', ans: ['Mark made some cakes yesterday.', 'Yesterday Mark made some cakes.'], full: true },
            { prompt: 'there / Is / pasta / a / any ?', ans: 'Is there any pasta?', full: true },
            { prompt: "didn't / I / some / this morning / have / breakfast / any .", ans: ["I didn't have any breakfast this morning.", 'I did not have any breakfast this morning.'], full: true }
          ]
        }
      ]
    },

    // ==================== 9.2 ====================
    {
      code: '9.2',
      title: 'In the kitchen',
      pages: '62-63',
      desc: 'Grammar (much/many and quantifiers) & Vocabulary (in the kitchen)',
      ican: [
        'talk about cooking.',
        'talk about quantifiers.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'How much / many',
          category: 'Grammar · much/many and quantifiers',
          title: '1. Make present simple questions with how much / how many.',
          hint: 'Berilgan so‘zlardan How much yoki How many bilan Present Simple savollari tuzing.',
          items: [
            { prompt: 'time / you / spend cooking', example: 'How much time do you spend cooking?', full: true },
            { prompt: 'fruit / you / eat', ans: 'How much fruit do you eat?', full: true },
            { prompt: 'eggs / you / buy each week', ans: 'How many eggs do you buy each week?', full: true },
            { prompt: 'fruit juice / you / drink', ans: 'How much fruit juice do you drink?', full: true },
            { prompt: 'times a week / you / have takeaway food', ans: 'How many times a week do you have takeaway food?', full: true },
            { prompt: 'calories / be / there in a pizza', ans: 'How many calories are there in a pizza?', full: true },
            { prompt: 'salt / you / put on your food', ans: 'How much salt do you put on your food?', full: true },
            { prompt: 'milk / be / there in the fridge', ans: 'How much milk is there in the fridge?', full: true }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Miqdor tartibi',
          category: 'Grammar · quantifiers',
          title: '2. Order the amounts from small (1) to big (5).',
          hint: 'Miqdor bildiruvchi so‘zlarni eng kichikdan eng kattagacha tartiblang.',
          bank: [
            { text: 'none', example: true },
            'a lot of', 'not much / not many', 'quite a lot of', 'some'
          ],
          items: [
            { before: '1 (smallest):', example: 'none', after: '' },
            { before: '2:', ans: 'not much / not many', after: '' },
            { before: '3:', ans: 'some', after: '' },
            { before: '4:', ans: 'quite a lot of', after: '' },
            { before: '5 (biggest):', ans: 'a lot of', after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Qisqa javoblar',
          category: 'Grammar · quantifiers',
          title: '3. Choose the correct answer to each question.',
          hint: 'Har bir savolga grammatik jihatdan mos keladigan miqdor ifodasini tanlang.',
          items: [
            { before: 'A: How much fruit do you buy each week?  B: Oh, we buy', options: ['a lot', 'a lot of'], after: 'fruit every week.', ans: 'a lot of', example: true },
            { before: 'A: How many eggs are there in the cupboard?  B:', options: ['None', 'Not much'], after: '– I forgot to buy them.', ans: 'None' },
            { before: 'A: How many potatoes do we need for the soup?  B:', options: ['Not many', 'Not a lot of'], after: '– just three or four.', ans: 'Not many' },
            { before: 'A: How much money do you spend in the supermarket?  B: We spend quite', options: ['a lot', 'much'], after: '– food is very expensive.', ans: 'a lot' },
            { before: 'A: How many recipe books do you have?  B:', options: ['Some', 'A lot of'], after: ", but not many – I don't like cooking.", ans: 'Some' },
            { before: 'A: How much salt did you put in this soup?  B:', options: ['Not many', 'Not much'], after: '.', ans: 'Not much' },
            { before: 'I never use', options: ['a lot', 'a lot of'], after: 'salt.', ans: 'a lot of' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Sog‘lom ovqat maqolasi',
          category: 'Grammar · much/many and quantifiers',
          title: '4. Choose the correct word or phrase to complete the article.',
          hint: 'British Heart Foundation maqolasidagi har bir bo‘sh o‘rin uchun to‘g‘ri variantni aylana ichiga oling.',
          items: [
            { before: 'How', options: ['many', 'much'], after: 'money does it cost to stay healthy?', ans: 'much', example: true },
            { before: 'Food prices today mean that', options: ['some', 'much'], after: 'people in the UK are finding it difficult to buy food.', ans: 'some' },
            { before: 'The British Heart Foundation (BHF) wants people in the UK to be healthy. They asked 2,444 people about the food they bought, and they found that', options: ['quite a lot of them', 'none'], after: "(42%) didn't have the money they needed to eat healthily.", ans: 'quite a lot of them' },
            { before: 'Doctors say that people need to eat', options: ['not many', 'a lot of'], after: 'fruit and vegetables every day to stay healthy.', ans: 'a lot of' },
            { before: 'The BHF spoke to adults who earn under £10,000 to find out', options: ['how many', 'how much'], after: 'of them eat fruit and vegetables regularly.', ans: 'how many' },
            { before: 'The answer is', options: ['a lot of them', 'not many'], after: ', because fresh fruit and vegetables are expensive.', ans: 'not many' },
            { before: 'Good food is important for good health and the BHF has', options: ['some', 'not many'], after: 'ideas for people', ans: 'some' },
            { before: "who don't have", options: ['much', 'some'], after: "money to spend on food, or for people who just want to eat well and save money. There's a meal plan to show how two people can eat healthily for under £50 a week.", ans: 'much' },
            { before: "You don't have to be a great cook – there are", options: ['lot of', 'a lot of'], after: 'simple recipes on the website to try.', ans: 'a lot of' },
            { before: '', options: ['A lot of', 'None'], after: 'of the recipes use expensive ingredients', ans: 'None' },
            { before: "and they don't take", options: ['much', 'many'], after: 'time to make.', ans: 'much' },
            { before: 'You can visit the BHF website and see people trying', options: ['some', 'none'], after: 'of the recipes in their own homes.', ans: 'some' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Oshxona rasmi',
          category: 'Vocabulary · in the kitchen',
          title: "5. Match items (a-h) in the illustration to words 1-11. Choose X for the three things which aren't in the illustration.",
          hint: 'Oshxona rasmiga qarab a-h harflaridan mosini tanlang. Rasmda yo‘q 3 ta buyum uchun X ni tanlang.',
          figureImg: 'assets/p63_1.jpg',
          figureCaption: 'Page 63 · Exercise 5: Kitchen illustration (a-h)',
          options: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'X'],
          items: [
            { before: 'a bowl =', example: 'c', after: '' },
            { before: 'a food-processor =', ans: 'e', after: '' },
            { before: 'a fork =', ans: 'X', after: '' },
            { before: 'a frying pan =', ans: 'X', after: '' },
            { before: 'a kettle =', ans: 'd', after: '' },
            { before: 'a knife =', ans: 'b', after: '' },
            { before: 'a microwave =', ans: 'h', after: '' },
            { before: 'an oven =', ans: 'g', after: '' },
            { before: 'a plate =', ans: 'X', after: '' },
            { before: 'a saucepan =', ans: 'f', after: '' },
            { before: 'a spoon =', ans: 'a', after: '' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Oshxona anjomlari',
          category: 'Vocabulary · in the kitchen',
          title: '6. Circle the correct word: a, b or c.',
          hint: 'Har bir gap mazmuniga mos keladigan oshxona buyumini tanlang.',
          items: [
            { stem: 'Chop the vegetables with a sharp ___.', options: ['oven', 'knife', 'bowl'], ans: 'b', example: true },
            { stem: "Here's a ___ to eat your soup.", options: ['spoon', 'fork', 'kettle'], ans: 'a' },
            { stem: 'Put the food on the ___ and take them to the table.', options: ['saucepans', 'kettles', 'plates'], ans: 'c' },
            { stem: 'Boil some water in the ___.', options: ['kettle', 'frying pan', 'food-processor'], ans: 'a' },
            { stem: 'Where are the ___ for the soup?', options: ['plates', 'forks', 'bowls'], ans: 'c' },
            { stem: 'Food cooks very quickly in a ___.', options: ['kettle', 'microwave', 'spoon'], ans: 'b' },
            { stem: 'Put the vegetables in the ___ and mix them.', options: ['food-processor', 'microwave', 'oven'], ans: 'a' },
            { stem: 'You eat with a knife and ___.', options: ['bowl', 'fork', 'plate'], ans: 'b' },
            { stem: 'Fry the eggs in that frying ___.', options: ['oven', 'bowl', 'pan'], ans: 'c' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri ibora',
          category: 'Vocabulary · cooking verbs',
          title: '7. Cross out the incorrect phrase in each group.',
          hint: 'Ma’no jihatidan noto‘g‘ri bo‘lgan bitta ibora ustiga bosib o‘chirib tashlang.',
          figureImg: 'assets/p63_2.jpg',
          figureCaption: 'Page 63 · Exercise 7: Roast chicken',
          items: [
            { before: '', pair: ['roast potatoes', 'roast chicken', 'roast jam'], after: '', wrongIdx: 2, example: true },
            { before: '', pair: ['chop carrots', 'chop rice', 'chop onions'], after: '', wrongIdx: 1 },
            { before: '', pair: ['fry lemonade', 'fry mushrooms', 'fry eggs'], after: '', wrongIdx: 0 },
            { before: '', pair: ['bake pies', 'bake yoghurt', 'bake cakes'], after: '', wrongIdx: 1 },
            { before: '', pair: ['mix food in a bowl', 'mix food in a food-processor', 'mix food in a fork'], after: '', wrongIdx: 2 },
            { before: '', pair: ['boil water', 'boil butter', 'boil milk'], after: '', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 9.3 ====================
    {
      code: '9.3',
      title: 'Vocabulary development',
      pages: '64',
      desc: 'Vocabulary development (say numbers) & Unit 9 vocabulary review',
      ican: [
        'say numbers, fractions, percentages, dates and temperatures.',
        'review food, kitchen equipment and cooking verbs.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Son va sanalar',
          category: 'Vocabulary · say numbers',
          title: '1a. Write the numbers and dates next to the words.',
          hint: 'So‘z bilan yozilgan sonlar va sanalarni raqam/belgi shaklida yozing (masalan: 5,000,000, 3/4, 18%).',
          items: [
            { prompt: 'five million', before: '', example: '5,000,000', after: '' },
            { prompt: 'three quarters', before: '', ans: ['3/4', '¾'], after: '' },
            { prompt: 'the fourteenth of July', before: '', ans: ['14th July', '14 July'], after: '' },
            { prompt: 'nineteen sixty-seven', before: '', ans: '1967', after: '' },
            { prompt: 'three point nine', before: '', ans: '3.9', after: '' },
            { prompt: 'eighteen per cent', before: '', ans: '18%', after: '' },
            { prompt: 'seventy-three degrees Celsius', before: '', ans: ['73°C', '73C', '73 C'], after: '' }
          ]
        },
        {
          type: 'reading_qa',
          shortTitle: 'Braziliya faktlari',
          category: 'Vocabulary · say numbers',
          title: '2a. Look at the facts and figures about Brazil. Write how we say the numbers and dates in bold.',
          hint: 'Matndagi (a-l) raqam va sanalarning inglizcha o‘qilishini so‘zlar bilan yozing.',
          passageTitle: 'Facts and figures about Brazil',
          passage: [
            "Brazil is the world's (a) 5th largest country. It covers nearly a (b) 1/2 of South America, and the coast of Brazil is (c) 7,491 km long! More than (d) 200,000,000 people live in Brazil and (e) 87% of them live in towns and cities. The capital city is Brasília, which is home to around (f) 2,700,000 people. Brazil's main language is Portuguese, but Brazil became an independent country in (g) 1822. People celebrate Independence Day on (h) 6th September, which is a national holiday.",
            "Brazil is a popular place for foreign tourists. According to the World Tourism Organization, the number of visitors in (i) 2012 was around (j) 5.7 million. Many people go to Rio de Janeiro on the east coast. One of Rio's most famous sights is the statue, Cristo Redentor, which is (k) 30 m high, at the top of the Corcovado mountain. You can walk to the statue, but be careful in summer when Rio's average temperature is between 25°C and (l) 30°C!"
          ],
          items: [
            { q: 'a) 5th', input: true, ans: ['fifth', 'a fifth'], example: true },
            { q: 'b) 1/2', input: true, ans: ['half', 'a half'] },
            { q: 'c) 7,491 km', input: true, ans: ['seven thousand, four hundred and ninety-one kilometres', 'seven thousand four hundred and ninety-one kilometres', 'seven thousand, four hundred and ninety-one kilometers', 'seven thousand four hundred and ninety-one kilometers'] },
            { q: 'd) 200,000,000', input: true, ans: 'two hundred million' },
            { q: 'e) 87%', input: true, ans: ['eighty-seven per cent', 'eighty-seven percent', 'eighty seven per cent'] },
            { q: 'f) 2,700,000', input: true, ans: ['two million, seven hundred thousand', 'two million seven hundred thousand'] },
            { q: 'g) 1822', input: true, ans: ['eighteen twenty-two', 'eighteen twenty two'] },
            { q: 'h) 6th September', input: true, ans: ['the sixth of September', 'sixth of September'] },
            { q: 'i) 2012', input: true, ans: ['twenty twelve', 'two thousand and twelve'] },
            { q: 'j) 5.7 million', input: true, ans: 'five point seven million' },
            { q: 'k) 30 m', input: true, ans: ['thirty metres', 'thirty meters'] },
            { q: 'l) 30°C', input: true, ans: 'thirty degrees Celsius' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yetishmayotgan harf',
          category: 'Vocabulary review · food and drink',
          title: '3. Complete the food words by adding the missing letter.',
          hint: 'Har bir oziq-ovqat so‘zida tushib qolgan bitta harfni yozing.',
          items: [
            { before: '', example: 'b', after: 'eef' },
            { before: 'b', ans: 'r', after: 'ead', width: 54 },
            { before: 'ch', ans: 'i', after: 'cken', width: 54 },
            { before: 'hon', ans: 'e', after: 'y', width: 54 },
            { before: 'ja', ans: 'm', after: '', width: 54 },
            { before: 'bottle of lemona', ans: 'd', after: 'e', width: 54 },
            { before: '', ans: 'l', after: 'emons', width: 54 },
            { before: 'm', ans: 'u', after: 'shrooms', width: 54 },
            { before: 'noodl', ans: 'e', after: 's', width: 54 },
            { before: 'oli', ans: 'v', after: 'es', width: 54 },
            { before: 'pas', ans: 't', after: 'a', width: 54 },
            { before: 'p', ans: 'e', after: 'ars', width: 54 },
            { before: 'ric', ans: 'e', after: '', width: 54 },
            { before: 'sal', ans: 'a', after: 'd', width: 54 },
            { before: 'swe', ans: 'e', after: 'tcorn', width: 54 },
            { before: 'yoghur', ans: 't', after: '', width: 54 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Oshxona va fe’llar',
          category: 'Vocabulary review · in the kitchen',
          title: '4. Write the words in the correct column.',
          hint: 'So‘zlarni oshxona jihozlari va pishirish fe’llari guruhlariga ajrating.',
          buckets: ['Kitchen equipment and utensils', 'Cooking verbs'],
          words: [
            { word: 'bowls', bucket: 0, example: true },
            { word: 'bake', bucket: 1 },
            { word: 'boil', bucket: 1 },
            { word: 'chop', bucket: 1 },
            { word: 'food-processor', bucket: 0 },
            { word: 'fork', bucket: 0 },
            { word: 'fry', bucket: 1 },
            { word: 'frying pan', bucket: 0 },
            { word: 'kettle', bucket: 0 },
            { word: 'knife', bucket: 0 },
            { word: 'microwave', bucket: 0 },
            { word: 'mix', bucket: 1 },
            { word: 'oven', bucket: 0 },
            { word: 'plates', bucket: 0 },
            { word: 'roast', bucket: 1 },
            { word: 'saucepan', bucket: 0 },
            { word: 'spoon', bucket: 0 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Son turlari',
          category: 'Vocabulary review · numbers',
          title: '5. Put the numbers with the correct heading.',
          hint: 'Har bir son ifodasini tegishli toifaga (sana, o‘nli kasr, oddiy kasr, balandlik/uzunlik, katta son, foiz, harorat) joylashtiring.',
          buckets: ['1 date', '2 decimal', '3 fraction', '4 height and length', '5 large numbers', '6 percentage', '7 temperature'],
          words: [
            { word: 'the twelfth of May', bucket: 0, example: true },
            { word: 'billion', bucket: 4 },
            { word: 'a fifth', bucket: 2 },
            { word: 'forty metres', bucket: 3 },
            { word: 'a half', bucket: 2 },
            { word: 'million', bucket: 4 },
            { word: 'minus ten degrees Celsius', bucket: 6 },
            { word: 'nine point seven', bucket: 1 },
            { word: 'nought/zero degrees', bucket: 6 },
            { word: 'a quarter', bucket: 2 },
            { word: 'six centimetres', bucket: 3 },
            { word: 'a third', bucket: 2 },
            { word: 'thirty-two per cent', bucket: 5 },
            { word: 'thousand', bucket: 4 }
          ]
        }
      ]
    },

    // ==================== 9.4 ====================
    {
      code: '9.4',
      title: 'Speaking and writing',
      pages: '65',
      desc: 'Speaking (in a restaurant) & Writing (asking about and recommending a place to eat)',
      ican: [
        'ask about and recommend a place to eat.',
        'order food in a restaurant.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Restoran savollari',
          category: 'Speaking · in a restaurant',
          title: '2a. Complete the questions from the restaurant with Would you like, Could I, Can I or Can we.',
          hint: 'Ofitsiant takliflari uchun Would you like, mijoz buyurtmasi uchun Could I / Can I / Can we iboralarini yozing.',
          items: [
            { before: '', example: 'Would you like', after: 'to order lunch now?' },
            { before: '', ans: 'Would you like', after: 'a starter?', wide: true },
            { before: '', ans: ['Could I', 'Can I'], after: 'have the soup of the day, please?', wide: true },
            { before: '', ans: ['Could I', 'Can I'], after: 'have a mixed salad, please?', wide: true },
            { before: '', ans: ['Could I', 'Can I'], after: 'have the pasta with mushroom sauce?', wide: true },
            { before: '', ans: 'Would you like', after: 'any side dishes with that?', wide: true },
            { before: '', ans: ['Can I', 'Could I'], after: 'have some rice and some steamed vegetables?', wide: true },
            { before: '', ans: ['And would you like', 'Would you like'], after: 'something to drink?', wide: true },
            { before: '', ans: ['Can we', 'Could we', 'Can I', 'Could I'], after: 'have a bottle of water, please?', wide: true }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Tavsiya so‘rash',
          category: 'Writing · asking about and recommending a place to eat',
          title: '3a. Choose the correct options in Harriet’s email to Julia.',
          hint: 'Xat mazmuniga mos to‘g‘ri so‘z yoki iborani aylana ichiga oling.',
          items: [
            { before: "Hi Julia, How are you? Everything's good with me. I'm going to Bath on Sunday with James. I know you lived there and I", options: ['hope', 'want'], after: 'you can help me with something.', ans: 'hope', example: true },
            { before: "It's James's birthday and", options: ["I'm looking", 'I look'], after: 'for a nice restaurant to have lunch.', ans: "I'm looking" },
            { before: "What's your", options: ['favourite', 'best'], after: 'restaurant?', ans: 'favourite' },
            { before: 'James loves Indian food. Do you know', options: ['anywhere', 'anyone'], after: 'with good Indian food?', ans: 'anywhere' },
            { before: 'Also, where is', options: ['a good place', 'anywhere'], after: 'to eat with a nice view?', ans: 'a good place' },
            { before: 'Are the restaurants in Bath busy on Sundays? Do I', options: ['need', 'should'], after: 'to book a table? Thanks for your help! Harriet', ans: 'need' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Javob xati tartibi',
          category: 'Writing · recommending a place to eat',
          title: "3b. Put Julia's answers (a-g) in the right order (1-7) to answer Harriet's questions.",
          hint: 'Juliadan kelgan javob xati jumlalarini 1 dan 7 gacha mantiqiy tartibda bog‘lang.',
          left: [
            { n: 1, text: '1st sentence (Greeting)', example: true },
            { n: 2, text: '2nd sentence (Favourite restaurant)' },
            { n: 3, text: '3rd sentence (Indian restaurant)' },
            { n: 4, text: '4th sentence (Nice view)' },
            { n: 5, text: '5th sentence (Recommendation)' },
            { n: 6, text: '6th sentence (Booking a table)' },
            { n: 7, text: '7th sentence (Closing)' }
          ],
          right: [
            { l: 'a', text: "It's an upstairs room in a beautiful old building with a nice view." },
            { l: 'b', text: 'OK, have a brilliant time and let me know how it goes!' },
            { l: 'c', text: "Great to hear from you and I'm glad to hear you're well.", example: true },
            { l: 'd', text: 'The waiters are really friendly, too, so I think you should go there.' },
            { l: 'e', text: "My favourite place is the Hole in the Wall because the food is amazing, but it's quite expensive." },
            { l: 'f', text: "There's a wonderful Indian restaurant called the Eastern Eye." },
            { l: 'g', text: "It's popular, but you don't usually need to book because it has a lot of tables." }
          ],
          key: { 1: 'c', 2: 'e', 3: 'f', 4: 'a', 5: 'd', 6: 'g', 7: 'b' }
        }
      ]
    }
  ]
};
