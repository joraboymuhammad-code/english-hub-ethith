window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 5,
  title: 'Clothes and shopping',
  subtitle: 'Shopping trends, can/could, clothes & accessories, present continuous, adjectives & adverbs, shopping dialogues & product reviews',
  lessons: [
    // ==================== 5.1 ====================
    {
      code: '5.1',
      title: 'Shopping trends',
      pages: '32-33',
      desc: 'Vocabulary (shopping) & Grammar (can / can\'t / could / couldn\'t)',
      ican: ['talk about shopping habits and trends.', 'use can, can\'t, could and couldn\'t for ability and possibility.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Xarid so‘zlari',
          category: 'Vocabulary · shopping',
          title: '1. Complete the sentences with the shopping words in the box.',
          hint: 'Tepadagi xarid so‘zlarini gap ma’nosiga mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'bargain', example: true }, 'cash', 'credit card', 'customer',
            'delivery', 'discount', 'receipt', 'shopping centre'
          ],
          items: [
            { before: 'This leather jacket was half price — what a great', example: 'bargain', after: '!' },
            { before: 'Students get a 15%', ans: 'discount', after: 'at this bookshop on Mondays.' },
            { before: 'Keep your', ans: 'receipt', after: 'in case you want to return the shoes later.' },
            { before: 'I never carry much', ans: 'cash', after: 'in my wallet because I usually pay electronically.' },
            { before: 'Can I pay by', ans: 'credit card', after: 'or do you only accept notes and coins?' },
            { before: 'The', ans: 'delivery', after: 'from that online store is free when you spend over £40.' },
            { before: 'A polite', ans: 'customer', after: 'waited patiently while the assistant checked the stock.' },
            { before: 'There are over eighty shops and ten cafes inside the new', ans: 'shopping centre', after: '.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Can / Could',
          category: 'Grammar · can / can\'t / could / couldn\'t',
          title: '2. Circle the correct modal verb to compare shopping in the past and today.',
          hint: 'Hozirgi imkoniyat uchun can/can\'t, o‘tgan zamon uchun could/couldn\'t tanlang.',
          items: [
            { before: 'Fifty years ago, people', options: ["can't", "couldn't"], after: 'buy clothes online.', ans: "couldn't", example: true },
            { before: 'Today, shoppers', options: ['can', 'could'], after: 'compare prices on their phones in seconds.', ans: 'can' },
            { before: 'In 1970, my grandmother', options: ['can', 'could'], after: 'walk to five different bakeries in her village.', ans: 'could' },
            { before: 'I am sorry, we', options: ["can't", "couldn't"], after: 'give you a refund without a receipt today.', ans: "can't" },
            { before: 'Last Saturday, the market was so crowded that we', options: ["can't", "couldn't"], after: 'find a parking space.', ans: "couldn't" },
            { before: 'Before supermarkets opened,', options: ['can', 'could'], after: 'people buy fresh milk every morning?', ans: 'could' },
            { before: 'With next-day shipping, you', options: ['can', 'could'], after: 'order a gift tonight and receive it tomorrow.', ans: 'can' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'So‘z tartibi',
          category: 'Grammar · can / could word order',
          title: '3. Put the words in the correct order to make sentences and questions.',
          hint: 'Savol gaplarda Can yoki Could egadan OLDIN keladi.',
          items: [
            { words: ['online', 'buy', 'You', 'almost', 'anything', 'can.'], example: 'You can buy almost anything online.' },
            { words: ["couldn't", 'in', '1980', 'People', 'shop', 'online.'], ans: "People couldn't shop online in 1980." },
            { words: ['I', 'pay', 'card', 'by', 'here', 'Can?'], ans: 'Can I pay by card here?' },
            { words: ['the', 'find', 'couldn\'t', 'We', 'shop', 'shoe.'], ans: "We couldn't find the shoe shop." },
            { words: ['you', 'cheap', 'buy', 'Where', 'books', 'can?'], ans: 'Where can you buy cheap books?' },
            { words: ['speak', 'Could', 'assistant', 'the', 'English?'], ans: 'Could the assistant speak English?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Bo‘sh joylar',
          category: 'Grammar · can / can\'t / could / couldn\'t',
          title: '4. Complete the sentences with can, can\'t, could or couldn\'t.',
          hint: 'Gapning zamoniga (now / last year / yesterday) va ma’nosiga qarab can, can\'t, could yoki couldn\'t yozing.',
          items: [
            { before: 'I forgot my wallet yesterday, so I', example: "couldn't", after: 'buy the trainers.' },
            { before: 'Excuse me,', ans: 'can', after: 'you tell me where the sports department is?' },
            { before: 'When I was a child, I', ans: 'could', after: 'buy a big bag of sweets for fifty pence.' },
            { before: 'This website is broken today — I', ans: ["can't", 'cannot'], after: 'add anything to my basket.' },
            { before: 'The music in that clothes shop was too loud; we', ans: ["couldn't", 'could not'], after: 'hear each other speak.' },
            { before: 'You', ans: 'can', after: 'return unwanted items within thirty days.' },
            { before: 'My dad', ans: 'could', after: 'sew his own buttons when he was a student.' }
          ]
        }
      ]
    },

    // ==================== 5.2 ====================
    {
      code: '5.2',
      title: 'What are you wearing?',
      pages: '34-35',
      desc: 'Vocabulary (clothes & accessories) & Grammar (present continuous vs present simple)',
      ican: ['describe clothes and accessories.', 'use the present continuous to describe what is happening now.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Kiyim turlari',
          category: 'Vocabulary · clothes and accessories',
          title: '1. Sort the items into Clothes, Footwear and Accessories.',
          hint: 'Har bir so‘zni Kiyimlar (Clothes), Poyabzal (Footwear) yoki Aksessuarlar (Accessories) guruhiga ajrating.',
          buckets: ['Clothes', 'Footwear', 'Accessories'],
          words: [
            { word: 'jumper', bucket: 0, example: true },
            { word: 'coat', bucket: 0 },
            { word: 'skirt', bucket: 0 },
            { word: 'trousers', bucket: 0 },
            { word: 'trainers', bucket: 1 },
            { word: 'boots', bucket: 1 },
            { word: 'sandals', bucket: 1 },
            { word: 'sunglasses', bucket: 2 },
            { word: 'scarf', bucket: 2 },
            { word: 'belt', bucket: 2 },
            { word: 'gloves', bucket: 2 },
            { word: 'jacket', bucket: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Present continuous',
          category: 'Grammar · present continuous forms',
          title: '2. Complete the sentences with the present continuous form of the verb in (brackets).',
          hint: 'am / is / are + fe’l-ing shaklidan foydalaning. Imlo qoidalariga (sitting, shopping, having) e’tibor bering.',
          items: [
            { before: 'Look! Anna', example: 'is wearing', after: '(wear) her new red coat today.' },
            { before: 'I', ans: ['am looking', "'m looking"], after: '(look) for a warm winter hat at the moment.' },
            { before: 'They', ans: ['are shopping', "'re shopping"], after: '(shop) in the town centre right now.' },
            { before: 'Why', ans: 'are you carrying', after: '(you / carry) an umbrella? It is sunny!' },
            { before: 'Tom', ans: ["isn't wearing", 'is not wearing', "'s not wearing"], after: '(not wear) a tie because it is Friday.' },
            { before: 'We', ans: ['are sitting', "'re sitting"], after: '(sit) outside the cafe watching the fashion parade.' },
            { before: 'She', ans: ['is trying', "'s trying"], after: '(try) on a pair of blue jeans in the changing room.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Simple / Continuous',
          category: 'Grammar · present simple vs present continuous',
          title: '3. Choose the correct verb form for each sentence.',
          hint: 'Odatiy ishlar uchun Present Simple (usually, every day), ayni damda bo‘layotgan ishlar uchun Present Continuous (today, now) tanlang.',
          items: [
            { stem: 'Daniel usually ___ a suit to the office.', options: ['wears', 'is wearing'], ans: 'a', example: true },
            { stem: 'Today he ___ from home, so he has a T-shirt on.', options: ['works', 'is working'], ans: 'b' },
            { stem: 'Listen! Someone ___ at the shop door.', options: ['knocks', 'is knocking'], ans: 'b' },
            { stem: 'I ___ expensive designer clothes very often.', options: ["don't buy", "am not buying"], ans: 'a' },
            { stem: 'Why ___ sunglasses inside the train station?', options: ['do you wear', 'are you wearing'], ans: 'b' },
            { stem: 'My sister ___ a lot of jewellery on weekends.', options: ['wears', 'is wearing'], ans: 'a' },
            { stem: 'Be quiet, please — I ___ to the shop manager on the phone.', options: ['talk', 'am talking'], ans: 'b' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Moda kechasi',
          category: 'Grammar · present continuous in context',
          title: '4. Complete the phone call with the present continuous form of the verbs in (brackets).',
          hint: 'Suhbatdagi bo‘sh joylarga fe’llarning Present Continuous (am/is/are + -ing) shaklini yozing.',
          lines: [
            { speaker: 'Maya', side: 'a', text: "Hi Liam! Where are you? I {{ex:am waiting}} (wait) outside the gallery." },
            { speaker: 'Liam', side: 'b', text: "I'm inside! I {{1}} (stand) near the big window." },
            { speaker: 'Maya', side: 'a', text: "There are so many people! What {{2}} (you / wear)?" },
            { speaker: 'Liam', side: 'b', text: "I {{3}} (wear) a dark green jumper and grey trousers." },
            { speaker: 'Maya', side: 'a', text: "Oh, I see you! Who {{4}} (talk) to you right now?" },
            { speaker: 'Liam', side: 'b', text: "That's my cousin Clara. She {{5}} (take) photos of the clothes display." },
            { speaker: 'Maya', side: 'a', text: "Great, I {{6}} (walk) over to you now!" }
          ],
          key: {
            '1': ['am standing', "'m standing"],
            '2': 'are you wearing',
            '3': ['am wearing', "'m wearing"],
            '4': ['is talking', "'s talking"],
            '5': ['is taking', "'s taking"],
            '6': ['am walking', "'m walking"]
          }
        }
      ]
    },

    // ==================== 5.3 ====================
    {
      code: '5.3',
      title: 'Vocabulary development',
      pages: '36',
      desc: 'Vocabulary development (adjectives and adverbs)',
      ican: ['form regular and irregular adverbs from adjectives.', 'use adjectives and adverbs accurately in sentences.'],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Ravish yasash',
          category: 'Vocabulary · forming adverbs',
          title: '1. Write the adverb form of the adjective in (brackets).',
          hint: 'Ko‘p sifatlar -ly qo‘shib ravishga aylanadi (quick -> quickly), lekin good -> well, fast -> fast, hard -> hard mustasnodir.',
          items: [
            { before: 'Please read the washing instructions', example: 'carefully', after: '(careful).' },
            { before: 'This online store delivers parcels very', ans: 'quickly', after: '(quick).' },
            { before: 'She speaks English really', ans: 'well', after: '(good).' },
            { before: 'You can find cheap vintage coats', ans: 'easily', after: '(easy) at that market.' },
            { before: 'The sales assistant answered our questions', ans: 'politely', after: '(polite).' },
            { before: 'The customer shouted', ans: 'angrily', after: '(angry) when the machine broke.' },
            { before: 'Fashion trends change very', ans: 'fast', after: '(fast) these days.' },
            { before: 'He works', ans: 'hard', after: '(hard) to design his own clothing brand.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Sifat yoki Ravish',
          category: 'Vocabulary · adjectives vs adverbs',
          title: '2. Circle the correct word (adjective or adverb) in each sentence.',
          hint: 'Sifat otlarni (careful shopper), ravish esa fe’llarni (shop carefully) tasvirlaydi.',
          items: [
            { before: 'Nadia is a very', options: ['careful', 'carefully'], after: 'shopper.', ans: 'careful', example: true },
            { before: 'Always check the price tag', options: ['careful', 'carefully'], after: 'before you pay.', ans: 'carefully' },
            { before: 'The tailor made the suit very', options: ['good', 'well'], after: '.', ans: 'well' },
            { before: 'This wool scarf feels really', options: ['soft', 'softly'], after: 'and warm.', ans: 'soft' },
            { before: 'Please speak', options: ['quiet', 'quietly'], after: 'in the fitting area.', ans: 'quietly' },
            { before: 'That was an', options: ['easy', 'easily'], after: 'decision — the blue dress fits best.', ans: 'easy' },
            { before: 'He walked', options: ['slow', 'slowly'], after: 'past the shop windows.', ans: 'slowly' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni o‘chiring',
          category: 'Vocabulary · adjectives and adverbs',
          title: '3. Tap the INCORRECT word in each sentence to cross it out.',
          hint: 'Har bir gapdagi noto‘g‘ri sifat yoki ravish shaklini bosib ustidan chizing.',
          items: [
            { before: 'He drives too', pair: ['fast', 'fastly'], after: 'in the city centre.', wrongIdx: 1, example: true },
            { before: 'My brother plays the guitar very', pair: ['good', 'well'], after: '.', wrongIdx: 0 },
            { before: 'The jacket was surprisingly', pair: ['cheap', 'cheaply'], after: 'in the winter sale.', wrongIdx: 1 },
            { before: 'She smiled', pair: ['happy', 'happily'], after: 'when she found her size.', wrongIdx: 0 },
            { before: 'They worked', pair: ['hard', 'hardly'], after: 'all week to open the boutique.', wrongIdx: 1 },
            { before: 'The bus arrived', pair: ['late', 'lately'], after: 'so we missed the opening.', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 5.4 ====================
    {
      code: '5.4',
      title: 'Speaking and writing',
      pages: '37',
      desc: 'Speaking (in a shop) & Writing (a product review)',
      ican: ['ask for sizes, try clothes on and pay in a shop.', 'write a clear product review using linking words.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Do‘konda suhbat',
          category: 'Speaking · in a shop',
          title: '1. Match the shop assistant\'s questions 1-6 to the customer\'s replies a-f.',
          hint: 'Sotuvchi savollarini xaridorning mos javoblariga chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'Can I help you?', example: true },
            { n: 2, text: 'What size are you?' },
            { n: 3, text: 'Would you like to try it on?' },
            { n: 4, text: 'How does it fit?' },
            { n: 5, text: 'How would you like to pay?' },
            { n: 6, text: 'Would you like a bag?' }
          ],
          right: [
            { l: 'a', text: 'By card, please.' },
            { l: 'b', text: 'Medium, usually.' },
            { l: 'c', text: 'Yes, please. I\'m looking for a raincoat.', example: true },
            { l: 'd', text: 'No thanks, I have my own.' },
            { l: 'e', text: 'It\'s a bit small. Have you got a large?' },
            { l: 'f', text: 'Yes, please. Where are the changing rooms?' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'f', 4: 'e', 5: 'a', 6: 'd' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Kiyim do‘konida',
          category: 'Speaking · shopping conversation',
          title: '2. Complete the conversation in a clothes shop with the phrases in the box.',
          hint: 'Tepadagi iboralarni suhbatdagi bo‘sh o‘rinlarga tortib qo‘ying yoki yozing.',
          bank: [
            { text: 'just looking', example: true }, 'changing rooms', 'have you got',
            'try it on', 'too big', 'take it', 'pay by card'
          ],
          lines: [
            { speaker: 'Assistant', side: 'a', text: "Hello, can I help you?" },
            { speaker: 'Customer', side: 'b', text: "No thanks, I'm {{ex:just looking}} at the moment." },
            { speaker: 'Customer', side: 'b', text: "Actually, excuse me — {{1}} this denim jacket in a small?" },
            { speaker: 'Assistant', side: 'a', text: "Let me check. Yes, here's a small. Would you like to {{2}}?" },
            { speaker: 'Customer', side: 'b', text: "Yes, please. Where are the {{3}}?" },
            { speaker: 'Assistant', side: 'a', text: "They're right at the back on the left." },
            { speaker: 'Assistant', side: 'a', text: "How was the jacket? Was it {{4}}?" },
            { speaker: 'Customer', side: 'b', text: "No, it fits perfectly! I'll {{5}}." },
            { speaker: 'Assistant', side: 'a', text: "That's £45, please." },
            { speaker: 'Customer', side: 'b', text: "Can I {{6}}?" }
          ],
          key: {
            '1': 'have you got',
            '2': 'try it on',
            '3': 'changing rooms',
            '4': 'too big',
            '5': 'take it',
            '6': 'pay by card'
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Mahsulot sharhi',
          category: 'Writing · a product review',
          title: '3. Complete the online product review with and, but, because or so.',
          hint: 'Mahsulot sharhidagi gaplarni bog‘lash uchun and (va), but (lekin), because (chunki) yoki so (shuning uchun) tanlang.',
          options: ['and', 'but', 'because', 'so'],
          items: [
            { before: 'I bought this waterproof backpack last month', example: 'because', after: 'I cycle to work every day.' },
            { before: 'It is very light', ans: 'and', after: 'it has a separate pocket for a laptop.' },
            { before: 'The zip is strong,', ans: 'but', after: 'the side bottle pocket is a little tight.' },
            { before: 'It rained heavily all week,', ans: 'so', after: 'I really tested the waterproof material.' },
            { before: 'Everything inside stayed dry', ans: 'and', after: 'the straps felt comfortable on my shoulders.' },
            { before: 'It is slightly more expensive than other bags,', ans: 'but', after: 'the quality is much better.' },
            { before: 'I give it five stars', ans: 'because', after: 'it is practical, stylish and well made.' }
          ]
        }
      ]
    }
  ]
};
