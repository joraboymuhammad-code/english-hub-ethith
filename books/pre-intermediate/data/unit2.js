window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 2,
  title: 'Inside outside',
  subtitle: 'Street life, present simple vs continuous, household objects, relative clauses, phrases with on, directions & Chemical Secret',
  lessons: [
    // ==================== 2.1 ====================
    {
      code: '2.1',
      title: 'City streets',
      pages: '10-11',
      desc: 'Vocabulary (street life) & Grammar (present simple and present continuous)',
      ican: [
        'describe lively city streets, markets and urban spaces.',
        'choose accurately between the present simple and the present continuous, including state verbs.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ko‘cha hayoti',
          category: 'Vocabulary · street life',
          title: '1. Complete the description of a city square with the words in the box.',
          hint: 'Shahar ko‘chalari va maydoniga oid so‘zlarni bo‘sh joylarga joylashtiring.',
          bank: [
            { text: 'pedestrian', example: true },
            'pavement', 'stalls', 'performer', 'statue', 'souvenirs', 'crowds'
          ],
          items: [
            { before: 'The old town centre is now a', example: 'pedestrian', after: 'area, so no cars are allowed.' },
            { before: 'Small café tables line the wide', after: 'outside the historic bakery.', ans: 'pavement' },
            { before: 'Every Saturday, local farmers set up', after: 'selling fresh fruit, honey and flowers.', ans: 'stalls' },
            { before: 'A talented street', after: 'is juggling fire rings near the fountain.', ans: 'performer' },
            { before: 'Tourists always stop to take photos beside the bronze', after: 'of the famous poet.', ans: 'statue' },
            { before: 'In the narrow lanes, small shops sell handmade pottery and', after: '.', ans: 'souvenirs' },
            { before: 'Large', after: 'gather in the square during the evening music festival.', ans: 'crowds' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Simple vs Continuous',
          category: 'Grammar · present simple vs present continuous',
          title: '2. Circle the correct verb form in each sentence.',
          hint: 'Doimiy odatlar va holat fe‘llari uchun Present Simple, hozir yoki vaqtincha davom etayotgan ishlar uchun Present Continuous tanlang.',
          items: [
            { before: 'Look! That street artist', options: ['paints', 'is painting'], after: 'a huge portrait on the pavement.', ans: 'is painting', example: true },
            { before: 'The street cleaners', options: ['start', 'are starting'], after: 'work at five o’clock every morning.', ans: 'start' },
            { before: 'Excuse me, I', options: ['look', 'am looking'], after: 'for the craft market. Is it near here?', ans: 'am looking' },
            { before: 'My brother', options: ['knows', 'is knowing'], after: 'every shortcut in this neighbourhood.', ans: 'knows' },
            { before: 'At the moment, the city council', options: ['repairs', 'is repairing'], after: 'the main bridge.', ans: 'is repairing' },
            { before: 'I', options: ['prefer', 'am preferring'], after: 'quiet side streets to noisy avenues.', ans: 'prefer' },
            { before: 'Normally she takes the tram, but this week she', options: ['cycles', 'is cycling'], after: 'to the office.', ans: 'is cycling' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Shahar xati',
          category: 'Grammar · present tenses in context',
          title: '3. Complete the postcard with the present simple or present continuous form of the verbs in brackets.',
          hint: 'Qavs ichidagi fe‘lni kontekstga qarab Present Simple yoki Present Continuous shaklida yozing.',
          items: [
            { before: 'Hi Maya! I', example: 'am sitting', after: '(sit) at a rooftop café in Lisbon right now.' },
            { before: 'Below me, a yellow tram', ans: ['is climbing', "'s climbing"], after: '(climb) the steep hill slowly.', width: 120 },
            { before: 'Usually I', ans: ['get'], after: '(get) tired in big cities, but Lisbon feels very relaxed.', width: 90 },
            { before: 'At the moment, local musicians', ans: ['are playing'], after: '(play) traditional music in the square.', width: 120 },
            { before: 'Everyone here', ans: ['seems'], after: '(seem) really friendly and helpful.', width: 100 },
            { before: 'Every morning we', ans: ['walk'], after: '(walk) down to the river for coffee.', width: 95 },
            { before: 'I', ans: ['do not want', "don't want"], after: '(not want) this holiday to end!', width: 130 }
          ]
        }
      ]
    },

    // ==================== 2.2 ====================
    {
      code: '2.2',
      title: 'In the home',
      pages: '12-13',
      desc: 'Vocabulary (household objects) & Grammar (identifying relative clauses)',
      ican: [
        'name everyday household objects and furniture accurately.',
        'define people, things and places using who, which, that and where.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Uy jihozlari',
          category: 'Vocabulary · household objects',
          title: '1. Put each household object into the room where you usually find it.',
          hint: 'Uy jihozlarini odatda qaysi xonada turishiga qarab uch guruhga ajrating.',
          buckets: ['Kitchen (Oshxona)', 'Living room (Mehmonxona)', 'Bathroom (Hammom)'],
          words: [
            { word: 'dishwasher', bucket: 0, example: true },
            { word: 'armchair', bucket: 1 },
            { word: 'towel', bucket: 2 },
            { word: 'microwave', bucket: 0 },
            { word: 'carpet', bucket: 1 },
            { word: 'washbasin', bucket: 2 },
            { word: 'saucepan', bucket: 0 },
            { word: 'bookshelf', bucket: 1 },
            { word: 'shower curtain', bucket: 2 },
            { word: 'kettle', bucket: 0 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Nisbiy olmoshlar',
          category: 'Grammar · who, which and where',
          title: '2. Complete each sentence with who, which or where.',
          hint: 'Odamlar uchun who, narsalar uchun which, joylar uchun where tanlang.',
          options: ['who', 'which', 'where'],
          items: [
            { before: 'A kettle is an appliance', after: 'boils water quickly for tea.', example: 'which' },
            { before: 'An architect is a person', after: 'designs houses and public buildings.', ans: 'who' },
            { before: 'The utility room is the place', after: 'we keep the washing machine.', ans: 'where' },
            { before: 'That is the wooden table', after: 'my grandfather built fifty years ago.', ans: 'which' },
            { before: 'Do you know the neighbour', after: 'lives in the flat upstairs?', ans: 'who' },
            { before: 'Is this the shop', after: 'you bought those colourful cushions?', ans: 'where' },
            { before: 'A duvet is a warm cover', after: 'people put on their bed in winter.', ans: 'which' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Ta‘riflar',
          category: 'Grammar · defining relative clauses',
          title: '3. Match sentence beginnings 1-7 to endings a-g.',
          hint: 'Bosh gaplarni nisbiy ergash gaplar bilan mantiqan moslang.',
          left: [
            { n: 1, text: 'A chest of drawers is a piece of furniture', example: true },
            { n: 2, text: 'A landlord is a person' },
            { n: 3, text: 'A balcony is an outside area' },
            { n: 4, text: 'A vacuum cleaner is a machine' },
            { n: 5, text: 'A flatmate is someone' },
            { n: 6, text: 'A hallway is the narrow space' },
            { n: 7, text: 'A bedside lamp is a small light' }
          ],
          right: [
            { l: 'a', text: 'who owns a house or flat and rents it to others.' },
            { l: 'b', text: 'that removes dust from carpets and floors.' },
            { l: 'c', text: 'where you can store folded clothes.', example: true },
            { l: 'd', text: 'which stands next to your bed for reading.' },
            { l: 'e', text: 'who shares an apartment and household bills with you.' },
            { l: 'f', text: 'where you leave your coat and shoes when you enter.' },
            { l: 'g', text: 'where you can sit outside on an upper floor.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'g', 4: 'b', 5: 'e', 6: 'f', 7: 'd' }
        },
        {
          type: 'word_order',
          shortTitle: 'Ergash gaplar',
          category: 'Grammar · relative clause word order',
          title: '4. Put the words in the correct order to make sentences with relative clauses.',
          hint: 'Nisbiy olmosh (who, which, that, where) o‘zi ta‘riflayotgan otdan darhol keyin kelishiga diqqat qiling.',
          items: [
            { words: ['a', 'is', 'This', 'room', 'quiet', 'where', 'work', 'I'], example: 'This is a quiet room where I work.' },
            { words: ['the', 'is', 'Who', 'woman', 'who', 'painted', 'door', 'the'], ans: 'Who is the woman who painted the door?' },
            { words: ['need', 'I', 'a', 'desk', 'which', 'has', 'drawers', 'big'], ans: 'I need a desk which has big drawers.' },
            { words: ['the', 'That', 'is', 'village', 'where', 'up', 'grew', 'she'], ans: 'That is the village where she grew up.' },
            { words: ['sofa', 'The', 'that', 'bought', 'we', 'comfortable', 'is', 'very'], ans: 'The sofa that we bought is very comfortable.' },
            { words: ['friend', 'a', 'have', 'I', 'who', 'repairs', 'clocks', 'old'], ans: 'I have a friend who repairs old clocks.' }
          ]
        }
      ]
    },

    // ==================== 2.3 ====================
    {
      code: '2.3',
      title: 'Vocabulary development',
      pages: '14',
      desc: 'Vocabulary development (phrases with on)',
      ican: [
        'understand and use common fixed prepositional phrases with on accurately.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'On iboralari',
          category: 'Vocabulary · phrases with on',
          title: '1. Match phrases with on (1-7) to their meanings (a-g).',
          hint: 'On predlogi bilan keladigan turg‘un iboralarni ularning ma‘nosi bilan bog‘lang.',
          left: [
            { n: 1, text: 'on time', example: true },
            { n: 2, text: 'on foot' },
            { n: 3, text: 'on business' },
            { n: 4, text: 'on the way' },
            { n: 5, text: 'on holiday' },
            { n: 6, text: 'on the internet' },
            { n: 7, text: 'on the left' }
          ],
          right: [
            { l: 'a', text: 'walking instead of using transport' },
            { l: 'b', text: 'travelling for work, not pleasure' },
            { l: 'c', text: 'neither early nor late, at the arranged hour', example: true },
            { l: 'd', text: 'online, using websites or apps' },
            { l: 'e', text: 'travelling towards a destination' },
            { l: 'f', text: 'located on the left-hand side' },
            { l: 'g', text: 'taking a break away from work or study' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'b', 4: 'e', 5: 'g', 6: 'd', 7: 'f' }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Kontekstda on',
          category: 'Vocabulary · phrases with on in context',
          title: '2. Complete the sentences with the phrases in the box.',
          hint: 'Har bir gap mazmuniga mos keladigan on iborasini joylashtiring.',
          bank: [
            { text: 'on the internet', example: true },
            'on time', 'on business', 'on foot', 'on the way', 'on holiday', 'on TV'
          ],
          items: [
            { before: 'I found a great second-hand bookcase', example: 'on the internet', after: 'for only thirty pounds.' },
            { before: 'In Switzerland, trains almost always depart exactly', after: '.', ans: 'on time' },
            { before: 'My manager is flying to Frankfurt', after: 'to meet a new client.', ans: 'on business' },
            { before: 'The museum is only ten minutes away, so let’s go', after: '.', ans: 'on foot' },
            { before: 'Could you buy some milk', after: 'home from work?', ans: 'on the way' },
            { before: 'Our neighbours are', after: 'in Greece for two weeks, so we are watering their plants.', ans: 'on holiday' },
            { before: 'There is a fascinating documentary about eco-cities', after: 'at nine tonight.', ans: 'on TV' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'To‘g‘ri ibora',
          category: 'Vocabulary · choosing phrases with on',
          title: '3. Choose the correct option to complete each sentence.',
          hint: 'Gap ma‘nosiga to‘liq mos keladigan on iborasini tanlang.',
          items: [
            { stem: 'Walk past the post office and the library is ___.', options: ['on the left', 'on the way', 'on foot'], ans: 'a', example: true },
            { stem: 'I bought these winter boots ___ because they were half price.', options: ['on time', 'on sale', 'on business'], ans: 'b' },
            { stem: 'Sorry I missed your call — I was ___ to the airport.', options: ['on holiday', 'on the way', 'on TV'], ans: 'b' },
            { stem: 'Do you usually book your hotel rooms ___?', options: ['on the internet', 'on the left', 'on foot'], ans: 'a' },
            { stem: 'He doesn’t own a car; he prefers exploring the town ___.', options: ['on time', 'on business', 'on foot'], ans: 'c' },
            { stem: 'Please arrive ___ because the lecture starts at nine sharp.', options: ['on time', 'on holiday', 'on the left'], ans: 'a' }
          ]
        }
      ]
    },

    // ==================== 2.4 ====================
    {
      code: '2.4',
      title: 'Speaking and writing',
      pages: '15',
      desc: 'Speaking (asking for and giving directions) & Writing (text messages)',
      ican: [
        'ask politely for directions and follow clear route instructions in a town.',
        'write and understand short, informal text messages using natural ellipsis.'
      ],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Yo‘l so‘rash',
          category: 'Speaking · asking for and giving directions',
          title: '1. Complete the conversation between a visitor and a local resident.',
          hint: 'Yo‘l so‘rash va tushuntirish iboralari yordamida suhbatni to‘ldiring.',
          bank: [
            { text: 'straight', example: true },
            'second', 'past', 'corner', 'opposite', 'left', 'far', 'welcome'
          ],
          lines: [
            { speaker: 'Visitor', side: 'a', text: 'Excuse me, could you tell me the way to the Science Museum?' },
            { speaker: 'Local', side: 'b', text: 'Of course! Go {{ex:straight}} on down this road until you reach the traffic lights.' },
            { speaker: 'Visitor', side: 'a', text: 'Okay, straight on to the lights.' },
            { speaker: 'Local', side: 'b', text: 'Then take the {{2}} turning on the right into Castle Street.' },
            { speaker: 'Visitor', side: 'a', text: 'Right into Castle Street. Is it {{3}} from there?' },
            { speaker: 'Local', side: 'b', text: 'No, not at all. Walk {{4}} the cinema and keep going for two minutes.' },
            { speaker: 'Visitor', side: 'a', text: 'And where exactly is the entrance?' },
            { speaker: 'Local', side: 'b', text: 'You’ll see a big bookshop on the {{5}}. Turn {{6}} there, and the museum is right {{7}} the park.' },
            { speaker: 'Visitor', side: 'a', text: 'That’s really clear. Thank you so much!' },
            { speaker: 'Local', side: 'b', text: 'You’re {{8}}. Enjoy your visit!' }
          ],
          key: {
            2: 'second',
            3: 'far',
            4: 'past',
            5: 'corner',
            6: 'left',
            7: 'opposite',
            8: 'welcome'
          }
        },
        {
          type: 'word_order',
          shortTitle: 'Yo‘nalish berish',
          category: 'Speaking · polite direction questions & instructions',
          title: '2. Put the words in the correct order to ask for and give directions.',
          hint: 'Xushmuomala savollar va aniq ko‘rsatma gaplarini to‘g‘ri tartibda tuzing.',
          items: [
            { words: ['is', 'me,', 'Excuse', 'station', 'where', 'the'], example: 'Excuse me, where is the station?' },
            { words: ['tell', 'you', 'Could', 'the', 'way', 'me', 'to', 'the', 'museum'], ans: 'Could you tell me the way to the museum?' },
            { words: ['the', 'Take', 'first', 'the', 'turning', 'on', 'left'], ans: 'Take the first turning on the left.' },
            { words: ['the', 'Go', 'bridge', 'across', 'turn', 'and', 'right'], ans: 'Go across the bridge and turn right.' },
            { words: ['between', 'is', 'The', 'bank', 'the', 'café', 'and', 'the', 'hotel'], ans: 'The bank is between the café and the hotel.' },
            { words: ['miss', 'can’t', 'You', 'it'], ans: 'You can’t miss it.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'SMS xabarlar',
          category: 'Writing · informal text messages',
          title: '3. Complete the missing words in these everyday text messages.',
          hint: 'Qisqa SMS xabarlardagi tushib qolgan so‘zlarni yozing (delay, meet, outside, grab, sorry, see).',
          items: [
            { before: 'Hi Amir!', example: 'Sorry', after: 'I’m running 10 mins late — bus stuck in traffic.' },
            { before: 'No worries! Shall we', ans: ['meet'], after: 'at the café at 6.15 instead?', width: 90 },
            { before: 'Perfect. Wait for me', ans: ['outside'], after: 'the main entrance if you arrive first.', width: 95 },
            { before: 'Just landed! Slight', ans: ['delay'], after: 'at baggage claim, heading to the train now.', width: 90 },
            { before: 'On my way home. Need me to', ans: ['grab', 'get', 'buy'], after: 'anything from the supermarket?', width: 90 },
            { before: 'Yes please — bread and tomatoes! Thanks a lot,', ans: ['see'], after: 'you soon.', width: 85 }
          ]
        }
      ]
    },

    // ==================== 2.5 ====================
    {
      code: '2.5',
      title: 'Review & Reading',
      pages: '16-17',
      desc: 'Reading (Chemical Secret - Pollution) & Review of Units 1 and 2',
      ican: [
        'read and understand a longer graded story extract about industrial pollution and ethical choices.',
        'review key grammar and vocabulary from Units 1 and 2.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Chemical Secret',
          category: 'Reading · Chemical Secret - Pollution',
          title: '1. Read the adapted extract about pollution and answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing, True/False belgilang va oxirgi ikki savolga qisqa javob yozing.',
          passageTitle: 'Chemical Secret: The Hidden Cost of Industrial Pollution',
          passage: [
            'John Duncan was a biologist who badly needed work to support his two young children, Christine and Andrew. When a large chemical company offered him a well-paid job at a new paint factory near the river estuary, John accepted immediately. For the first time in years, his family could afford a comfortable house with a garden, and John felt proud of the modern laboratory where he tested paint samples every day.',
            'However, a few months after production began, John noticed a worrying problem. The process that made the company’s bright new paint also produced a small amount of toxic chemical waste. Instead of paying for an expensive treatment system to clean the waste, the factory manager, David Wilson, ordered workers to pump it straight through an underground pipe into the river at night.',
            'John collected water samples from the estuary and ran careful tests in his lab. The results shocked him: even tiny amounts of the chemical could poison river fish and eventually harm local residents who ate seafood or swam near the coast. When John showed his report to David Wilson, the manager refused to stop production. He reminded John that the factory provided hundreds of local jobs and warned him that speaking to the press would destroy his career.',
            'In the years that followed, strange illnesses began to appear in the coastal town, and fishermen noticed that fewer fish returned to the estuary each spring. John realized that staying silent to protect his salary had come at a terrible price. His story has become a classic reminder of why strict environmental laws and honest scientific reporting are essential to keep our rivers and cities safe.'
          ],
          items: [
            { q: 'John Duncan worked as a biologist before joining the paint factory.', options: ['True', 'False'], ans: 'True', example: true },
            { q: 'John accepted the job mainly because he wanted to live in a big city.', options: ['True', 'False'], ans: 'False' },
            { q: 'The factory cleaned all of its toxic waste before releasing it.', options: ['True', 'False'], ans: 'False' },
            { q: 'David Wilson was willing to stop factory production after seeing John’s test results.', options: ['True', 'False'], ans: 'False' },
            { q: 'Local fishermen later noticed a drop in the number of fish in the estuary.', options: ['True', 'False'], ans: 'True' },
            { q: 'The story suggests that environmental laws and honest reporting protect communities.', options: ['True', 'False'], ans: 'True' },
            { q: 'What did the factory pump into the river at night? (two words)', input: true, ans: ['chemical waste', 'toxic waste', 'toxic chemical waste'] },
            { q: 'What is the name of the factory manager who ignored John’s warning?', input: true, ans: ['David Wilson', 'Wilson'] }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Takrorlash 1-2',
          category: 'Review · Units 1 and 2 grammar',
          title: '2. Choose the correct option to review grammar from Units 1 and 2.',
          hint: '1 va 2-bo‘lim grammatikasini (savollar, Present Simple/Continuous, nisbiy olmoshlar) tekshiring.',
          items: [
            { stem: 'How often ___ your flatmate cook dinner?', options: ['is', 'does', 'do'], ans: 'b', example: true },
            { stem: 'Who ___ you that funny text message earlier?', options: ['sent', 'did send', 'was send'], ans: 'a' },
            { stem: 'We ___ late for our morning English class.', options: ['are hardly ever', 'hardly ever are', 'hardly are ever'], ans: 'a' },
            { stem: 'Be quiet, please! The baby ___ in the next room.', options: ['sleeps', 'sleep', 'is sleeping'], ans: 'c' },
            { stem: 'I ___ what this street sign means.', options: ["am not understanding", "don't understand", "not understand"], ans: 'b' },
            { stem: 'That’s the coffee shop ___ I met my best friend.', options: ['which', 'who', 'where'], ans: 'c' },
            { stem: 'A neighbour is a person ___ lives near your house.', options: ['which', 'who', 'where'], ans: 'b' },
            { stem: 'They travel to Germany twice a year ___ business.', options: ['in', 'at', 'on'], ans: 'c' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yakuniy mashq',
          category: 'Review · Units 1 and 2 in context',
          title: '3. Complete the short article with ONE word in each gap.',
          hint: 'Matndagi bo‘sh joylarga bittadan mos so‘z yozing (for, on, is, where, who, do).',
          items: [
            { before: 'Every Sunday morning, I go', example: 'for', after: 'a long walk through the old market.' },
            { before: 'I love walking', ans: ['on'], after: 'foot because you notice details you miss in a car.', width: 80 },
            { before: 'Right now, a talented musician', ans: ['is'], after: 'playing the violin beside the stone fountain.', width: 80 },
            { before: 'Near the square, there is a small bakery', ans: ['where'], after: 'they sell warm cinnamon rolls.', width: 95 },
            { before: 'The woman', ans: ['who', 'that'], after: 'runs the bakery always greets customers with a smile.', width: 90 },
            { before: 'I usually buy a loaf of bread', ans: ['on'], after: 'the way back to my flat.', width: 80 },
            { before: 'What', ans: ['do'], after: 'you normally do on a relaxing Sunday morning?', width: 80 }
          ]
        }
      ]
    }
  ]
};
