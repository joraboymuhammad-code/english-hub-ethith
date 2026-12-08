window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'book',
  unit: 2,
  title: 'What a story!',
  subtitle: 'Describing past experiences, narrative forms, sequencing events, communication verbs, comment adverbs, showing interest & Reading for pleasure',
  lessons: [
    // ==================== 2.1 ====================
    {
      code: '2.1',
      title: "I'll never forget that day",
      pages: '10-11',
      desc: 'Vocabulary (describing past experiences) & Grammar (narrative forms)',
      ican: [
        'talk about past experiences.',
        'structure a narrative.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Xavfli kasblar (1a)',
          category: 'Vocabulary · describing past experiences',
          title: '1a. Choose the correct options to complete the questions from interviews with people who have dangerous jobs.',
          hint: 'Xavfli kasb egalari bilan intervyu savollarini to‘g‘ri fe‘lni tanlab to‘ldiring.',
          figureImg: 'assets/p10_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 10-bet · Safari yo‘lboshchisi, o‘t o‘chiruvchi va deraza tozalovchi',
          items: [
            { before: 'Do you think the animals', options: ['recognize', 'remind'], after: 'you?', ans: 'recognize', example: true },
            { before: 'Do you', options: ['wonder', 'believe'], after: 'anybody who likes cleaning could do your job?', ans: 'believe' },
            { before: 'Have you ever', options: ['recognized', 'realized'], after: 'that you were risking your life because you were too close to the heat?', ans: 'realized' },
            { before: 'Should you always', options: ['expect', 'realize'], after: 'an animal to attack you, or are they less dangerous than they seem?', ans: 'expect' },
            { before: 'Do you', options: ['wonder', 'remember'], after: 'the first time you heard the alarm?', ans: 'remember' },
            { before: 'Do you ever have to', options: ['remember', 'remind'], after: 'the people inside the buildings that you are there?', ans: 'remind' },
            { before: 'Do you ever', options: ['wonder', 'expect'], after: 'how they feel about all these visitors?', ans: 'wonder' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Kasbga ajratish (1b)',
          category: 'Vocabulary · describing past experiences',
          title: '1b. Which questions from exercise 1a would you hear in an interview with a safari guide, a firefighter, or a window cleaner?',
          hint: '1a-mashqdagi har bir savolni qaysi kasb egasiga berilishiga qarab mos guruhga joylashtiring.',
          buckets: ['a safari guide', 'a firefighter', 'a window cleaner'],
          words: [
            { word: 'Q1: Do you think the animals recognize you?', bucket: 0 },
            { word: 'Q2: Do you believe anybody who likes cleaning could do your job?', bucket: 2 },
            { word: 'Q3: Have you ever realized that you were risking your life because you were too close to the heat?', bucket: 1 },
            { word: 'Q4: Should you always expect an animal to attack you?', bucket: 0 },
            { word: 'Q5: Do you remember the first time you heard the alarm?', bucket: 1 },
            { word: 'Q6: Do you ever have to remind the people inside the buildings that you are there?', bucket: 2 },
            { word: 'Q7: Do you ever wonder how they feel about all these visitors?', bucket: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Intervyu javoblari (2a)',
          category: 'Vocabulary · describing past experiences',
          title: '2a. Complete the answers with the correct form of the words in the box.',
          hint: 'Qutidagi fe‘llarning mos shaklini intervyu javoblaridagi bo‘sh o‘rinlarga yozing.',
          tip: 'Box: believe | expect | realize | recognize | remember | remind | wonder',
          items: [
            { before: "a) Well, usually they're fine; but after some time, you learn to", example: 'recognize', after: "the signs that they're stressed, like the way they walk or the sounds they make." },
            { before: 'b) Yes! I usually make a noise or something. I', ans: 'remember', after: "once a couple were having a terrible argument, and when they saw me, they just kept going! It's none of my business, anyway.", width: 130 },
            { before: "c) Of course! It was my first day, and I wasn't", ans: 'expecting', after: "it – I didn't even have my uniform on!", width: 130 },
            { before: 'd) A lot of times. When I started, my colleagues always', ans: 'reminded', after: 'me to stay at a safe distance.', width: 130 },
            { before: 'e) Sometimes I do. Once a lion got really close to me and looked me in the eye. I', ans: 'believe', after: 'he knew exactly who I was.', width: 120 },
            { before: 'f) Yes, but I try to make all the tourists', ans: 'realize', after: "that this is the animals' home, not ours!", width: 120 },
            { before: "g) No way! Most people can't even go up a high ladder! But I", ans: 'wonder', after: "why people are so afraid of heights. With the right equipment, it's perfectly safe. And the view's fantastic!", width: 120 }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Savol-javob (2b)',
          category: 'Vocabulary · describing past experiences',
          title: '2b. Match the questions in exercise 1a (1-7) to the answers in exercise 2a (a-g).',
          hint: 'Chap tarafdagi 1-7 intervyu savollarini o‘ng tarafdagi mos javoblar (a-g) bilan bog‘lang.',
          left: [
            { n: 1, text: 'Do you think the animals recognize you?' },
            { n: 2, text: 'Do you believe anybody who likes cleaning could do your job?' },
            { n: 3, text: 'Have you ever realized that you were risking your life because you were too close to the heat?' },
            { n: 4, text: 'Should you always expect an animal to attack you, or are they less dangerous than they seem?' },
            { n: 5, text: 'Do you remember the first time you heard the alarm?' },
            { n: 6, text: 'Do you ever have to remind the people inside the buildings that you are there?' },
            { n: 7, text: 'Do you ever wonder how they feel about all these visitors?' }
          ],
          right: [
            { l: 'a', text: 'Well, usually they are fine; you learn to recognize the signs that they are stressed...' },
            { l: 'b', text: 'Yes! I usually make a noise or something. I remember once a couple were having an argument...' },
            { l: 'c', text: "Of course! It was my first day, and I wasn't expecting it – I didn't even have my uniform on!" },
            { l: 'd', text: 'A lot of times. When I started, my colleagues always reminded me to stay at a safe distance.' },
            { l: 'e', text: 'Sometimes I do. Once a lion got really close to me and looked me in the eye...' },
            { l: 'f', text: "Yes, but I try to make all the tourists realize that this is the animals' home, not ours!" },
            { l: 'g', text: "No way! Most people can't even go up a high ladder! But I wonder why people are so afraid of heights..." }
          ],
          key: { 1: 'e', 2: 'g', 3: 'd', 4: 'a', 5: 'c', 6: 'b', 7: 'f' }
        },
        {
          type: 'word_classify',
          shortTitle: 'Zamonlarni ajratish (3a)',
          category: 'Grammar · narrative forms',
          title: '3a. Read "The best DVD ever" and sort the narrative verbs into Past continuous (4 verbs) and Past simple (9 verbs).',
          hint: 'Matndagi o‘tgan zamon fe‘llarini Past continuous va Past simple guruhlariga ajrating.',
          buckets: ['Past continuous', 'Past simple'],
          words: [
            { word: 'was walking', bucket: 0, example: true },
            { word: 'thought', bucket: 1, example: true },
            { word: 'were fighting', bucket: 0 },
            { word: 'was carrying', bucket: 0 },
            { word: 'was talking', bucket: 0 },
            { word: 'ran', bucket: 1 },
            { word: 'shot', bucket: 1 },
            { word: 'hit', bucket: 1 },
            { word: 'realized', bucket: 1 },
            { word: 'noticed', bucket: 1 },
            { word: "wasn't hurt", bucket: 1 },
            { word: 'destroyed', bucket: 1 },
            { word: 'left', bucket: 1 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Eng yaxshi DVD (3b)',
          category: 'Grammar · narrative forms',
          title: '3b. Put sentences and phrases a-e in the correct position (1-5) in the article "The best DVD ever".',
          hint: 'Past perfect qatnashgan a-e gap va iboralarni "The best DVD ever" maqolasidagi to‘g‘ri o‘rinlarga joylashtiring.',
          figureImg: 'assets/p11_2.jpg',
          figureCaption: 'Oxford Navigate B1+ · 11-bet · Barry McRoy — The best DVD ever',
          bank: [
            { text: 'what had happened', example: true },
            'A friend from work had recorded a TV programme for him the day before',
            "because he hadn't watched it yet",
            'which a colleague had given him',
            "because they'd had an argument"
          ],
          items: [
            { before: 'Barry McRoy likes movies, but he never thought that a DVD', ans: 'which a colleague had given him', after: 'would save his life.' },
            { before: 'Fire and Rescue Director Barry McRoy was walking out of a restaurant one day when two men ran past him. They were fighting over a gun', ans: "because they'd had an argument", after: '.' },
            { before: 'One of them shot it and the bullet hit Barry in the chest. Luckily, he was carrying a DVD in his shirt pocket.', ans: 'A friend from work had recorded a TV programme for him the day before', after: '.' },
            { before: 'Amazingly, he only realized', example: 'what had happened', after: 'while he was talking to the police, when he noticed a hole in his jacket.' },
            { before: "Barry wasn't hurt, but the incident completely destroyed the DVD, which left him feeling a bit disappointed", ans: "because he hadn't watched it yet", after: '!' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Omadsiz asal oyi (4)',
          category: 'Grammar · narrative forms',
          title: "4. Choose the best verb tense to complete the text about Steve and Julia's unlucky honeymoon.",
          hint: 'Steve va Julianing omadsiz asal oyi haqidagi matnda har bir gap uchun to‘g‘ri o‘tgan zamon shaklini tanlang.',
          figureImg: 'assets/p11_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 11-bet · Steve va Julianing asal oyi',
          items: [
            { before: "Steve and Julia didn't have the honeymoon they", options: ['were always dreaming', 'had always dreamt'], after: 'of.', ans: 'had always dreamt', example: true },
            { before: 'When they arrived at the airport, their flight', options: ['took', 'had taken'], after: 'off.', ans: 'had taken' },
            { before: 'They had to catch another flight later on and', options: ['missed', 'were missing'], after: 'most of the first day of their honeymoon.', ans: 'missed' },
            { before: 'There was another problem when they arrived at their hotel. While they', options: ['were waiting', 'waited'], after: 'for a room,', ans: 'were waiting' },
            { before: 'one of their bags', options: ['had disappeared', 'disappeared'], after: '.', ans: 'disappeared' },
            { before: 'Fortunately, it was returned soon after – one of the other guests', options: ['was taking', 'had taken'], after: 'it by mistake.', ans: 'had taken' },
            { before: 'They decided to enjoy the rest of the day and visit the city centre. They', options: ['were going', 'had gone'], after: 'back to the hotel when it started to rain heavily.', ans: 'were going' },
            { before: 'The taxi driver said he', options: ["hadn't seen", "didn't see"], after: 'such bad weather in a long time.', ans: "hadn't seen" },
            { before: 'It', options: ['rained', 'had rained'], after: 'most of the week they were there;', ans: 'rained' },
            { before: 'but fortunately, they', options: ['had already gone', 'went'], after: 'back home when a hurricane hit the island.', ans: 'had already gone' },
            { before: 'While they', options: ['were watching', 'had watched'], after: 'the news at home, they felt really lucky after all.', ans: 'were watching' }
          ]
        }
      ]
    },

    // ==================== 2.2 ====================
    {
      code: '2.2',
      title: 'Unbelievable?',
      pages: '12-13',
      desc: 'Grammar (sequencing events) & Vocabulary (communication)',
      ican: [
        'sequence events.',
        'talk about communication.'
      ],
      exercises: [
        {
          type: 'table_fill',
          shortTitle: 'Radio eshittirish (1a)',
          category: 'Grammar · sequencing events',
          title: '1a. Put the lines in the correct order (1-10) to make the story of a famous broadcast (The War of the Worlds).',
          hint: 'Har bir parchaning hikoyadagi to‘g‘ri ketma-ketlik raqamini (1 dan 10 gacha) yozing. 1- va 10-raqamlar namuna sifatida berilgan.',
          headers: ['#', 'Line from "The War of the Worlds"', 'Order (1-10)'],
          rows: [
            ['A', 'listening to the radio. The music was interrupted to announce an alien invasion. During', { ans: '2' }],
            ['B', 'actually believed the news was true.', { example: '10' }],
            ['C', 'of the broadcast, but many people were not paying attention. By the', { ans: '8' }],
            ['D', 'the live broadcast, reporters interviewed people who had seen the aliens. As soon', { ans: '3' }],
            ['E', 'On October 30, 1938, millions of New Yorkers had the shock of their lives while', { example: '1' }],
            ['F', "Meanwhile, others went to the streets with their guns. What most people didn't find out", { ans: '5' }],
            ['G', 'as the first part ended, thousands of people started calling the radio station and the police.', { ans: '4' }],
            ['H', 'novel, The War of the Worlds. The radio station had actually announced this at the beginning', { ans: '7' }],
            ['I', 'time the programme ended, there was general hysteria. It is estimated that over one million people', { ans: '9' }],
            ['J', 'until much later was that it was a hoax, an adaptation by director Orson Welles of a famous', { ans: '6' }]
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Orson Welles (2)',
          category: 'Grammar · sequencing events',
          title: '2. Complete the sentences about Orson Welles with the sequencing words and phrases from exercise 1a.',
          hint: 'Orson Welles hayoti haqidagi gaplarni vaqt ketma-ketligini bildiruvchi bog‘lovchilar bilan to‘ldiring.',
          figureImg: 'assets/p12_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 12-bet · Mashhur rejissyor Orson Welles',
          bank: [
            { text: 'during', example: true },
            'until',
            'As soon as',
            'while',
            'Meanwhile',
            'By the time'
          ],
          items: [
            { before: 'He had a lot of difficulties', example: 'during', after: 'his childhood: his parents divorced when he was four; his mother died when he was nine; and then his father died when he was thirteen.' },
            { before: "Although he had directed quite successful films, he didn't become really famous", ans: 'until', after: 'the broadcast of The War of the Worlds, in 1938.' },
            { before: '', ans: ['As soon as', 'as soon as'], after: 'the broadcast finished, Orson Welles became an international celebrity.' },
            { before: 'In 1943,', ans: 'while', after: 'he was living in Hollywood, he married Rita Hayworth, one of the greatest actresses of her time.' },
            { before: 'In 1947, Welles divorced Rita and moved to Europe for ten years, where he continued working as a director and actor.', ans: ['Meanwhile', 'meanwhile'], after: ', Rita got married again, to a Pakistani prince.' },
            { before: '', ans: ['By the time', 'by the time'], after: 'he died, in 1985, he had directed thirteen films, including Citizen Kane, considered one of the greatest films in cinema history.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Xatolarni tuzatish (3)',
          category: 'Grammar · sequencing events',
          title: '3. Correct the mistakes in the sentences.',
          hint: 'Qavs ichidagi noto‘g‘ri vaqt bog‘lovchisini to‘g‘ri shakliga almashtirib yozing.',
          items: [
            { prompt: 'A seven-year-old boy disappeared [meanwhile] he was playing in the garden.', before: 'A seven-year-old boy disappeared', example: 'while', after: 'he was playing in the garden.' },
            { prompt: "His mother called the police [as soon] she noticed he wasn't there.", before: 'His mother called the police', ans: 'as soon as', after: "she noticed he wasn't there.", width: 130 },
            { prompt: '[In the time] the police arrived, the neighbours had already started looking for him.', before: '', ans: 'By the time', after: 'the police arrived, the neighbours had already started looking for him.', width: 130 },
            { prompt: 'Several groups searched the area. [In meanwhile], a police officer interviewed the parents to identify possible suspects.', before: 'Several groups searched the area.', ans: ['Meanwhile', 'In the meanwhile'], after: ', a police officer interviewed the parents to identify possible suspects.', width: 165 },
            { prompt: 'Everybody believed he had been kidnapped [until that] the family dog found him.', before: 'Everybody believed he had been kidnapped', ans: 'until', after: 'the family dog found him.', width: 110 },
            { prompt: "He had been hiding in a tree in the garden [while] the whole search. He said it was an April Fools' Day joke!", before: 'He had been hiding in a tree in the garden', ans: 'during', after: "the whole search. He said it was an April Fools' Day joke!", width: 115 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Roswell UFO hodisasi (4)',
          category: 'Grammar · sequencing events',
          title: '4. Complete the story about the Roswell UFO incident by adding the word or phrase in brackets in the correct position.',
          hint: 'Qavs ichidagi vaqt bog‘lovchisini gapning to‘g‘ri joyiga qo‘yib, butun gapni qaytadan yozing.',
          items: [
            { prompt: 'On 25 June 1947, a pilot saw several objects he was flying over Washington. (while)', example: 'On 25 June 1947, a pilot saw several objects while he was flying over Washington.', full: true },
            { prompt: 'A farmer in New Mexico claimed he had found part of a flying disk. (meanwhile)', ans: 'Meanwhile, a farmer in New Mexico claimed he had found part of a flying disk.', full: true },
            { prompt: 'He contacted the sheriff and kept the object the Armed Forces took it away. (until)', ans: 'He contacted the sheriff and kept the object until the Armed Forces took it away.', full: true },
            { prompt: 'Journalists from all over America flew to the area a local newspaper printed the story. (as soon as)', ans: 'Journalists from all over America flew to the area as soon as a local newspaper printed the story.', full: true },
            { prompt: "Stories about aliens had already spread the US Air Force declared that the object wasn't a UFO but a weather balloon. (by the time)", ans: ["Stories about aliens had already spread by the time the US Air Force declared that the object wasn't a UFO but a weather balloon.", "Stories about aliens had already spread by the time the Air Force declared that the object wasn't a UFO, but only a weather balloon."], full: true },
            { prompt: 'More mysterious evidence and reports came up the following years. (during)', ans: 'More mysterious evidence and reports came up during the following years.', full: true }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: '1-aprel hazillari (5a)',
          category: 'Vocabulary · communication',
          title: "5a. Choose the correct options to complete sentences 1-5 and a-e about April Fools' Day hoaxes.",
          hint: '1-aprel hazillari haqidagi har bir gapda to‘g‘ri muloqot fe‘lini tanlang.',
          figureImg: 'assets/p13_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 13-bet · 1-aprel hazillari (BBC spagetti hosili)',
          items: [
            { before: '1. In 1957, the BBC', options: ['announced', 'told'], after: 'that Swiss farmers were going to have an excellent spaghetti crop that year.', ans: 'announced', example: true },
            { before: '2. In 1976, BBC Radio 2', options: ['admitted', 'interviewed'], after: 'an astronomer who said that at 9.47 that morning, due to an astronomical event, gravity on Earth would change.', ans: 'interviewed' },
            { before: '3. In 1998, Burger King', options: ['invented', 'claimed'], after: 'they would launch a hamburger specially designed for left-handed people.', ans: 'claimed' },
            { before: '4. In 2008, a BBC documentary', options: ['reported', 'informed'], after: 'a revolutionary discovery: a group of penguins that had learnt how to fly.', ans: 'reported' },
            { before: '5. In 2000, Google said they had', options: ['invented', 'mentioned'], after: 'a new machine called MentalPlex.', ans: 'invented' },
            { before: 'a) He', options: ['told', 'reported'], after: 'the listeners that if they jumped in the air at that exact time, they would float for a while.', ans: 'told' },
            { before: 'b) All the users had to do was', options: ['keep', 'admit'], after: 'quiet while the program read their minds.', ans: 'keep' },
            { before: 'c) They only', options: ['informed', 'admitted'], after: 'it was a joke after hundreds of people called the radio station asking how to plant the crop.', ans: 'admitted' },
            { before: 'd) The documentary', options: ['mentioned', 'told'], after: 'that the birds flew to South America in the winter.', ans: 'mentioned' },
            { before: 'e) The advertisement', options: ['informed', 'claimed'], after: 'customers that the ingredients were rotated 180 degrees.', ans: 'informed' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Hazillarni bog‘lash (5b)',
          category: 'Vocabulary · communication',
          title: '5b. Match sentences 1-5 to follow-up sentences a-e in exercise 5a.',
          hint: 'Chap tarafdagi 1-5 hazil hikoyalarini o‘ng tarafdagi davomi (a-e) bilan bog‘lang.',
          left: [
            { n: 1, text: 'In 1957, the BBC announced an excellent Swiss spaghetti crop.', example: true },
            { n: 2, text: 'In 1976, BBC Radio 2 interviewed an astronomer about gravity changing.' },
            { n: 3, text: 'In 1998, Burger King claimed they would launch a left-handed hamburger.' },
            { n: 4, text: 'In 2008, a BBC documentary reported a group of flying penguins.' },
            { n: 5, text: 'In 2000, Google said they had invented a mind-reading machine called MentalPlex.' }
          ],
          right: [
            { l: 'a', text: 'He told the listeners that if they jumped in the air at that exact time, they would float for a while.' },
            { l: 'b', text: 'All the users had to do was keep quiet while the program read their minds.' },
            { l: 'c', text: 'They only admitted it was a joke after hundreds of people called asking how to plant the crop.', example: true },
            { l: 'd', text: 'The documentary mentioned that the birds flew to South America in the winter.' },
            { l: 'e', text: 'The advertisement informed customers that the ingredients were rotated 180 degrees.' }
          ],
          key: { 1: 'c', 2: 'a', 3: 'e', 4: 'd', 5: 'b' }
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yangilik xabarlari (6)',
          category: 'Vocabulary · communication',
          title: '6. Complete the sentences with the correct form of the words in brackets.',
          hint: 'Qavs ichidagi fe‘llarning mos zamon va shaklini yangilik matnlaridagi bo‘sh o‘rinlarga yozing.',
          items: [
            {
              head: '1 (admit, claim, interview)',
              blanks: [
                { before: 'A doctor in Cleveland, USA,', example: 'claimed', after: 'that he had developed a vaccine for breast cancer.' },
                { before: 'However, when he was', ans: 'interviewed', after: 'by our local reporter,', width: 135 },
                { before: 'he', ans: 'admitted', after: "that, unfortunately, it wouldn't be ready for another ten years.", width: 120 }
              ]
            },
            {
              head: '2 (announce, report)',
              blanks: [
                { before: 'Arsenal', ans: 'announced', after: "yesterday that Puma will become the team's official sponsor from July onwards.", width: 130 },
                { before: 'The 150-million-pound deal is', ans: 'reported', after: "to be the biggest in the team's history.", width: 120 }
              ]
            },
            {
              head: '3 (keep quiet, tell)',
              blanks: [
                { before: 'A man was arrested in connection with a bank robbery in Edinburgh last Sunday. A police spokesman', ans: 'told', after: 'our reporter that', width: 100 },
                { before: 'the suspect', ans: 'kept quiet', after: 'during the initial questioning.', width: 125 }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Gaplarni qayta yozish (7)',
          category: 'Vocabulary · communication',
          title: '7. Rewrite the sentences using the correct form of the words in brackets.',
          hint: 'Qavs ichidagi fe‘ldan foydalanib har bir gapni ma‘nosini saqlagan holda qaytadan yozing.',
          items: [
            { prompt: 'A famous palaeontologist said he had made a revolutionary discovery. (claim)', example: 'A famous palaeontologist claimed he had made a revolutionary discovery.', full: true },
            { prompt: 'Journalists from all over the world wanted to ask him questions. (interview)', ans: 'Journalists from all over the world wanted to interview him.', full: true },
            { prompt: 'The National Science Association said he was going to be investigated for fraud. (announce)', ans: ['The National Science Association announced he was going to be investigated for fraud.', 'The National Science Association announced that he was going to be investigated for fraud.'], full: true },
            { prompt: "He didn't say anything during the investigation. (keep quiet)", ans: 'He kept quiet during the investigation.', full: true },
            { prompt: 'The scientist said he had invented some information to prove his theory. (admit)', ans: ['The scientist admitted that he had invented some information to prove his theory.', 'The scientist admitted he had invented some information to prove his theory.'], full: true },
            { prompt: 'A national scientific magazine informed readers about the whole story in a special edition. (report)', ans: 'A national scientific magazine reported the whole story in a special edition.', full: true }
          ]
        }
      ]
    },

    // ==================== 2.3 ====================
    {
      code: '2.3',
      title: 'Vocabulary development',
      pages: '14',
      desc: 'Comment adverbs & Unit 2 vocabulary review (narrative and communication verbs)',
      ican: [
        'use comment adverbs.'
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Izohlovchi ravishlar (1)',
          category: 'Vocabulary · comment adverbs',
          title: '1. Choose the best comment adverb to complete each sentence.',
          hint: 'Coca-Cola tarixi haqidagi har bir gapning mazmuniga eng mos izohlovchi ravishni (comment adverb) tanlang.',
          items: [
            { before: 'In the 1980s, Coca-Cola sales were falling, so not', options: ['surprisingly', 'curiously'], after: ', company directors decided to do something about it.', ans: 'surprisingly', example: true },
            { before: "They asked thousands of people to taste different types of Coke. With this information, they introduced 'New Coke', which was sweeter than the original drink.", options: ['Fortunately', 'Curiously'], after: ', the public reacted very negatively.', ans: 'Curiously' },
            { before: 'The problem was that they stopped selling the old classic Coke.', options: ['Remarkably', 'Personally'], after: ', some customers claimed they felt depressed, while others bought large quantities of classic Coke to keep at home.', ans: 'Remarkably' },
            { before: '', options: ['Fortunately', 'Sadly'], after: ', the company soon recognized their mistake and after seventy-nine days they brought back the original formula.', ans: 'Fortunately' },
            { before: "Trying to save 'New Coke', Coca-Cola renamed it 'Coke II', but sales still didn't increase.", options: ['Amazingly', 'Naturally'], after: ', the production of the new drink was interrupted soon after.', ans: 'Naturally' },
            { before: 'Coca-Cola lost millions of dollars during this period. However, it is possible that the company benefitted in the end, because', options: ['interestingly', 'unfortunately'], after: ', sales increased significantly after the incident.', ans: 'interestingly' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mutaxassis maslahati (3)',
          category: 'Vocabulary · comment adverbs',
          title: '3. Read the advice from experts ("Ask the expert") and complete it using the words in brackets in the correct form.',
          hint: 'Qavs ichidagi so‘zlardan mos izohlovchi ravishlar (comment adverbs) yasab matnni to‘ldiring.',
          items: [
            { before: 'Having problems with anything, from pets to investments?', example: 'Fortunately', after: "(FORTUNATE), we can help you. Leave a message with your problem and we'll contact an expert to help you out." },
            { before: "Mark: I'm thirty-five and don't do any exercise, because I work long hours.", ans: 'Luckily', after: "(LUCK), I haven't had any major health problems so far, but I'm not getting any younger! What do you suggest?", width: 120 },
            { before: 'Aisha (personal trainer): Not', ans: 'surprisingly', after: "(SURPRISE), that's a very common problem nowadays, especially in big cities.", width: 135 },
            { before: 'Erik: How should I choose the best internet browser for my laptop?', ans: 'Naturally', after: '(NATURAL), I want a fast one, but what other issues are important?', width: 130 },
            { before: 'Li (computer programmer): That depends on lots of things, such as what you need it for and how good you are with technology.', ans: 'Personally', after: '(PERSONAL), I prefer browsers with good customization options.', width: 130 },
            { before: 'Carlos: Two of my fish got sick. Their eyes got really big, and', ans: 'sadly', after: '(SAD), they died soon after. What can I do to save the others?', width: 110 },
            { before: 'Colin (vet): This is called pop-eye disease. I treated a case recently with antibiotics and,', ans: 'remarkably', after: '(REMARK), the problem completely disappeared in three days.', width: 135 }
          ]
        },
        {
          type: 'table_fill',
          shortTitle: 'Unli harflarni tiklash (4)',
          category: 'Vocabulary review · narrative & communication',
          title: '4. Complete the narrative and communication verbs in the table with the missing vowels.',
          hint: 'Tushib qolgan unli harflarni qo‘yib, hikoya va muloqot fe‘llarini to‘liq yozing.',
          headers: ['Group', 'Word clue', 'Complete verb'],
          rows: [
            ['Verbs for narrative', 'b _ l _ _ v _', { example: 'believe' }],
            ['Verbs for narrative', '_ x p _ c t', { ans: 'expect' }],
            ['Verbs for narrative', 'r _ _ l _ z _', { ans: ['realize', 'realise'] }],
            ['Verbs for narrative', 'r _ c _ g n _ z _', { ans: ['recognize', 'recognise'] }],
            ['Verbs for narrative', 'r _ m _ m b _ r', { ans: 'remember' }],
            ['Verbs for narrative', 'r _ m _ n d', { ans: 'remind' }],
            ['Verbs for narrative', 'w _ n d _ r', { ans: 'wonder' }],
            ['Verbs for communication', '_ d m _ t', { example: 'admit' }],
            ['Verbs for communication', '_ n n _ _ n c _', { ans: 'announce' }],
            ['Verbs for communication', 'c l _ _ m', { ans: 'claim' }],
            ['Verbs for communication', '_ n f _ r m', { ans: 'inform' }],
            ['Verbs for communication', '_ n t _ r v _ _ w', { ans: 'interview' }],
            ['Verbs for communication', '_ n v _ n t', { ans: 'invent' }],
            ['Verbs for communication', 'k _ _ p   q _ _ _ t', { ans: 'keep quiet' }],
            ['Verbs for communication', 'm _ n t _ _ n', { ans: 'mention' }],
            ['Verbs for communication', 't _ l l', { ans: 'tell' }],
            ['Verbs for communication', 'r _ p _ r t', { ans: 'report' }]
          ]
        }
      ]
    },

    // ==================== 2.4 ====================
    {
      code: '2.4',
      title: 'Speaking and writing',
      pages: '15',
      desc: 'Showing interest & writing a narrative',
      ican: [
        'use comment adverbs.',
        'engage a listener and show interest.',
        'write a narrative.'
      ],
      exercises: [
        {
          type: 'dialogue',
          shortTitle: 'Qiziqish bildirish (2a)',
          category: 'Speaking · showing interest',
          title: '2a. Complete the conversations with words from the box.',
          hint: 'Qutidagi so‘zlardan foydalanib, tinglovchining qiziqishini bildiruvchi suhbatlarni to‘ldiring.',
          bank: [
            'amazing',
            'believe',
            { text: 'heard', example: true },
            'mean',
            'Really',
            'Someone',
            'That',
            'way'
          ],
          lines: [
            { speaker: 'A', side: 'a', text: 'Conversation 1: I {{ex:heard}} this incredible story about a baby who fell from a high window on top of a man who was passing by. They both survived, fortunately.' },
            { speaker: 'B', side: 'b', text: '{{2}}?' },
            { speaker: 'A', side: 'a', text: "Wait, that's not all. You're not going to {{3}} this, but a year later the very same baby fell from the same window onto the very same man." },
            { speaker: 'B', side: 'b', text: "How {{4}}! I don't know what's more unbelievable: the coincidence or how careless the baby's parents were!" },
            { speaker: 'C', side: 'a', text: 'Conversation 2: {{5}} told me about this incredible coincidence with an American writer. She was in a bookshop when she saw her favourite childhood book. She showed it to her husband, and when he opened it, her name was written inside. It was the exact copy she had as a child!' },
            { speaker: 'D', side: 'b', text: "{{6}}'s incredible!" },
            { speaker: 'C', side: 'a', text: 'Yes, especially considering she grew up in the USA and the bookshop was in Paris!' },
            { speaker: 'D', side: 'b', text: 'What, you {{7}} the book crossed the ocean and she still found it?' },
            { speaker: 'C', side: 'a', text: 'Yeah, decades later.' },
            { speaker: 'D', side: 'b', text: 'No {{8}}!' }
          ],
          key: {
            '2': ['Really', 'really'],
            '3': 'believe',
            '4': 'amazing',
            '5': ['Someone', 'someone'],
            '6': ['That', 'that'],
            '7': 'mean',
            '8': 'way'
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Hikoya yozish (4)',
          category: 'Writing · a narrative',
          title: '4. Complete the story with words from the box.',
          hint: 'Samolyotda sodir bo‘lgan voqea hikoyasini qutidagi vaqt iboralari bilan to‘ldiring.',
          figureImg: 'assets/p15_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 15-bet · Dorothy Fletcher bilan sodir bo‘lgan voqea',
          bank: [
            { text: 'ago', example: true },
            'end',
            'instant',
            'just',
            'soon',
            'straightaway',
            'while'
          ],
          items: [
            { before: 'A few years', example: 'ago', after: ", Dorothy Fletcher was flying to Florida for her daughter's wedding." },
            { before: 'She was enjoying the flight, but after a', ans: 'while', after: ', when they were over the ocean, she started to feel unwell. Soon afterwards, she had a heart attack.' },
            { before: 'The flight attendant asked', ans: 'straightaway', after: 'on the speaker system if there was a doctor on board,' },
            { before: 'and, in an', ans: 'instant', after: ', fifteen doctors got up and went to help her! They were travelling to a medical conference in Orlando.' },
            { before: "They started treating her with the medical kit in the plane, and, at one point, one of the doctors said: 'I think we're losing her.' But", ans: 'just', after: 'then another doctor found her pulse again.' },
            { before: 'She was taken straight to hospital as', ans: 'soon', after: 'as the plane landed.' },
            { before: 'She then spent a few days in hospital, but in the', ans: 'end', after: ", she still managed to go to her daughter's wedding!" }
          ]
        }
      ]
    },

    // ==================== 2.5 ====================
    {
      code: '2.5',
      title: 'Reading for pleasure & Review: Units 1 and 2',
      pages: '16-17',
      desc: 'Reading for pleasure (Kidnapped) & Review: Units 1 and 2 (Grammar, Vocabulary, Speaking)',
      ican: [
        'read and understand an extract from a classic adventure novel.',
        'review grammar, vocabulary and speaking from Units 1 and 2.'
      ],
      exercises: [
        {
          type: 'reading_qa',
          shortTitle: 'Kidnapped (p.16)',
          category: 'Reading for pleasure · Kidnapped',
          title: '1-3. Read the extract from Kidnapped, a famous novel set in Scotland in the eighteenth century, and answer the questions.',
          hint: 'Robert Louis Stevensonning "Kidnapped" asaridan olingan parchani diqqat bilan o‘qing va savollarga javob bering.',
          figureImg: 'assets/p16_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 16-bet · Kidnapped — XVIII asr Shotlandiya kemasi',
          passageTitle: 'Kidnapped (Oxford Bookworms Library Stage 3)',
          passage: [
            'The story so far: After the death of his parents, young David Balfour has gone to live with his uncle at the great House of Shaws in Cramond, near Edinburgh. One day, his uncle takes him to the port at Queensferry. It is there that David makes a surprising discovery – his uncle was younger than his father, so the great House of Shaws should really belong to David.',
            'I had thought that my father was the younger brother, and now I understood why my uncle had lied to me, and wanted to kill me. The House of Shaws had belonged to my father, not my uncle, and now I had inherited it. The poor country boy who had walked from Essendean was the owner of a fine house and farmland! My head was full of the wonderful things that I could do in my life, as I looked, unseeing, at the sea.',
            "Just then my uncle and the captain came out of the public house. The captain smiled in a friendly way as he spoke to me. 'Sir,' he said, 'Mr Balfour has told me a lot about ye. I'm only sorry I haven't time to get to know ye better. But I'd like ye to come on to my ship for half an hour, before we sail, and have a drink with me.'",
            "Now, more than anything in the world, I wanted to see the inside of a ship, but I remembered that I had to be careful. 'My uncle and I have to see the lawyer, sir,' I replied, 'so I'm afraid we may not have enough time.'",
            "'Aye, aye,' he answered, 'I know, but ye see, the ship's boat can put ye both down near Rankeillor's house, after ye've seen the ship, so ye won't lose any time.' Suddenly he said quietly in my ear, 'Watch out for the old man – he wants to hurt ye. Come and talk about it.' Putting his arm in mine, he said loudly, 'What can I bring ye back from my travels? A friend of Mr Balfour's is a friend of mine!'",
            'By this time we were on the beach, and he was helping my uncle and me into the boat. I thought that I had found a good friend and helper, and I was very excited as we came closer to the great ship, full of busy, noisy sailors.',
            "The captain and I were the first to climb up the ship's side, and at the top the captain immediately put his arm through mine and began to talk about the ship.",
            "'But where is my uncle?' I asked suddenly. I pulled myself away from the captain's arm, and ran to the side of the ship. Sure enough, there was the boat returning to Queensferry, with my uncle sitting in it. I screamed, 'Help, help! Murder!' and my uncle slowly turned to look at me.",
            'I did not see any more. Already strong hands were pulling me away. Then something hit my head; I saw a great flash of fire, and fell to the ground. (Old English words: ye = you; aye = yes)'
          ],
          items: [
            { q: 'Exercise 1: Based on the picture, title and extract, what type of story is Kidnapped?', options: ['a romantic love story', 'a crime story set in modern times', 'a historical adventure story', 'a true story about a rebellion'], ans: 'a historical adventure story' },
            { q: 'Why should the great House of Shaws belong to David rather than his uncle?', options: ['Because his uncle was younger than his father', 'Because his uncle sold it to David', 'Because the captain promised it to David'], ans: 'Because his uncle was younger than his father' },
            { q: 'Why did David trust the captain and go onto the ship?', options: ['The captain offered him a job as a sailor', 'The captain quietly warned him about his uncle and pretended to be a friend', 'The lawyer told David to meet him on the ship'], ans: 'The captain quietly warned him about his uncle and pretended to be a friend' },
            { q: 'Exercise 3: How do we know that David did not die after being hit on the head?', options: ['Because the boat returned to rescue him', 'Because David is narrating the story himself later in the past tense', 'Because his uncle stopped the sailors'], ans: 'Because David is narrating the story himself later in the past tense' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review: Grammar (1)',
          category: 'Review · Grammar (Units 1 and 2)',
          title: '1. Complete the sentences about two internet shopping giants with the correct form of the verbs in brackets.',
          hint: 'Amazon va eBay haqidagi gaplarni qavsdagi fe‘llarning mos zamon shakli bilan to‘ldiring.',
          items: [
            { before: 'Amazon and eBay, two of the most important online shopping sites,', example: 'started', after: 'in the same year: 1995. (start)' },
            { before: 'Since then, both companies', ans: ['have grown', "'ve grown"], after: 'enormously. (grow)', width: 145 },
            { before: 'Pierre Omidyar had the idea for eBay while he', ans: 'was having', after: 'dinner with his girlfriend. (have)', width: 135 },
            { before: 'Jeff Bezos started Amazon in a garage, with money he', ans: ['had borrowed', "'d borrowed"], after: 'from his parents. (borrow)', width: 150 },
            { before: 'All Amazon employees', ans: 'spend', after: 'two days every two years working at the customer service desk, even the directors. (spend)', width: 110 },
            { before: 'eBay', ans: ['is constantly developing', "'s constantly developing"], after: 'new solutions for quicker deliveries. They have recently created eBay Now, with same-day delivery. (constantly/develop)', width: 200 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Review: Grammar (2)',
          category: 'Review · Grammar (Units 1 and 2)',
          title: '2. Complete the comments from a magazine column ("YOUR SAY: Web vs High Street") with one word or phrase from each of the boxes.',
          hint: 'Do‘konlarda yoki onlayn xarid qilish haqidagi o‘quvchilar fikrlarini qutidagi fe‘l va bog‘lovchilar bilan to‘ldiring.',
          bank: [
            { text: 'prefer', example: true },
            { text: 'by the time', example: true },
            'own',
            'until',
            'want',
            'as soon as',
            'during',
            'hate',
            'agree',
            'Meanwhile'
          ],
          items: [
            { before: 'Comment 1: I like shops, but I', example: 'prefer', after: 'buying online because I can compare prices.' },
            { before: 'I tried to do that in stores once, but', example: 'by the time', after: 'I finished, all the shops had closed!' },
            { before: 'Comment 2: I', ans: 'own', after: 'a food trailer selling burgers and hot dogs,' },
            { before: 'and I work', ans: 'until', after: 'very late, so I do my shopping online. The internet never closes!' },
            { before: "Comment 3: If I'm buying clothes, I", ans: 'want', after: 'to take the item home' },
            { before: 'take the item home', ans: 'as soon as', after: "I buy it. I don't want to wait to have it delivered!" },
            { before: 'Comment 4: I started shopping online', ans: 'during', after: 'my pregnancy and never stopped.' },
            { before: 'I', ans: 'hate', after: 'all the queues in the supermarket, and having to load and unload the car afterwards.' },
            { before: 'Comment 5: My husband likes shopping in stores, and I', ans: 'agree', after: 'with him. He takes the kids to the supermarket on Saturday afternoons.' },
            { before: '', ans: ['Meanwhile', 'meanwhile'], after: ', I put my feet up for a couple of hours and relax!' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Review: Vocabulary (3)',
          category: 'Review · Vocabulary (Units 1 and 2)',
          title: '3. Read this true story about friendship ("A \'chocolate bar\' friendship"). Complete it by adding one suitable word from the box in each space. There are some words you do not need to use.',
          hint: 'Qutidagi mos so‘zlarni tanlab, Dylan va Jonah do‘stligi haqidagi hikoyani to‘ldiring (ba‘zi so‘zlar ortiqcha).',
          tip: 'Box: admitted | believes | common | expect | gets | keeps | meet | out | realize | reminds | told | touch | up',
          items: [
            { before: 'Seven-year-old Dylan Siegel', example: 'gets', after: 'on really well with his friend Jonah.' },
            { before: 'They have a lot in', ans: 'common', after: ',', width: 120 },
            { before: 'and when they', ans: 'meet', after: 'up, they have a great time. Well, most of the time, because Jonah has a serious liver disease which makes his life very difficult.', width: 110 },
            { before: "Jonah's illness is also very rare, and when Dylan found out that researchers needed money to continue studying it, he decided to help them", ans: 'out', after: '. He wrote a book called Chocolate Bar, which has raised more than $750,000 in just over a year!', width: 100 },
            { before: 'Researcher Dr David Weinstein', ans: 'admitted', after: "that he had initially thought Dylan's desire to help was 'cute',", width: 125 },
            { before: "and he didn't", ans: 'expect', after: "a big donation from it. How wrong he was. As he says: 'He's raised more money for this disease than all the medical foundations combined. Ever.'", width: 115 },
            { before: 'He also', ans: 'believes', after: "that, with Dylan's donation and all the media attention the story has received, a cure might be found.", width: 120 },
            { before: "Dylan uses the phrase 'chocolate bar' to describe something 'awesome'. He", ans: 'told', after: "our reporter that helping his friend Jonah was 'the biggest chocolate bar ever'.", width: 105 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Review: Speaking (4)',
          category: 'Review · Speaking (Units 1 and 2)',
          title: '4. Complete the conversations with one word in each gap.',
          hint: 'Fikr so‘rash va bildirish suhbatlarini har bir bo‘sh o‘ringa bitta so‘z yozib to‘ldiring.',
          lines: [
            { speaker: 'A', side: 'a', text: 'Conversation 1: {{ex:How}} do you feel about social networking?' },
            { speaker: 'B', side: 'b', text: 'A waste of time, if you {{2}} me.' },
            { speaker: 'A', side: 'a', text: "Really? Don't you {{3}} it brings people together?" },
            { speaker: 'B', side: 'b', text: "Definitely not! Just look at the people in this room: everybody's on their mobile phone!" },
            { speaker: 'A', side: 'a', text: 'Conversation 2: How do you {{4}} about having more special offers next month?' },
            { speaker: 'B', side: 'b', text: "Well, according {{5}} our research, price isn't the problem, so why make our products cheaper?" }
          ],
          key: {
            '2': 'ask',
            '3': 'think',
            '4': 'feel',
            '5': 'to'
          }
        }
      ]
    }
  ]
};
