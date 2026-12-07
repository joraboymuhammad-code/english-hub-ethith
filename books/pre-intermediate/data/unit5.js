window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 5,
  title: 'Stuff and things',
  subtitle: 'Possessions, articles, money matters, quantifiers, suffixes, explaining unknown words & returning an online product',
  lessons: [
    // ==================== 5.1 ====================
    {
      code: '5.1',
      title: 'Possessions',
      pages: '32-33',
      desc: 'Vocabulary (adjectives for describing objects) & Grammar (articles: a/an, the, zero article)',
      ican: ['describe objects using a wide range of adjectives.', 'use a/an, the and the zero article accurately.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Buyum sifatlari',
          category: 'Vocabulary · describing objects',
          title: '1. Complete the sentences with the adjectives for describing objects in the box.',
          hint: 'Tepadagi buyumlarni tasvirlovchi sifatlarni gap ma’nosiga mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'valuable', example: true }, 'brand-new', 'heavy', 'leather',
            'ordinary', 'tiny', 'useful', 'antique'
          ],
          items: [
            { before: 'My grandmother gave me a', example: 'valuable', after: 'gold ring that has been in our family for eighty years.' },
            { before: 'This suitcase is far too', ans: 'heavy', after: 'to lift onto the luggage rack by myself.' },
            { before: 'A good portable charger is a really', ans: 'useful', after: 'gadget when you travel by train.' },
            { before: 'He bought a', ans: 'brand-new', after: 'laptop yesterday — it is still in its original box.' },
            { before: 'She keeps all her travel documents inside a dark brown', ans: 'leather', after: 'wallet.' },
            { before: 'At first sight it looks like an', ans: 'ordinary', after: 'silver pen, but it also has a built-in torch.' },
            { before: 'They found an', ans: 'antique', after: 'wooden clock from the nineteenth century at the street market.' },
            { before: 'The memory card is so', ans: 'tiny', after: 'that I nearly lost it in my pocket.' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Sifat turlari',
          category: 'Vocabulary · categorizing object adjectives',
          title: '2. Sort the adjectives into Material, Size & Shape, and Opinion & Condition.',
          hint: 'Har bir sifatni Material (xomashyo), Size & Shape (o‘lcham va shakl) yoki Opinion & Condition (baholash va holat) guruhiga ajrating.',
          buckets: ['Material', 'Size & Shape', 'Opinion & Condition'],
          words: [
            { word: 'plastic', bucket: 0, example: true },
            { word: 'metal', bucket: 0 },
            { word: 'wooden', bucket: 0 },
            { word: 'gold', bucket: 0 },
            { word: 'round', bucket: 1 },
            { word: 'huge', bucket: 1 },
            { word: 'thin', bucket: 1 },
            { word: 'square', bucket: 1 },
            { word: 'useless', bucket: 2 },
            { word: 'special', bucket: 2 },
            { word: 'shiny', bucket: 2 },
            { word: 'second-hand', bucket: 2 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Artikllar (tanlash)',
          category: 'Grammar · a/an, the and zero article',
          title: '3. Circle the correct article (or "-" for no article) in each sentence.',
          hint: 'Birinchi marta tilga olingan birlik otlar uchun a/an, aniq narsalar uchun the, umumiy ko‘plik yoki sanalmaydigan otlar uchun artiklsiz (-) shaklini tanlang.',
          items: [
            { before: 'I bought', options: ['a', 'the', '-'], after: 'second-hand camera at the weekend market.', ans: 'a', example: true },
            { before: 'Could you pass me', options: ['a', 'the', '-'], after: 'black umbrella next to the front door?', ans: 'the' },
            { before: 'In general,', options: ['a', 'the', '-'], after: 'smartphones are much thinner than they used to be.', ans: '-' },
            { before: 'My uncle collects', options: ['an', 'the', '-'], after: 'old vinyl records from the 1970s.', ans: '-' },
            { before: 'She gave me', options: ['a', 'an', 'the'], after: 'unusual glass vase for my birthday.', ans: 'an' },
            { before: 'Have you seen', options: ['a', 'the', '-'], after: 'keys I left on the kitchen table?', ans: 'the' },
            { before: 'Most people believe that', options: ['a', 'the', '-'], after: 'time is more precious than money.', ans: '-' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Artikllar (matnda)',
          category: 'Grammar · articles in context',
          title: '4. Complete the short text about a favourite possession with a, an, the or - (no article).',
          hint: 'Har bir bo‘sh o‘rin uchun a, an, the yoki artikl qo‘yilmaydigan (-) variantni tanlang.',
          options: ['a', 'an', 'the', '-'],
          items: [
            { before: 'My favourite possession is', example: 'an', after: 'old silver watch that belonged to my grandfather.' },
            { before: 'He bought', ans: 'the', after: 'watch in Switzerland when he was twenty-five.' },
            { before: 'It has', ans: 'a', after: 'round white face and a dark blue strap.' },
            { before: 'Nowadays, many young people do not wear', ans: '-', after: 'watches because they check their phones.' },
            { before: 'However, I always wear mine on', ans: '-', after: 'special occasions and family dinners.' },
            { before: 'Last month I took it to', ans: 'a', after: 'local repair shop to clean the glass.' },
            { before: 'When I picked it up,', ans: 'the', after: 'owner told me it was in amazing condition.' }
          ]
        }
      ]
    },

    // ==================== 5.2 ====================
    {
      code: '5.2',
      title: 'Money matters',
      pages: '34-35',
      desc: 'Vocabulary (money) & Grammar (quantifiers: too much, too many, enough, a lot of, a few, a little)',
      ican: ['use common verbs and nouns related to money.', 'talk about quantities accurately using quantifiers.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Pul atamalari',
          category: 'Vocabulary · money',
          title: '1. Match the money verbs and expressions 1-6 to their meanings a-f.',
          hint: 'Pulga oid fe’l va iboralarni ularning to‘g‘ri izohlari bilan chiziq orqali bog‘lang.',
          left: [
            { n: 1, text: 'afford something', example: true },
            { n: 2, text: 'borrow money' },
            { n: 3, text: 'lend money' },
            { n: 4, text: 'owe money' },
            { n: 5, text: 'waste money' },
            { n: 6, text: 'earn money' }
          ],
          right: [
            { l: 'a', text: 'give someone money for a short time until they return it' },
            { l: 'b', text: 'spend money on things you do not really need' },
            { l: 'c', text: 'have enough money to buy something', example: true },
            { l: 'd', text: 'receive money by doing a job' },
            { l: 'e', text: 'need to pay someone back money that they gave you' },
            { l: 'f', text: 'take someone else\'s money with a promise to return it' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'b', 6: 'd' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Pul fe’llari',
          category: 'Vocabulary · money in context',
          title: '2. Complete the sentences with the correct form of these verbs: afford, borrow, earn, lend, owe, save, waste.',
          hint: 'Gap ma’nosiga mos pul fe’lini to‘g‘ri zamon va shaklda yozing (har bir fe’l bir marta ishlatiladi).',
          items: [
            { before: 'I am trying to', example: 'save', after: 'enough money to visit Japan next summer.' },
            { before: 'Could you', ans: 'lend', after: 'me £10 until Friday? I left my bank card at home.' },
            { before: 'He still', ans: 'owes', after: 'his brother £50 from their last holiday.' },
            { before: 'We cannot', ans: 'afford', after: 'to eat in expensive restaurants every weekend.' },
            { before: 'Do not', ans: 'waste', after: 'your money on cheap sunglasses that break in a week.' },
            { before: 'How much did you', ans: 'earn', after: 'at your summer job in the bookshop?' },
            { before: 'When students buy a flat, they usually have to', ans: 'borrow', after: 'money from a bank.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Quantifiers',
          category: 'Grammar · quantifiers',
          title: '3. Choose the correct quantifier to complete each sentence.',
          hint: 'Sanaladigan ko‘plik otlar uchun too many / a few, sanalmaydigan otlar uchun too much / a little, yetarlilik uchun enough tanlang.',
          items: [
            { stem: 'There are ___ shopping websites these days — it is hard to choose one.', options: ['too much', 'too many', 'a little'], ans: 'b', example: true },
            { stem: 'We do not have ___ cash to pay for the taxi, so let us find a cash machine.', options: ['enough', 'many', 'a few'], ans: 'a' },
            { stem: 'He spends ___ time playing online games instead of looking for a job.', options: ['too many', 'too much', 'a few'], ans: 'b' },
            { stem: 'Only ___ people in my office still pay their bills at the post office.', options: ['a little', 'much', 'a few'], ans: 'c' },
            { stem: 'I have got ___ change in my pocket, about seventy pence.', options: ['a little', 'a few', 'many'], ans: 'a' },
            { stem: 'Did they spend ___ money on redecorating their kitchen?', options: ['many', 'a lot of', 'a few'], ans: 'b' },
            { stem: 'This flat is not big ___ for a family of five.', options: ['too', 'much', 'enough'], ans: 'c' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'So‘z tartibi',
          category: 'Grammar · quantifier word order',
          title: '4. Put the words in the correct order to make sentences about money and spending.',
          hint: 'enough so‘zi otdan OLDIN (enough money), lekin sifatdan KEYIN (cheap enough) kelishiga e’tibor bering.',
          items: [
            { words: ['spend', 'too', 'coffee', 'I', 'much', 'on', 'money.'], example: 'I spend too much money on coffee.' },
            { words: ['pairs', 'too', 'has', 'shoes', 'She', 'many', 'of.'], ans: 'She has too many pairs of shoes.' },
            { words: ['have', 'We', 'enough', 'don\'t', 'time', 'today.'], ans: "We don't have enough time today." },
            { words: ['jacket', 'is', 'enough', 'This', 'warm', 'not.'], ans: 'This jacket is not warm enough.' },
            { words: ['left', 'a', 'have', 'only', 'few', 'We', 'coins.'], ans: ['We only have a few coins left.', 'We have only a few coins left.'] },
            { words: ['lot', 'saves', 'a', 'money', 'He', 'of', 'every', 'month.'], ans: 'He saves a lot of money every month.' }
          ]
        }
      ]
    },

    // ==================== 5.3 ====================
    {
      code: '5.3',
      title: 'Vocabulary development',
      pages: '36',
      desc: 'Vocabulary development (suffixes: -ful, -less, -able, -ion, -ment) & Unit 5 vocabulary review',
      ican: ['form nouns and adjectives using common suffixes.', 'recognise word families in context.'],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Qo‘shimchalar',
          category: 'Vocabulary · suffixes (-ful, -less, -able, -ion, -ment)',
          title: '1. Complete each sentence by adding a suffix (-ful, -less, -able, -ion or -ment) to the word in (brackets).',
          hint: 'Qavsdagi so‘zga ma’nosiga mos qo‘shimcha (-ful, -less, -able, -ion, -ment) qo‘shib yangi so‘z yasang.',
          items: [
            { before: 'Be', example: 'careful', after: '(care) with that antique mirror — it is very fragile!' },
            { before: 'This broken charger is completely', ans: 'useless', after: '(use); it does not work at all.' },
            { before: 'These leather boots are surprisingly', ans: 'comfortable', after: '(comfort) for long walks.' },
            { before: 'Making the right financial', ans: 'decision', after: '(decide) takes time and research.' },
            { before: 'Online banking was a major', ans: 'improvement', after: '(improve) for busy customers.' },
            { before: 'My collection of vintage coins is not very', ans: 'valuable', after: '(value), but I love it.' },
            { before: 'There is a huge', ans: 'collection', after: '(collect) of nineteenth-century clocks in this museum.' },
            { before: 'Good', ans: 'management', after: '(manage) of your monthly budget helps you avoid debt.' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Qo‘shimcha guruhi',
          category: 'Vocabulary · sorting suffixes',
          title: '2. Sort the words into Adjective (-ful / -less), Adjective (-able) and Noun (-ion / -ment).',
          hint: 'So‘zlarni qo‘shimchasi va so‘z turkumiga qarab uchta guruhga ajrating.',
          buckets: ['Adjective (-ful / -less)', 'Adjective (-able)', 'Noun (-ion / -ment)'],
          words: [
            { word: 'helpful', bucket: 0, example: true },
            { word: 'careless', bucket: 0 },
            { word: 'hopeful', bucket: 0 },
            { word: 'homeless', bucket: 0 },
            { word: 'affordable', bucket: 1 },
            { word: 'reliable', bucket: 1 },
            { word: 'enjoyable', bucket: 1 },
            { word: 'suitable', bucket: 1 },
            { word: 'payment', bucket: 2 },
            { word: 'possession', bucket: 2 },
            { word: 'agreement', bucket: 2 },
            { word: 'information', bucket: 2 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato shakl',
          category: 'Vocabulary · suffix accuracy',
          title: '3. Tap the INCORRECT word in each sentence to cross it out.',
          hint: 'Har bir gapda ma’no yoki grammatika jihatidan noto‘g‘ri qo‘shimchali so‘zni bosib o‘chiring.',
          items: [
            { before: 'Thank you for your', pair: ['helpful', 'helpless'], after: 'advice about choosing a laptop.', wrongIdx: 1, example: true },
            { before: 'This hotel is clean, modern and very', pair: ['afford', 'affordable'], after: 'for students.', wrongIdx: 0 },
            { before: 'We received a quick', pair: ['decide', 'decision'], after: 'from the bank about our loan.', wrongIdx: 0 },
            { before: 'My phone fell into the lake and became completely', pair: ['useful', 'useless'], after: '.', wrongIdx: 0 },
            { before: 'Please keep a record of every monthly', pair: ['pay', 'payment'], after: 'you make.', wrongIdx: 0 },
            { before: 'He was', pair: ['careful', 'careless'], after: 'with his wallet and left it on the bus.', wrongIdx: 0 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Lug‘at takrorlash',
          category: 'Vocabulary · Unit 5 review',
          title: '4. Review: Complete the sentences with words from Unit 5.',
          hint: '5-bo‘limdagi asosiy so‘zlarni mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'receipt', example: true }, 'bank account', 'change', 'debt',
            'light', 'plastic', 'special'
          ],
          items: [
            { before: 'Always keep your', example: 'receipt', after: 'in case the item is damaged.' },
            { before: 'I opened my first', ans: 'bank account', after: 'when I started university.' },
            { before: 'This hiking backpack is remarkably', ans: 'light', after: ', so it never hurts my shoulders.' },
            { before: 'We are trying to buy fewer', ans: 'plastic', after: 'bottles to protect the environment.' },
            { before: 'If you spend more than you earn every month, you can quickly get into', ans: 'debt', after: '.' },
            { before: 'Here is a £20 note — please keep the', ans: 'change', after: '.' },
            { before: 'Every object in this box has a', ans: 'special', after: 'memory from my childhood.' }
          ]
        }
      ]
    },

    // ==================== 5.4 ====================
    {
      code: '5.4',
      title: 'Speaking and writing',
      pages: '37',
      desc: 'Speaking (explaining words you don\'t know) & Writing (returning an online product)',
      ican: ['explain what an object is when I do not know the exact word.', 'write a clear email to return an online product.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Buyumni tushuntirish',
          category: 'Speaking · explaining words you don\'t know',
          title: '1. Match the descriptions 1-6 to the objects a-f.',
          hint: 'Nomi aytilmagan buyum tavsiflarini to‘g‘ri narsalarga chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'It\'s a small metal thing you use to open tins of food.', example: true },
            { n: 2, text: 'It\'s a kind of soft cloth you use to dry yourself after a shower.' },
            { n: 3, text: 'It\'s a machine for heating water quickly to make tea or coffee.' },
            { n: 4, text: 'It\'s something you plug into a wall to give power to your phone.' },
            { n: 5, text: 'They\'re a bit like glasses, but you wear them in bright sunshine.' },
            { n: 6, text: 'It\'s the stuff you put on a toothbrush to clean your teeth.' }
          ],
          right: [
            { l: 'a', text: 'a kettle' },
            { l: 'b', text: 'toothpaste' },
            { l: 'c', text: 'a tin opener', example: true },
            { l: 'd', text: 'sunglasses' },
            { l: 'e', text: 'a charger' },
            { l: 'f', text: 'a towel' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'd', 6: 'b' }
        },
        {
          type: 'dialogue',
          shortTitle: 'So‘zni ta’riflash',
          category: 'Speaking · explaining unknown words',
          title: '2. Complete the conversation in a hardware shop with the phrases in the box.',
          hint: 'Tepadagi iboralarni suhbatdagi bo‘sh o‘rinlarga tortib qo‘ying yoki yozing.',
          bank: [
            { text: 'I\'ve forgotten the word', example: true }, 'a kind of', 'you use it to',
            'made of', 'What does it look like?', 'Do you mean', 'That\'s it!'
          ],
          lines: [
            { speaker: 'Customer', side: 'a', text: "Excuse me, I'm looking for something for my bicycle, but {{ex:I've forgotten the word}} in English." },
            { speaker: 'Assistant', side: 'b', text: "No problem! Tell me about it. {{1}}" },
            { speaker: 'Customer', side: 'a', text: "Well, it's {{2}} long tube and it's usually {{3}} metal or hard plastic." },
            { speaker: 'Assistant', side: 'b', text: "Right, and what is it for?" },
            { speaker: 'Customer', side: 'a', text: "{{4}} put air into your bicycle tyres when they are flat." },
            { speaker: 'Assistant', side: 'b', text: "Oh! {{5}} a bicycle pump?" },
            { speaker: 'Customer', side: 'a', text: "Yes, {{6}} A bicycle pump! Where can I find one?" },
            { speaker: 'Assistant', side: 'b', text: "They're right over there in aisle four." }
          ],
          key: {
            '1': 'What does it look like?',
            '2': 'a kind of',
            '3': 'made of',
            '4': 'you use it to',
            '5': 'Do you mean',
            '6': "That's it!"
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Mahsulotni qaytarish',
          category: 'Writing · returning an online product',
          title: '3. Choose the best formal phrase for an email returning a faulty online order.',
          hint: 'Onlayn xaridni qaytarish haqidagi rasmiy xat uchun eng to‘g‘ri iborani tanlang.',
          items: [
            {
              q: 'How should you start the email when you do not know the customer service agent\'s name?',
              options: [
                'Dear Sir or Madam,',
                'Hey there friend,',
                'Hi guys at the shop,'
              ],
              ans: 'Dear Sir or Madam,'
            },
            {
              q: 'Which sentence clearly states your reason for writing?',
              options: [
                'I am writing to inform you that I would like to return a jacket I ordered on 12 May.',
                'Your jacket is terrible and I hate shopping with you.',
                'Can you give me money now please?'
              ],
              ans: 'I am writing to inform you that I would like to return a jacket I ordered on 12 May.'
            },
            {
              q: 'What important detail should you include so the company can find your purchase?',
              options: [
                'My order reference number is #48291.',
                'My favourite colour is dark blue.',
                'I usually shop on Saturdays.'
              ],
              ans: 'My order reference number is #48291.'
            },
            {
              q: 'How can you describe the problem politely and clearly?',
              options: [
                'Unfortunately, the zip was broken when the parcel arrived, and the size is smaller than advertised.',
                'It came broken and I threw the box away angrily.',
                'Maybe it is okay, I am not sure what happened.'
              ],
              ans: 'Unfortunately, the zip was broken when the parcel arrived, and the size is smaller than advertised.'
            },
            {
              q: 'Which sentence politely asks for a refund or replacement?',
              options: [
                'I would be grateful if you could send me a full refund or a replacement in size medium.',
                'Send my cash back by tonight or else.',
                'Do not forget to pay me soon.'
              ],
              ans: 'I would be grateful if you could send me a full refund or a replacement in size medium.'
            },
            {
              q: 'Which sign-off matches "Dear Sir or Madam,"?',
              options: [
                'Yours faithfully,',
                'See you later,',
                'Lots of love,'
              ],
              ans: 'Yours faithfully,'
            }
          ]
        }
      ]
    }
  ]
};
