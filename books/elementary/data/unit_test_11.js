// Oxford Navigate Elementary (A2) — Unit Test 11A: Working together (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 11,
  title: 'Working together',
  lessons: [
    {
      code: 'UT11',
      title: 'Unit Test 11: Working together',
      desc: 'Community & technology verbs, very/really modifiers, going to, guessing parts of speech & meaning, making offers, infinitive of purpose & reading comprehension.',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '1. Action verbs',
          title: '1. Complete the sentences. Choose the correct answer from the words in italics.',
          hint: 'Click the correct verb in each sentence.',
          items: [
            { before: 'Every morning, I', options: ['make', 'look after'], after: 'sandwiches to take to work for lunch.', ans: 'make' },
            { before: "Last week, Hattie's neighbours were on holiday so she", options: ['taught', 'looked after'], after: 'their cat.', ans: 'looked after' },
            { before: 'I work for a charity. We', options: ['teach', 'visit'], after: 'elderly people every Saturday and help them with housework and shopping.', ans: 'visit' },
            { before: 'Maria is a Spanish teacher at a university and she loves her job. She also', options: ['teaches', 'organizes'], after: 'children in her free time.', ans: 'teaches' },
            { before: 'My father helped me', options: ['improve', 'repair'], after: 'my broken sofa.', ans: 'repair' },
            { before: 'You can help the environment if you', options: ['plant', 'paint'], after: 'a tree.', ans: 'plant' },
            { before: 'Some companies', options: ['organize', 'make'], after: 'a sporting event for employees and their families.', ans: 'organize' },
            { before: "At my son's school, the students", options: ['paint', 'improve'], after: 'the classrooms every year.', ans: 'paint' },
            { before: 'You can', options: ['improve', 'make'], after: 'your office by putting some pictures on the walls.', ans: 'improve' },
            { before: 'Katia likes to', options: ['teach', 'help'], after: 'her grandfather with cooking and cleaning his house.', ans: 'help' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '2. Technology words',
          title: '2. Complete the conversations. Choose the correct answer from the words in italics.',
          hint: 'Click the right technology word in each mini-conversation.',
          items: [
            { before: '1 A: My old phone broke recently so I bought a', options: ['website', 'smartphone'], after: '.', ans: 'smartphone' },
            { before: "1 B: I can't live without mine. It has", options: ['GPS', 'a website'], after: "so I don't get lost anymore.", ans: 'GPS' },
            { before: "2 A: What's that?  B: It's my new", options: ['tablet', 'text'], after: '. I love the size of the screen.', ans: 'tablet' },
            { before: '2 A: It looks better than my', options: ['smartphone', 'app'], after: '.', ans: 'smartphone' },
            { before: "3 A: I'm starting my own company and I need a", options: ['website', 'tablet'], after: '. Do you know anyone who can build one for me?', ans: 'website' },
            { before: "3 B: My brother is a computer programmer. I'll", options: ['text', 'app'], after: 'him and ask if he can do it.', ans: 'text' },
            { before: '4 A: My children play with their phones all the time. They have so many game', options: ['apps', 'texts'], after: '.', ans: 'apps' },
            { before: '4 B: I know. My children are the same. I bought them a', options: ['tablet', 'text'], after: 'and they use it all the time.', ans: 'tablet' },
            { before: "5 A: What's that on your phone?  B: It's", options: ['a text', 'an app'], after: "for listening to music. It's great and it was free.", ans: 'an app' },
            { before: '5 A: Can you', options: ['smartphone', 'text'], after: 'me the name?  B: Of course.', ans: 'text' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. very/really or really',
          title: '3. Complete the sentences with the correct word. Choose very/really or really.',
          hint: 'Remember: gradable adjectives can use very/really, while extreme adjectives only use really.',
          items: [
            { before: 'American cars are', options: ['very/really', 'really'], after: 'big.', ans: 'very/really' },
            { before: 'The film I watched last night was', options: ['very/really', 'really'], after: 'excellent.', ans: 'really' },
            { before: 'I went to New York for my holiday. It was', options: ['very/really', 'really'], after: 'amazing.', ans: 'really' },
            { before: 'Zara was', options: ['very/really', 'really'], after: 'happy with her new car.', ans: 'very/really' },
            { before: 'My team lost the football match 5-0. It was', options: ['very/really', 'really'], after: 'awful to watch.', ans: 'really' },
            { before: 'There is a', options: ['very/really', 'really'], after: "brilliant music teacher at my children's school.", ans: 'really' },
            { before: 'John is a', options: ['very/really', 'really'], after: 'good painter.', ans: 'very/really' },
            { before: "I visited Russia last month. It's a", options: ['very/really', 'really'], after: 'huge country.', ans: 'really' },
            { before: 'Bob is a', options: ['very/really', 'really'], after: 'important member of the team.', ans: 'very/really' },
            { before: 'Jana lives in a', options: ['very/really', 'really'], after: 'tiny flat in the centre of London.', ans: 'really' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '4. going to',
          title: '4. Complete the conversation with the correct form of going to.',
          hint: 'Include the subject/verb where needed (e.g. are you going to, I\'m not going to, are going to, is going to).',
          lines: [
            { speaker: 'Sam', side: 'a', text: 'Hi Victor, what {{1}} do this weekend?' },
            { speaker: 'Victor', side: 'b', text: "Well, the weather forecast is bad so {{2}} play tennis in the park. I think I'll stay at home and paint the living room instead. And you?" },
            { speaker: 'Sam', side: 'a', text: 'My wife and I {{3}} visit her parents. I think it {{4}} be nice because we have a booking at their favourite restaurant for dinner.' },
            { speaker: 'Victor', side: 'b', text: '{{5}} drive or take the train?' },
            { speaker: 'Sam', side: 'a', text: "The train is quicker and my wife doesn't like my driving!" },
            { speaker: 'Victor', side: 'b', text: 'Well, have a good time!' }
          ],
          key: {
            '1': 'are you going to',
            '2': ["I'm not going to", 'I am not going to'],
            '3': 'are going to',
            '4': ['is going to', "'s going to"],
            '5': 'Are you going to'
          }
        },
        {
          type: 'reading_qa',
          category: 'Vocabulary',
          shortTitle: '5. Parts of speech',
          title: '5. Read the text and choose the correct part of speech for the numbered words.',
          hint: 'Identify whether each numbered word in the text is a noun, verb, adjective or adverb.',
          passageTitle: 'Volunteering',
          passage: [
            "Working as a [1] volunteer is a great way to help your local community. It makes you feel [2] worthy because you are helping others. You can [3] contribute your time or skills to a good [4] cause. It's a good thing for people to work [5] enthusiastically to help others."
          ],
          items: [
            { q: '[1] volunteer', options: ['noun', 'verb', 'adjective', 'adverb'], ans: 'noun' },
            { q: '[2] worthy', options: ['noun', 'verb', 'adjective', 'adverb'], ans: 'adjective' },
            { q: '[3] contribute', options: ['noun', 'verb', 'adjective', 'adverb'], ans: 'verb' },
            { q: '[4] cause', options: ['noun', 'verb', 'adjective', 'adverb'], ans: 'noun' },
            { q: '[5] enthusiastically', options: ['noun', 'verb', 'adjective', 'adverb'], ans: 'adverb' }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Vocabulary',
          shortTitle: '6. Word meanings',
          title: '6. Choose the word with a similar meaning to the highlighted word in each sentence.',
          hint: 'Use the context of each sentence to guess the meaning.',
          items: [
            { q: "I don't like driving in the city. It makes me feel ANXIOUS.", options: ['happy', 'worried'], ans: 'worried' },
            { q: "It's VITAL that we all work together to make the project successful.", options: ['very important', 'useless'], ans: 'very important' },
            { q: 'You should write ACCURATELY in the English test.', options: ['correctly', 'badly'], ans: 'correctly' },
            { q: "My local park is really PEACEFUL at six o'clock in the morning when I go for a run. I'm often the only person there.", options: ['quiet', 'busy'], ans: 'quiet' },
            { q: "People shouldn't ABANDON their pets in the street when they don't want them anymore.", options: ['leave', 'give food to'], ans: 'leave' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Functional Language',
          shortTitle: '7. Making offers',
          title: '7. Complete the conversations with the phrases in the box.',
          hint: 'Drag, click or type the matching offer into each mini-conversation.',
          bank: [
            "I'll clean it for you.",
            'Let me help you move it.',
            'Shall I go to the supermarket?',
            "Why don't I drive you there?",
            'Would you like me to check it for you?'
          ],
          lines: [
            { speaker: '1A', side: 'a', text: "We don't have any noodles for dinner." },
            { speaker: '1B', side: 'b', text: '{{1}}' },
            { speaker: '1A', side: 'a', text: 'Yes, please.' },
            { speaker: '2A', side: 'a', text: "I think I'm going to be late for my Chinese class." },
            { speaker: '2B', side: 'b', text: '{{2}}' },
            { speaker: '2A', side: 'a', text: 'Oh, thank you.' },
            { speaker: '3A', side: 'a', text: "I've got so much to do before the party. My flat is so messy!" },
            { speaker: '3B', side: 'b', text: '{{3}}' },
            { speaker: '3A', side: 'a', text: 'Thanks a lot.' },
            { speaker: '4A', side: 'a', text: 'I think there are some spelling mistakes in my homework.' },
            { speaker: '4B', side: 'b', text: '{{4}}' },
            { speaker: '4A', side: 'a', text: 'Yes, please.' },
            { speaker: '5A', side: 'a', text: 'Can you lift the bed on your own?' },
            { speaker: '5B', side: 'b', text: "I'm not sure, it's quite heavy." },
            { speaker: '5A', side: 'a', text: '{{5}}' }
          ],
          key: {
            '1': 'Shall I go to the supermarket?',
            '2': ["Why don't I drive you there?", 'Why do not I drive you there?'],
            '3': ["I'll clean it for you.", 'I will clean it for you.'],
            '4': 'Would you like me to check it for you?',
            '5': 'Let me help you move it.'
          }
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8. Infinitive of purpose',
          title: '8. Make one sentence using the infinitive of purpose from each pair.',
          hint: 'Combine each pair of sentences using "to + infinitive".',
          items: [
            { prompt: "I'm learning English. I want to get a better job.", full: true, ans: ["I'm learning English to get a better job.", 'I am learning English to get a better job.'] },
            { prompt: 'People often travel by bus. They want to save money.', full: true, ans: ['People often travel by bus to save money.'] },
            { prompt: 'Boris is doing lots of exercise. He needs to lose weight.', full: true, ans: ['Boris is doing lots of exercise to lose weight.'] },
            { prompt: 'Donna joined a photography club. She wanted to meet new people.', full: true, ans: ['Donna joined a photography club to meet new people.'] },
            { prompt: "I'm going to visit my sister. I want to see her new baby.", full: true, ans: ["I'm going to visit my sister to see her new baby.", 'I am going to visit my sister to see her new baby.'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Reading gap-fill',
          title: '9. Read the text. Complete the sentences with one or two words from the text.',
          hint: 'Use exact words from the text.',
          passageTitle: 'Building a team at work',
          passage: [
            "Nowadays most people work in teams. For managers, it's important to understand that the team is like a community where everyone works together. Firstly, managers need to think about what the team is going to do. They also need to think about what each person is going to do. Finally, they need to think about the problems the team might have during the work they're going to do.",
            'According to some people, the most important person in a team is the manager because they help organize the team. But in general all the team members are really important. This is why the team should work like a community. The job of the manager is to find out what each team member is good at and organize the team well. Some people might need training to improve their skills; other people might need to work from home. Managers need to think about all the possibilities. Then they can have a better idea of how the team is going to work. If you have a good team who work well together, it should be really easy to solve any problems.'
          ],
          items: [
            { q: 'These days colleagues in a company generally work ___.', input: true, ans: 'in teams' },
            { q: 'Managers should know that a team is similar to ___.', input: true, ans: ['a community', 'community'] },
            { q: 'Managers need to think about possible ___ the team might meet in the future.', input: true, ans: 'problems' },
            { q: 'Managers should organize ___ for staff to make their skills better.', input: true, ans: 'training' },
            { q: 'A good team means finding answers to problems should be ___.', input: true, ans: ['really easy', 'easy'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Reading T/F/NG',
          title: "10. Read the text again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Choose T, F or NG for each statement.',
          passageTitle: 'Building a team at work',
          passage: [
            "Nowadays most people work in teams. For managers, it's important to understand that the team is like a community where everyone works together. Firstly, managers need to think about what the team is going to do. They also need to think about what each person is going to do. Finally, they need to think about the problems the team might have during the work they're going to do.",
            'According to some people, the most important person in a team is the manager because they help organize the team. But in general all the team members are really important. This is why the team should work like a community. The job of the manager is to find out what each team member is good at and organize the team well. Some people might need training to improve their skills; other people might need to work from home. Managers need to think about all the possibilities. Then they can have a better idea of how the team is going to work. If you have a good team who work well together, it should be really easy to solve any problems.'
          ],
          items: [
            { q: 'Managers only need to think about what the team is going to do, not the individuals.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'Everyone thinks the manager is the most important person in a team.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'The manager should learn about the team members and their skills.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: "Working from home improves people's team work.", options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: "The manager is the only person who can find answers to a team's problems.", options: ['T', 'F', 'NG'], ans: 'F' }
          ]
        }
      ]
    }
  ]
};
