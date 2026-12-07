// Oxford Navigate Elementary (A2) — Unit Test 9A: Cooking and eating (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 9,
  title: 'Cooking and eating',
  lessons: [
    {
      code: 'UT9',
      title: 'Unit Test 9: Cooking and eating',
      desc: 'Kitchen equipment, food & cooking vocabulary, numbers in words, a/an/some/any, quantifiers, restaurant language & reading comprehension (Listening excluded).',
      exercises: [
        {
          type: 'word_classify',
          category: 'Vocabulary',
          shortTitle: '3. Kitchen items',
          title: '3. Match the descriptions to the words in the box.',
          hint: 'Sort all 10 kitchen items into the matching description boxes.',
          buckets: [
            'These always need electricity to work (2 items)',
            'You use these on the cooker to boil and fry food (2 items)',
            'This bakes bread and cakes (1 item)',
            'You need these to eat soup (2 items)',
            'In Europe, most people hold this in their left hand when they eat (1 item)',
            'And they hold this in their right hand (1 item)',
            'This is flat and usually like a circle in shape, and people serve food on it (1 item)'
          ],
          words: [
            { word: 'bowl', bucket: 3 },
            { word: 'food-processor', bucket: 0 },
            { word: 'fork', bucket: 4 },
            { word: 'frying pan', bucket: 1 },
            { word: 'knife', bucket: 5 },
            { word: 'microwave', bucket: 0 },
            { word: 'oven', bucket: 2 },
            { word: 'plate', bucket: 6 },
            { word: 'saucepan', bucket: 1 },
            { word: 'spoon', bucket: 3 }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '4. Food & cooking',
          title: '4. Choose the correct word in italics.',
          hint: 'Click the correct food or cooking word in each sentence.',
          items: [
            { before: '', options: ['Mushrooms', 'Pears'], after: 'are my favourite fruit.', ans: 'Pears' },
            { before: 'At the weekends, my grandmother always', options: ['bakes', 'boils'], after: 'a cake.', ans: 'bakes' },
            { before: 'My children like to eat toast with', options: ['jam', 'noodles'], after: '.', ans: 'jam' },
            { before: 'Helena bakes her own', options: ['bread', 'beef'], after: '.', ans: 'bread' },
            { before: 'You should eat lots of vegetables like', options: ['sweetcorn', 'yogurt'], after: 'to stay healthy.', ans: 'sweetcorn' },
            { before: 'You need an oven to prepare', options: ['roast', 'mixed'], after: 'chicken.', ans: 'roast' },
            { before: 'First,', options: ['boil', 'fry'], after: 'the vegetables in a little oil.', ans: 'fry' },
            { before: 'Tamas is very healthy and he always eats', options: ['fried chicken', 'salad'], after: 'for lunch.', ans: 'salad' },
            { before: 'Indira knows how to', options: ['chop', 'boil'], after: 'rice very nicely.', ans: 'boil' },
            { before: 'You can add some', options: ['honey', 'olives'], after: 'to make it sweet.', ans: 'honey' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Numbers in words',
          title: '5. Write the numbers in words.',
          hint: 'Write out each fraction, number, percentage, decimal, temperature or date in full words.',
          items: [
            { before: '3/4 =', after: '', wide: true, ans: ['three quarters', 'three-quarters', 'three fourths'] },
            { before: '2,505 =', after: '', wide: true, ans: ['two thousand, five hundred and five', 'two thousand five hundred and five', 'two thousand five hundred five'] },
            { before: '36% =', after: '', wide: true, ans: ['thirty-six per cent', 'thirty six per cent', 'thirty-six percent', 'thirty six percent'] },
            { before: '2.1 =', after: '', wide: true, ans: ['two point one'] },
            { before: '1,600,000 =', after: '', wide: true, ans: ['one million six hundred thousand', 'one million, six hundred thousand'] },
            { before: '14°C =', after: '', wide: true, ans: ['fourteen degrees Celsius', 'fourteen degrees centigrade'] },
            { before: '26/11 =', after: '', wide: true, ans: ['the twenty-sixth of November', 'twenty-sixth of November', 'the twenty sixth of November', 'twenty sixth of November', 'November the twenty-sixth', 'November twenty-sixth'] },
            { before: '1.65 =', after: '', wide: true, ans: ['one point six five'] },
            { before: '0.4 =', after: '', wide: true, ans: ['nought point four', 'zero point four', 'oh point four', 'point four'] },
            { before: '87,563 =', after: '', wide: true, ans: ['eighty seven thousand, five hundred and sixty-three', 'eighty-seven thousand, five hundred and sixty-three', 'eighty-seven thousand five hundred and sixty-three', 'eighty seven thousand five hundred and sixty three', 'eighty-seven thousand five hundred sixty-three'] }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '6. a/an, some, any',
          title: '6. Complete the sentences with a/an, some or any.',
          hint: 'Choose a, an, some or any for each gap.',
          options: ['a', 'an', 'some', 'any'],
          items: [
            { before: "We don't have", after: 'yogurt.', ans: 'any' },
            { before: 'I bought', after: 'pasta at the supermarket.', ans: 'some' },
            { before: 'Lin eats', after: 'apple every day.', ans: 'an' },
            { before: 'Can I have', after: 'rice, please?', ans: 'some' },
            { before: "Chris doesn't have", after: 'sugar in his coffee.', ans: 'any' },
            { before: "I'd like", after: 'pear and some lemons, please.', ans: 'a' },
            { before: "Let's have", after: 'mushrooms on the pizza.', ans: 'some' },
            { before: 'Yuki always has', after: 'toast and honey for breakfast.', ans: 'some' },
            { before: 'Did you buy', after: 'olives?', ans: 'any' },
            { before: 'Can I have', after: 'cup of coffee?', ans: 'a' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '7. Quantifiers',
          title: '7. Complete the conversation with the words in the box. You need to use one word twice.',
          hint: 'Words in the box: a lot of (x2), many, much, none.  (B = Brad, K = Katrina)',
          lines: [
            { speaker: 'Brad', side: 'a', text: 'I want to make curry tonight. Do you remember we have guests coming?' },
            { speaker: 'Katrina', side: 'b', text: 'Yes, I know.' },
            { speaker: 'Brad', side: 'a', text: 'So how {{1}} rice have we got?' },
            { speaker: 'Katrina', side: 'b', text: '{{2}}. I used it all yesterday.' },
            { speaker: 'Brad', side: 'a', text: "OK. Then I'll make pasta. We've got {{3}} pasta." },
            { speaker: 'Katrina', side: 'b', text: 'Great. I love pasta. How {{4}} people are coming?' },
            { speaker: 'Brad', side: 'a', text: 'My sister and her husband, and two friends from work. And I think we should probably get some dessert.' },
            { speaker: 'Katrina', side: 'b', text: 'OK. Well, I can go shopping this morning because I have quite {{5}} time before I need to leave for work.' }
          ],
          key: {
            '1': 'much',
            '2': 'None',
            '3': 'a lot of',
            '4': 'many',
            '5': 'a lot of'
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Reading T/F',
          title: '8. Read the text. Decide if the sentences are true (T) or false (F).',
          hint: 'Read carefully and choose T or F.',
          passageTitle: 'Eating in the dark!',
          passage: [
            "There is a restaurant in London where the guests eat meals in the dark. The restaurant, called In the Dark, has no lights so people cannot see the food or each other. The waiters are blind - they cannot see. When customers want something they call the waiter's name.",
            "Customers have to follow the restaurant rules. For example, you should try to talk quietly and you can't use your phone. People choose from four menus, but they don't know what the food is. The blue menu is fish, red is meat, green is vegetarian and white is the chef's surprise!",
            'After dinner, the guests have coffee in another room with lights. The waiters tell them what food they ate and show them pictures. The idea is to make eating connected more to taste and smell and to give an unusual experience. If you are visiting London you should go. Remember that it is very popular with tourists and Londoners so you should book a table at least a week before.'
          ],
          items: [
            { q: 'The waiters can see the customers.', options: ['T', 'F'], ans: 'F' },
            { q: 'Customers choose from a fish or meat menu.', options: ['T', 'F'], ans: 'F' },
            { q: 'In the Dark is not a normal restaurant.', options: ['T', 'F'], ans: 'T' },
            { q: 'Visitors to London love this restaurant.', options: ['T', 'F'], ans: 'T' },
            { q: "In the Dark isn't busy during the week.", options: ['T', 'F'], ans: 'F' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Reading gap-fill',
          title: '9. Read the text again. Complete the sentences with one word from the text.',
          hint: 'Use exactly one word from the text for each gap.',
          passageTitle: 'Eating in the dark!',
          passage: [
            "There is a restaurant in London where the guests eat meals in the dark. The restaurant, called In the Dark, has no lights so people cannot see the food or each other. The waiters are blind - they cannot see. When customers want something they call the waiter's name.",
            "Customers have to follow the restaurant rules. For example, you should try to talk quietly and you can't use your phone. People choose from four menus, but they don't know what the food is. The blue menu is fish, red is meat, green is vegetarian and white is the chef's surprise!",
            'After dinner, the guests have coffee in another room with lights. The waiters tell them what food they ate and show them pictures. The idea is to make eating connected more to taste and smell and to give an unusual experience. If you are visiting London you should go. Remember that it is very popular with tourists and Londoners so you should book a table at least a week before.'
          ],
          items: [
            { q: "There aren't any ___ in the restaurant.", input: true, ans: 'lights' },
            { q: 'Customers choose meals from different ___.', input: true, ans: 'menus' },
            { q: 'The restaurant wants guests to speak ___.', input: true, ans: 'quietly' },
            { q: 'People who are ___ should choose the green menu.', input: true, ans: 'vegetarian' },
            { q: 'After eating, guests can see ___ of the food.', input: true, ans: 'pictures' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Functional Language',
          shortTitle: '10. In a restaurant',
          title: '10. Complete the conversation with Can I or Would you like.',
          hint: 'W = waiter, C = customer. Choose Can I or Would you like.',
          options: ['Can I', 'Would you like'],
          items: [
            { before: "W: Good evening.  C: Hello. I'd like a table for one, please.", after: 'sit by the window?', ans: 'Can I', width: 130 },
            { before: 'W: Yes, of course.', after: 'something to drink?', ans: 'Would you like', width: 130 },
            { before: "C: Yes, please. I'll have a lemonade.", after: 'see the menu?', ans: 'Can I', width: 130 },
            { before: 'W: Sure, here you are.  C: Thanks.', after: 'have the chicken soup and some bread?', ans: 'Can I', width: 130 },
            { before: 'W: Yes, certainly.', after: 'any side dishes with that?  (C: Just a mixed salad, thanks.)', ans: 'Would you like', width: 130 }
          ]
        }
      ]
    }
  ]
};
