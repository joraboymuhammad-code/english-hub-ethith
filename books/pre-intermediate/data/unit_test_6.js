// Oxford Navigate Pre-Intermediate (B1) — Unit Test 6A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 6,
  title: 'People',
  lessons: [
    {
      code: 'UT6',
      title: 'Unit Test 6: People',
      desc: 'Character & personality adjectives, family relationships, comparatives & superlatives, responding to news, negative prefixes, present perfect vs past simple & reading (Listening excluded).',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '3. Character cloze',
          title: '3. Complete the text. Use one word in each space.',
          hint: 'Write ONE word in each gap (listening tasks 1 and 2 are excluded).',
          items: [
            { before: 'What kind of person are you? Have you', after: 'thought about your character?', ans: 'ever' },
            { before: "Would you say you're a hardworking or", after: 'person? Do you like being with other people?', ans: 'lazy' },
            { before: "Perhaps you think you're a creative person", after: 'enjoys making things?', ans: ['who', 'that'] },
            { before: "However, other people often don't see", after: 'the way we see ourselves.', ans: 'us' },
            { before: "So, if you think you're really clever, funny and patient, ask your friends to", after: 'you. You might get a shock when you hear their answers!', ans: 'describe' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Personality adjectives',
          title: "4. Complete the sentences with the words in the box. There are four words that you don't need.",
          hint: 'Drag or click the correct personality adjective into each sentence.',
          bank: [
            'honest',
            'smart',
            'tidy',
            'sociable',
            'confident',
            'creative',
            'shy',
            'patient',
            'lazy'
          ],
          items: [
            { before: 'I was a', after: 'child and never chatted to the visitors that came to our house.', ans: 'shy' },
            { before: "Monika knows exactly where everything is in her house; she's a very", after: 'person.', ans: 'tidy' },
            { before: 'Teachers often have to be', after: 'with their students and explain things many times.', ans: 'patient' },
            { before: 'Really', after: "people wouldn't keep something valuable that they find on the street. They'd hand it in to the police.", ans: 'honest' },
            { before: 'Jun has done a lot of preparation for his job interview, so he feels', after: 'now.', ans: 'confident' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '5. Family relationships',
          title: "5. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each sentence beginning on the left to the correct ending on the right.',
          left: [
            { n: 1, text: 'I think Rosa is an only child, ...' },
            { n: 2, text: "Unfortunately, the marriage didn't work ..." },
            { n: 3, text: 'Michael and Anouska recently got engaged, ...' },
            { n: 4, text: 'Thierry is actually my step-father ...' },
            { n: 5, text: "Kate's husband is away from his family because of work, ..." }
          ],
          right: [
            { l: 'a', text: 'because my mother married him a few years after she and my dad got divorced.' },
            { l: 'b', text: "so she's acting as a single parent at the moment." },
            { l: 'c', text: "because they're a couple now." },
            { l: 'd', text: 'and Martin and Cara have decided to get divorced.' },
            { l: 'e', text: "and that's why she isn't used to sharing her things with others." },
            { l: 'f', text: "but they haven't decided when the wedding will be." }
          ],
          key: { 1: 'e', 2: 'd', 3: 'f', 4: 'a', 5: 'b' }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '6. Comparatives & superlatives',
          title: '6. Complete the sentences with a, b or c.',
          hint: 'Choose the correct comparative, superlative, or as ... as form.',
          items: [
            {
              stem: 'I think New York is ____________ London.',
              options: ['most exciting', 'the most exciting', 'more exciting than'],
              ans: 'c'
            },
            {
              stem: 'In my opinion, English is ____________ to learn as Japanese.',
              options: ['not as difficult', 'less difficult', 'more difficult'],
              ans: 'a'
            },
            {
              stem: 'My boss is __________ person I know!',
              options: ['the lazy', 'the lazier', 'the laziest'],
              ans: 'c'
            },
            {
              stem: "Many people think that we're __________ with our lives now than we used to be.",
              options: ['as happy as', 'less happy', 'not as happy'],
              ans: 'b'
            },
            {
              stem: "I'm so lucky! I've got __________ boyfriend in the world!",
              options: ['the good', 'the better', 'the best'],
              ans: 'c'
            },
            {
              stem: "A: Ask Jenna to give you a hand.  B: Yes, I'll do that. She's __________ Zara.",
              options: ['less helpful', 'more helpful than', 'the most helpful'],
              ans: 'b'
            },
            {
              stem: "I'm __________ in being famous as being successful.",
              options: ['just as interested', 'the least interested', 'more interested'],
              ans: 'a'
            },
            {
              stem: "Magda's improving her French, so she's __________ about speaking it in public now.",
              options: ['less confident', 'not as confident', 'more confident'],
              ans: 'c'
            },
            {
              stem: 'My younger sister is __________.',
              options: ['quieter than I', 'quieter than me', 'more quiet than I'],
              ans: 'b'
            },
            {
              stem: "It's __________ to keep in touch with people nowadays, thanks to the internet.",
              options: ['easy', 'not as easy', 'as easy as'],
              ans: 'a'
            }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '7. Responding to news',
          title: '7. Complete the dialogue between two friends with the phrases in the box. Use each phrase ONCE only.',
          hint: 'Drag, click, or type the correct phrase into each gap (three phrases are not needed).',
          bank: [
            "I'm really happy for you",
            'How fantastic',
            "I've got some bad news",
            'What a pity',
            'Oh no',
            'Guess what',
            'Oh wow',
            'Never mind'
          ],
          lines: [
            { speaker: 'Ivana', side: 'a', text: '{{1}}? I got the job I applied for.' },
            { speaker: 'Nikos', side: 'b', text: '{{2}}! I knew you would!' },
            { speaker: 'Ivana', side: 'a', text: "And there's more good news. They want me to go and work in the office in Hong Kong!" },
            { speaker: 'Nikos', side: 'b', text: "{{3}}! Think about all the sights you'll see when you're there." },
            { speaker: 'Ivana', side: 'a', text: "I know! I think it'll be great." },
            { speaker: 'Nikos', side: 'b', text: "Well, {{4}}. You've worked hard and you deserve this success." },
            { speaker: 'Ivana', side: 'a', text: "There's just one thing, though." },
            { speaker: 'Nikos', side: 'b', text: "What's that?" },
            { speaker: 'Ivana', side: 'a', text: "They want me to start next month, so that means I won't be able to go to your wedding." },
            { speaker: 'Nikos', side: 'b', text: "{{5}}! But don't worry, I'll make sure you see all the photos!" }
          ],
          key: {
            '1': 'Guess what',
            '2': ['Oh wow', 'How fantastic'],
            '3': ['How fantastic', 'Oh wow'],
            '4': ["I'm really happy for you", 'I am really happy for you'],
            '5': ['What a pity', 'Oh no']
          }
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. An African family',
          title: '8. Read the text about a family in Africa and answer the questions.',
          hint: 'Read the passage and choose a, b, c or d for each question.',
          passageTitle: "Zainebu Mbiti's Family",
          passage: [
            "Families and communities are important in all cultures and societies, and on the continent of Africa, they come in many shapes and sizes. Zainebu Mbiti's family is quite typical.",
            "Zainebu lives in a town in Niger, where most people speak a language called Hausa. Every morning, Zainebu wakes up early and takes two large containers down to the water pump at the end of the street. There she fills the containers up with water for her family so they can take their morning baths. She needs a lot of water because not only do her brothers and sisters have to take baths, but also her mother, father, grandfather and three uncles. That's just her first job of the day. She will be busy until sunset. She usually goes to the water pump with her younger sister Hannatu.",
            "The girls live together in their father's family home along with their mother, brothers, sisters, uncles and grandfather. There are four small houses in their family home, and this is sometimes called a compound. Zainebu and Hannatu's mother has a small house in the compound where she sleeps, along with her children. The father has his own house, and the grandfather has a house, too. The fourth house is a kitchen, where most of the cooking is done.",
            'The family members help each other with everything. If someone is sick, another member will help with the farming or looking after the children and elderly members.'
          ],
          items: [
            {
              q: "What is the writer's purpose in writing the text?  a) to discuss African marriages  |  b) to describe a typical African village  |  c) to explain how some African families live  |  d) to give information about African teenagers",
              options: ['a', 'b', 'c', 'd'],
              ans: 'c'
            },
            {
              q: 'What do we know about Zainebu?  a) She dislikes her younger sister.  |  b) She goes to school in a nearby village.  |  c) She gets on well with her grandfather.  |  d) She has certain things to do for her family.',
              options: ['a', 'b', 'c', 'd'],
              ans: 'd'
            },
            {
              q: "Where does Zainebu's mother sleep?  a) in a house with only Zainebu  |  b) in her own parents' house  |  c) in Zainebu's father's house  |  d) in a house with all her children",
              options: ['a', 'b', 'c', 'd'],
              ans: 'd'
            },
            {
              q: "What do we know about the culture of the family?  a) Each person has one role that they always do.  |  b) Only the men do the farming.  |  c) People sometimes do other people's jobs.  |  d) Family members often get ill.",
              options: ['a', 'b', 'c', 'd'],
              ans: 'c'
            },
            {
              q: "What is the best title for this text?  a) How One African Family Lives  |  b) A Teenager's Typical Day  |  c) Family Problems In Africa  |  d) Zainebu's Daily Life",
              options: ['a', 'b', 'c', 'd'],
              ans: 'a'
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '9. Negative prefixes',
          title: '9. Complete the text with the correct form of the words in brackets.',
          hint: 'Add a negative prefix (un-, dis-, or im-) to each adjective in brackets.',
          tip: "EXAMPLE: When you travel abroad, it's important to know how to behave. If you're disorganized (organized) and don't do any research, you could have problems.",
          items: [
            { before: "When I went to India recently, I found that Indians don't really like using the word 'no' because they think it's", after: '(polite).', ans: 'impolite' },
            { before: "Instead, people often told me what they thought I wanted to hear. I don't think this was", after: "(honest). It's just that our cultures are different.", ans: 'dishonest' },
            { before: "Shaking hands was common, especially in cities. Men would shake hands with men, and women might shake hands with women. However, I rarely saw handshakes between men and women. This isn't because they are", after: "(friendly) towards each other – it's because of religious beliefs.", ans: 'unfriendly' },
            { before: "When you're invited to an Indian person's home, it's usual to take a gift. One of my Indian friends told me this was", after: '(necessary), but I thought it would be rude not to take something.', ans: 'unnecessary' },
            { before: "However, I avoided taking white flowers – they're used at funerals, so Indians consider them", after: '(lucky).', ans: 'unlucky' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '10. Present perfect / past',
          title: '10. Read the dialogues and choose the correct answer from the words in italics.',
          hint: 'Click the correct present perfect or past simple form in each dialogue.',
          items: [
            { before: "A: Let's go and visit my uncle this weekend.  B: Good idea. We", options: ["didn't see", "haven't seen"], after: 'him in ages!', ans: "haven't seen" },
            { before: 'A:', options: ['Have you ever been', 'Did you ever go'], after: "to Australia?  B: No, I haven't. But I'd love to go there one day.", ans: 'Have you ever been' },
            { before: 'A:', options: ['Has Eszter ever been', 'Was Eszter ever'], after: "married?  B: Yes, she has, and in fact she's still married!", ans: 'Has Eszter ever been' },
            { before: 'A: Did your friends enjoy the concert last night?  B: Yes,', options: ["they've had", 'they had'], after: 'a great time.', ans: 'they had' },
            { before: 'A: Are you ready to leave now?  B: Sorry, I', options: ["haven't finished", "didn't finish"], after: 'my drink yet.', ans: "haven't finished" }
          ]
        }
      ]
    }
  ]
};
