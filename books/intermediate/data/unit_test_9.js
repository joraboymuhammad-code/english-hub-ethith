// Oxford Navigate Intermediate (B1+) — Unit Test 9A: Appearances (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 9,
  title: 'Appearances',
  lessons: [
    {
      code: 'UT9',
      title: 'Unit Test 9: Appearances',
      desc: 'Official Oxford Navigate Intermediate (B1+) Unit Test 9A covering Ideas of beauty reading (T/F/NG & gap-fill), comparative structures, physical appearance & art vocabulary, phrasal verbs, reading skills (general/specific & text relevance), modal verbs of deduction, and making complaints.',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '1. Ideas of beauty T/F/NG',
          title: "1. Read the text about different ideas of beauty. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Read "Ideas of beauty" carefully and select T, F or NG for statements 1–5.',
          passageTitle: 'Ideas of beauty',
          passage: [
            "Although beauty is something that is desired throughout the world, its definition can be different from one culture to the next. In some cultures, for example, beauty indicates good health or a high social position while in others it suggests someone's suitability as a marriage partner. It's a topic which attracts a great deal of attention, from scientists who study the factors involved in physical attraction, to fashion and cosmetics companies who are keen to make money by selling products that will apparently make us more beautiful and therefore attractive to others.",
            'But beauty can sometimes come at a price. Cosmetic surgery is very common nowadays, with people keen to change the way they look by having surgery to make their noses smaller or their lips larger, but not all of these operations result in an improved appearance. For many, a suntanned body represents a wealthy lifestyle of relaxing days at the beach, but nowadays we should all be aware of the possible consequences of spending too much time in the sun.',
            'In many cultures, symmetry is a key part of beauty, so people prefer balanced features on the face. In some Asian cultures, large eyes are considered more beautiful than narrower ones. A slimmer body may suggest a healthy and active person, so in the West in particular, people diet in order to look like models. In other cultures, however, a larger build suggests that someone is wealthier because they can afford to eat more and are therefore of a better social class. In Nigeria, women with a fuller figure are considered to be more fertile and more able to have babies.',
            'The Maasai people of East Africa regard beauty as something that can be controlled, and believe that anyone can be beautiful just by looking after their appearance. For them, beauty exists in clean white teeth, short hair and simple jewellery. This idea of beauty is perhaps something everyone can achieve.'
          ],
          items: [
            { q: 'Many different professions are interested in understanding beauty.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Cosmetic surgery can be very expensive.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Almost every culture agrees that a slim body is a sign of beauty.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'More attractive people are usually more successful in life.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'The Maasai tribe believe that beauty is about caring for how you look.', options: ['T', 'F', 'NG'], ans: 'T' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '2. Beauty gap-fill',
          title: '2. Read the text again. Then complete the sentences. Use one word from the text for each answer.',
          hint: 'Write ONE exact word from "Ideas of beauty" in each space.',
          passageTitle: 'Ideas of beauty',
          passage: [
            "Although beauty is something that is desired throughout the world, its definition can be different from one culture to the next. In some cultures, for example, beauty indicates good health or a high social position while in others it suggests someone's suitability as a marriage partner. It's a topic which attracts a great deal of attention, from scientists who study the factors involved in physical attraction, to fashion and cosmetics companies who are keen to make money by selling products that will apparently make us more beautiful and therefore attractive to others.",
            'But beauty can sometimes come at a price. Cosmetic surgery is very common nowadays, with people keen to change the way they look by having surgery to make their noses smaller or their lips larger, but not all of these operations result in an improved appearance. For many, a suntanned body represents a wealthy lifestyle of relaxing days at the beach, but nowadays we should all be aware of the possible consequences of spending too much time in the sun.',
            'In many cultures, symmetry is a key part of beauty, so people prefer balanced features on the face. In some Asian cultures, large eyes are considered more beautiful than narrower ones. A slimmer body may suggest a healthy and active person, so in the West in particular, people diet in order to look like models. In other cultures, however, a larger build suggests that someone is wealthier because they can afford to eat more and are therefore of a better social class. In Nigeria, women with a fuller figure are considered to be more fertile and more able to have babies.',
            'The Maasai people of East Africa regard beauty as something that can be controlled, and believe that anyone can be beautiful just by looking after their appearance. For them, beauty exists in clean white teeth, short hair and simple jewellery. This idea of beauty is perhaps something everyone can achieve.'
          ],
          items: [
            { q: '1. Cosmetic and ___ businesses want us to buy things that we think will improve our appearance.', input: true, ans: 'fashion' },
            { q: '2. Today it is quite ___ for people to have surgery to improve their looks.', input: true, ans: 'common' },
            { q: '3. If your skin is ___, it may suggest that you have a lot of money.', input: true, ans: 'suntanned' },
            { q: '4. Some Western women deliberately try to resemble ___.', input: true, ans: 'models' },
            { q: "5. The Maasai people think it's important to take care of your ___.", input: true, ans: 'appearance' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '3. Comparisons',
          title: '3. Complete the sentences so that the second sentence has the same meaning as the first. Use the words in brackets.',
          hint: 'Write the missing words using the prompt word in brackets so the meaning stays the same.',
          items: [
            { prompt: "Abdul isn't as tall as Farid.", before: 'Farid', after: 'Abdul. (taller)', wide: true, ans: 'is taller than' },
            { prompt: 'In my opinion, Sydney is more exciting than Melbourne.', before: 'In my opinion, Melbourne is', after: 'Sydney. (less)', wide: true, ans: 'less exciting than' },
            { prompt: 'Beauty and intelligence are both important to me.', before: 'Beauty', after: 'as intelligence to me. (just)', wide: true, ans: 'is just as important' },
            { prompt: 'Some people are less confident about their looks than others.', before: 'Some people', after: 'about their looks as others. (as)', wide: true, ans: ["aren't as confident", 'are not as confident'] },
            { prompt: 'My new brand of lipstick is far better than my old brand.', before: 'My old brand of lipstick', after: 'than my new brand. (lot)', wide: true, ans: ['is a lot worse', 'was a lot worse'] }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Describing appearance',
          title: "4. Complete the sentences with words from the box. There are three words that you don't need.",
          hint: 'Drag or tap the right appearance word into each sentence.',
          bank: [
            'bald',
            'blonde',
            'curly',
            'dyed',
            'elderly',
            'eyelashes',
            'fringe',
            'moustache',
            'overweight',
            'shape',
            'shoulder',
            'slim',
            'well-built'
          ],
          items: [
            { before: "If you want to keep in good", after: ", it's advisable to do some exercise every day.", ans: 'shape' },
            { before: "My father started losing his hair in his thirties and now he's completely", after: '.', ans: 'bald' },
            { before: "Do you think Anya's hair is", after: "? I'm sure it used to be much lighter than it is now.", ans: 'dyed' },
            { before: 'Not playing any sport and eating too much are two main causes of becoming', after: '.', ans: 'overweight' },
            { before: "This dress is a bit too tight and I'm not", after: 'enough to wear it.', ans: 'slim' },
            { before: 'Jessica always had really long hair but she decided she wanted a change and now has it', after: '-length.', ans: 'shoulder' },
            { before: 'When Ahmet was a little boy, he always wanted to grow a', after: 'just like his dad!', ans: 'moustache' },
            { before: 'The hairdresser in my village offers a 20% discount for', after: 'people over seventy years old.', ans: 'elderly' },
            { before: "That girl's", after: "is so long that I'm surprised she can see anything through it!", ans: 'fringe' },
            { before: 'Chiara had beautiful eyes; they were green, with long, dark', after: '.', ans: 'eyelashes' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '5. Describing art & design',
          title: '5. Complete the sentences with words from the box. Use each word once.',
          hint: 'Drag or tap each descriptive word into the right sentence.',
          bank: [
            'bright',
            'colourful',
            'curves',
            'detailed',
            'historical',
            'modern',
            'mysterious',
            'old-fashioned',
            'traditional',
            'warm'
          ],
          items: [
            { before: 'With all those reds, greens and blues, her dress was so', after: 'that she felt happy whenever she wore it.', ans: 'colourful' },
            { before: "I'm not very keen on", after: 'art; I much prefer paintings from the seventeenth or eighteenth century.', ans: 'modern' },
            { before: 'This is a', after: "recipe for making cheese – it's been used by farmers in this area for hundreds of years.", ans: 'traditional' },
            { before: 'The statue was so', after: 'that we could see all the separate hairs on her eyebrows!', ans: 'detailed' },
            { before: 'I love walking in the countryside when the leaves are falling from the trees. All the yellows, golds and reds are so', after: 'even if the temperature can be quite low.', ans: 'bright' },
            { before: 'War and Peace is one of the greatest', after: "novels; it's about the French war with Russia 200 years ago.", ans: 'historical' },
            { before: 'Many couples today think that marriage is', after: ', so they choose just to live with each other instead.', ans: 'old-fashioned' },
            { before: "My teenage brother once painted his bedroom black, not exactly what you'd call a", after: 'colour!', ans: 'warm' },
            { before: "Don't you think there's something rather", after: "about Tom's new girlfriend? No one really knows anything about her.", ans: 'mysterious' },
            { before: "If you'd prefer a design without so many", after: ', this table has much straighter lines.', ans: 'curves' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '6. Phrasal verbs',
          title: '6. Complete the sentences with the correct form of a verb from A and a particle from B. Each particle from B can be used more than once.',
          hint: 'Combine one verb from A (in the correct tense/form) with one particle from B.',
          tip: 'A (verbs): come | get | look | put | take   —   B (particles): across | off | on | up',
          items: [
            { before: "In the exam, I'm afraid you won't be able to", after: 'any unknown words in a dictionary.', ans: 'look up' },
            { before: 'Bruno has only recently', after: 'tennis, although his brother has been playing it for years.', ans: 'taken up' },
            { before: "It's quite natural for people to", after: 'unpleasant jobs until another day.', ans: 'put off' },
            { before: 'Which member of your family do you', after: 'with best?', ans: 'get on' },
            { before: "I've looked everywhere for that old photograph but I still haven't", after: 'it yet.', ans: 'come across' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Reading',
          shortTitle: '7. General vs specific',
          title: '7. Read the list of questions about an article in a good-quality newspaper. Decide if the questions are general (G) or specific (S).',
          hint: 'Select G (general) or S (specific) for each question.',
          items: [
            { q: "Is this text about something I'm interested in?", options: ['G', 'S'], ans: 'G' },
            { q: 'What was the research about?', options: ['G', 'S'], ans: 'S' },
            { q: 'What does the final paragraph suggest?', options: ['G', 'S'], ans: 'S' },
            { q: "What is the writer's point of view?", options: ['G', 'S'], ans: 'S' },
            { q: 'What can I learn from this text?', options: ['G', 'S'], ans: 'G' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. What to wear',
          title: "8. Read the text and the questions. Are the questions about this text? Choose 'yes' or 'no'.",
          hint: 'Check whether each question is answered by the short text.',
          passageTitle: 'Choosing what to wear',
          passage: [
            "Choosing what to wear for certain occasions can be a difficult thing to get right. We all face indecision at some time or another and it seems that there aren't always easy answers. Things like weddings and parties are often particularly confusing. People don't know how formal they should be, and whether it is better to dress up and wear their smartest clothes or dress down and wear something more relaxed. Some people even bring a change of clothes to a party! For interviews, one recommendation is to ask for the opinions of others. Your work colleagues, friends and family are good sources of advice. And remember that above all, you should try to relax and not worry too much about your appearance. If you don't get the job because you didn't wear a suit and tie to the interview, ask yourself if you really want to work there anyway."
          ],
          items: [
            { q: 'What does the writer think about selecting clothes for special occasions?', options: ['Yes', 'No'], ans: 'Yes' },
            { q: 'Where are the best places to buy formal clothes?', options: ['Yes', 'No'], ans: 'No' },
            { q: 'How many changes of clothes should you take to parties?', options: ['Yes', 'No'], ans: 'No' },
            { q: "Who can you talk to if you're not sure what to wear?", options: ['Yes', 'No'], ans: 'Yes' },
            { q: 'What advice does the text give about failing a job interview?', options: ['Yes', 'No'], ans: 'Yes' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '9. Modals of deduction',
          title: '9. Complete the dialogue using modal verbs of deduction.',
          hint: "Type the right modal verb of deduction (must, can't, could / might) in each space.",
          lines: [
            { speaker: 'Diego', side: 'a', text: "I do love looking around art galleries. Look at that photograph over there – it's amazing!" },
            { speaker: 'Inghar', side: 'b', text: "It's beautiful, but it {{1}} be a photograph – it looks too old. I don't think they had cameras then." },
            { speaker: 'Diego', side: 'a', text: "Well, I think it's much more recent – but maybe you're right. It {{2}} be a photograph or a painting, I guess." },
            { speaker: 'Inghar', side: 'b', text: "Why don't we ask the lady by the wall? She's wearing a uniform so she {{3}} work here." },
            { speaker: 'Diego', side: 'a', text: 'Excuse me ... we were wondering if this is a photograph or a painting?' },
            { speaker: 'Assistant', side: 'b', text: "You're not the first person to ask that question! If you look in the corner you'll notice the artist's signature. That's always a good clue that it {{4}} be a photograph! It's actually a painting, but an incredibly realistic one." },
            { speaker: 'Diego', side: 'a', text: 'Thanks – it {{5}} have been done by a really talented artist!' }
          ],
          key: {
            '1': ["can't", 'cannot'],
            '2': ['could', 'might', 'may'],
            '3': 'must',
            '4': ["can't", 'cannot'],
            '5': 'must'
          }
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '10. Making a complaint',
          title: "10. Complete the dialogue with phrases from the box. There are two phrases that you don't need.",
          hint: 'Drag, tap or type the right complaining or responding phrase into each gap.',
          bank: [
            'Do you think you could',
            "I didn't mean to",
            "I'll make sure",
            "I think it's unfair that",
            'Sorry to bother you',
            "The problem's been going on for",
            "there's something I'm not happy about"
          ],
          lines: [
            { speaker: 'Mr Flores', side: 'a', text: 'Excuse me. {{1}} but are you the manager?' },
            { speaker: 'Manager', side: 'b', text: 'Yes, sir, I am. How can I help you?' },
            { speaker: 'Mr Flores', side: 'a', text: "I'm afraid {{2}}." },
            { speaker: 'Manager', side: 'b', text: "I'm sorry to hear that, sir. What seems to be the problem?" },
            { speaker: 'Mr Flores', side: 'a', text: "It's the noise in my room. The traffic outside is very loud and it's keeping me awake at night. {{3}} several days now, and I haven't been getting enough sleep. {{4}} see if there's another room available that I could move to?" },
            { speaker: 'Manager', side: 'b', text: "Of course, sir. I'm terribly sorry about that. {{5}} that you are given another room immediately." },
            { speaker: 'Mr Flores', side: 'a', text: "That's very good of you. Thanks for your help." }
          ],
          key: {
            '1': 'Sorry to bother you',
            '2': ["there's something I'm not happy about", 'there is something I am not happy about'],
            '3': ["The problem's been going on for", 'The problem has been going on for'],
            '4': 'Do you think you could',
            '5': ["I'll make sure", 'I will make sure']
          }
        }
      ]
    }
  ]
};
