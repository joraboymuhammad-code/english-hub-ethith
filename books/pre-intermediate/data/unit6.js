window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'book',
  unit: 6,
  title: 'People',
  subtitle: 'Family traits, comparatives & superlatives, generations, present perfect vs past simple, adjective prefixes, news & Martin Luther King',
  lessons: [
    // ==================== 6.1 ====================
    {
      code: '6.1',
      title: 'Family traits',
      pages: '38-39',
      desc: 'Vocabulary (describing character) & Grammar (making comparisons: comparatives, superlatives, (not) as...as)',
      ican: ['describe people\'s character and personality traits.', 'compare people and things using comparatives, superlatives and (not) as...as.'],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Xarakter sifatlari',
          category: 'Vocabulary · describing character',
          title: '1. Complete the sentences with the character adjectives in the box.',
          hint: 'Tepadagi inson xarakterini bildiruvchi sifatlarni gap ma’nosiga mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'sociable', example: true }, 'confident', 'patient', 'generous',
            'creative', 'tidy', 'honest', 'lazy'
          ],
          items: [
            { before: 'My cousin Nadia is very', example: 'sociable', after: '— she loves meeting new people at parties.' },
            { before: 'Teachers need to be extremely', ans: 'patient', after: 'when students take time to understand a new rule.' },
            { before: 'Our uncle is so', ans: 'generous', after: 'that he always insists on paying for the whole family meal.' },
            { before: 'Amir is really', ans: 'creative', after: '; he designs his own posters and writes short stories.' },
            { before: 'She felt', ans: 'confident', after: 'before the interview because she had practised all her answers.' },
            { before: 'My brother keeps his desk spotless — he is the most', ans: 'tidy', after: 'person in the house.' },
            { before: 'I trust Leyla completely because she is always', ans: 'honest', after: 'even when the truth is difficult.' },
            { before: 'Stop being so', ans: 'lazy', after: 'and help us carry the shopping bags upstairs!' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qiyosiy darajalar',
          category: 'Grammar · comparatives and superlatives',
          title: '2. Complete the sentences with the comparative or superlative form of the adjective in (brackets).',
          hint: 'Ikki narsani solishtirishda qiyosiy (-er / more ...), uchta va undan ko‘pida orttirma (the -est / the most ...) darajadan foydalaning.',
          items: [
            { before: 'My younger sister is much', example: 'more talkative', after: '(talkative) than I am.' },
            { before: 'Who is', ans: ['the tallest', 'tallest'], after: '(tall) person in your whole family?' },
            { before: 'My dad is', ans: 'calmer', after: '(calm) than my mum when we are stuck in traffic.' },
            { before: 'This is', ans: ['the best', 'best'], after: '(good) family photograph we have ever taken.' },
            { before: 'Samira is', ans: 'more ambitious', after: '(ambitious) than her twin brother.' },
            { before: 'Living in a big city is', ans: 'noisier', after: '(noisy) than living in our grandparents\' village.' },
            { before: 'He is', ans: ['the most generous', 'most generous'], after: '(generous) friend anyone could ask for.' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'As ... as tartibi',
          category: 'Grammar · (not) as...as comparisons',
          title: '3. Put the words in the correct order to make comparison sentences.',
          hint: '(not) as + sifat + as tuzilishiga e’tibor berib so‘zlarni to‘g‘ri tartibda joylashtiring.',
          items: [
            { words: ['as', 'am', 'patient', 'not', 'my', 'I', 'mother', 'as.'], example: 'I am not as patient as my mother.' },
            { words: ['as', 'is', 'clever', 'her', 'She', 'as', 'sister.'], ans: 'She is as clever as her sister.' },
            { words: ['brother', 'My', 'much', 'me', 'is', 'than', 'taller.'], ans: 'My brother is much taller than me.' },
            { words: ['as', 'not', 'Tom', 'was', 'as', 'shy', 'before.'], ans: 'Tom was not as shy as before.' },
            { words: ['confident', 'is', 'our', 'class', 'in', 'the', 'most', 'Maya', 'student.'], ans: 'Maya is the most confident student in our class.' },
            { words: ['less', 'is', 'job', 'His', 'new', 'than', 'stressful', 'the', 'old', 'one.'], ans: 'His new job is less stressful than the old one.' }
          ]
        }
      ]
    },

    // ==================== 6.2 ====================
    {
      code: '6.2',
      title: 'Generations',
      pages: '40-41',
      desc: 'Vocabulary (family & relationships) & Grammar (present perfect simple vs past simple)',
      ican: ['talk about family members and generations.', 'choose accurately between the present perfect simple and the past simple.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Oila va avlodlar',
          category: 'Vocabulary · family and relationships',
          title: '1. Match the family words and phrases 1-6 to their meanings a-f.',
          hint: 'Oila va munosabatlarga oid so‘z va iboralarni ularning to‘g‘ri ta’rifiga bog‘lang.',
          left: [
            { n: 1, text: 'an only child', example: true },
            { n: 2, text: 'twins' },
            { n: 3, text: 'get on well with someone' },
            { n: 4, text: 'take after someone' },
            { n: 5, text: 'relatives' },
            { n: 6, text: 'a couple' }
          ],
          right: [
            { l: 'a', text: 'have a friendly relationship with a person' },
            { l: 'b', text: 'two people who are married or in a romantic relationship' },
            { l: 'c', text: 'a person who has no brothers or sisters', example: true },
            { l: 'd', text: 'members of your extended family such as aunts, uncles and cousins' },
            { l: 'e', text: 'be similar in character or appearance to an older family member' },
            { l: 'f', text: 'two children born to the same mother at the same time' }
          ],
          key: { 1: 'c', 2: 'f', 3: 'a', 4: 'e', 5: 'd', 6: 'b' }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Perfect / Past',
          category: 'Grammar · present perfect simple vs past simple',
          title: '2. Circle the correct verb form (present perfect simple or past simple).',
          hint: 'Aniq tugagan vaqt (yesterday, in 2018, last year) uchun Past Simple, hayotiy tajriba yoki hozirgacha davom etgan holat (ever, never, for, since, yet) uchun Present Perfect tanlang.',
          items: [
            { before: 'My grandparents', options: ['have lived', 'lived'], after: 'in the same house since 1985.', ans: 'have lived', example: true },
            { before: 'They', options: ['have met', 'met'], after: 'at a university concert in 1979.', ans: 'met' },
            { before: 'Have you', options: ['ever researched', 'ever research'], after: 'your family history online?', ans: 'ever researched' },
            { before: 'Last Sunday, all our relatives', options: ['have come', 'came'], after: 'over for my grandfather\'s eightieth birthday.', ans: 'came' },
            { before: 'My cousin', options: ['has just moved', 'just moved'], after: 'to Canada — here is a photo of his new flat!', ans: 'has just moved' },
            { before: 'When I was a child, I', options: ['have spent', 'spent'], after: 'every summer with my aunt by the sea.', ans: 'spent' },
            { before: 'I', options: ['haven\'t seen', 'didn\'t see'], after: 'my uncle David for almost three years.', ans: "haven't seen" }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Avlodlar suhbati',
          category: 'Grammar · present perfect vs past simple in context',
          title: '3. Complete the interview between a student and her grandfather using the present perfect simple or past simple of the verbs in (brackets).',
          hint: 'Qavsdagi fe’llarni vaqt ko‘rsatkichiga qarab Present Perfect Simple yoki Past Simple shaklida yozing.',
          lines: [
            { speaker: 'Elena', side: 'a', text: "Grandad, {{ex:have you ever lived}} (you / ever / live) in another country?" },
            { speaker: 'Grandad', side: 'b', text: "Yes, I have! When I was twenty-two, I {{1}} (work) in Germany for two years." },
            { speaker: 'Elena', side: 'a', text: "Really? Why {{2}} (you / decide) to go there?" },
            { speaker: 'Grandad', side: 'b', text: "My older brother {{3}} (find) a job in Munich and invited me to join him." },
            { speaker: 'Elena', side: 'a', text: "{{4}} (you / ever / go) back to Munich since then?" },
            { speaker: 'Grandad', side: 'b', text: "Oh yes, your grandmother and I {{5}} (visit) the city three times together." },
            { speaker: 'Elena', side: 'a', text: "That's lovely! I {{6}} (never / be) to Germany, so maybe we can all go next spring." }
          ],
          key: {
            '1': 'worked',
            '2': 'did you decide',
            '3': 'found',
            '4': 'Have you ever been',
            '5': ['have visited', "'ve visited"],
            '6': ['have never been', "'ve never been"]
          }
        }
      ]
    },

    // ==================== 6.3 ====================
    {
      code: '6.3',
      title: 'Vocabulary development',
      pages: '42',
      desc: 'Vocabulary development (adjective prefixes: un-, im-, in-, dis-, ir-)',
      ican: ['form opposite adjectives using un-, im-, in-, dis- and ir-.', 'avoid common prefix errors when describing people.'],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Old qo‘shimchalar',
          category: 'Vocabulary · sorting adjective prefixes',
          title: '1. Sort the base adjectives into the correct negative prefix group: un-, im- / in-, or dis- / ir-.',
          hint: 'Har bir sifatning inkor shaklini yasaydigan old qo‘shimcha guruhiga joylashtiring (masalan: fair -> unfair).',
          buckets: ['un-', 'im- / in-', 'dis- / ir-'],
          words: [
            { word: 'fair', bucket: 0, example: true },
            { word: 'friendly', bucket: 0 },
            { word: 'tidy', bucket: 0 },
            { word: 'reliable', bucket: 0 },
            { word: 'patient', bucket: 1 },
            { word: 'polite', bucket: 1 },
            { word: 'correct', bucket: 1 },
            { word: 'independent', bucket: 1 },
            { word: 'honest', bucket: 2 },
            { word: 'organized', bucket: 2 },
            { word: 'responsible', bucket: 2 },
            { word: 'regular', bucket: 2 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Inkor sifatlar',
          category: 'Vocabulary · forming negative adjectives',
          title: '2. Complete the sentences with the opposite of the adjective in (brackets) using un-, im-, in-, dis- or ir-.',
          hint: 'Qavsdagi sifat oldiga to‘g‘ri inkor qo‘shimcha (un-, im-, in-, dis-, ir-) qo‘shib yozing.',
          items: [
            { before: 'It is', example: 'impolite', after: '(polite) to look at your phone while someone is talking to you.' },
            { before: 'My younger brother is very', ans: 'untidy', after: '(tidy) — his clothes are always on the floor.' },
            { before: 'He gave an', ans: 'incorrect', after: '(correct) address, so the parcel never arrived.' },
            { before: 'She gets', ans: 'impatient', after: '(patient) whenever she has to wait in a long queue.' },
            { before: 'Leaving the front door unlocked all night was completely', ans: 'irresponsible', after: '(responsible).' },
            { before: 'I felt really', ans: 'unhappy', after: '(happy) when my best friend moved to another city.' },
            { before: 'Nobody trusts a', ans: 'dishonest', after: '(honest) salesperson who hides the real price.' },
            { before: 'It is', ans: 'impossible', after: '(possible) to finish this whole project in twenty minutes.' }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Noto‘g‘ri prefiks',
          category: 'Vocabulary · prefix accuracy',
          title: '3. Tap the INCORRECT negative adjective in each sentence to cross it out.',
          hint: 'Ingliz tilida mavjud bo‘lmagan noto‘g‘ri inkor sifat shaklini bosib ustidan chizing.',
          items: [
            { before: 'Waiting two hours at the airport made everyone feel', pair: ['impatient', 'unpatient'], after: '.', wrongIdx: 1, example: true },
            { before: 'Our new neighbour seemed a bit', pair: ['disfriendly', 'unfriendly'], after: 'at first, but he is just shy.', wrongIdx: 0 },
            { before: 'That shop assistant was very', pair: ['impolite', 'inpolite'], after: 'when I asked for help.', wrongIdx: 1 },
            { before: 'My desk is completely', pair: ['disorganized', 'irorganized'], after: 'before exam week.', wrongIdx: 1 },
            { before: 'It would be', pair: ['unfair', 'disfair'], after: 'to give one team extra time.', wrongIdx: 1 },
            { before: 'Don\'t be', pair: ['unhonest', 'dishonest'], after: 'about why you were late.', wrongIdx: 0 }
          ]
        }
      ]
    },

    // ==================== 6.4 ====================
    {
      code: '6.4',
      title: 'Speaking and writing',
      pages: '43',
      desc: 'Speaking (giving and responding to news) & Writing (responding to news on social media)',
      ican: ['give good and bad news and respond naturally.', 'write appropriate comments to respond to news on social media.'],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Xabarlarga javob',
          category: 'Speaking · giving and responding to news',
          title: '1. Match the pieces of news 1-6 to the most natural response a-f.',
          hint: 'Har bir xushxabar yoki noxush xabarga eng mos munosabatni chiziq bilan bog‘lang.',
          left: [
            { n: 1, text: 'I\'ve got some great news — I got the scholarship!', example: true },
            { n: 2, text: 'I\'m afraid I failed my driving test again.' },
            { n: 3, text: 'Guess what! My sister is having twins in October.' },
            { n: 4, text: 'Did you hear? Amir broke his ankle playing football.' },
            { n: 5, text: 'We finally sold our old flat and bought a house with a garden.' },
            { n: 6, text: 'Unfortunately, our flight has been cancelled because of the fog.' }
          ],
          right: [
            { l: 'a', text: 'Oh no! I\'m really sorry to hear that. Better luck next time.' },
            { l: 'b', text: 'What a nightmare! Are they putting you on another plane?' },
            { l: 'c', text: 'Congratulations! You worked so hard for it!', example: true },
            { l: 'd', text: 'How awful! Is he in hospital right now?' },
            { l: 'e', text: 'That\'s fantastic news! When are you moving in?' },
            { l: 'f', text: 'No way! Twins? That\'s wonderful news!' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'f', 4: 'd', 5: 'e', 6: 'b' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Xabar ulashish',
          category: 'Speaking · news conversation',
          title: '2. Complete the conversation with the expressions in the box.',
          hint: 'Tepadagi xabar berish va javob qaytarish iboralarini suhbatga joylashtiring.',
          bank: [
            { text: 'Guess what!', example: true }, 'That\'s brilliant!', 'When do you start?',
            'I\'m afraid', 'What a pity!', 'Never mind,', 'Let\'s celebrate!'
          ],
          lines: [
            { speaker: 'Zara', side: 'a', text: "Hi Tariq! {{ex:Guess what!}} I've just been offered the job at the design studio!" },
            { speaker: 'Tariq', side: 'b', text: "Really? {{1}} You completely deserve it! {{2}}" },
            { speaker: 'Zara', side: 'a', text: "On Monday next week! I'm so excited." },
            { speaker: 'Tariq', side: 'b', text: "We should go out for dinner tonight. {{3}}" },
            { speaker: 'Zara', side: 'a', text: "Actually, {{4}} I have a bit of bad news too — my brother can't come to my birthday next weekend because of work." },
            { speaker: 'Tariq', side: 'b', text: "Oh no, {{5}} You were really looking forward to seeing him." },
            { speaker: 'Zara', side: 'a', text: "Yeah, I was. Still, he's visiting next month instead." },
            { speaker: 'Tariq', side: 'b', text: "{{6}} At least you'll see him soon!" }
          ],
          key: {
            '1': "That's brilliant!",
            '2': 'When do you start?',
            '3': "Let's celebrate!",
            '4': "I'm afraid",
            '5': 'What a pity!',
            '6': 'Never mind,'
          }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Ijtimoiy tarmoqlar',
          category: 'Writing · responding to news on social media',
          title: '3. Choose the best social media comment for each friend\'s post.',
          hint: 'Ijtimoiy tarmoqlardagi postlarga eng tabiiy va mos izohni tanlang.',
          items: [
            {
              q: 'Post: "Just graduated from university with first-class honours! So proud right now."',
              options: [
                'Huge congratulations! So proud of you — time to celebrate!',
                'I am writing to inform you of your graduation.',
                'What a terrible shame about your degree.'
              ],
              ans: 'Huge congratulations! So proud of you — time to celebrate!'
            },
            {
              q: 'Post: "Lost my wallet on the train this morning. What a start to the week."',
              options: [
                'Oh no, so sorry to hear that! Hope someone hands it in soon.',
                'Brilliant news! Well done!',
                'Lucky you! Send me some photos!'
              ],
              ans: 'Oh no, so sorry to hear that! Hope someone hands it in soon.'
            },
            {
              q: 'Post: "Moving to Lisbon next month for a new job! Nervous but excited."',
              options: [
                'Amazing news! Wishing you all the best in Lisbon — keep us updated!',
                'Yours faithfully, please return the parcel.',
                'That sounds really boring, sorry.'
              ],
              ans: 'Amazing news! Wishing you all the best in Lisbon — keep us updated!'
            },
            {
              q: 'Post: "Our little dog Max is finally home from the vet and feeling much better."',
              options: [
                'So glad to hear he is on the mend! Give him a big hug from us.',
                'How awful, I am sorry he is sick.',
                'Congratulations on your new job!'
              ],
              ans: 'So glad to hear he is on the mend! Give him a big hug from us.'
            },
            {
              q: 'Post: "Finished my very first half-marathon in under two hours!"',
              options: [
                'What an incredible achievement! Well done!',
                'Never mind, you will do better next time.',
                'What a pity you missed the race.'
              ],
              ans: 'What an incredible achievement! Well done!'
            },
            {
              q: 'Which feature is most typical of friendly comments on social media?',
              options: [
                'Short, warm sentences that often drop "I am" or "It is" (e.g., "So happy for you!").',
                'Formal greetings such as "Dear Sir or Madam".',
                'Long academic paragraphs with reference numbers.'
              ],
              ans: 'Short, warm sentences that often drop "I am" or "It is" (e.g., "So happy for you!").'
            }
          ]
        }
      ]
    },

    // ==================== 6.5 ====================
    {
      code: '6.5',
      title: 'Review & Reading',
      pages: '44-45',
      desc: 'Reading (Martin Luther King and Little Rock) & Review: Units 5 & 6',
      ican: ['read and understand a historical text about civil rights and courage.', 'review grammar and vocabulary from Units 5 and 6.'],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Little Rock hikoyasi',
          category: 'Reading · Martin Luther King and Little Rock',
          title: '1. Read the text about Little Rock and Martin Luther King Jr., then answer the questions.',
          hint: 'Matnni diqqat bilan o‘qing (muhim joylarni marker bilan belgilashingiz mumkin) va savollarga to‘g‘ri javob bering.',
          passageTitle: 'Courage at Little Rock',
          passage: [
            "In the 1950s, many schools in the southern United States were legally segregated, meaning Black and white students had to attend separate schools. In 1954, the US Supreme Court made a historic decision: separating children by race in public schools was unfair and against the law. However, changing the law was only the first step, and many local leaders refused to follow it.",
            "In September 1957, nine brave African-American teenagers — who became known as the Little Rock Nine — enrolled at Central High School in Little Rock, Arkansas. On their first morning, an angry crowd gathered outside the school gates, and state soldiers blocked the students from entering the building. Fifteen-year-old Elizabeth Eckford arrived alone because her family did not have a telephone to hear about the group's meeting plan, and photographs of her walking calmly past the shouting crowd shocked people around the world.",
            "Civil rights leader Dr Martin Luther King Jr. closely followed the events in Little Rock. He sent a telegram to President Dwight D. Eisenhower urging him to protect the teenagers and defend the law. Later that month, the President ordered federal troops to escort the nine students safely into their classrooms. Even inside the school, the teenagers faced daily insults and isolation, yet they showed extraordinary patience and determination.",
            "In May 1958, Ernest Green became the first African-American student to graduate from Central High School, and Martin Luther King Jr. attended his graduation ceremony to celebrate the milestone. Today, Central High School is still an active school and a National Historic Site, reminding visitors how the courage of nine young people helped change a nation."
          ],
          items: [
            { q: 'In 1954, the US Supreme Court decided that segregated public schools were illegal.', options: ['True', 'False'], ans: 'True' },
            { q: 'All local leaders immediately accepted the 1954 court decision without any opposition.', options: ['True', 'False'], ans: 'False' },
            { q: 'Why did Elizabeth Eckford arrive at Central High School alone?', options: ['She was late for the bus', 'Her family did not have a telephone to get the meeting plan', 'She did not want to walk with the other students'], ans: 'Her family did not have a telephone to get the meeting plan' },
            { q: 'What did Martin Luther King Jr. do during the crisis in September 1957?', options: ['He sent a telegram asking the President to protect the students', 'He became the headteacher of Central High School', 'He asked the teenagers to leave Arkansas'], ans: 'He sent a telegram asking the President to protect the students' },
            { q: 'Once federal troops escorted the nine students inside, all of their difficulties ended immediately.', options: ['True', 'False'], ans: 'False' },
            { q: 'Why did Martin Luther King Jr. visit Central High School in May 1958?', options: ['To give a lecture to the state soldiers', 'To attend Ernest Green\'s graduation ceremony', 'To open a museum next door'], ans: 'To attend Ernest Green\'s graduation ceremony' },
            { q: 'Central High School is no longer used as a real school today.', options: ['True', 'False'], ans: 'False' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Grammatika takrori',
          category: 'Grammar · Review Units 5 & 6',
          title: '2. Review: Choose the best option to complete each sentence.',
          hint: '5 va 6-bo‘lim grammatikasi (artikllar, quantifiers, qiyosiy daraja, Present Perfect va Past Simple) bo‘yicha to‘g‘ri variantni tanlang.',
          items: [
            { stem: 'Do we have ___ chairs for all the relatives coming tonight?', options: ['too much', 'enough', 'a little'], ans: 'b', example: true },
            { stem: 'She bought ___ antique silver necklace from a small shop in Rome.', options: ['a', 'an', '-'], ans: 'b' },
            { stem: 'My uncle ___ to Australia in 2016 and he still lives there.', options: ['moved', 'has moved', 'moves'], ans: 'a' },
            { stem: 'This hotel is not ___ as the one we stayed in last year.', options: ['as quiet', 'quieter', 'quietest'], ans: 'a' },
            { stem: 'Have you ___ met anyone famous in your life?', options: ['yet', 'ever', 'ago'], ans: 'b' },
            { stem: 'There is ___ traffic on the bridge today because of the roadworks.', options: ['too many', 'a few', 'too much'], ans: 'c' },
            { stem: 'Who is ___ patient person in your office?', options: ['more', 'the most', 'as'], ans: 'b' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Lug‘at takrori',
          category: 'Vocabulary · Review Units 5 & 6',
          title: '3. Review: Complete the sentences with vocabulary from Units 5 and 6.',
          hint: '5 va 6-bo‘limdagi asosiy so‘zlarni mos bo‘sh o‘rinlarga tortib qo‘ying.',
          bank: [
            { text: 'afford', example: true }, 'generous', 'impatient', 'improvement',
            'only child', 'take after', 'useful'
          ],
          items: [
            { before: 'I would love a new bike, but I cannot', example: 'afford', after: 'one right now.' },
            { before: 'Growing up as an', ans: 'only child', after: 'meant I never had to share my bedroom.' },
            { before: 'Everyone says I', ans: 'take after', after: 'my grandmother because we have the same calm personality.' },
            { before: 'A good bilingual dictionary is really', ans: 'useful', after: 'when you are learning new words.' },
            { before: 'Thank you for being so', ans: 'generous', after: 'with your time and helping me prepare.' },
            { before: 'Try not to get', ans: 'impatient', after: '— the train will arrive in five minutes.' },
            { before: 'Her English speaking showed a huge', ans: 'improvement', after: 'after just one term.' }
          ]
        }
      ]
    }
  ]
};
