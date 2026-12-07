// Oxford Navigate Pre-Intermediate (B1) — Unit Test 10A: Food (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 10,
  title: 'Food',
  lessons: [
    {
      code: 'UT10',
      title: 'Unit Test 10: Food',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Unit Test 10A covering containers, multiple-meaning words, passive voice (The history of tea), restaurant complaints dialogue, word building, takeaway websites reading, food adjectives, -ing forms (S/V/P), and text reference (Milk).',
      exercises: [
        {
          type: 'reading_qa',
          category: 'Vocabulary',
          shortTitle: '1. Containers email',
          title: '1. Read the email. Choose a, b or c to complete each space.',
          hint: "Read Heike's shopping email to Lars and select the right container for each gap.",
          passageTitle: 'Email from Heike',
          passage: [
            'Hi Lars,',
            "I won't have time to go shopping today, so could you get me some things on your way home from work, please?",
            "I want to cook some nice Italian food tomorrow, so could you get me a (1) ___ of black olives and a few (2) ___ of tomatoes? They've got much more flavour than fresh ones! I also need a (3) ___ of olive oil, but not the most expensive one! Could you get a (4) ___ of milk and some biscuits, too? I've just finished the last ones. And finally, we need a new (5) ___ of toothpaste. Just get the usual one. Thanks.",
            'See you this evening, Heike'
          ],
          items: [
            { q: '(1) a ___ of black olives', options: ['carton', 'jar', 'box'], ans: 'jar' },
            { q: '(2) a few ___ of tomatoes', options: ['tins', 'boxes', 'packets'], ans: 'tins' },
            { q: '(3) a ___ of olive oil', options: ['packet', 'tube', 'bottle'], ans: 'bottle' },
            { q: '(4) a ___ of milk', options: ['jar', 'carton', 'can'], ans: 'carton' },
            { q: '(5) a new ___ of toothpaste', options: ['box', 'can', 'tube'], ans: 'tube' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '2. Word box',
          title: "2. Complete the sentences with the words in the box. There are five words that you don't need.",
          hint: 'Drag or tap the correct word into each sentence.',
          bank: ['past', 'figure', 'funny', 'charge', 'diet', 'clear', 'mark', 'pretty', 'left', 'way'],
          items: [
            { before: "I'd rather not eat at The Vines. I've heard it's a", after: 'expensive restaurant.', ans: 'pretty' },
            { before: "That's", after: "; I'm sure I bought some apples yesterday, but they're not here now.", ans: 'funny' },
            { before: "Well, it's", after: "that you won't save money if you don't stop eating out.", ans: 'clear' },
            { before: "Don't eat that cream! It's", after: 'its use-by date now.', ans: 'past' },
            { before: 'I spilt some orange juice on my white shirt and made a big', after: 'on it.', ans: 'mark' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '3. Passive: Tea',
          title: '3. Complete the article with the correct passive form of the verbs in brackets.',
          hint: 'Use the present simple passive (is/are + past participle) or past simple passive (was/were + past participle).',
          items: [
            { before: 'The history of tea — Tea is one of the most popular drinks in the world. It', after: '(prepare) by adding hot or boiling water to the leaves of the tea plant.', ans: 'is prepared' },
            { before: 'It', after: '(introduce) to Portuguese businessmen in China during the sixteenth century.', wide: true, ans: 'was introduced' },
            { before: 'According to the story, tea', after: '(discover) by the Chinese emperor, Shennong.', wide: true, ans: 'was discovered' },
            { before: 'One day, he was sitting under a tree drinking a cup of boiled water, when a leaf from a tea bush fell into his cup. The water turned brown and the Emperor decided to carry on drinking. He liked the taste and this is how tea', after: '(invent).', ans: 'was invented' },
            { before: 'Nowadays, tea', after: '(grow) in many countries, such as India, Malaysia and Turkey.', ans: 'is grown' },
            { before: 'Tea', after: '(divide) into six types, but the most common ones are white, green, oolong and black.', ans: 'is divided' },
            { before: 'Many teas', after: "(produce) by mixing several types of tea together into what we call 'a blend'.", ans: 'are produced' },
            { before: 'The reason this', after: '(do) is to give a better taste.', ans: 'is done' },
            { before: 'In the past, tea', after: '(drink) in many countries as a kind of medicine, but these days, people just enjoy its flavour.', ans: 'was drunk' },
            { before: 'In some countries, lemon, honey or milk', after: '(add) before drinking.', ans: 'is added' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '4. Restaurant dialogue',
          title: '4. Complete the dialogue with the phrases in the box. Some phrases may be used in more than one space.',
          hint: 'Drag, tap or type the correct polite expression into each gap.',
          bank: [
            "I'm terribly sorry",
            'Would you mind',
            "I'm afraid",
            "don't worry about it",
            'there seems to be a mistake',
            "it's not your fault",
            'I do apologize',
            "you've charged us for"
          ],
          lines: [
            { speaker: 'Man', side: 'a', text: "Excuse me. {{1}} bringing me a cloth, please? I've spilt my coffee and made quite a mess. {{2}}." },
            { speaker: 'Waiter', side: 'b', text: "Yes, of course, sir. I'll get you one right away, and please don't worry about it." },
            { speaker: 'Man', side: 'a', text: "Thanks, and while you're here, could I just check something with you?" },
            { speaker: 'Waiter', side: 'b', text: 'Sure. What can I do for you?' },
            { speaker: 'Man', side: 'a', text: 'Well, {{3}} with our bill.' },
            { speaker: 'Waiter', side: 'b', text: "Oh, really? What's the problem, sir?" },
            { speaker: 'Man', side: 'a', text: "It looks like {{4}} a bottle of mineral water, but we didn't get that." },
            { speaker: 'Waiter', side: 'b', text: "Let me have a look. Oh yes, you're right. I'll change that for you immediately. {{5}}." },
            { speaker: 'Man', side: 'a', text: "That's OK. These things happen. I'll pay you now because we're in a hurry." },
            { speaker: 'Waiter', side: 'b', text: "OK, sir. I'll just get that cloth and I'll be right back." }
          ],
          key: {
            '1': 'Would you mind',
            '2': ["I'm terribly sorry", 'I do apologize', 'I am terribly sorry'],
            '3': 'there seems to be a mistake',
            '4': ["you've charged us for", 'you have charged us for'],
            '5': ["I'm terribly sorry", 'I do apologize', 'I am terribly sorry']
          }
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '5. Word formation',
          title: '5. Read the blog "How to Shop". Use the correct form of the word in CAPITALS to complete the spaces.',
          hint: 'Change each word in CAPITALS into the right form to fit the sentence.',
          items: [
            { before: "Nobody wants to spend more money than they have to when they buy their groceries. In fact, people typically want to save as much money as possible. But how can you achieve this? Well, the first piece of advice I can give you is to make a list before you go to the shops and then buy only what's on that list. Don't do your", after: "(SHOP) when you're hungry because you'll probably buy more than you really need.", ans: 'shopping' },
            { before: 'And we already know that a', after: '(SHOCK) amount of food is thrown away each week, both by families and supermarkets.', ans: 'shocking' },
            { before: 'You can also be a more', after: '(RESPONSE) shopper by buying food which comes from your area, and not from the other side of the world.', ans: 'responsible' },
            { before: "Try buying your fruit and vegetables at a local market, where you'll probably get very", after: '(REASON) prices.', ans: 'reasonable' },
            { before: "Of course, it doesn't matter where you shop – the one thing you have to remember is food safety. Make sure you understand all the", after: "(DIFFER) food labels, and don't buy things which are out of date.", ans: 'different' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '6. Takeaway websites',
          title: '6. Read the online advertisements for takeaway food websites. For questions 1–5, choose from websites A–E.',
          hint: 'Read websites A–E and match each description (1–5) to the right letter.',
          passageTitle: 'Takeaway Food Websites',
          passage: [
            "A — Take out Eat in: Take out Eat in is the country's number one website for takeaway and food delivery. With more than 10,000 restaurants, ordering food delivery from your local takeaway has never been easier. And don't just take our word for it – read 1,000s of reviews from other customers to help you make up your mind. With cash payment and our convenient 'favourites' category, which remembers what you've ordered regularly in the past, we do the hard work for you. All you do is push a button!",
            "B — Meals Online: At Meals Online, we make the world's finest dishes using only the best and freshest ingredients. Our team of specialist chefs are ready to get cooking as soon as your order comes in. Your food is then delivered by our reliable drivers in under 30 minutes. There's no need to worry about doing the dishes either, as we'll send you knives, forks and spoons, and even paper plates! A wide selection of drinks is also available.",
            "C — Happy Food: Happy Food is the country's only takeaway discount site. The idea behind it is that takeaways join together and help their local communities by giving them special discounts on every order, every time they order! We have a huge selection of takeaways for you to enjoy, and you have the choice of giving your discount to help the local community, or taking it to help yourself. It doesn't matter what you decide this time, because we'll give you money off again the next time you visit!",
            "D — Eat In: Ordering food with Eat In couldn't be simpler! Just choose a username and sign up to our prize-winning website. Then tell us where you are by entering your address and we'll provide you with 1,000s of menus online. You have a choice of ways of pay – by cash when you receive your delivery or by card when you order, which is quick, easy and completely safe. It's not surprising everyone loves Eat In!",
            "E — Dine for Less: Order food from every corner of the world and have it delivered to your door within minutes. That's the promise that Dine for Less makes you. You can choose from over 7,500 recommended restaurants and follow your order online with Dine for Less's Food Tracker, which shows you exactly when your food will be delivered. Choose from starters, main courses and desserts, and a selection of hot and cold drinks. Pay at the door – cash only."
          ],
          items: [
            { q: 'Which website explains that customers are provided with everything they need to eat their meal?', options: ['A', 'B', 'C', 'D', 'E'], ans: 'B' },
            { q: 'Which website allows its customers to pay for their food online?', options: ['A', 'B', 'C', 'D', 'E'], ans: 'D' },
            { q: 'Which website shows customers what other people have said about it?', options: ['A', 'B', 'C', 'D', 'E'], ans: 'A' },
            { q: 'Which website offers customers the opportunity to buy a full meal including drinks?', options: ['A', 'B', 'C', 'D', 'E'], ans: 'E' },
            { q: 'Which website allows customers to buy their food at cheaper prices?', options: ['A', 'B', 'C', 'D', 'E'], ans: 'C' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '7. Food adjectives',
          title: '7. Complete the mini-dialogues with suitable words. The first letters have been given.',
          hint: 'Type the complete word using the given first letter.',
          items: [
            {
              head: "1 — A: I've just made a chocolate cake. Would you like a slice?",
              blanks: [
                { speaker: 'B', before: "No, thanks. I'm trying to reduce the amount of", after: 'food I eat. (s...)', ans: 'sweet' }
              ]
            },
            {
              head: "2 — A: Sushi's one of my favourite things to eat when I go out.  |  B: What is it exactly?",
              blanks: [
                { speaker: 'A', before: "Well, it's a Japanese dish and basically it's", after: "fish. (r...)  |  B: I don't think I could eat fish that isn't cooked!", ans: 'raw' }
              ]
            },
            {
              head: '3 — A: Shall I add some more herbs and spices to this to make it tastier?',
              blanks: [
                { speaker: 'B', before: "Actually, it's fine for me. I prefer quite", after: 'food. (p...)', ans: 'plain' }
              ]
            },
            {
              head: "4 — A: I'm planning to cook chicken and potatoes, but I'm worried it might be a bit dry.",
              blanks: [
                { speaker: 'B', before: "Why don't you make a nice", after: "for it, then? (s...)  |  A: Good idea. I've got lots of tomatoes in the fridge.", ans: 'sauce' }
              ]
            },
            {
              head: '5 — A: Do you like spicy food?',
              blanks: [
                { speaker: 'B', before: 'No, not too spicy. I prefer things that have a', after: 'flavour. (m...)', ans: ['mild', 'milder'] }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8. -ing forms (S/V/P)',
          title: '8. Complete the blog with the -ing form of the verbs in brackets. Then write S if the -ing form is used as a subject, V if it is used after a verb and P if it comes after a preposition.',
          hint: "Example: 'Well, you're probably thinking (think) (V)...' Fill in the -ing form first, then S, V or P in the second box.",
          items: [
            {
              blanks: [
                { before: "Nowadays, in my country, there are far too many cookery programmes on television and I'm really fed-up with them! Well, you're probably thinking (think) (V) 'Don't watch them then' and I wish I didn't! The problem is I can't stop", after: '(watch)', ans: 'watching' },
                { before: 'Type (S/V/P):', after: 'them!', width: 64, ans: 'V' }
              ]
            },
            {
              blanks: [
                { before: "In fact, I'm", after: '(become)', ans: 'becoming' },
                { before: 'Type (S/V/P):', after: 'even more interested in them.', width: 64, ans: 'V' }
              ]
            },
            {
              blanks: [
                { before: "I don't know if it's because there's a secret cook inside me just waiting to come out, or if it's because I'm really bad at", after: '(cook)', ans: 'cooking' },
                { before: 'Type (S/V/P):', after: '', width: 64, ans: 'P' }
              ]
            },
            {
              blanks: [
                { before: 'and just enjoy', after: '(admire)', ans: 'admiring' },
                { before: 'Type (S/V/P):', after: "the skills these TV chefs have. To be honest, I think it's the second one! I mean, let's be honest – cooking's not easy.", width: 64, ans: 'V' }
              ]
            },
            {
              blanks: [
                { before: 'But nowadays, so many people are interested in it – and these TV programmes – that lots of them love', after: '(take)', ans: 'taking' },
                { before: 'Type (S/V/P):', after: 'photos of their meals with their smartphones!', width: 64, ans: 'V' }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Reading',
          shortTitle: '9. Reference pairs',
          title: '9. Read the following pairs of sentences. Decide which word(s) in the first sentence the bracketed word(s) in the second sentence refer to.',
          hint: 'Type the exact word(s) from the first sentence that the highlighted word(s) in the second sentence refer to.',
          items: [
            { prompt: "EXAMPLE: Unfortunately, the salad wasn't fresh. [That] wasn't surprising because it was five days old.", before: '[That] refers to:', example: "the salad wasn't fresh", after: '' },
            { prompt: "If you're in a restaurant, how do you decide between two desserts? Do you choose [the one] which has less sugar?", before: '[the one] refers to:', after: '', wide: true, ans: ['two desserts', 'desserts'] },
            { prompt: 'Rice is a food that is eaten daily by people all over the world. Many of [them] are Asian because rice is grown so successfully in Asian countries.', before: '[them] refers to:', after: '', ans: ['people', 'people all over the world'] },
            { prompt: "I didn't realize that Katerina was such a good cook! [That] was completely unexpected.", before: '[That] refers to:', after: '', wide: true, ans: ['Katerina was such a good cook', 'that Katerina was such a good cook'] },
            { prompt: 'All the chocolate cakes looked very tasty. So did [the ones] with fresh fruit on top.', before: '[the ones] refers to:', after: '', ans: ['cakes', 'chocolate cakes'] },
            { prompt: "Almost half of the world's coffee is produced in Latin America. And most of [this] is grown in Brazil.", before: '[this] refers to:', after: '', wide: true, ans: ["Almost half of the world's coffee", "half of the world's coffee", "the world's coffee"] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Milk reference',
          title: '10. Read the text and decide what the numbered words in brackets refer to.',
          hint: 'Copy the exact words from the text "Milk" that each numbered reference (1–5) refers to.',
          passageTitle: 'Milk',
          passage: [
            "Milk is produced by mammals to feed their babies, but of course it's also taken from cows to be used by humans. (1) [This] is mainly done on dairy farms. Across the world, dairy farms produce about 800 million tonnes of milk each year, from around 270 million dairy cows. (2) [These] are specially kept for the job of producing milk. India is the world's largest producer of milk, but it does not sell its milk to any other countries. New Zealand, Australia and the United States are the countries that sell the most milk and milk products to other countries, and (3) [the ones] that buy the most are China and Russia. Throughout the world, there are more than six billion people who use milk and milk products every day. Cheese and butter are made from milk. (4) [So] are ice cream and yoghurt. Cows are not the only animals from which we get milk – we also get it from animals such as sheep, goats and camels. (5) [These] don't produce as much milk as cows, but their milk is also very popular."
          ],
          items: [
            { q: '(1) What does "This" refer to?', input: true, ans: ["it's also taken from cows to be used by humans", 'it is also taken from cows to be used by humans', 'taken from cows to be used by humans'] },
            { q: '(2) What does "These" refer to?', input: true, ans: ['around 270 million dairy cows', '270 million dairy cows', 'dairy cows'] },
            { q: '(3) What does "the ones" refer to?', input: true, ans: ['the countries', 'countries'] },
            { q: '(4) What does "So" refer to?', input: true, ans: ['made from milk', 'are made from milk'] },
            { q: '(5) What does "These" refer to?', input: true, ans: ['animals such as sheep, goats and camels', 'animals such as sheep, goats, and camels', 'sheep, goats and camels', 'sheep, goats, and camels'] }
          ]
        }
      ]
    }
  ]
};
