// Oxford Navigate Pre-Intermediate (B1) — Unit Test 3A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 3,
  title: 'Going up, going down',
  lessons: [
    {
      code: 'UT3',
      title: 'Unit Test 3: Going up, going down',
      desc: 'Pronunciation rule (-t/-d before a consonant), past simple & past continuous, prepositions of movement, adverbs, telling a story, feelings & reading (Listening excluded).',
      exercises: [
        {
          type: 'quick_choice',
          category: 'Pronunciation',
          shortTitle: '1. -t and -d rule',
          title: '1. Answer the question about the letters -t and -d before a consonant.',
          hint: 'Choose True or False (listening tasks 1.2 and 2 are excluded).',
          items: [
            {
              q: "When a word ends in -t or -d and the next word begins with a consonant, we don't say the -t or -d. True or false?",
              options: ['True', 'False'],
              ans: 'True'
            }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. Past simple / cont.',
          title: '3. Read the following sentences and choose the correct answer from the words in italics.',
          hint: 'Click the correct past simple or past continuous verb form in each sentence.',
          items: [
            { before: 'Natalia', options: ['was finishing', 'finished'], after: 'her project when her boyfriend arrived.', ans: 'was finishing' },
            { before: 'While Mustafa was cycling to work, he', options: ['was falling off', 'fell off'], after: 'his bike.', ans: 'fell off' },
            { before: 'I', options: ['was asking', 'asked'], after: 'her several times to be quiet.', ans: 'asked' },
            { before: 'We saw an amazing sunset as we', options: ['were driving', 'drove'], after: 'around Croatia.', ans: 'were driving' },
            { before: 'Milan', options: ['was ringing', 'rang'], after: 'the doorbell and waited for someone to come.', ans: 'rang' },
            { before: 'We were scared when we', options: ['were seeing', 'saw'], after: 'the large dog in our garden.', ans: 'saw' },
            { before: 'I', options: ['was having', 'had'], after: 'lunch with my friends when I heard about the storm.', ans: 'was having' },
            { before: "Axel's car suddenly", options: ['was breaking down', 'broke down'], after: 'when he was near Zurich.', ans: 'broke down' },
            { before: 'Nobody came into the kitchen while I', options: ['was preparing', 'prepared'], after: 'dinner.', ans: 'was preparing' },
            { before: 'They stopped writing, picked up their bags and', options: ['were leaving', 'left'], after: 'the room.', ans: 'left' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '4. Movement prepositions',
          title: '4. Complete the sentences with a, b or c.',
          hint: 'Choose the correct preposition or adverb of movement.',
          items: [
            {
              stem: 'Arek hurt his leg while he was climbing __________ a wall.',
              options: ['into', 'over', 'through'],
              ans: 'b'
            },
            {
              stem: 'The children dived __________ the pool and started to swim.',
              options: ['out of', 'towards', 'into'],
              ans: 'c'
            },
            {
              stem: 'Chen dropped his mobile phone __________ the car window by accident.',
              options: ['through', 'along', 'out of'],
              ans: 'c'
            },
            {
              stem: "'Come __________ and stand quietly in a queue,' said the teacher.",
              options: ['forwards', 'towards', 'round and round'],
              ans: 'a'
            },
            {
              stem: 'At the end of the film, the actress screamed as she fell __________ the broken stairs in the old house.',
              options: ['along', 'through', 'backwards'],
              ans: 'b'
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '5. Neil Armstrong',
          title: '5. Read the text. Complete the sentences with the past simple form of verbs in the box. Use each verb ONCE only.',
          hint: 'Write the past simple form of each verb from the box.',
          tip: 'Verbs: travel, join, get, take, work, love, land, begin, decide, say',
          items: [
            { before: 'Neil Armstrong was an American astronaut and the first person to walk on the moon. He was born in 1930, and he', after: 'flying from an early age.', ans: 'loved' },
            { before: 'As a teenager, he', after: 'flying lessons,', ans: 'took' },
            { before: 'and he', after: 'studying engineering at Purdue University in the USA when he was just seventeen years old.', ans: 'began' },
            { before: 'He', after: 'quite good marks while he was a student there.', ans: 'got' },
            { before: 'Later, Armstrong', after: 'to become a research test pilot.', ans: 'decided' },
            { before: 'In 1958, he', after: "the US Air Force's 'Man In Space Soonest' programme.", ans: 'joined' },
            { before: 'The group of astronauts on the programme', after: 'together on planning a trip into space,', ans: 'worked' },
            { before: 'and just over ten years later, Apollo 11', after: 'to the moon.', ans: ['travelled', 'traveled'] },
            { before: 'Neil Armstrong', after: 'on the moon at 20.17 on 20 July 1969.', ans: 'landed' },
            { before: 'He got out of the spaceship and stepped onto the surface of the moon at 02.56 on 21 July. Then, he', after: "his famous words: 'That's one small step for man, one giant leap for mankind.'", ans: 'said' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Adverbs of manner',
          title: '6. Complete the sentences with a suitable adverb. The first letter has been given.',
          hint: 'Write the full adverb in each gap, starting with the given letter.',
          items: [
            { before: 'I go to a lot of business meetings, so I always dress', after: '(s...) for work.', placeholder: 's...', ans: 'smartly' },
            { before: 'My neighbours are always playing music', after: '(l...) and it really annoys me.', placeholder: 'l...', ans: 'loudly' },
            { before: "I don't like wasting time, so I usually make decisions", after: '(q...).', placeholder: 'q...', ans: 'quickly' },
            { before: "Please don't speak too", after: "(f...) because it's hard for me to understand you.", placeholder: 'f...', ans: 'fast' },
            { before: "I've been in Japan since 2005, and I speak Japanese", after: '(f...) now.', placeholder: 'f...', ans: 'fluently' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. Telling a story',
          title: "7. Complete the dialogue between two colleagues with phrases in the box. There are two phrases that you don't need.",
          hint: 'Drag, click, or type the correct phrase from the box into each gap.',
          bank: [
            'Oh no',
            'So, anyway',
            "You're joking",
            'So then what happened',
            'I was so embarrassed',
            'I had a funny experience last year',
            'A terrible thing happened this morning'
          ],
          lines: [
            { speaker: 'Kwon', side: 'a', text: 'Hi Petra, how are you today?' },
            { speaker: 'Petra', side: 'b', text: "Oh, don't ask, Kwon! {{1}}." },
            { speaker: 'Kwon', side: 'a', text: 'Oh really? Tell me all about it.' },
            { speaker: 'Petra', side: 'b', text: "Well, I caught the train to work as usual and I called my friend to tell her about the problems I'm having with my boss. {{2}} – I was chatting to her and complaining about him." },
            { speaker: 'Kwon', side: 'a', text: '{{3}}?' },
            { speaker: 'Petra', side: 'b', text: 'Well, we were getting close to my station, so I stood up to get off the train. And guess what? My boss was sitting behind me.' },
            { speaker: 'Kwon', side: 'a', text: '{{4}}!' },
            { speaker: 'Petra', side: 'b', text: "No, I'm not, unfortunately! {{5}}!" },
            { speaker: 'Kwon', side: 'a', text: "Oh dear – I'm sure you were. Well, if I were you I wouldn't go near your boss's office today." },
            { speaker: 'Petra', side: 'b', text: "No, I'm staying right here at my desk all day!" }
          ],
          key: {
            '1': 'A terrible thing happened this morning',
            '2': 'So, anyway',
            '3': 'So then what happened',
            '4': ["You're joking", 'You are joking'],
            '5': 'I was so embarrassed'
          }
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '8. Feelings adjectives',
          title: '8. Choose the correct answer from the words in italics.',
          hint: 'Click the adjective or phrase that best fits the meaning of each sentence.',
          items: [
            { before: "Elisabeta didn't know anyone when she moved to London, so she felt", options: ['lonely', 'embarrassed'], after: '.', ans: 'lonely' },
            { before: 'I never feel', options: ['confused', 'calm'], after: "before I take an exam – I'm always very worried.", ans: 'calm' },
            { before: 'Svetlana is', options: ['pleased', 'stressed'], after: "because she's going on holiday tomorrow and she hasn't made any preparations yet.", ans: 'stressed' },
            { before: "Wait a minute – did you say left or right? I'm", options: ['confused', 'disappointed'], after: '.', ans: 'confused' },
            { before: 'Mary felt really', options: ['exhausted', 'guilty'], after: "when she broke her boyfriend's new watch.", ans: 'guilty' },
            { before: 'Most people feel', options: ['anxious', 'angry'], after: "before a job interview – it's perfectly natural.", ans: 'anxious' },
            { before: 'Our English teacher was', options: ['in a good mood', 'stressed'], after: 'when everyone passed the test!', ans: 'in a good mood' },
            { before: 'The first time Max went on a plane he was quite', options: ['lonely', 'nervous'], after: ', but now he loves flying.', ans: 'nervous' },
            { before: 'You must be', options: ['exhausted', 'excited'], after: 'after working so hard all day.', ans: 'exhausted' },
            { before: "There's no need to be", options: ['calm', 'scared'], after: "– that spider won't hurt you!", ans: 'scared' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Writing',
          shortTitle: '9. First date blog',
          title: '9. Complete the blog. Use one word in each space.',
          hint: 'Type ONE word in each gap.',
          items: [
            { before: 'I can still remember my first date. It was with a girl called Elvira, who was the most gorgeous girl in the whole school! I felt nervous', after: 'asking Elvira out', ans: 'about' },
            { before: 'because I liked', after: 'so much.', ans: 'her' },
            { before: 'Anyway, we arranged to meet for coffee one Saturday,', after: 'unfortunately I was late.', ans: 'but' },
            { before: 'When I got to the café, she was', after: "outside for me and she didn't look very happy.", ans: 'waiting' },
            { before: 'We had our coffee and some cake and chatted a bit, and then she left. That was our first and', after: 'date.', ans: ['last', 'only'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. The Rules of Email',
          title: '10. Read the article about how to deal with emails at work and then complete the notes. Use one word from the text for each answer.',
          hint: 'First note (example): "Keep emails short." Type ONE exact word from the reading passage for each gap.',
          passageTitle: 'The Rules of Email',
          passage: [
            "Nowadays, employees have to read lots of emails, and it's important to know how to reply to them properly.",
            "Don't make an email longer than it needs to be. The people receiving your email are busy, too, so don't waste their time. Remember to answer any questions that the sender has asked you because if you don't, you will receive more emails about these questions.",
            "Check your spelling, grammar and punctuation. If this is not correct, people may have a bad opinion of you and your company. Avoid using capital letters because this looks like you're shouting at the person you're writing to. Email is supposed to be a quick type of communication and is therefore different to writing a letter, so avoid using long sentences to say what you want to say. Many people don't read their emails before they send them, and this is a mistake. Always check what you've written.",
            'Finally, most customers send an email because they want a response in writing rather than on the phone. If they wanted a quick reply, they would just make a phone call. Therefore, employees should try to reply within 24 hours. If you need more time, send a short, polite email saying you will get back to the customer with a more detailed reply as soon as possible.'
          ],
          items: [
            { q: 'Deal with all __________ in the email you received.', input: true, ans: 'questions' },
            { q: "Check spelling, punctuation and grammar – don't use capital __________.", input: true, ans: 'letters' },
            { q: "Don't make your sentences too __________.", input: true, ans: 'long' },
            { q: '__________ your email again before you send it.', input: true, ans: ['Read', 'Check'] },
            { q: '__________ to send a reply on the same day.', input: true, ans: 'Try' }
          ]
        }
      ]
    }
  ]
};
