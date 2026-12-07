// Oxford Navigate Pre-Intermediate (B1) — Progress Test 1A: Units 1–3 (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'progress_test',
  unit: 1,
  title: 'Units 1–3',
  lessons: [
    {
      code: 'PT1',
      title: 'Progress Test 1: Units 1–3',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Progress Test 1A covering text-message abbreviations, Units 1–3 grammar & vocabulary cloze, and The Kingdom Tower reading comprehension (Listening & free writing/speaking excluded).',
      exercises: [
        {
          type: 'dialogue',
          category: 'Vocabulary',
          shortTitle: '2. Text message',
          title: "2. Complete the text message with the abbreviations in the box. There are two that you don't need.",
          hint: 'Drag, tap or type the right text-message abbreviation into each gap.',
          bank: ['asap', 'thnx', 'CU', 'sry', 'G8', 'U', 'pls'],
          lines: [
            { speaker: 'H', side: 'a', text: "Hi! {{1}} but I'm going to be late today. {{2}} can {{3}} pick the children up from basketball practice. I'll be home {{4}}. {{5}}. H x" }
          ],
          key: {
            '1': 'sry',
            '2': 'pls',
            '3': 'U',
            '4': 'asap',
            '5': 'thnx'
          }
        },
        {
          type: 'reading_qa',
          category: 'Grammar & Vocabulary',
          shortTitle: '3. How we use time',
          title: '3. Read the text about how people use their time. Choose the best answers.',
          hint: 'Read the full text and choose the correct word or phrase for each numbered space (1–10).',
          passageTitle: 'How People Use Their Time',
          passage: [
            "I have (1) ___ wondered where time goes. I know we live in a digital age, and we have modern technology to save us time. But I still seem to have less time now to (2) ___ with friends and relatives than I had before. In the past, people (3) ___ to each others' houses to have a drink and a chat. Then, the telephone came along. It was an invention (4) ___ changed everything because then people had something at home they could use to chat – they (5) ___ have to go out to meet their friends in order to talk to them.",
            "Nowadays, of course, with social media, we don't even have to speak to each other if we don't want to. We can just post a message telling our friends that we're feeling (6) ___ because we're going on holiday or we're (7) ___ because we've just finished (8) ___ the housework. I know what my problem is, though – it's that I waste far too much of my free time (9) ___ the internet. And how am I using my time right now? Well, I'm (10) ___ a blog about wasting time. Who knows? Maybe that will help other people in some way."
          ],
          items: [
            { q: '(1) I have ___ wondered where time goes.', options: ['most days', 'often', 'every now and then'], ans: 'often' },
            { q: '(2) ...less time now to ___ with friends and relatives...', options: ['offer', 'give', 'spend'], ans: 'spend' },
            { q: "(3) In the past, people ___ to each others' houses...", options: ['visited', 'went', 'invited'], ans: 'went' },
            { q: '(4) It was an invention ___ changed everything...', options: ['who', 'where', 'which'], ans: 'which' },
            { q: '(5) ...they ___ have to go out to meet their friends...', options: ["didn't", "weren't", "doesn't"], ans: "didn't" },
            { q: "(6) ...telling our friends that we're feeling ___ because we're going on holiday...", options: ['good', 'lonely', 'disappointed'], ans: 'good' },
            { q: "(7) ...or we're ___ because we've just finished...", options: ['anxious', 'confused', 'exhausted'], ans: 'exhausted' },
            { q: "(8) ...because we've just finished ___ the housework.", options: ['doing', 'making', 'cleaning'], ans: 'doing' },
            { q: '(9) ...I waste far too much of my free time ___ the internet.', options: ['in', 'at', 'on'], ans: 'on' },
            { q: "(10) Well, I'm ___ a blog about wasting time.", options: ['reading', 'writing', 'having'], ans: 'writing' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '4. Kingdom Tower A–F',
          title: "4. Read the text about a new building in Saudi Arabia. Which paragraph A–F contains the following information? Choose the correct letter. There is one paragraph that you don't need.",
          hint: 'Read paragraphs A–F and select which paragraph contains each piece of information.',
          passageTitle: 'The Kingdom Tower',
          passage: [
            "A: Work has just started on the new Kingdom Tower in the coastal city of Jeddah, Saudi Arabia. Its developers say it will be the tallest building in the world when it has been completed. Not only that, the Tower will also have the world's fastest and highest double-decker elevator. The building is expected to take five years to complete and will be ready by 2019 at the latest.",
            "B: The idea behind the project belongs to a member of the Saudi royal family, Prince Al Waleed bin Talal. The Prince's dream is that the project will bring Saudi Arabia, especially Jeddah, to the world's attention and improve international business as a result. He also hopes that the project will provide hundreds of jobs for the people of Saudi Arabia.",
            "C: The Kingdom Tower will measure 1 km. This is 173 metres taller than the current world record holder, Dubai's Burj Khalifa standing at 827 metres, and four times taller than The Shard in London, which is currently the tallest building in Western Europe. It is estimated that the building will cost $1.23 billion, using approximately 530,000 square metres of concrete and 80,000 tonnes of steel for its 200 floors. It will have a five-star hotel, apartments, office space and an observatory – a room from where people can watch the planets and stars – as well as amazing views of the Red Sea.",
            'D: The Jeddah Economic Company (JEC), which is responsible for building the Kingdom Tower, says the building will have a total of 59 elevators, including five that are double. These have a travel speed of over 10 metres per second and will take visitors to the observatory. Speaking for JEC, Mounib Hammoud said they plan to work with elevator company Kone because they have the best technology in the business. This means that elevators can travel to heights that are twice the distance that was previously possible, while still being environmentally friendly.',
            "E: However, building a tower of this height is not simple. Because it is near the salt water of the sea, it is extremely important that the correct building materials are used. Wind can also be a problem for such a tall building, but the architects have found a solution. One of them, Gordon Gill, explains that 'because it changes shape every few floors, the wind loads go round the building and won't be as extreme as on a solid block.'",
            'F: A special team of technical consultants has also been employed on the project. The Advanced Construction Technology Services Company are involved in testing the materials needed to build the tower.'
          ],
          items: [
            { q: 'some of the challenges the building project has to deal with', options: ['A', 'B', 'C', 'D', 'E', 'F'], ans: 'E' },
            { q: 'a reason for choosing to deal with a certain company', options: ['A', 'B', 'C', 'D', 'E', 'F'], ans: 'D' },
            { q: 'an advantage the building project will bring to the country', options: ['A', 'B', 'C', 'D', 'E', 'F'], ans: 'B' },
            { q: 'the period of time needed for the building project', options: ['A', 'B', 'C', 'D', 'E', 'F'], ans: 'A' },
            { q: 'different services that the building will offer', options: ['A', 'B', 'C', 'D', 'E', 'F'], ans: 'C' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '5. Kingdom Tower notes',
          title: '5. Complete the notes with a word from the text. Write no more than two words and/or a number in each gap.',
          hint: 'Use exact words/numbers from "The Kingdom Tower" (max 2 words and/or a number).',
          passageTitle: 'The Kingdom Tower — Notes',
          passage: [
            "C: The Kingdom Tower will measure 1 km. This is 173 metres taller than the current world record holder, Dubai's Burj Khalifa standing at 827 metres, and four times taller than The Shard in London, which is currently the tallest building in Western Europe. It is estimated that the building will cost $1.23 billion, using approximately 530,000 square metres of concrete and 80,000 tonnes of steel for its 200 floors. It will have a five-star hotel, apartments, office space and an observatory – a room from where people can watch the planets and stars – as well as amazing views of the Red Sea.",
            'D: The Jeddah Economic Company (JEC), which is responsible for building the Kingdom Tower, says the building will have a total of 59 elevators, including five that are double. These have a travel speed of over 10 metres per second and will take visitors to the observatory.'
          ],
          items: [
            { q: 'The building will be (1) ___ high.', input: true, ans: ['1 km', '1 kilometre', '1 kilometer', 'one kilometre', 'one kilometer'] },
            { q: 'Materials such as concrete and (2) ___ will be used in the building.', input: true, ans: 'steel' },
            { q: 'People will be able to see the (3) ___ from the building and the planets and stars at night.', input: true, ans: 'Red Sea' },
            { q: 'A small number of the lifts in the building will be (4) ___ in size.', input: true, ans: 'double' },
            { q: 'Some lifts in the Tower will move at ten metres (5) ___.', input: true, ans: 'per second' }
          ]
        }
      ]
    }
  ]
};
