window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 7,
  title: 'Travel',
  subtitle: 'Future journeys, will/might predictions, travel plans, indefinite pronouns, -ed/-ing adjectives, checking into a hotel & short notes',
  lessons: [
    // ==================== 7.1 ====================
    {
      code: '7.1',
      title: 'Future journeys',
      pages: '46-47',
      desc: 'Vocabulary (transport) & Grammar (prediction: will, won\'t, might, might not)',
      ican: ['talk about transport problems and future travel trends.', 'make predictions using will, won\'t, might and might not.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Transport so‘zlari',
          category: 'Vocabulary · transport',
          title: '1. Complete the sentences with the transport words in the box.',
          hint: 'Tepadagi transportga oid so‘zlarni gap ma’nosiga mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'commute', example: true }, 'traffic jam', 'public transport', 'fuel',
            'pollution', 'crowded', 'delay', 'fare'
          ],
          items: [
            { before: 'Every morning I', example: 'commute', after: 'from my town into the city centre by train.' },
            { before: 'We were stuck in a huge', ans: 'traffic jam', after: 'on the motorway for over an hour.' },
            { before: 'Taking', ans: 'public transport', after: 'like buses and trams is much greener than driving alone.' },
            { before: 'Electric buses do not use petrol or diesel', ans: 'fuel', after: ', so they are quieter.' },
            { before: 'Air', ans: 'pollution', after: 'in big cities drops noticeably when fewer cars enter the centre.' },
            { before: 'The 8 a.m. underground train is always so', ans: 'crowded', after: 'that nobody can find a seat.' },
            { before: 'Because of heavy snow, there was a two-hour', ans: 'delay', after: 'before our flight took off.' },
            { before: 'The train', ans: 'fare', after: 'is much cheaper if you book your ticket two weeks in advance.' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Will / Might',
          category: 'Grammar · predictions (will, won\'t, might, might not)',
          title: '2. Circle the best modal verb for each prediction.',
          hint: 'Aniq ishonch bilan bashorat qilish uchun will / won\'t, ehtimollik (balki) uchun might / might not tanlang.',
          items: [
            { before: 'I am completely sure that electric cars', options: ['will', 'might not'], after: 'become much cheaper in the next ten years.', ans: 'will', example: true },
            { before: 'Take an umbrella — it is cloudy, so it', options: ['will definitely', 'might'], after: 'rain while we are walking to the station.', ans: 'might' },
            { before: 'Don\'t worry, the bus runs every five minutes, so we', options: ["won't", 'will'], after: 'miss the start of the film.', ans: "won't" },
            { before: 'Some experts think driverless taxis', options: ['might', "won't"], after: 'replace private cars in busy city centres, though nobody is certain yet.', ans: 'might' },
            { before: 'I am not sure about Friday; I', options: ['will', 'might not'], after: 'have time to drive you to the airport.', ans: 'might not' },
            { before: 'There is a strike on the railway tomorrow, so the roads', options: ['will', 'might not'], after: 'definitely be busier than usual.', ans: 'will' },
            { before: 'With high-speed trains across Europe, fewer people', options: ["won't", 'might'], after: 'choose short flights in the future.', ans: 'might' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Bashorat tartibi',
          category: 'Grammar · word order with will and might',
          title: '3. Put the words in the correct order to make predictions and questions.',
          hint: 'Savol gaplarda Will egadan oldin keladi; probably odatda will dan keyin, won\'t dan oldin qo‘yiladi.',
          items: [
            { words: ['cars', 'fly', 'Will', 'in', 'the', 'future?'], example: 'Will cars fly in the future?' },
            { words: ['probably', 'will', 'Trains', 'faster', 'become', 'much.'], ans: 'Trains will probably become much faster.' },
            { words: ['might', 'traffic', 'be', 'later', 'There', 'heavy.'], ans: 'There might be heavy traffic later.' },
            { words: ['need', 'in', '2050', 'People', 'won\'t', 'petrol.'], ans: "People won't need petrol in 2050." },
            { words: ['might', 'arrive', 'The', 'not', 'on', 'ferry', 'time.'], ans: 'The ferry might not arrive on time.' },
            { words: ['travel', 'How', 'people', 'will', 'to', 'work?'], ans: 'How will people travel to work?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Kelajak rejalari',
          category: 'Grammar · writing predictions',
          title: '4. Complete the predictions with will, won\'t, might or might not and the verb in (brackets).',
          hint: 'Qavsdagi ko‘rsatmaga (sure = will/won\'t, possible = might/might not) qarab to‘liq shakl yozing.',
          items: [
            { before: 'I am sure more people', example: 'will cycle', after: '(cycle — sure) to work when the new bike lanes open.' },
            { before: 'It is possible that we', ans: 'might take', after: '(take — possible) the overnight ferry instead of flying.' },
            { before: 'I am certain that petrol cars', ans: ["won't disappear", 'will not disappear'], after: '(not disappear — sure) completely next year.' },
            { before: 'There is a chance the coach', ans: 'might not stop', after: '(not stop — possible) at the small village if nobody gets off.' },
            { before: 'In twenty years, smart tickets on phones', ans: 'will replace', after: '(replace — sure) paper tickets everywhere.' },
            { before: 'Perhaps scientists', ans: 'might invent', after: '(invent — possible) silent passenger planes one day.' },
            { before: 'Do not buy that map; you', ans: ["won't need", 'will not need'], after: '(not need — sure) it because my phone has offline GPS.' }
          ]
        }
      ]
    },

    // ==================== 7.2 ====================
    {
      code: '7.2',
      title: 'Travel plans',
      pages: '48-49',
      desc: 'Vocabulary (holidays) & Grammar (indefinite pronouns: someone, anyone, everyone, no one, something, everywhere, nowhere)',
      ican: ['talk about holiday plans, accommodation and sightseeing.', 'use indefinite pronouns accurately in statements, negatives and questions.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Ta’til lug‘ati',
          category: 'Vocabulary · holidays',
          title: '1. Match the holiday words and phrases 1-6 to their meanings a-f.',
          hint: 'Sayyohlik va ta’tilga oid so‘zlarni ularning aniq izohiga chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'accommodation', example: true },
            { n: 2, text: 'sightseeing' },
            { n: 3, text: 'souvenir' },
            { n: 4, text: 'luggage' },
            { n: 5, text: 'book in advance' },
            { n: 6, text: 'guidebook' }
          ],
          right: [
            { l: 'a', text: 'the suitcases and bags you carry when you travel' },
            { l: 'b', text: 'visiting famous places and monuments as a tourist' },
            { l: 'c', text: 'a place to stay, such as a hotel, hostel or holiday flat', example: true },
            { l: 'd', text: 'reserve a ticket or room before the date you need it' },
            { l: 'e', text: 'a book with maps and advice for visitors to a city or country' },
            { l: 'f', text: 'a small object you buy to remember a holiday' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'f', 4: 'a', 5: 'd', 6: 'e' }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Noma’lum olmoshlar',
          category: 'Grammar · indefinite pronouns',
          title: '2. Complete each sentence with the correct indefinite pronoun.',
          hint: 'Darak gaplarda some-, savol va inkor gaplarda any-, inkor ma’noli darak fe’llar bilan no-, barcha uchun every- tanlang.',
          items: [
            { before: 'Let\'s go', example: 'somewhere', after: 'warm and sunny for our winter holiday.', options: ['somewhere', 'anywhere', 'nowhere'] },
            { before: 'Did', ans: 'anyone', after: 'remember to pack the travel adaptor?', options: ['someone', 'anyone', 'no one'] },
            { before: 'We looked', ans: 'everywhere', after: 'in the hotel room, but we could not find my passport.', options: ['somewhere', 'everywhere', 'nowhere'] },
            { before: 'There is', ans: 'nothing', after: 'better than drinking fresh mint tea by the sea.', options: ['anything', 'something', 'nothing'] },
            { before: 'I didn\'t buy', ans: 'anything', after: 'at the airport because the duty-free shops were too expensive.', options: ['something', 'anything', 'nothing'] },
            { before: 'Almost', ans: 'everyone', after: 'on our guided tour spoke at least two languages.', options: ['everyone', 'anyone', 'no one'] },
            { before: 'The village was so quiet at midnight that there was', ans: 'no one', after: 'in the streets.', options: ['anyone', 'someone', 'no one'] }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato olmosh',
          category: 'Grammar · avoiding double negatives with indefinite pronouns',
          title: '3. Tap the INCORRECT indefinite pronoun in each sentence to cross it out.',
          hint: 'Ingliz tilida bitta gapda ikkita inkor bo‘lmaydi (didn\'t see nobody — XATO, didn\'t see anybody — TO‘G‘RI). Noto‘g‘ri shaklni ustidan chizing.',
          items: [
            { before: 'We didn\'t go', pair: ['anywhere', 'nowhere'], after: 'on Sunday because it poured with rain.', wrongIdx: 1, example: true },
            { before: 'There wasn\'t', pair: ['nothing', 'anything'], after: 'left on the breakfast buffet at 10 a.m.', wrongIdx: 0 },
            { before: 'I think', pair: ['someone', 'anyone'], after: 'left their green rucksack on the coach.', wrongIdx: 1 },
            { before: 'She doesn\'t know', pair: ['nobody', 'anybody'], after: 'in Barcelona yet.', wrongIdx: 0 },
            { before: 'Are we going', pair: ['somewhere', 'anywhere'], after: 'nice for dinner tonight?', wrongIdx: 0 },
            { before: 'There is', pair: ['nowhere', 'anywhere'], after: 'to park near the old harbour in July.', wrongIdx: 1 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Sayohat kundaligi',
          category: 'Grammar · indefinite pronouns in context',
          title: '4. Complete the travel blog with words from the box: everyone, everywhere, no one, nothing, someone, something, somewhere.',
          hint: 'Har bir gap ma’nosiga mos noma’lum olmoshni (someone, something, somewhere, everyone, everywhere, no one, nothing) yozing.',
          items: [
            { before: 'Last summer we wanted to visit', example: 'somewhere', after: 'completely different from the usual beach resorts.' },
            { before: 'A colleague told us about a peaceful valley in northern Wales where', ans: 'no one', after: 'ever seems to be in a hurry.' },
            { before: 'As soon as we stepped off the train,', ans: 'someone', after: 'from the guesthouse met us with a warm smile.' },
            { before: 'The green hills stretched', ans: 'everywhere', after: 'we looked, with sheep grazing beside stone walls.' },
            { before: 'Every evening', ans: 'everyone', after: 'in the guesthouse gathered around the fireplace to share walking tips.' },
            { before: 'On the third day, we discovered', ans: 'something', after: 'amazing: a hidden waterfall behind an old bridge.' },
            { before: 'Honestly,', ans: 'nothing', after: 'beats fresh mountain air after a busy year in the city.' }
          ]
        }
      ]
    },

    // ==================== 7.3 ====================
    {
      code: '7.3',
      title: 'Vocabulary development',
      pages: '50',
      desc: 'Vocabulary development (-ed and -ing adjectives)',
      ican: ['distinguish clearly between -ed adjectives (feelings) and -ing adjectives (causes).', 'describe travel experiences and emotions accurately.'],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: '-ed yoki -ing',
          category: 'Vocabulary · -ed and -ing adjectives',
          title: '1. Circle the correct adjective (-ed or -ing) in each sentence.',
          hint: '-ed sifatlar insonning his-tuyg‘usini (I felt tired), -ing sifatlar esa bu tuyg‘uni uyg‘otgan narsa/hodisani (a tiring flight) bildiradi.',
          items: [
            { before: 'After a twelve-hour flight, all the passengers felt completely', options: ['tired', 'tiring'], after: '.', ans: 'tired', example: true },
            { before: 'Our boat trip past the glaciers in Norway was truly', options: ['amazed', 'amazing'], after: '!', ans: 'amazing' },
            { before: 'I was really', options: ['disappointed', 'disappointing'], after: 'when the famous art museum was closed for repairs.', ans: 'disappointed' },
            { before: 'The underground map in Tokyo looked quite', options: ['confused', 'confusing'], after: 'at first, but we soon learnt it.', ans: 'confusing' },
            { before: 'The children are so', options: ['excited', 'exciting'], after: 'about sleeping in a tent for the first time.', ans: 'excited' },
            { before: 'Sitting on a quiet beach listening to the waves is wonderfully', options: ['relaxed', 'relaxing'], after: '.', ans: 'relaxing' },
            { before: 'It is really', options: ['annoyed', 'annoying'], after: 'when people talk loudly on their phones on a quiet train.', ans: 'annoying' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Sifat yasash',
          category: 'Vocabulary · forming -ed and -ing adjectives',
          title: '2. Complete the sentences with the -ed or -ing adjective form of the verb in (brackets).',
          hint: 'Qavsdagi fe’ldan gap ma’nosiga mos -ed yoki -ing sifat yasab yozing.',
          items: [
            { before: 'We got', example: 'bored', after: '(bore) waiting four hours at the departure gate.' },
            { before: 'Walking across the narrow rope bridge over the canyon was', ans: 'frightening', after: '(frighten)!' },
            { before: 'I was', ans: 'surprised', after: '(surprise) to see how cheap the local street food was.' },
            { before: 'Climbing up to the castle in thirty-degree heat was very', ans: 'tiring', after: '(tire).' },
            { before: 'She was', ans: 'amazed', after: '(amaze) by the colourful mosaic tiles in Samarkand.' },
            { before: 'The museum audio guide was so', ans: 'interesting', after: '(interest) that we stayed for three hours.' },
            { before: 'He felt', ans: 'embarrassed', after: '(embarrass) when he accidentally boarded the wrong bus.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xatoni toping',
          category: 'Vocabulary · -ed and -ing accuracy',
          title: '3. Tap the INCORRECT adjective in each sentence to cross it out.',
          hint: 'Har bir gapda noto‘g‘ri ishlatilgan (-ed yoki -ing) sifatni bosib ustidan chizing.',
          items: [
            { before: 'The film on the plane was so', pair: ['bored', 'boring'], after: 'that I fell asleep after ten minutes.', wrongIdx: 0, example: true },
            { before: 'We felt very', pair: ['relaxed', 'relaxing'], after: 'after a week in the mountain spa.', wrongIdx: 1 },
            { before: 'The sudden storm during our ferry crossing was', pair: ['frightened', 'frightening'], after: '.', wrongIdx: 0 },
            { before: 'Our tour guide was', pair: ['annoyed', 'annoying'], after: 'because two travellers arrived thirty minutes late.', wrongIdx: 1 },
            { before: 'It was a', pair: ['disappointed', 'disappointing'], after: 'hotel — the pool was empty and the Wi-Fi failed.', wrongIdx: 0 },
            { before: 'Are you', pair: ['interested', 'interesting'], after: 'in joining our walking tour of the old quarter?', wrongIdx: 1 }
          ]
        }
      ]
    },

    // ==================== 7.4 ====================
    {
      code: '7.4',
      title: 'Speaking and writing',
      pages: '51',
      desc: 'Speaking (checking into a hotel) & Writing (short notes and messages)',
      ican: ['check into a hotel and ask polite questions at reception.', 'write clear, natural short notes and messages.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Mehmonxonada',
          category: 'Speaking · checking into a hotel',
          title: '1. Match the receptionist\'s questions and statements 1-6 to the guest\'s replies a-f.',
          hint: 'Mehmonxona qabulxonasidagi savol va gaplarni mehmonning mos javoblariga bog‘lang.',
          left: [
            { n: 1, text: 'Good evening. Do you have a reservation?', example: true },
            { n: 2, text: 'Could I see your passport and credit card, please?' },
            { n: 3, text: 'You\'re in room 408 on the fourth floor. Here\'s your key card.' },
            { n: 4, text: 'Breakfast is served in the dining room from 7 to 10 a.m.' },
            { n: 5, text: 'Would you like any help with your luggage?' },
            { n: 6, text: 'Check-out is at eleven o\'clock tomorrow morning.' }
          ],
          right: [
            { l: 'a', text: 'Great, thanks. Is breakfast included in the price?' },
            { l: 'b', text: 'Yes, here they are. Do I need to pay now?' },
            { l: 'c', text: 'Yes, it\'s under the name Karimov, for two nights.', example: true },
            { l: 'd', text: 'No thanks, I only have one small backpack.' },
            { l: 'e', text: 'Okay, could we leave our bags at reception after eleven?' },
            { l: 'f', text: 'Thank you. Where are the lifts, please?' }
          ],
          key: { 1: 'c', 2: 'b', 3: 'f', 4: 'a', 5: 'd', 6: 'e' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Ro‘yxatdan o‘tish',
          category: 'Speaking · hotel reception conversation',
          title: '2. Complete the hotel check-in conversation with the phrases in the box.',
          hint: 'Tepadagi mehmonxona iboralarini suhbatdagi bo‘sh joylarga tortib qo‘ying yoki yozing.',
          bank: [
            { text: 'booked a double room', example: true }, 'fill in this form', 'sign at the bottom',
            'Wi-Fi password', 'What time is', 'a quiet room', 'Enjoy your stay!'
          ],
          lines: [
            { speaker: 'Guest', side: 'a', text: "Hello! I {{ex:booked a double room}} online under the name Sophia Adams." },
            { speaker: 'Receptionist', side: 'b', text: "Welcome, Ms Adams! Let me check... Yes, three nights. Did you request {{1}} away from the main street?" },
            { speaker: 'Guest', side: 'a', text: "Yes, I did! Thank you for remembering." },
            { speaker: 'Receptionist', side: 'b', text: "Could you just {{2}} with your address and {{3}}, please?" },
            { speaker: 'Guest', side: 'a', text: "Of course. By the way, {{4}} breakfast served?" },
            { speaker: 'Receptionist', side: 'b', text: "From half past six until ten every morning." },
            { speaker: 'Guest', side: 'a', text: "Lovely. And could you tell me the {{5}}?" },
            { speaker: 'Receptionist', side: 'b', text: "It's printed right inside your key card holder. {{6}}" }
          ],
          key: {
            '1': 'a quiet room',
            '2': 'fill in this form',
            '3': 'sign at the bottom',
            '4': 'What time is',
            '5': 'Wi-Fi password',
            '6': 'Enjoy your stay!'
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Qisqa xabarlar',
          category: 'Writing · short notes and messages',
          title: '3. Choose the most natural short note or message for each travel situation.',
          hint: 'Har bir sayohat vaziyati uchun eng qisqa, tushunarli va tabiiy xabarni tanlang.',
          items: [
            {
              q: 'You left your room key at reception for your friend who arrives later.',
              options: [
                'Hi Sam — left spare key at reception. Gone to get coffee, back at 4! Mia',
                'Dear Mr Sam, I am writing to formally announce the location of the room key.',
                'Receptionist has coffee at 4 o\'clock tomorrow morning.'
              ],
              ans: 'Hi Sam — left spare key at reception. Gone to get coffee, back at 4! Mia'
            },
            {
              q: 'Your flight has been delayed by 40 minutes and you want to text your host.',
              options: [
                'Flight delayed 40 mins! Should reach station around 8.30. Sorry!',
                'My aeroplane will not be flying during the next calendar year.',
                'I am pleased to inform you that I checked out of the hotel.'
              ],
              ans: 'Flight delayed 40 mins! Should reach station around 8.30. Sorry!'
            },
            {
              q: 'Which words are normally omitted to make a handwritten note shorter?',
              options: [
                'Subject pronouns and auxiliary verbs like "I have" or "It is" (e.g., "Gone to museum").',
                'The time and meeting place.',
                'All nouns and verbs.'
              ],
              ans: 'Subject pronouns and auxiliary verbs like "I have" or "It is" (e.g., "Gone to museum").'
            },
            {
              q: 'You want to remind your travel partner not to forget the train tickets.',
              options: [
                'Don\'t forget train tickets + passports! Meet u in lobby at 7.15.',
                'Tickets were very expensive in 1995.',
                'Yours sincerely, please check your luggage weight.'
              ],
              ans: 'Don\'t forget train tickets + passports! Meet u in lobby at 7.15.'
            },
            {
              q: 'What does "ASAP" mean in a short travel message?',
              options: [
                'As soon as possible',
                'At seven after breakfast',
                'All suitcases are packed'
              ],
              ans: 'As soon as possible'
            },
            {
              q: 'You want to thank a friend who let you stay in their flat over the weekend.',
              options: [
                'Thanks so much for having me! Left keys on kitchen table. See u soon!',
                'Where is the nearest luggage locker in this building?',
                'Could I have a refund for my stay, please?'
              ],
              ans: 'Thanks so much for having me! Left keys on kitchen table. See u soon!'
            }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Sayohat guruhlari',
          category: 'Vocabulary · Unit 7 travel categories',
          title: '4. Sort the travel words into Transport, Hotel & Stay, and Sightseeing & Holidays.',
          hint: 'Sayohatga oid so‘zlarni Transport, Mehmonxona (Hotel & Stay) va Diqqatga sazovor joylar (Sightseeing & Holidays) guruhlariga ajrating.',
          buckets: ['Transport', 'Hotel & Stay', 'Sightseeing & Holidays'],
          words: [
            { word: 'ferry', bucket: 0, example: true },
            { word: 'motorway', bucket: 0 },
            { word: 'fare', bucket: 0 },
            { word: 'commute', bucket: 0 },
            { word: 'reception', bucket: 1 },
            { word: 'key card', bucket: 1 },
            { word: 'check-out', bucket: 1 },
            { word: 'double room', bucket: 1 },
            { word: 'souvenir', bucket: 2 },
            { word: 'guidebook', bucket: 2 },
            { word: 'sunbathe', bucket: 2 },
            { word: 'resort', bucket: 2 }
          ]
        }
      ]
    }
  ]
};
