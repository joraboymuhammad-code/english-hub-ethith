window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'book',
  unit: 5,
  title: 'Entertainment',
  subtitle: 'Going to the movies, -ing form & infinitive with to, video game adjectives, present perfect simple & past simple, extreme adjectives, comparing & recommending, contrast linkers',
  lessons: [
    // ==================== 5.1 ====================
    {
      code: '5.1',
      title: 'Universally popular?',
      pages: '32-33',
      desc: 'Vocabulary (going to the movies) & Grammar (-ing form and infinitive with to)',
      ican: [
        'talk about different genres of films.',
        'use the -ing form and infinitive with to.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Kino faktlari (1)',
          category: 'Vocabulary · going to the movies',
          title: '1. Choose the correct words to complete the amazing film facts.',
          hint: 'Mashhur filmlar haqidagi qiziqarli faktlarni to‘ldirish uchun har bir qatordagi to‘g‘ri so‘zni tanlang.',
          figureImg: 'assets/p32_2.jpg',
          figureCaption: 'Oxford Navigate B1+ · 32-bet · Judi Dench in Shakespeare in Love (1998)',
          items: [
            { before: 'Actress Judi Dench was only in a very short eight-minute', options: ['scene', 'cast'], after: 'in the film Shakespeare in Love (1998).', ans: 'scene', example: true },
            { before: 'However, she won an Oscar for her', options: ['play', 'performance'], after: '.', ans: 'performance' },
            { before: 'In the film Kind Hearts and Coronets (1949), actor Alec Guinness', options: ['plays', 'sets'], after: 'eight different roles...', ans: 'plays' },
            { before: '...eight different', options: ['characters', 'remakes'], after: ', including an old soldier, a young photographer, and an old lady.', ans: 'characters' },
            { before: 'The Wolf of Wall Street (2013), which', options: ['stars', 'plays'], after: 'Leonardo DiCaprio and Matthew McConaughey,...', ans: 'stars' },
            { before: '...is', options: ['set', 'put'], after: 'in New York but was actually filmed in Spain.', ans: 'set' },
            { before: 'Memento (2000) is a film with a very complicated', options: ['play', 'plot'], after: ". It tells the story backwards from the point of view of a man who can't remember anything.", ans: 'plot' },
            { before: 'The', options: ['cast', 'set'], after: 'includes Guy Pearce, Joe Pantoliano and Carrie-Anne Moss.', ans: 'cast' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Gap qismlarini moslang (2)',
          category: 'Vocabulary · going to the movies',
          title: '2. Match the two halves of the sentences.',
          hint: 'Chap tarafdagi gap boshlanishlarini o‘ng tarafdagi mos davomi bilan bog‘lang.',
          figureImg: 'assets/p32_1.jpg',
          figureCaption: "Oxford Navigate B1+ · 32-bet · Ocean's Eleven",
          left: [
            { n: 1, text: 'Hollywood star Bruce Willis often plays action' },
            { n: 2, text: 'Up is a wonderful animated' },
            { n: 3, text: 'James Cameron spent over $230 million on the special' },
            { n: 4, text: 'Mike Myers and Jim Carrey are both Hollywood comic' },
            { n: 5, text: "The film Ocean's Eleven is a remake" },
            { n: 6, text: 'The character of Princess Fiona in Shrek is voiced' }
          ],
          right: [
            { l: 'a', text: 'of a film from 1960 which starred Frank Sinatra.' },
            { l: 'b', text: 'actors who were born in Canada.' },
            { l: 'c', text: 'heroes in films, such as Die Hard and Looper.' },
            { l: 'd', text: 'by Hollywood star Cameron Diaz.' },
            { l: 'e', text: 'film, made by Pixar in 2009.' },
            { l: 'f', text: 'effects for his sci-fi film, Avatar (2009).' }
          ],
          key: { 1: 'c', 2: 'e', 3: 'f', 4: 'b', 5: 'a', 6: 'd' }
        },
        {
          type: 'dialogue',
          shortTitle: 'Captain Phillips intervyusi (3)',
          category: 'Vocabulary · going to the movies',
          title: '3. Read the interview about the Hollywood film Captain Phillips. Complete the questions with words or phrases from exercises 1 and 2. The first letter is given.',
          hint: 'Qavs ichidagi birinchi harfga qarab 1 va 2-mashqlardagi kino atamalarini to‘liq yozing.',
          lines: [
            { speaker: 'Interviewer', side: 'a', text: "So, what is Captain Phillips about? What's the {{ex:plot}} of the film?" },
            { speaker: 'Guest', side: 'b', text: "Well, it tells the story of what happens when Somali pirates go on board an American ship. It's a true story, and the idea for the film came from a book written by the real Captain Phillips." },
            { speaker: 'Interviewer', side: 'a', text: 'And where is the film {{2}} (s...)?' },
            { speaker: 'Guest', side: 'b', text: 'Most of the action takes place in the middle of the Indian Ocean near the coast of Africa.' },
            { speaker: 'Interviewer', side: 'a', text: 'Who {{3}} (s...) in the film?' },
            { speaker: 'Guest', side: 'b', text: 'Tom Hanks plays the main part.' },
            { speaker: 'Interviewer', side: 'a', text: 'What {{4}} (c...) does he play?' },
            { speaker: 'Guest', side: 'b', text: 'Tom plays Captain Phillips in the film.' },
            { speaker: 'Interviewer', side: 'a', text: 'Can you describe his {{5}} (p...)?' },
            { speaker: 'Guest', side: 'b', text: "It's amazing. He's one of Hollywood's best actors, and in this film he's brilliant." },
            { speaker: 'Interviewer', side: 'a', text: 'Does the film have an interesting {{6}} (c...)? Who else is in it?' },
            { speaker: 'Guest', side: 'b', text: 'Oh, a Somali-American actor called Barkhad Abdi, as well as Catherine Keener, Faysal Ahmed and David Warshofsky.' },
            { speaker: 'Interviewer', side: 'a', text: 'Are there any {{7}} (s... e...) in the film?' },
            { speaker: 'Guest', side: 'b', text: 'Well, yes, there are. For example, the film-makers used CGI (computer-generated imagery) to make you think the ship is out at sea.' }
          ],
          key: {
            '2': 'set',
            '3': 'stars',
            '4': 'character',
            '5': 'performance',
            '6': 'cast',
            '7': 'special effects'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: '-ing va to infinitive (4)',
          category: 'Grammar · -ing form and infinitive with to',
          title: '4. Match the pairs of sentence halves, 1 to 5.',
          hint: 'Har bir fe‘ldan keyin -ing shakli yoki to + infinitive kelishiga qarab mos davomni tanlang.',
          items: [
            { before: 'Do you feel like', options: ['to go out this evening?', 'going out later?'], after: '', ans: 'going out later?' },
            { before: 'Would you like', options: ['to go out this evening?', 'going out later?'], after: '', ans: 'to go out this evening?' },
            { before: "Oscar can't afford", options: ['to go to a gym.', 'going to nightclubs.'], after: '', ans: 'to go to a gym.' },
            { before: "Anja can't stand", options: ['to go to a gym.', 'going to nightclubs.'], after: '', ans: 'going to nightclubs.' },
            { before: 'On Friday, we recommend', options: ["to eat out at Luigi's pizzeria.", "having dinner at Pierre's bistro."], after: '', ans: "having dinner at Pierre's bistro." },
            { before: 'On Sunday, we hope', options: ["to eat out at Luigi's pizzeria.", "having dinner at Pierre's bistro."], after: '', ans: "to eat out at Luigi's pizzeria." },
            { before: 'Sally agreed', options: ['to join the science club.', 'joining the army.'], after: '', ans: 'to join the science club.' },
            { before: 'Luisa thought about', options: ['to join the science club.', 'joining the army.'], after: '', ans: 'joining the army.' },
            { before: 'Paul enjoys', options: ['to go to jazz concerts.', 'doing dance classes.'], after: '', ans: 'doing dance classes.' },
            { before: 'Yves plans', options: ['to go to jazz concerts.', 'doing dance classes.'], after: '', ans: 'to go to jazz concerts.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'G‘alati film nomlari (5)',
          category: 'Grammar · -ing form and infinitive with to',
          title: '5. Complete the strange but real film titles with the correct form of the verbs in the box.',
          hint: 'Qutidagi fe‘llarni -ing yoki to + infinitive shaklida yozib, haqiqiy film nomlarini to‘ldiring.',
          tip: 'So‘zlar qutisi: get · lose · smoke · talk · try · worry',
          items: [
            { before: 'Thank You for', example: 'Smoking', after: '(smoke)' },
            { before: 'We Need', ans: ['to Talk', 'to talk'], after: 'About Kevin (talk)', width: 120 },
            { before: 'How to Succeed in Business without Really', ans: ['Trying', 'trying'], after: '(try)', width: 120 },
            { before: 'Stop the World: I Want', ans: ['to Get', 'to get'], after: 'Off (get)', width: 120 },
            { before: 'Dr Strangelove, or How I Learned to Stop', ans: ['Worrying', 'worrying'], after: 'and Love the Bomb (worry)', width: 130 },
            { before: "Can't Stand", ans: ['Losing', 'losing'], after: 'You! (lose)', width: 120 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Oscar taqrizi (6)',
          category: 'Grammar · -ing form and infinitive with to',
          title: '6. Complete the review with the correct form of the verbs in brackets.',
          hint: 'Qavs ichidagi fe‘llarni -ing yoki to + infinitive shaklida yozing.',
          figureImg: 'assets/p33_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 33-bet · The Great Beauty (La Grande Bellezza)',
          items: [
            { before: 'If you enjoy', example: 'watching', after: '(watch) films from around the world,' },
            { before: 'I suggest', ans: 'taking', after: "(take) a look at this year's list of nominations for best foreign language films at the Oscars.", width: 115 },
            { before: 'The list aims', ans: 'to promote', after: '(promote) world cinema, so, in a way, it is a useful recommendation for films', width: 135 },
            { before: 'that you really should try', ans: 'to see', after: '(see).', width: 115 },
            { before: "You won't fail", ans: 'to find', after: '(find) something worth watching.', width: 115 },
            { before: 'In 2014, at the 86th Academy Awards ceremony in Los Angeles, the nominations included The Broken Circle Breakdown, a Belgian film about', ans: 'falling', after: '(fall) in love', width: 115 },
            { before: 'and', ans: 'living', after: '(live) together, and a Danish film called The Hunt.', width: 115 },
            { before: 'In the end, however, the Academy decided', ans: 'to give', after: '(give) the Oscar to The Great Beauty (La Grande Bellezza),', width: 115 },
            { before: 'a wonderful Italian film that manages', ans: 'to be', after: '(be) both moving and funny.', width: 110 },
            { before: 'In the film, we see the lives of rich and important people in Rome through the eyes of a writer who seems', ans: 'to be', after: '(be) bored with the beautiful lives around him.', width: 110 }
          ]
        }
      ]
    },

    // ==================== 5.2 ====================
    {
      code: '5.2',
      title: 'Mosquito smasher!',
      pages: '34-35',
      desc: 'Vocabulary (adjectives to describe a video game) & Grammar (present perfect simple and past simple)',
      ican: [
        'describe a video game.',
        'use the present perfect simple and past simple.'
      ],
      exercises: [
        {
          type: 'word_classify',
          shortTitle: 'Ijobiy va salbiy sifatlar (1)',
          category: 'Vocabulary · adjectives to describe a video game',
          title: '1. Put the words in the box in the correct column.',
          hint: 'Sifatlarni ijobiy (Positive) va salbiy (Negative) ma’noli ustunlarga ajrating.',
          buckets: ['Positive', 'Negative'],
          words: [
            { word: 'surprising', bucket: 0, example: true },
            { word: 'ordinary', bucket: 1, example: true },
            { word: 'amusing', bucket: 0 },
            { word: 'disappointing', bucket: 1 },
            { word: 'dull', bucket: 1 },
            { word: 'enjoyable', bucket: 0 },
            { word: 'entertaining', bucket: 0 },
            { word: 'intelligent', bucket: 0 },
            { word: 'original', bucket: 0 },
            { word: 'predictable', bucket: 1 },
            { word: 'silly', bucket: 1 },
            { word: 'unexciting', bucket: 1 },
            { word: 'violent', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Ijobiy taqriz sifatlari (2)',
          category: 'Vocabulary · adjectives to describe a video game',
          title: '2. Read the extracts from a review of the graphic novel Map of Days. Match the positive adjectives in the box to the phrases with a similar meaning.',
          hint: 'Kvadrat qavs ichidagi iboralarga ma’nodosh bo‘lgan ijobiy sifatni qutidan tanlab qo‘ying.',
          figureImg: 'assets/p34_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 34-bet · Map of Days graphic novel',
          bank: [
            'amusing', 'enjoyable', { text: 'entertaining', example: true },
            'intelligent', 'original', 'surprising'
          ],
          items: [
            { before: 'Map of Days by Robert Hunter is a lovingly made graphic novel that will give you [a lot of fun and pleasure] —', example: 'entertaining', after: '' },
            { before: 'The illustrations are not only beautiful but [clever] as well. —', ans: 'intelligent', after: '' },
            { before: "In fact, the artwork is of a quality [which the reader doesn't expect to see]. —", ans: 'surprising', after: '' },
            { before: "I can't remember reviewing another book with so many [ideas that have never been used before]. —", ans: 'original', after: '' },
            { before: 'It is the sort of book [that everybody will like reading]. —', ans: 'enjoyable', after: '' },
            { before: 'It really [made me laugh] at times. —', ans: 'amusing', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Salbiy taqriz sifatlari (3)',
          category: 'Vocabulary · adjectives to describe a video game',
          title: '3. Match the negative adjectives in the box to the extracts from reviews of graphic novels.',
          hint: 'Har bir taqriz parchasiga mos keladigan salbiy sifatni qutidan joylashtiring.',
          bank: [
            'disappointing', { text: 'dull', example: true }, 'ordinary',
            'predictable', 'silly', 'violent'
          ],
          items: [
            { before: 'The pictures in Day to Night are boring, grey and uninteresting. —', example: 'dull', after: '' },
            { before: "Tim Hope is a great graphic artist, so I was really looking forward to his new book, The Crown. Unfortunately, however, it isn't as good as his previous books. —", ans: 'disappointing', after: '' },
            { before: 'The Ancient Planet is a very average graphic novel, which is neither unusual nor special in any way. —', ans: 'ordinary', after: '' },
            { before: 'The problem with Ghosthunter is that you know exactly what will happen in the end as soon as you have read the first three or four pages. —', ans: 'predictable', after: '' },
            { before: "Fighter isn't suitable for under-18s because there is so much fighting and killing. —", ans: 'violent', after: '' },
            { before: "Zombie Girls just isn't serious at all. —", ans: 'silly', after: '' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Vaqt ko‘rsatkichlari blogi (5)',
          category: 'Grammar · present perfect simple and past simple',
          title: '5. Complete the blog "My life as an extra" with words from the box. Use each word once only.',
          hint: 'Present Perfect va Past Simple zamonlarida ishlatiladigan vaqt so‘zlarini bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            'ago', 'already', { text: 'ever', example: true }, 'for',
            'just', 'last', 'never', 'since'
          ],
          items: [
            { before: 'Have you', example: 'ever', after: 'spent the morning in a restaurant with a Hollywood film star? Well, I have — lots of times!' },
            { before: "In fact, this morning, I've", ans: 'just', after: 'had a cup of coffee with Denzel Washington.' },
            { before: 'He was here only ten minutes', ans: 'ago', after: '!' },
            { before: 'And', ans: 'last', after: "Thursday, I sat in a café with Reese Witherspoon. But it's not what you think. I'm not their best friend or anything. I'm a Hollywood extra." },
            { before: "I've worked as an extra", ans: 'since', after: '2010,' },
            { before: "and I've", ans: 'already', after: 'appeared in over thirty films. I hope to be in a lot more.' },
            { before: "In all that time, I've", ans: 'never', after: 'spoken a single word,' },
            { before: 'or been in a scene', ans: 'for', after: "more than thirty seconds! That's the thing about being an extra. We walk up and down silently, or pretend to read newspapers, or look in shop windows. Oh, and we don't get paid much!" }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Rejissyor intervyusi (6)',
          category: 'Grammar · present perfect simple and past simple',
          title: '6. Choose the correct tense to complete the extracts from an interview with a film director.',
          hint: 'Aniq o‘tgan vaqt (Past Simple) va hozirgacha bo‘lgan tajriba (Present Perfect) o‘rtasidagi farqqa qarang.',
          items: [
            { before: 'So far, I', options: ['made', "'ve made"], after: 'several films, and I hope to make many more.', ans: "'ve made", example: true },
            { before: 'We', options: ["didn't start", "haven't started"], after: 'filming the new movie yet. We plan to start on Monday.', ans: "haven't started" },
            { before: 'In the early 2000s, I', options: ["wasn't", "haven't been"], after: 'able to get funding for any of my film ideas.', ans: "wasn't" },
            { before: 'Over the last ten years, I', options: ['changed', "'ve changed"], after: 'the way I make films.', ans: "'ve changed" },
            { before: 'I', options: ['worked', "'ve worked"], after: 'with the same cameraman since 2010.', ans: "'ve worked" },
            { before: 'I', options: ['watched', "'ve watched"], after: "some of my early films last weekend. They weren't very good.", ans: 'watched' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Hollywood North matni (7)',
          category: 'Grammar · present perfect simple and past simple',
          title: '7. Complete the text "Hollywood North" about the film industry in Toronto. Use the present perfect or past simple form of the verbs in brackets.',
          hint: 'Qavs ichidagi fe‘llarni kontekstga qarab Present Perfect yoki Past Simple shaklida yozing.',
          figureImg: 'assets/p35_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 35-bet · Hollywood North — filming in Toronto',
          items: [
            { before: 'American film-makers', example: 'have made', after: '(make) hundreds of films and TV series in Toronto over the years, and it continues to be a major centre of film production.' },
            { before: 'Since 1957, when a Hollywood TV company', ans: 'filmed', after: '(film) a TV series there,', width: 115 },
            { before: 'the Canadian city', ans: ['has been', "'s been"], after: '(be) the set for some of the best-known films in the world, including Twilight (2008) and X-Men (2000).', width: 125 },
            { before: 'There are two major reasons why Toronto', ans: ['has become', "'s become"], after: '(become) such an important filmmaking centre. The first is that it is cheaper to make films there than it is in major US cities, and the second is that Toronto has similar buildings to New York and Chicago.', width: 135 },
            { before: 'Over the last fifty years, many directors', ans: ['have gone', "'ve gone"], after: '(go) to Toronto to film action scenes', width: 130 },
            { before: 'when they', ans: ['have needed', "'ve needed", 'needed'], after: '(need) tall skyscrapers in the background.', width: 140 },
            { before: 'In 2008, for example, Edward Norton', ans: 'starred', after: '(star) in The Incredible Hulk, performing action scenes on the streets of Toronto but pretending he was in New York.', width: 115 },
            { before: 'Toronto is also home to an important film festival. Since it began in 1976, many actors and directors', ans: ['have visited', "'ve visited"], after: '(visit) the city to promote their films.', width: 135 }
          ]
        }
      ]
    },

    // ==================== 5.3 ====================
    {
      code: '5.3',
      title: 'Vocabulary development',
      pages: '36',
      desc: 'Vocabulary (extreme adjectives) & Vocabulary review (films and adjectives)',
      ican: [
        'use extreme adjectives.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Kuchli sifatlar (1a)',
          category: 'Vocabulary · extreme adjectives',
          title: '1a. Complete the responses with extreme adjectives from the box.',
          hint: 'Oddiy sifatlarga mos keladigan kuchli (extreme) sifatlarni qutidan tanlab qo‘ying.',
          bank: [
            'astonishing', 'brilliant', 'delicious', 'enormous',
            { text: 'exhausted', example: true }, 'freezing', 'terrible', 'terrifying'
          ],
          items: [
            { before: 'A: Were you very tired after the race? — B: Tired? We were absolutely', example: 'exhausted', after: '!' },
            { before: "A: Ooh, this tomato sauce is really tasty. — B: It's more than tasty. It's absolutely", ans: 'delicious', after: '!' },
            { before: "A: Brrr! It's a bit too cold for me in here. — B: I know. It's absolutely", ans: 'freezing', after: '!' },
            { before: "A: It's a really big house. It has eighteen bedrooms. — B: It's more than big. It's absolutely", ans: 'enormous', after: '!' },
            { before: 'A: The horror film was very scary! — B: Yes! It was absolutely', ans: 'terrifying', after: '!' },
            { before: "A: She's really clever and got As in all her exams. — B: I think she's absolutely", ans: 'brilliant', after: '!' },
            { before: "A: It's raining again. The weather's been really bad this month. — B: It's rained every day! The weather's been absolutely", ans: 'terrible', after: '!' },
            { before: "A: I didn't expect her to win the contest. The result was very surprising. — B: Surprising?! It was absolutely", ans: 'astonishing', after: '!' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'TV dasturi (2)',
          category: 'Vocabulary · extreme adjectives',
          title: '2. Choose the correct adjectives to complete the TV guide.',
          hint: 'very/extremely/a bit too bilan oddiy sifat, absolutely bilan esa kuchli (extreme) sifat ishlatilishini unutmang.',
          items: [
            { before: "[7 p.m. THE HEALTH SHOW] Today's show gives advice on how to avoid feeling very", options: ['tired', 'exhausted'], after: 'in the afternoon.', ans: 'tired', example: true },
            { before: '[8 p.m. CROWN STREET] Old friends Mo and Alex find it absolutely', options: ['difficult', 'impossible'], after: 'to live together.', ans: 'impossible' },
            { before: "[9 p.m. GARDENING TODAY] It's a bit too", options: ['cold', 'freezing'], after: 'to plant seeds. Alan Marsh explains why.', ans: 'cold' },
            { before: '[10 p.m. FILM: NIGHTMARE ON ELM STREET] An extremely', options: ['scary', 'terrifying'], after: 'film. Be warned!', ans: 'scary' },
            { before: '[7 p.m. SPACE] A documentary with absolutely', options: ['surprising', 'astonishing'], after: "pictures of Jupiter's moons.", ans: 'astonishing' },
            { before: '[8 p.m. COOKING TODAY] How to cook very', options: ['tasty', 'delicious'], after: 'biscuits.', ans: 'tasty' },
            { before: '[9 p.m. UNUSUAL LIVES] A look at the life of an extremely', options: ['clever', 'brilliant'], after: "boy who is already one of the country's leading mathematicians.", ans: 'clever' },
            { before: '[10 p.m. FILM: THE WOLF OF WALL STREET] An absolutely', options: ['good', 'brilliant'], after: 'performance by Leonardo DiCaprio.', ans: 'brilliant' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Film haqida savollar (3)',
          category: 'Vocabulary · review',
          title: '3. Complete the questions about a film with the words in the box.',
          hint: 'Suhbatdagi bo‘sh o‘rinlarni kino atamalari qutisidan mos so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'plot', example: true }, 'set', 'star', 'performance',
            'cast', 'characters', 'remake', 'scenes', 'effects'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: "What's the {{ex:plot}}?" },
            { speaker: 'B', side: 'b', text: 'A family move into a house and strange things happen.' },
            { speaker: 'A', side: 'a', text: 'Where is it {{2}}?' },
            { speaker: 'B', side: 'b', text: 'In a house on Long Island, New York.' },
            { speaker: 'A', side: 'a', text: "Who's the {{3}}?" },
            { speaker: 'B', side: 'b', text: 'Canadian actor Ryan Reynolds.' },
            { speaker: 'A', side: 'a', text: 'Is his {{4}} good?' },
            { speaker: 'B', side: 'b', text: "Yes — he's really good in the film." },
            { speaker: 'A', side: 'a', text: 'Who else is in the {{5}}?' },
            { speaker: 'B', side: 'b', text: 'Melissa George and Philip Baker Hall.' },
            { speaker: 'A', side: 'a', text: 'What {{6}} do they play?' },
            { speaker: 'B', side: 'b', text: 'The wife and a priest.' },
            { speaker: 'A', side: 'a', text: 'Is it a {{7}}?' },
            { speaker: 'B', side: 'b', text: 'Yes, they made the same film in 1979.' },
            { speaker: 'A', side: 'a', text: 'Are there violent {{8}}?' },
            { speaker: 'B', side: 'b', text: "Yes! It's a horror film!" },
            { speaker: 'A', side: 'a', text: 'Are there special {{9}}?' },
            { speaker: 'B', side: 'b', text: 'Yes! The house falls down!' },
            { speaker: 'A', side: 'a', text: 'Is it The Amityville Horror?' },
            { speaker: 'B', side: 'b', text: "That's right!" }
          ],
          key: {
            '2': 'set',
            '3': 'star',
            '4': 'performance',
            '5': 'cast',
            '6': 'characters',
            '7': 'remake',
            '8': 'scenes',
            '9': 'effects'
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Sinonimlar (4)',
          category: 'Vocabulary · review',
          title: '4. Circle the word with a similar meaning to the word in capitals.',
          hint: 'Katta harflar bilan yozilgan so‘zga ma’nodosh variantni belgilang.',
          items: [
            { stem: 'FUNNY', options: ['amusing', 'surprising', 'predictable'], ans: 'a' },
            { stem: 'DULL', options: ['violent', 'unexciting', 'silly'], ans: 'b' },
            { stem: 'ENJOYABLE', options: ['original', 'ordinary', 'entertaining'], ans: 'c' },
            { stem: 'CLEVER', options: ['silly', 'intelligent', 'disappointing'], ans: 'b' }
          ]
        }
      ]
    },

    // ==================== 5.4 ====================
    {
      code: '5.4',
      title: 'Speaking and writing',
      pages: '37',
      desc: 'Speaking (comparing and recommending) & Writing (a film review — contrast linkers)',
      ican: [
        'use contrast linkers.',
        'compare and recommend.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Tavsiya iboralari A (1b)',
          category: 'Speaking · comparing and recommending',
          title: '1b (Box A). Match the two halves of the sentences in box A.',
          hint: 'Filmlarni taqqoslash va tavsiya qilishga oid jumlalarning ikki qismini birlashtiring.',
          left: [
            { n: 1, text: 'I expected it to be' },
            { n: 2, text: "They're all worth" },
            { n: 3, text: "I'd recommend" },
            { n: 4, text: 'It sounds' }
          ],
          right: [
            { l: 'a', text: 'you download it.' },
            { l: 'b', text: 'very dull.' },
            { l: 'c', text: "less predictable, but it isn't really." },
            { l: 'd', text: 'seeing.' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'a', 4: 'b' }
        },
        {
          type: 'match_lines',
          shortTitle: 'Tavsiya iboralari B (1b)',
          category: 'Speaking · comparing and recommending',
          title: '1b (Box B). Match the two halves of the sentences in box B.',
          hint: 'B qutidagi taqqoslash va tavsiya jumlalarini o‘zaro moslang.',
          left: [
            { n: 1, text: "It's nothing like as good" },
            { n: 2, text: "It's really worth" },
            { n: 3, text: "That doesn't sound" },
            { n: 4, text: "I wouldn't really recommend" }
          ],
          right: [
            { l: 'a', text: 'very entertaining.' },
            { l: 'b', text: 'either of them.' },
            { l: 'c', text: 'as The Shawshank Redemption.' },
            { l: 'd', text: 'seeing.' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'a', 4: 'b' }
        },
        {
          type: 'match_lines',
          shortTitle: 'Javoblarni moslang (2a)',
          category: 'Speaking · comparing and recommending',
          title: '2a. Match sentences 1-3 to responses a-c.',
          hint: 'Har bir fikr yoki savolga mos keladigan javobni topib bog‘lang.',
          left: [
            { n: 1, text: 'I think Batman Returns is the greatest film of all time.', example: true },
            { n: 2, text: 'Are you disappointed by this film?' },
            { n: 3, text: "I haven't seen City of God yet." }
          ],
          right: [
            { l: 'a', text: "Really? It's worth seeing, you know." },
            { l: 'b', text: "Mmm ... I'm not at all sure about that.", example: true },
            { l: 'c', text: "Yes, I am. It's nothing like as good as I thought it would be." }
          ],
          key: { 1: 'b', 2: 'c', 3: 'a' }
        },
        {
          type: 'reading_qa',
          shortTitle: 'Film taqrizi tahlili (3)',
          category: 'Writing · a film review',
          title: '3. Read the extracts from a film review. In which extract or extracts does the writer mention the following?',
          hint: 'Taqrizning 1, 2 va 3-parchalarini o‘qing va har bir mavzu qaysi parcha(lar)da tilga olinganini tanlang.',
          figureImg: 'assets/p37_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 37-bet · The Amazing Spider-Man 2',
          passageTitle: 'Film review extracts: The Amazing Spider-Man 2',
          passage: [
            '1. (Although / Despite) being based on a comic strip hero, The Amazing Spider-Man 2 is an exciting film for adults as well as kids. It is set in a computer-generated version of New York, and tells the story of young reporter Peter Parker, who fights crime dressed as Spider-Man.',
            '2. The lead actors are brilliant, especially Andrew Garfield, who plays the main character, and, (even though / in spite of) his inexperience as a Hollywood actor, gives his best performance to date. Unfortunately, (despite / however), the latest instalment of the Spider-Man saga suffers from a complicated storyline and too many characters. (Although / However) the last half hour of the film is really exciting, the first half of the film has too many different stories going on, which makes it hard to follow.',
            "3. This is a film which will appeal to many young people, and they won't be disappointed if they go and see it. (Although / However), it must be said that (even though / despite) it has great characters and amazing special effects, it is a bit too long and its plot is unnecessarily complicated."
          ],
          items: [
            { q: 'cast', options: ['1', '2', '1 and 3', '1, 2 and 3'], ans: '2' },
            { q: 'plot', options: ['1', '2', '1 and 3', '1, 2 and 3'], ans: '1, 2 and 3' },
            { q: 'setting', options: ['1', '2', '1 and 3', '1, 2 and 3'], ans: '1' },
            { q: 'special effects', options: ['1', '2', '1 and 3', '1, 2 and 3'], ans: '1 and 3' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Zidlov bog‘lovchilari (4)',
          category: 'Writing · contrast linkers',
          title: '4. Read the film review extracts again. Choose the correct contrast linkers.',
          hint: 'Despite / in spite of dan keyin ot yoki -ing, although / even though dan keyin esa to‘liq gap (ega+kesim) kelishini eslang.',
          items: [
            { before: '', options: ['Although', 'Despite'], after: 'being based on a comic strip hero, The Amazing Spider-Man 2 is an exciting film for adults as well as kids.', ans: 'Despite', example: true },
            { before: 'The lead actors are brilliant, especially Andrew Garfield, who plays the main character, and,', options: ['even though', 'in spite of'], after: 'his inexperience as a Hollywood actor, gives his best performance to date.', ans: 'in spite of' },
            { before: 'Unfortunately,', options: ['despite', 'however'], after: ', the latest instalment of the Spider-Man saga suffers from a complicated storyline and too many characters.', ans: 'however' },
            { before: '', options: ['Although', 'However'], after: 'the last half hour of the film is really exciting, the first half of the film has too many different stories going on, which makes it hard to follow.', ans: 'Although' },
            { before: "This is a film which will appeal to many young people, and they won't be disappointed if they go and see it.", options: ['Although', 'However'], after: ', it must be said that...', ans: 'However' },
            { before: '...it must be said that', options: ['even though', 'despite'], after: 'it has great characters and amazing special effects, it is a bit too long and its plot is unnecessarily complicated.', ans: 'even though' }
          ]
        }
      ]
    }
  ]
};
