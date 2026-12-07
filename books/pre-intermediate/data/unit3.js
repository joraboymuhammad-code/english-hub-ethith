window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 3,
  title: 'Going up, going down',
  subtitle: 'Movement, past simple, adjectives for feelings, past continuous, adverbs of manner & telling a story',
  lessons: [
    // ==================== 3.1 ====================
    {
      code: '3.1',
      title: 'Going up',
      pages: '18-19',
      desc: 'Vocabulary (movement) & Grammar (past simple)',
      ican: [
        'use verbs and prepositions of movement to describe journeys and adventures.',
        'use regular and irregular past simple forms in positive, negative and question sentences.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Harakat fe‘llari',
          category: 'Vocabulary · movement verbs and prepositions',
          title: '1. Match movement phrases 1-7 to the matching situations a-g.',
          hint: 'Harakat fe‘llari va predloglarini ularning aniq vaziyati bilan bog‘lang.',
          left: [
            { n: 1, text: 'climb up', example: true },
            { n: 2, text: 'dive into' },
            { n: 3, text: 'take off' },
            { n: 4, text: 'fall off' },
            { n: 5, text: 'walk through' },
            { n: 6, text: 'jump over' },
            { n: 7, text: 'land on' }
          ],
          right: [
            { l: 'a', text: 'a cold mountain lake from a wooden pier' },
            { l: 'b', text: 'a low garden fence to fetch a football' },
            { l: 'c', text: 'a steep ladder onto the roof', example: true },
            { l: 'd', text: 'the runway smoothly in a passenger plane' },
            { l: 'e', text: 'from the airport and rise into the clouds' },
            { l: 'f', text: 'a bicycle while turning a wet corner' },
            { l: 'g', text: 'a quiet forest path to reach the cabin' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'f', 5: 'g', 6: 'b', 7: 'd' }
        },
        {
          type: 'word_classify',
          shortTitle: 'Past Simple shakllari',
          category: 'Grammar · regular and irregular past simple verbs',
          title: '2. Classify the past simple verbs into regular and irregular groups.',
          hint: 'O‘tgan zamon fe‘llarini to‘g‘ri (-ed) va noto‘g‘ri (irregular) guruhlarga ajrating.',
          buckets: ['Regular (-ed)', 'Irregular (Noto‘g‘ri)'],
          words: [
            { word: 'climbed', bucket: 0, example: true },
            { word: 'flew', bucket: 1 },
            { word: 'landed', bucket: 0 },
            { word: 'rose', bucket: 1 },
            { word: 'dropped', bucket: 0 },
            { word: 'fell', bucket: 1 },
            { word: 'jumped', bucket: 0 },
            { word: 'sank', bucket: 1 },
            { word: 'crossed', bucket: 0 },
            { word: 'broke', bucket: 1 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Parvoz hikoyasi',
          category: 'Grammar · past simple in context',
          title: '3. Complete the story about a stratospheric balloon jump using the past simple of the verbs in brackets.',
          hint: 'Qavs ichidagi fe‘llarni Past Simple shaklida yozing (tasdiq yoki inkor).',
          items: [
            { before: 'In October 2012, Felix Baumgartner', example: 'rose', after: '(rise) 39 kilometres above Earth inside a special capsule.' },
            { before: 'A giant helium balloon', ans: ['carried'], after: '(carry) him slowly into the stratosphere.', width: 105 },
            { before: 'When he opened the capsule door, he', ans: ['stood'], after: '(stand) on a tiny step outside.', width: 100 },
            { before: 'He', ans: ['did not hesitate', "didn't hesitate"], after: '(not hesitate) for long before jumping into space.', width: 145 },
            { before: 'During the fall, he', ans: ['broke'], after: '(break) the sound barrier without an aircraft.', width: 100 },
            { before: 'After four minutes, his parachute', ans: ['opened'], after: '(open) safely above New Mexico.', width: 105 },
            { before: 'Millions of viewers', ans: ['watched'], after: '(watch) live as he landed on his feet.', width: 105 }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Past Simple savollari',
          category: 'Grammar · past simple questions and negatives',
          title: '4. Put the words in the correct order to make past simple sentences and questions.',
          hint: 'Past Simple savollarida Did + ega + fe‘lning asosiy shakli ishlatilishiga e‘tibor bering.',
          items: [
            { words: ['the', 'did', 'When', 'flight', 'off', 'take'], example: 'When did the flight take off?' },
            { words: ['did', 'Where', 'land', 'the', 'balloon'], ans: 'Where did the balloon land?' },
            { words: ['mountain', 'They', 'not', 'did', 'climb', 'the'], ans: 'They did not climb the mountain.' },
            { words: ['you', 'Did', 'afraid', 'feel', 'at', 'the', 'top'], ans: 'Did you feel afraid at the top?' },
            { words: ['hours', 'took', 'It', 'three', 'to', 'reach', 'the', 'summit'], ans: 'It took three hours to reach the summit.' },
            { words: ['fall', 'How', 'fast', 'did', 'he'], ans: 'How fast did he fall?' }
          ]
        }
      ]
    },

    // ==================== 3.2 ====================
    {
      code: '3.2',
      title: 'What were you doing?',
      pages: '20-21',
      desc: 'Vocabulary (adjectives for describing feelings) & Grammar (past simple and past continuous)',
      ican: [
        'use a wide range of adjectives to describe emotional reactions.',
        'combine the past continuous and past simple to narrate background events and interruptions.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'His-tuyg‘ular',
          category: 'Vocabulary · adjectives for describing feelings',
          title: '1. Complete the sentences with the feelings adjectives in the box.',
          hint: 'Har bir vaziyatga mos keladigan his-tuyg‘u sifatini qutidan tanlang.',
          bank: [
            { text: 'relieved', example: true },
            'anxious', 'embarrassed', 'exhausted', 'guilty', 'lonely', 'disappointed'
          ],
          items: [
            { before: 'We were really', example: 'relieved', after: 'when the airline finally found our lost suitcases.' },
            { before: 'Nadia felt', after: 'before her driving test, so she couldn’t eat breakfast.', ans: 'anxious' },
            { before: 'I was so', after: 'when I called my new boss by the wrong name!', ans: 'embarrassed' },
            { before: 'After hiking eighteen kilometres in the hills, everyone felt completely', after: '.', ans: 'exhausted' },
            { before: 'He felt', after: 'because he forgot to reply to his mother’s birthday message.', ans: 'guilty' },
            { before: 'During her first month in a foreign city, she sometimes felt', after: 'at weekends.', ans: 'lonely' },
            { before: 'The fans were', after: 'when heavy rain forced the organisers to cancel the concert.', ans: 'disappointed' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Past Simple vs Continuous',
          category: 'Grammar · past simple vs past continuous',
          title: '2. Circle the correct verb form in each sentence.',
          hint: 'Davom etib turgan fon harakati uchun Past Continuous, uni bo‘lib qo‘ygan qisqa harakat uchun Past Simple tanlang.',
          items: [
            { before: 'I', options: ['walked', 'was walking'], after: 'home from work when it suddenly began to snow.', ans: 'was walking', example: true },
            { before: 'While we were having dinner, the lights', options: ['went', 'were going'], after: 'out across the street.', ans: 'went' },
            { before: 'What', options: ['did you do', 'were you doing'], after: 'at eight o’clock yesterday evening?', ans: 'were you doing' },
            { before: 'She dropped her phone while she', options: ['ran', 'was running'], after: 'to catch the tram.', ans: 'was running' },
            { before: 'The sun', options: ['shone', 'was shining'], after: 'and birds were singing when we woke up.', ans: 'was shining' },
            { before: 'When the fire alarm rang, the students', options: ['left', 'were leaving'], after: 'the building immediately.', ans: 'left' },
            { before: 'I didn’t hear the doorbell because I', options: ['listened', 'was listening'], after: 'to music with headphones.', ans: 'was listening' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ikki zamon farqi',
          category: 'Grammar · combining past continuous and past simple',
          title: '3. Complete each sentence with the past continuous or past simple form of the verbs in brackets.',
          hint: 'Har bir gapda qavs ichidagi ikkita fe‘lni mos o‘tgan zamon shaklida yozing.',
          items: [
            {
              blanks: [
                { before: 'While Tariq', example: 'was driving', after: '(drive) to the airport, he' },
                { before: '', example: 'saw', after: '(see) a rainbow.' }
              ]
            },
            {
              blanks: [
                { before: 'We', ans: ['were waiting'], after: '(wait) at the bus stop when an old school friend', width: 120 },
                { before: '', ans: ['walked'], after: '(walk) past.', width: 95 }
              ]
            },
            {
              blanks: [
                { before: 'Maya', ans: ['hurt'], after: '(hurt) her ankle while she', width: 90 },
                { before: '', ans: ['was skiing'], after: '(ski) in Austria.', width: 115 }
              ]
            },
            {
              blanks: [
                { before: 'As I', ans: ['was carrying'], after: '(carry) the shopping upstairs, the paper bag', width: 120 },
                { before: '', ans: ['broke', 'ripped', 'tore'], after: '(break).', width: 90 }
              ]
            },
            {
              blanks: [
                { before: 'They', ans: ['were talking'], after: '(talk) quietly in the library when a phone', width: 120 },
                { before: '', ans: ['rang'], after: '(ring) loudly.', width: 90 }
              ]
            },
            {
              blanks: [
                { before: 'When the taxi', ans: ['arrived'], after: '(arrive), I', width: 100 },
                { before: '', ans: ['was still packing', 'was packing'], after: '(pack) my suitcase.', width: 130 }
              ]
            }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Xato shakl',
          category: 'Grammar · past narrative error check',
          title: '4. Cross out the INCORRECT word or verb form in each sentence.',
          hint: 'O‘tgan zamon hikoyasidagi noto‘g‘ri so‘z yoki fe‘l shaklini ustiga bosib o‘chiring.',
          items: [
            { before: 'She was reading a book', pair: ['when', 'while', 'before'], after: 'the power cut happened.', wrongIdx: 1, example: true },
            { before: 'They', pair: ['were', 'was', 'had been'], after: 'cycling along the river at 6 p.m.', wrongIdx: 1 },
            { before: 'I', pair: ['was knowing', 'knew', 'realized'], after: 'the answer immediately.', wrongIdx: 0 },
            { before: 'He broke his glasses while he', pair: ['was playing', 'played', 'were playing'], after: 'basketball.', wrongIdx: 2 },
            { before: 'What were you', pair: ['doing', 'making', 'do'], after: 'when the storm started?', wrongIdx: 2 },
            { before: 'We felt', pair: ['pleased', 'relieved', 'embarrassing'], after: 'after passing the final exam.', wrongIdx: 2 }
          ]
        }
      ]
    },

    // ==================== 3.3 ====================
    {
      code: '3.3',
      title: 'Vocabulary development',
      pages: '22',
      desc: 'Vocabulary development (adverbs of manner)',
      ican: [
        'form regular and irregular adverbs of manner from adjectives accurately.',
        'distinguish between adjectives and adverbs of manner in natural sentences.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ravish turlari',
          category: 'Vocabulary · regular and irregular adverbs of manner',
          title: '1. Classify the adverbs of manner into regular (-ly / -ily) and irregular forms.',
          hint: 'Holat ravishlarini -ly/-ily qo‘shimchali to‘g‘ri va noto‘g‘ri shakllarga ajrating.',
          buckets: ['Regular (-ly / -ily)', 'Irregular (Noto‘g‘ri)'],
          words: [
            { word: 'carefully', bucket: 0, example: true },
            { word: 'well', bucket: 1 },
            { word: 'politely', bucket: 0 },
            { word: 'fast', bucket: 1 },
            { word: 'easily', bucket: 0 },
            { word: 'hard', bucket: 1 },
            { word: 'quietly', bucket: 0 },
            { word: 'late', bucket: 1 },
            { word: 'angrily', bucket: 0 },
            { word: 'quickly', bucket: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Ravish yasash',
          category: 'Vocabulary · forming adverbs of manner',
          title: '2. Complete each sentence with the correct adverb of manner formed from the adjective in brackets.',
          hint: 'Qavs ichidagi sifatdan to‘g‘ri holat ravishi yasang (ba‘zilari noto‘g‘ri shaklda bo‘ladi).',
          items: [
            { before: 'Please read the safety instructions', example: 'carefully', after: '(careful) before you start.' },
            { before: 'Our guide spoke English very', ans: ['well'], after: '(good) and answered every question.', width: 95 },
            { before: 'She solved the logic puzzle', ans: ['easily'], after: '(easy) in under two minutes.', width: 100 },
            { before: 'The train was travelling too', ans: ['fast'], after: '(fast) for us to read the station signs.', width: 95 },
            { before: 'The waiter smiled and asked', ans: ['politely'], after: '(polite) if we wanted dessert.', width: 105 },
            { before: 'Everyone worked', ans: ['hard'], after: '(hard) to finish the exhibition on schedule.', width: 95 },
            { before: 'A group of teenagers were chatting', ans: ['noisily'], after: '(noisy) at the back of the bus.', width: 105 },
            { before: 'The pilot spoke', ans: ['calmly'], after: '(calm) to the passengers during the turbulence.', width: 100 }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Sifat yoki ravish',
          category: 'Vocabulary · adjective vs adverb of manner',
          title: '3. Circle the correct word (adjective or adverb) in each sentence.',
          hint: 'Otga ta‘rif bersa sifat, harakatning qanday bajarilganini bildirsa ravish tanlang.',
          items: [
            { before: 'My colleague speaks three languages', options: ['fluent', 'fluently'], after: '.', ans: 'fluently', example: true },
            { before: 'It was a very', options: ['quiet', 'quietly'], after: 'evening by the lake.', ans: 'quiet' },
            { before: 'He opened the bedroom door', options: ['slow', 'slowly'], after: 'so he wouldn’t wake the baby.', ans: 'slowly' },
            { before: 'The weather changed', options: ['sudden', 'suddenly'], after: 'just after midday.', ans: 'suddenly' },
            { before: 'You look', options: ['happy', 'happily'], after: 'today! Did you hear some good news?', ans: 'happy' },
            { before: 'She plays the piano remarkably', options: ['good', 'well'], after: 'for a beginner.', ans: 'well' },
            { before: 'The exam was', options: ['surprising', 'surprisingly'], after: 'straightforward.', ans: 'surprisingly' }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Mos ravish',
          category: 'Vocabulary · adverbs of manner in context',
          title: '4. Choose the best adverb of manner to complete each sentence.',
          hint: 'Gapning umumiy ma‘nosiga eng mos keladigan ravishni tanlang.',
          items: [
            { before: 'Because the ice was thin, the hikers crossed the bridge', after: '.', options: ['carefully', 'angrily'], example: 'carefully' },
            { before: 'I missed the start of the film because I arrived', after: '.', options: ['early', 'late'], ans: 'late' },
            { before: 'She checked the address', after: 'so she wouldn’t get lost.', options: ['carefully', 'lazily'], ans: 'carefully' },
            { before: 'The crowd cheered', after: 'when the runner crossed the finish line.', options: ['loudly', 'quietly'], ans: 'loudly' },
            { before: 'He explained the problem', after: 'so everybody understood.', options: ['clearly', 'rudely'], ans: 'clearly' },
            { before: 'The rescue dog ran', after: 'across the snow towards the lost skier.', options: ['fast', 'slowly'], ans: 'fast' }
          ]
        }
      ]
    },

    // ==================== 3.4 ====================
    {
      code: '3.4',
      title: 'Speaking and writing',
      pages: '23',
      desc: 'Speaking (telling and responding to a story) & Writing (an email describing an event)',
      ican: [
        'tell a short personal anecdote clearly and react naturally to someone else’s story.',
        'structure an informal email describing an event using clear time sequencers.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Hikoyaga munosabat',
          category: 'Speaking · responding to a story',
          title: '1. Match story moments 1-6 to the most natural listener responses a-f.',
          hint: 'Hikoyadagi voqealarga eng tabiiy tinglovchi munosabatini moslang.',
          left: [
            { n: 1, text: 'I accidentally walked into the wrong conference room during a speech!', example: true },
            { n: 2, text: 'In the end, the taxi driver returned my wallet with everything inside.' },
            { n: 3, text: 'Guess what? I won two free return flights to Iceland!' },
            { n: 4, text: 'Our ferry broke down in the middle of a storm for three hours.' },
            { n: 5, text: 'I got to the airport and realized my passport was still on my desk.' },
            { n: 6, text: 'While I was walking down the street, I bumped into my favourite actor.' }
          ],
          right: [
            { l: 'a', text: 'What a relief! You were so lucky.' },
            { l: 'b', text: 'Oh no! That sounds terrifying!' },
            { l: 'c', text: 'How embarrassing! What did you do?', example: true },
            { l: 'd', text: 'No way! Did you ask for a photo?' },
            { l: 'e', text: 'You’re joking! That’s amazing news!' },
            { l: 'f', text: 'Poor you! Did you miss your flight?' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'b', 5: 'f', 6: 'd' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Voqea aytib berish',
          category: 'Speaking · telling and responding to a story',
          title: '2. Complete the conversation between Hannah and Omar.',
          hint: 'Hikoya aytish va unga munosabat bildirish iboralari bilan suhbatni to‘ldiring.',
          bank: [
            { text: 'happened', example: true },
            'joking', 'While', 'Suddenly', 'awful', 'Luckily', 'relief', 'end'
          ],
          lines: [
            { speaker: 'Hannah', side: 'a', text: 'You won’t believe what {{ex:happened}} to me on Saturday!' },
            { speaker: 'Omar', side: 'b', text: 'Go on, tell me!' },
            { speaker: 'Hannah', side: 'a', text: 'Well, I was hiking in the hills with my dog. {{2}} I was taking a photo of the view, my backpack rolled down a steep slope!' },
            { speaker: 'Omar', side: 'b', text: 'Oh no! You’re {{3}}! Were your keys and phone inside?' },
            { speaker: 'Hannah', side: 'a', text: 'Yes, everything! {{4}}, dark clouds covered the sky and it started raining heavily.' },
            { speaker: 'Omar', side: 'b', text: 'That sounds {{5}}! What did you do next?' },
            { speaker: 'Hannah', side: 'a', text: '{{6}}, two mountain cyclists heard me shouting and helped climb down to get the bag.' },
            { speaker: 'Omar', side: 'b', text: 'What a {{7}}! Was your phone still working?' },
            { speaker: 'Hannah', side: 'a', text: 'Yes! In the {{8}}, everything was dry and we all laughed about it over hot tea.' }
          ],
          key: {
            2: 'While',
            3: 'joking',
            4: 'Suddenly',
            5: 'awful',
            6: 'Luckily',
            7: 'relief',
            8: 'end'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Voqea haqida email',
          category: 'Writing · time sequencers in an email',
          title: '3. Complete the email describing a surprise birthday evening with the linkers in the box.',
          hint: 'Voqealar ketma-ketligini bildiruvchi bog‘lovchilarni to‘g‘ri o‘ringa qo‘ying.',
          bank: [
            { text: 'First', example: true },
            'Then', 'While', 'Suddenly', 'After that', 'Finally', 'Luckily'
          ],
          items: [
            { before: 'Hi Elena, I must tell you about Marco’s surprise party!', example: 'First', after: ', we decorated the café while he was at work.' },
            { before: '', after: ', his sister texted him to say she needed help carrying some boxes.', ans: 'Then' },
            { before: '', after: 'we were waiting in the dark behind the tables, nobody made a sound.', ans: 'While' },
            { before: '', after: ', the front door opened and everyone jumped up shouting "Surprise!"', ans: 'Suddenly' },
            { before: '', after: ', we ate homemade pizza and watched a funny slideshow of his childhood photos.', ans: 'After that' },
            { before: 'I nearly dropped the birthday cake on the stairs!', after: ', Marco’s cousin caught the box just in time.', ans: 'Luckily' },
            { before: '', after: ', at midnight, Marco gave a short speech saying it was his best birthday ever.', ans: 'Finally' }
          ]
        },
        {
          type: 'reading_qa',
          shortTitle: 'Emailni o‘qish',
          category: 'Reading · an email describing an event',
          title: '4. Read Daniel’s email about a memorable train journey and answer the questions.',
          hint: 'Emailni diqqat bilan o‘qing va savollarga to‘g‘ri javob bering.',
          passageTitle: 'Subject: An Unforgettable Night on the Highland Train',
          passage: [
            'Hi Samira, Hope you are having a great week! I wanted to tell you about an unexpected adventure I had while travelling back from Inverness last Friday. I boarded the evening train at six o’clock, looking forward to reading my novel and getting home by half past nine. For the first hour, everything went smoothly and the snowy hills outside looked magical.',
            'Suddenly, just after we passed a tiny mountain village, the train slowed down and stopped completely. Ten minutes later, the guard announced calmly that heavy snow had blocked the track ahead and a snowplough was coming from the next town. At first, a few passengers looked anxious because they had connecting buses to catch, and there was no mobile signal in the valley.',
            'However, the train staff handled the delay brilliantly. They opened the buffet car and handed out free hot chocolate and sandwiches to everyone. Soon, strangers were chatting warmly and sharing snacks. A Scottish folk musician who was sitting in our carriage even took out his violin and played traditional tunes for half an hour! By the time the track cleared two hours later, nobody felt annoyed any more. It turned out to be the friendliest train journey I have ever taken. Write soon, Daniel.'
          ],
          items: [
            { q: 'Daniel caught the evening train from Inverness at six o’clock.', options: ['True', 'False'], ans: 'True', example: true },
            { q: 'The train stopped because of an engine failure.', options: ['True', 'False'], ans: 'False' },
            { q: 'Passengers had strong mobile phone signal in the mountain valley.', options: ['True', 'False'], ans: 'False' },
            { q: 'The train staff gave passengers free hot drinks and sandwiches.', options: ['True', 'False'], ans: 'True' },
            { q: 'A musician entertained people in Daniel’s carriage with his violin.', options: ['True', 'False'], ans: 'True' },
            { q: 'How long did the passengers wait before the track cleared? (two words)', input: true, ans: ['two hours', '2 hours'] },
            { q: 'What had blocked the railway track ahead? (two words)', input: true, ans: ['heavy snow', 'snow'] }
          ]
        }
      ]
    }
  ]
};
