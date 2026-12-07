// Oxford Navigate Beginner (A1) — Unit Test 1A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  unit: 1,
  mode: 'unit_test',
  title: 'First meetings — Unit Test 1',
  lessons: [
    {
      code: 'UT1',
      title: 'Unit Test 1: First meetings',
      desc: 'Grammar (be: I, you, we), numbers 1-10, countries, proper nouns & everyday greetings (Listening excluded).',
      exercises: [
        {
          type: 'word_classify',
          category: 'Reading & Grammar',
          shortTitle: '1. Proper nouns',
          title: '1. Read the conversation and sort the proper nouns into the correct column.',
          hint: 'Naomi: "Hi, I\'m Naomi. What\'s your name?" | Ivan: "Hello. I\'m Ivan. Are you from Indonesia?" | Naomi: "No, I\'m from Sydney in Australia." | Ivan: "What\'s your last name?" | Naomi: "It\'s Gillard."',
          buckets: ['Person', 'Country', 'City'],
          words: [
            { word: 'Naomi', bucket: 0, example: true },
            { word: 'Ivan', bucket: 0 },
            { word: 'Indonesia', bucket: 1 },
            { word: 'Sydney', bucket: 2 },
            { word: 'Australia', bucket: 1 },
            { word: 'Gillard', bucket: 0 }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Numbers 1-10',
          title: '2. Complete the numbers 1-10.',
          hint: 'Write the full English number word for each clue.',
          items: [
            { before: '1  (o _ _):', after: '', ans: 'one' },
            { before: '2  (_ w _):', after: '', ans: 'two' },
            { before: '3  (_ h _ _ e):', after: '', ans: 'three' },
            { before: '4  (f _ _ _):', after: '', ans: 'four' },
            { before: '5  (_ _ v _):', after: '', ans: 'five' },
            { before: '6  (_ i _):', after: '', ans: 'six' },
            { before: '7  (_ _ v _ n):', after: '', ans: 'seven' },
            { before: '8  (_ _ g h _):', after: '', ans: 'eight' },
            { before: '9  (n _ _ _):', after: '', ans: 'nine' },
            { before: '10 (_ _ n):', after: '', ans: 'ten' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '3. Verb be',
          title: '3. Choose the correct options.',
          hint: 'Click the correct word in each sentence.',
          items: [
            { before: 'Hi,', options: ['am', "I'm"], after: 'Riko.', ans: "I'm" },
            { before: 'Where', options: ["you're", 'are you'], after: 'from?', ans: 'are you' },
            { before: 'A: Are you here on business?  B: No, I', options: ["'m not", 'not'], after: '.', ans: "'m not" },
            { before: 'We', options: ["aren't", "isn't"], after: 'here to study.', ans: "aren't" },
            { before: 'A: Are', options: ['you', 'we'], after: 'from Paris?  B: Yes, I am.', ans: 'you' },
            { before: 'You', options: ["isn't", "aren't"], after: 'from the USA.', ans: "aren't" },
            { before: 'You', options: ["'re", "'s"], after: 'from Spain.', ans: "'re" },
            { before: '', options: ['Am I', "I'm"], after: 'here on holiday. And you?', ans: "I'm" },
            { before: 'We', options: ["'re", "'s"], after: 'here on business.', ans: "'re" },
            { before: 'A: Are you from the UK?  B: No, we', options: ['are', "aren't"], after: '.', ans: "aren't" }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '4. Countries',
          title: '4. Complete the names of the countries.',
          hint: 'Write the full country name (e.g. Australia).',
          items: [
            { before: 'T _ _ _ _ _  (6 letters):', after: '', ans: ['Turkey'] },
            { before: 'C _ _ _ _  (5 letters):', after: '', ans: ['China'] },
            { before: 'R _ _ _ _ _  (6 letters):', after: '', ans: ['Russia'] },
            { before: 'B _ _ _ _ _  (6 letters):', after: '', ans: ['Brazil'] },
            { before: 'J _ _ _ _  (5 letters):', after: '', ans: ['Japan'] }
          ]
        },
        {
          type: 'word_order',
          category: 'Grammar',
          shortTitle: '5. Word order',
          title: '5. Put the words in order to make questions.',
          hint: 'Click the words in the correct order to form each question.',
          items: [
            { words: ['you', 'where', 'from', 'are'], ans: ['Where are you from', 'Where are you from?'] },
            { words: ['where', 'USA', 'the', 'in'], ans: ['Where in the USA', 'Where in the USA?'] },
            { words: ['your', "what's", 'name', 'last'], ans: ["What's your last name", "What's your last name?"] },
            { words: ['you', 'how', 'do', 'that', 'spell'], ans: ['How do you spell that', 'How do you spell that?'] },
            { words: ['your', 'number', "what's", 'phone'], ans: ["What's your phone number", "What's your phone number?"] }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '6. Conversation',
          title: '6. Complete the conversation with the words in the box.',
          hint: 'Click a word in the box or drag it into the correct gap.',
          bank: ['Bye', 'Fine', 'Good', 'Hi', 'How', 'later', 'nice', 'thanks', 'too', 'you'],
          lines: [
            { speaker: 'Petra', parts: [{ gap: '1' }, ' morning, Stefan.'] },
            { speaker: 'Stefan', parts: [{ gap: '2' }, ', Petra.'] },
            { speaker: 'Petra', parts: [{ gap: '3' }, ' are you?'] },
            { speaker: 'Stefan', parts: [{ gap: '4' }, ', thanks. And ', { gap: '5' }, '?'] },
            { speaker: 'Petra', parts: ['Great, ', { gap: '6' }, '.'] },
            { speaker: 'Stefan', parts: ['Have a ', { gap: '7' }, ' day.'] },
            { speaker: 'Petra', parts: ['Thanks. You ', { gap: '8' }, '.'] },
            { speaker: 'Stefan', parts: ['See you ', { gap: '9' }, '.'] },
            { speaker: 'Petra', parts: [{ gap: '10' }, '.'] }
          ],
          key: {
            '1': 'Good', '2': 'Hi', '3': 'How', '4': 'Fine', '5': 'you',
            '6': 'thanks', '7': 'nice', '8': 'too', '9': 'later', '10': 'Bye'
          }
        }
      ]
    }
  ]
};
