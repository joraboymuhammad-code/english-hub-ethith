window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 5,
  title: 'Stuff and things',
  subtitle: 'Adjectives for describing objects, articles, money, quantifiers, suffixes, explaining words you don\'t know & returning an online product',
  lessons: [
    // ==================== 5.1 ====================
    {
      code: '5.1',
      title: 'Your world in objects',
      pages: '32-33',
      desc: 'Vocabulary (adjectives for describing objects) & Grammar (articles)',
      ican: [
        'describe objects.',
        'use articles.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Farqli so‘zni toping',
          category: 'Vocabulary · adjectives for describing objects',
          title: '1. Circle the word or phrase that is different.',
          hint: 'Har bir qatordagi boshqa ikki so‘zdan ma’no guruhi bo‘yicha farq qiladigan so‘zni tanlang.',
          items: [
            { before: '', options: ['dark blue', 'metal', 'pale grey'], after: '', ans: 'metal', example: true },
            { before: '', options: ['large', 'tiny', 'useful'], after: '', ans: 'useful' },
            { before: '', options: ['comfortable', 'heavy', 'light'], after: '', ans: 'comfortable' },
            { before: '', options: ['leather', 'plastic', 'thin'], after: '', ans: 'thin' },
            { before: '', options: ['gold', 'personal', 'ordinary'], after: '', ans: 'gold' },
            { before: '', options: ['antique', 'brand new', 'special'], after: '', ans: 'special' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ta’riflarni moslang',
          category: 'Vocabulary · adjectives for describing objects',
          title: '2. Match definitions 1-8 to words in the box.',
          hint: 'Tepadagi sifatlarni mos keladigan ta’riflar yoniga tortib qo‘ying yoki bosing.',
          bank: [
            'amazing', { text: 'gold', example: true }, 'leather', 'light',
            'ordinary', 'special', 'useful', 'valuable'
          ],
          items: [
            { before: 'made from an expensive metal —', example: 'gold', after: '' },
            { before: 'not weighing much —', ans: 'light', after: '' },
            { before: 'difficult to believe —', ans: 'amazing', after: '' },
            { before: 'made from the skin of animals —', ans: 'leather', after: '' },
            { before: 'important for some reason —', ans: 'special', after: '' },
            { before: 'helpful and practical —', ans: 'useful', after: '' },
            { before: 'costing a lot of money —', ans: 'valuable', after: '' },
            { before: 'very normal —', ans: 'ordinary', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Televizorlar maqolasi',
          category: 'Vocabulary · adjectives for describing objects',
          title: '3. Complete the article "Televisions: past and present" with the words in the box.',
          hint: 'Maqoladagi bo‘sh o‘rinlarni qutidagi sifatlar bilan to‘ldiring.',
          figureImg: 'assets/p32_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 32-bet · Televisions: past and present',
          bank: [
            { text: 'amazing', example: true }, 'antique', 'brand new', 'comfortable',
            'heavy', 'large', 'thin', 'tiny'
          ],
          items: [
            { before: 'It\'s', example: 'amazing', after: 'how much televisions have changed over the years.' },
            { before: 'Early televisions were very', ans: 'heavy', after: 'and they needed at least two people to carry them.' },
            { before: 'It was difficult to see the image on an', ans: 'antique', after: 'television,' },
            { before: 'because the screen was', ans: 'tiny', after: '.' },
            { before: 'Today,', ans: 'brand new', after: 'televisions are a completely different shape.' },
            { before: 'They are very', ans: 'thin', after: ', which makes them easier to carry,' },
            { before: 'and they have a', ans: 'large', after: 'screen, which is easy to see.' },
            { before: 'And watching TV is much more', ans: 'comfortable', after: 'these days, because you don\'t have to get up from the sofa every time you want to change the channel!' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Artikllar (5)',
          category: 'Grammar · articles',
          title: '5. Choose the correct option a/an, the or (X) (= nothing) to complete the sentences.',
          hint: 'Har bir gap uchun to‘g‘ri artiklni (a/an, the) yoki artikl qo‘yilmasligini (X) tanlang.',
          items: [
            { before: 'It\'s my mother\'s birthday so I need to buy', options: ['a', 'the', '(X)'], after: 'present.', ans: 'a', example: true },
            { before: 'Your coat is hanging in', options: ['a', 'the', '(X)'], after: 'wardrobe.', ans: 'the' },
            { before: 'I\'ve forgotten', options: ['a', 'the', '(X)'], after: 'name of that film we saw last night.', ans: 'the' },
            { before: 'I\'ve never liked', options: ['a', 'the', '(X)'], after: 'big dogs, especially if they\'re barking.', ans: '(X)' },
            { before: 'Yesterday was', options: ['an', 'the', '(X)'], after: 'ordinary day — we didn\'t do anything special.', ans: 'an' },
            { before: '', options: ['A', 'The', '(X)'], after: 'ring my partner gave me is very valuable.', ans: 'The' },
            { before: 'We never eat', options: ['a', 'the', '(X)'], after: 'fast food because it isn\'t very healthy.', ans: '(X)' },
            { before: 'Our dishwasher is broken so we need to buy', options: ['a', 'the', '(X)'], after: 'new one.', ans: 'a' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Vaqt kapsulalari',
          category: 'Grammar · articles',
          title: '6. Read "Time capsules in space" and choose the correct article (or no article) for items 1-12.',
          hint: 'Matndagi har bir ajratilgan iboraning to‘g‘ri artiklli yoki artiklsiz shaklini tanlang.',
          figureImg: 'assets/p33_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 33-bet · Time capsules in space',
          items: [
            { before: 'In 1977, NASA sent Voyager 1 and Voyager 2 into', options: ['space', 'the space'], after: '', ans: 'space', example: true },
            { before: 'to study', options: ['planets', 'the planets'], after: 'Jupiter and Saturn.', ans: 'the planets', example: true },
            { before: 'Each Voyager is carrying', options: ['time capsule', 'a time capsule'], after: '', ans: 'a time capsule' },
            { before: 'with', options: ['pictures', 'the pictures'], after: '', ans: 'pictures' },
            { before: 'that show', options: ['the life', 'life'], after: 'on Earth.', ans: 'life' },
            { before: '', options: ['The capsules', 'Capsules'], after: 'also contain', ans: 'The capsules' },
            { before: '', options: ['the music', 'music'], after: 'and different sounds, such as', ans: 'music' },
            { before: '', options: ['the birds', 'birds'], after: 'singing.', ans: 'birds' },
            { before: 'Each capsule is', options: ['a present', 'the present'], after: 'for the person who finds it.', ans: 'a present' },
            { before: 'In the future, someone may look at', options: ['pictures', 'the pictures'], after: '', ans: 'the pictures' },
            { before: 'and listen to', options: ['music', 'the music'], after: '.', ans: 'the music' },
            { before: 'Or perhaps', options: ['an alien', 'alien'], after: 'will find one. Who knows?', ans: 'an alien' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Suhbatlarda artikl',
          category: 'Grammar · articles',
          title: '7. Complete the conversations with a/an, the or X (= nothing).',
          hint: 'Suhbatdagi bo‘sh o‘rinlarga a, an, the yozing; artikl kerak bo‘lmagan joyga X (yoki -) yozing.',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'Where is', example: 'the', after: 'milk?' },
                { speaker: 'B', before: 'I put it back in', ans: 'the', after: 'fridge.', width: 80 }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Do you want to have', ans: 'a', after: 'shower?', width: 80 },
                { speaker: 'B', before: 'Yes, please. Can I have', ans: 'a', after: 'towel?', width: 80 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Have you got', ans: 'a', after: 'car?', width: 80 },
                { speaker: 'B', before: 'Yes, but I prefer using', ans: ['X', '-', 'nothing'], after: 'public transport.', width: 80 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'I\'ve just read', ans: 'a', after: 'great book. I cried at the end.', width: 80 },
                { speaker: 'B', before: 'Really? I don\'t like', ans: ['X', '-', 'nothing'], after: 'books with sad endings.', width: 80 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Where can I find information about', ans: ['X', '-', 'nothing'], after: 'cheap flights?', width: 80 },
                { speaker: 'B', before: 'On', ans: 'the', after: 'internet.', width: 80 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'Do your parents live in', ans: 'the', after: 'house where you were born?', width: 80 },
                { speaker: 'B', before: 'No, they moved to', ans: 'the', after: 'countryside when they retired.', width: 80 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 5.2 ====================
    {
      code: '5.2',
      title: 'It\'s all about the money',
      pages: '34-35',
      desc: 'Vocabulary (money) & Grammar (quantifiers)',
      ican: [
        'talk about money.',
        'talk about quantity.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Pul so‘zlari',
          category: 'Vocabulary · money',
          title: '2. Complete the words in the sentences.',
          hint: 'Qavs ichidagi bosh harflardan foydalanib, pulga oid so‘z yoki iborani to‘liq yozing.',
          figures: [
            { src: 'assets/p34_1.jpg', caption: 'Oxford Navigate B1 · 34-bet · Wallet' },
            { src: 'assets/p34_2.jpg', caption: 'Oxford Navigate B1 · 34-bet · Bank note' }
          ],
          items: [
            { before: 'Do you usually pay for your shopping in', example: 'cash', after: 'or by credit card?' },
            { before: 'Do you have any (ch...)', ans: 'change', after: 'in your pocket right now?', width: 120 },
            { before: 'How old were you when you opened your first (b... a...)', ans: 'bank account', after: '?', width: 155 },
            { before: 'Have you ever been (i... d...)', ans: 'in debt', after: 'to a member of your family?', width: 120 },
            { before: 'Do you know the exact (a...)', ans: 'amount', after: 'of money in your purse or wallet?', width: 120 },
            { before: 'Where do you check your (b...)', ans: 'balance', after: '— at the bank or on the internet?', width: 120 },
            { before: 'Do you own your house or flat or do you pay (r...)', ans: 'rent', after: '?', width: 110 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Bankdan qarz olish',
          category: 'Vocabulary · money verbs',
          title: '3. Complete the text "Borrowing from the bank" with the correct form of the verbs in the box.',
          hint: 'Qutidagi fe’llardan mosini tanlab, grammatik jihatdan to‘g‘ri shaklda (kerak bo‘lsa -s qo‘shib) yozing.',
          tip: 'Verbs: <code>afford</code> <code>borrow</code> <code>lend</code> <code>owe</code> <code>pay for</code> <code>save up</code> <code>spend</code>',
          items: [
            { before: 'Most of us', example: 'owe', after: 'money to a bank at some time in our lives' },
            { before: 'because we can\'t', ans: 'afford', after: 'to buy a place to live without some help.', width: 115 },
            { before: 'Some people', ans: 'save up', after: 'for the future when they are living with their parents,', width: 115 },
            { before: 'and others', ans: 'spend', after: 'all their money on clothes and going out.', width: 110 },
            { before: 'But nearly everybody', ans: 'borrows', after: 'money from a bank', width: 120 },
            { before: 'to', ans: 'pay for', after: 'their first house.', width: 115 },
            { before: 'The problem is that when a bank', ans: 'lends', after: 'you a lot of money, it can take many years to pay it back.', width: 110 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Miqdor so‘zlari (4)',
          category: 'Grammar · quantifiers',
          title: '4. Choose the correct option to complete the sentences.',
          hint: 'Sanaladigan va sanalmaydigan otlarga qarab to‘g‘ri miqdor so‘zini tanlang.',
          items: [
            { before: 'We took', options: ['any', 'some'], after: 'great photos while we were on holiday.', ans: 'some', example: true },
            { before: 'My partner is very keen on reading. She\'s got', options: ['a lot of', 'too much'], after: 'books.', ans: 'a lot of' },
            { before: 'There\'s too', options: ['much', 'many'], after: 'sugar in my coffee. I can\'t drink it.', ans: 'much' },
            { before: 'We live in a small village. There are only a', options: ['little', 'few'], after: 'houses.', ans: 'few' },
            { before: 'How', options: ['much', 'many'], after: 'credit cards have you got?', ans: 'many' },
            { before: 'The bill is right. There aren\'t', options: ['any', 'some'], after: 'mistakes.', ans: 'any' },
            { before: 'Do you do', options: ['many', 'much'], after: 'exercise?', ans: 'much' },
            { before: 'My brother has', options: ['enough', 'too many'], after: 'money to buy a brand new car.', ans: 'enough' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Avtoturargoh suhbati',
          category: 'Grammar · quantifiers',
          title: '5. Complete the conversation with the quantifiers in the box.',
          hint: 'Qutidagi miqdor so‘zlarini suhbatdagi bo‘sh o‘rinlarga joylashtiring.',
          figureImg: 'assets/p35_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 35-bet · Paying for parking',
          bank: [
            'a few', 'any', 'enough', 'lots of', 'many', 'much',
            { text: 'some', example: true }, 'too much'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Great! We managed to find a parking space.' },
            { speaker: 'B', side: 'b', text: 'Yes, but now we need {{ex:some}} money for the machine. Have you got {{2}} change?' },
            { speaker: 'A', side: 'a', text: 'Yes, I think I\'ve got {{3}} coins in my purse, but not many. How {{4}} money do we need?' },
            { speaker: 'B', side: 'b', text: 'It depends how long we stay. Will 20 minutes give us {{5}} time to speak to the manager?' },
            { speaker: 'A', side: 'a', text: 'I\'m not sure. There are usually {{6}} people in the bank on Fridays and it can take a long time.' },
            { speaker: 'B', side: 'b', text: 'OK, how about an hour?' },
            { speaker: 'A', side: 'a', text: 'No, that\'s {{7}} time. We don\'t have {{8}} questions to ask. Let\'s put 40 minutes.' },
            { speaker: 'B', side: 'b', text: 'Right. Come on, then. Let\'s go.' }
          ],
          key: {
            '2': 'any',
            '3': 'a few',
            '4': 'much',
            '5': 'enough',
            '6': 'lots of',
            '7': 'too much',
            '8': 'many'
          }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Miqdor + ot birikmasi',
          category: 'Grammar · quantifiers + nouns',
          title: '6. Complete the conversations with a quantifier from box A and a noun from box B.',
          hint: 'A qutidan bitta miqdor so‘zi va B qutidan unga mos bitta otni birlashtirib yozing.',
          tip: 'Box A: <code>a few</code> <code>a little</code> <code>any</code> <code>enough</code> <code>lots of</code> <code>some</code> <code>too many</code> <code>too much</code><br>Box B: <code>biscuits</code> <code>days</code> <code>food</code> <code>friends</code> <code>petrol</code> <code>Portuguese</code> <code>shopping</code> <code>things</code>',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: 'How long were you away?', example: 'a few days', after: '(B: Only ... Just for the weekend.)' }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: 'Why did you call a taxi? — B: I had', ans: 'too much shopping', after: '. I couldn\'t carry it all.', width: 185 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: 'Can you speak any foreign languages? — B: Yes, I speak English, Spanish and', ans: 'a little Portuguese', after: '.', width: 185 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: 'Are you going camping alone? — B: No, we\'re going with', ans: 'some friends', after: '. There will be six of us.', width: 165 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: 'Why aren\'t you hungry? — B: I\'ve eaten', ans: 'too many biscuits', after: '. I finished the packet and I don\'t feel well!', width: 185 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: 'What\'s your hometown like? — B: Very interesting. There are', ans: 'lots of things', after: 'to see and do.', width: 165 }
              ]
            },
            {
              head: '7',
              blanks: [
                { speaker: 'A', before: 'What\'s the matter with the car? — B: We\'ve stopped. We haven\'t got', ans: 'any petrol', after: '.', width: 155 }
              ]
            },
            {
              head: '8',
              blanks: [
                { speaker: 'A', before: 'Would you like a sandwich? — B: No, thanks. I\'ve eaten', ans: 'enough food', after: 'for one day.', width: 160 }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 5.3 ====================
    {
      code: '5.3',
      title: 'Vocabulary development',
      pages: '36',
      desc: 'Vocabulary development (suffixes) & Unit 5 vocabulary review',
      ican: [
        'understand and use suffixes.',
        'review object adjectives and money vocabulary.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'So‘z yasash (1)',
          category: 'Vocabulary · suffixes',
          title: '1. Complete the sentences with the correct form of the words in brackets.',
          hint: 'Qavs ichidagi asos so‘zga mos qo‘shimcha (-al, -ment, -able, -er, -ful, -ion) qo‘shib yozing.',
          items: [
            { before: 'My parents bought a new', example: 'digital', after: 'camera for their holiday. (digit)' },
            { before: 'We haven\'t got any', ans: 'arrangements', after: 'for next weekend. (arrange)', width: 150 },
            { before: 'I had a great time at the party. It was very', ans: 'enjoyable', after: '. (enjoy)', width: 130 },
            { before: 'Have you found a', ans: 'buyer', after: 'for your house yet? (buy)', width: 110 },
            { before: 'I never drive in the city centre. It\'s too', ans: 'stressful', after: '. (stress)', width: 125 },
            { before: 'It was a', ans: 'normal', after: 'day, the same as every other. (norm)', width: 115 },
            { before: 'You have to pay extra to take sports', ans: 'equipment', after: 'on a plane. (equip)', width: 135 },
            { before: 'The match was a real', ans: 'disappointment', after: '. We lost 5-0. (disappoint)', width: 160 },
            { before: 'We didn\'t sleep well because the beds weren\'t very', ans: 'comfortable', after: '. (comfort)', width: 145 },
            { before: 'Can you give me some', ans: 'information', after: 'about the exhibition, please? (inform)', width: 145 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Xayriya do‘koni matni',
          category: 'Vocabulary · suffixes',
          title: '2. Complete the text with the correct form of the words in brackets.',
          hint: 'Matn mazmuniga qarab qavsdagi so‘zlarni to‘g‘ri ot yoki sifat shakliga o‘zgartiring.',
          items: [
            { before: 'If you have made the', example: 'decision', after: '(DECIDE) to throw away' },
            { before: 'some of your', ans: 'possessions', after: '(POSSESS), then why not take them to a charity shop?', width: 140 },
            { before: 'These shops are', ans: 'essential', after: '(ESSENCE) for people in need, because your old things make money to help them.', width: 130 },
            { before: 'You can also find many', ans: 'useful', after: '(USE) things in the shops to buy.', width: 115 },
            { before: 'There are leather bags, children\'s toys and', ans: 'beautiful', after: '(BEAUTY) cards which you can send to friends and family on their birthdays.', width: 130 },
            { before: 'The clothes aren\'t usually very', ans: 'fashionable', after: '(FASHION),', width: 140 },
            { before: 'but you can sometimes find something', ans: 'suitable', after: '(SUIT) for a special occasion.', width: 125 },
            { before: 'In some of the shops you can even find', ans: 'computers', after: '(COMPUTE)!', width: 135 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Sifat guruhlari',
          category: 'Vocabulary review · describing objects',
          title: '3. Complete the table with the headings in the box.',
          hint: 'Har bir sifatlar guruhiga mos keladigan sarlavhani tanlab qo‘ying.',
          bank: [
            'age', { text: 'colour', example: true }, 'material', 'opinion', 'size / shape', 'weight'
          ],
          items: [
            { before: 'dark blue, pale grey ->', example: 'colour', after: '' },
            { before: 'amazing, comfortable, ordinary, personal, special, useful ->', ans: 'opinion', after: '' },
            { before: 'heavy, light ->', ans: 'weight', after: '' },
            { before: 'gold, leather, metal, plastic ->', ans: 'material', after: '' },
            { before: 'antique, brand new ->', ans: 'age', after: '' },
            { before: 'large, thin, tiny ->', ans: 'size / shape', after: '' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Pul: ot va fe’llar',
          category: 'Vocabulary review · money',
          title: '4. Sort the money words into the correct group: Money nouns or Money verbs.',
          hint: 'Pulga oid so‘zlarni otlar (nouns) va fe’llar (verbs) bo‘limlariga ajrating.',
          buckets: ['Money: nouns', 'Money: verbs'],
          words: [
            { word: 'balance', bucket: 0, example: true },
            { word: 'afford', bucket: 1 },
            { word: 'cash', bucket: 0 },
            { word: 'lend', bucket: 1 },
            { word: 'note', bucket: 0 },
            { word: 'pay for', bucket: 1 },
            { word: 'rent', bucket: 0 },
            { word: 'save up', bucket: 1 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Qo‘shimchalar jadvali',
          category: 'Vocabulary review · suffixes',
          title: '5. Complete the table with the correct form of the words in the box: buy, disappoint, inform, norm, suit, use.',
          hint: 'Berilgan 6 ta asos so‘zdan jadvaldagi qo‘shimchaga mos yangi so‘z yasab yozing.',
          headers: ['Suffix', 'Other examples', 'Missing word'],
          rows: [
            ['Noun: -ment', 'arrangement, equipment', { example: 'disappointment' }],
            ['Noun: -ion', 'condition, possession', { ans: 'information' }],
            ['Noun: -er', 'computer, scooter', { ans: 'buyer' }],
            ['Adjective: -ful', 'beautiful, stressful', { ans: 'useful' }],
            ['Adjective: -able', 'comfortable, enjoyable, fashionable', { ans: 'suitable' }],
            ['Adjective: -al', 'digital, essential', { ans: 'normal' }]
          ]
        }
      ]
    },

    // ==================== 5.4 ====================
    {
      code: '5.4',
      title: 'Speaking and writing',
      pages: '37',
      desc: 'Speaking (explaining words you don\'t know) & Writing (email: returning an online product)',
      ican: [
        'understand and use suffixes.',
        'explain words I don\'t know.',
        'write an email to return an online product.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Suhbat tartibi (1a)',
          category: 'Speaking · explaining words you don\'t know',
          title: '1a. Put the conversation in the correct order 1-9.',
          hint: 'Chap tarafdagi tartib raqamlarini (1-9) o‘ng tarafdagi mos suhbat qatorlari bilan bog‘lang.',
          figureImg: 'assets/p37_1.jpg',
          figureCaption: 'Oxford Navigate B1 · 37-bet · Explaining words you don\'t know',
          left: [
            { n: 1, text: 'Line 1 (Opening)', example: true },
            { n: 2, text: 'Line 2' },
            { n: 3, text: 'Line 3' },
            { n: 4, text: 'Line 4' },
            { n: 5, text: 'Line 5' },
            { n: 6, text: 'Line 6' },
            { n: 7, text: 'Line 7' },
            { n: 8, text: 'Line 8' },
            { n: 9, text: 'Line 9 (Closing)' }
          ],
          right: [
            { l: 'a', text: 'That\'s right. Do you know what I mean?' },
            { l: 'b', text: 'Well, can you describe it for me?' },
            { l: 'c', text: 'Oh, hello. Yes, I am, but I don\'t know the word in English.' },
            { l: 'd', text: 'Yes, it\'s a thing that you use to keep warm in the winter.' },
            { l: 'e', text: 'Good morning. Are you looking for anything in particular?', example: true },
            { l: 'f', text: 'No, it looks like a carpet, but it\'s smaller.' },
            { l: 'g', text: 'Yes, I do. It\'s a rug. Come with me and I\'ll show you where they are.' },
            { l: 'h', text: 'Is it something you wear?' },
            { l: 'i', text: 'And do you put it on the floor?' }
          ],
          key: { 1: 'e', 2: 'c', 3: 'b', 4: 'd', 5: 'h', 6: 'f', 7: 'i', 8: 'a', 9: 'g' }
        },
        {
          type: 'dialogue',
          shortTitle: 'So‘zni tushuntirish (2)',
          category: 'Speaking · explaining words you don\'t know',
          title: '2. Complete the conversation with the phrases in the box.',
          hint: 'Qutidagi iboralarni do‘kondagi suhbatning bo‘sh o‘rinlariga joylashtiring.',
          bank: [
            'Exactly! That\'s what I\'m looking for.',
            'I\'ve forgotten the word in English.',
            'It\'s quite big, like a sheet.',
            { text: 'what\'s it called?', example: true },
            'You use it to dry yourself'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Hi. Can I help you?' },
            { speaker: 'B', side: 'b', text: 'Yes, I\'m looking for ... {{ex:what\'s it called?}}' },
            { speaker: 'A', side: 'a', text: 'Yes?' },
            { speaker: 'B', side: 'b', text: '{{2}}' },
            { speaker: 'A', side: 'a', text: 'Well, what does it look like?' },
            { speaker: 'B', side: 'b', text: '{{3}}' },
            { speaker: 'A', side: 'a', text: 'Do you mean a duvet?' },
            { speaker: 'B', side: 'b', text: 'No, no. {{4}} after you have a shower.' },
            { speaker: 'A', side: 'a', text: 'Oh! You mean a towel!' },
            { speaker: 'B', side: 'b', text: '{{5}}' },
            { speaker: 'A', side: 'a', text: 'Good. The towels are over there on the right.' },
            { speaker: 'B', side: 'b', text: 'Thank you very much.' },
            { speaker: 'A', side: 'a', text: 'You\'re welcome.' }
          ],
          key: {
            '2': 'I\'ve forgotten the word in English.',
            '3': 'It\'s quite big, like a sheet.',
            '4': ['You use it to dry yourself', 'you use it to dry yourself'],
            '5': 'Exactly! That\'s what I\'m looking for.'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Mahsulotni qaytarish emaili',
          category: 'Writing · email (3): returning an online product',
          title: '3. Complete the email with the phrases in the box.',
          hint: 'Onlayn buyurtmani qaytarish haqidagi rasmiy xatni qutidagi iboralar bilan to‘ldiring.',
          bank: [
            'Could you please send', 'get a refund', 'I didn\'t receive',
            'I\'m afraid I\'m not happy', 'I\'d like to return',
            { text: 'recently ordered', example: true },
            'they are completely different', 'Yours sincerely'
          ],
          items: [
            { before: 'Dear Sir/Madam, Re: order number 492JM — I', example: 'recently ordered', after: 'some headphones from your online store.' },
            { before: 'I received them this morning, but', ans: 'I\'m afraid I\'m not happy', after: 'with them because they\'re damaged.' },
            { before: 'Also,', ans: 'they are completely different', after: 'from the headphones in the photo on the website.' },
            { before: 'Those were purple and they came with a purple bag.', ans: 'I didn\'t receive', after: 'the bag.' },
            { before: 'As a result,', ans: 'I\'d like to return', after: 'the headphones.' },
            { before: '', ans: 'Could you please send', after: 'me the headphones that are in the photo on the website?' },
            { before: 'If this is not possible, I would like to', ans: 'get a refund', after: '.' },
            { before: '', ans: 'Yours sincerely', after: ', Yasmin Husseini' }
          ]
        }
      ]
    }
  ]
};
