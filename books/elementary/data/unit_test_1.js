// Oxford Navigate Elementary (A2) — Unit Test 1A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'unit_test',
  unit: 1,
  title: 'Your world',
  lessons: [
    {
      code: 'UT1',
      title: 'Unit Test 1: Your world',
      desc: 'Countries & nationalities, family members, plural nouns, verb be, possessive determiners, question word order & reading (Listening excluded).',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '1. Countries & nationalities',
          title: '1. Choose the correct word in italics.',
          hint: 'Click the correct country or nationality in each sentence.',
          items: [
            { before: "My name's Paulo and I'm from", options: ['Brazil', 'Brazilian'], after: '.', ans: 'Brazil' },
            { before: "I'm Phan. I'm from Hanoi and I speak", options: ['Vietnam', 'Vietnamese'], after: '.', ans: 'Vietnamese' },
            { before: 'My bag is', options: ['Italy', 'Italian'], after: '.', ans: 'Italian' },
            { before: "My name's Urkun and I'm from", options: ['Turkey', 'Turkish'], after: '.', ans: 'Turkey' },
            { before: 'My favourite restaurant is', options: ['Mexico', 'Mexican'], after: '.', ans: 'Mexican' },
            { before: "I'm Wen from", options: ['China', 'Chinese'], after: '.', ans: 'China' },
            { before: 'My car is', options: ['the USA', 'American'], after: '.', ans: 'American' },
            { before: 'My boss is from', options: ['France', 'French'], after: '.', ans: 'France' },
            { before: "My neighbours are Agata and Mihal. They're", options: ['Poland', 'Polish'], after: '.', ans: 'Polish' },
            { before: "I'm Lilian. I'm from Athens and I speak", options: ['Greece', 'Greek'], after: '.', ans: 'Greek' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '2. Family members',
          title: '2. Complete the sentences with the correct family members.',
          hint: 'Write the full family member word. Use the first letter shown in brackets to help you.',
          items: [
            { before: 'I have one', after: '(s...) and one brother.', placeholder: 's...', ans: 'sister' },
            { before: "My sister's son is my", after: '(n...).', placeholder: 'n...', ans: 'nephew' },
            { before: 'My grandmother has one', after: '(s...). He is my father.', placeholder: 's...', ans: 'son' },
            { before: 'My', after: '(m...) is married to my stepfather.', placeholder: 'm...', ans: 'mother' },
            { before: 'My aunt and uncle have one son and one', after: '(d...).', placeholder: 'd...', ans: 'daughter' },
            { before: "My uncle's", after: "(w...) is called Anna. She's my aunt.", placeholder: 'w...', ans: 'wife' },
            { before: "My father's brother is my", after: '(u...).', placeholder: 'u...', ans: 'uncle' },
            { before: 'My aunt has two children. They are my', after: '(c...).', placeholder: 'c...', ans: 'cousins' },
            { before: 'My aunt is married. Her', after: '(h...) is called Steffen.', placeholder: 'h...', ans: 'husband' },
            { before: "My grandmother's called Laura and my", after: '(g...) is called Arthur. I visit them every Sunday.', placeholder: 'g...', ans: 'grandfather' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '3. Plural nouns',
          title: '3. Complete the sentences with the plural form of the noun in (brackets).',
          hint: 'Write the correct regular or irregular plural form.',
          items: [
            { before: 'Peter and Rose have three', after: '. (child)', ans: 'children' },
            { before: 'There are six', after: 'in my family. (person)', ans: 'people' },
            { before: 'We need lots of', after: 'for the party. (glass)', ans: 'glasses' },
            { before: 'The USA has many large', after: '. (city)', ans: 'cities' },
            { before: 'Lots of', after: 'like football. (man)', ans: 'men' },
            { before: 'I have three first', after: '. (name)', ans: 'names' },
            { before: 'He has eight', after: '. (cousin)', ans: 'cousins' },
            { before: 'My students all come from different', after: '. (country)', ans: 'countries' },
            { before: 'Staff members often bring their', after: 'to the company barbecue. (family)', ans: 'families' },
            { before: 'I have two', after: 'of books for you. (box)', ans: 'boxes' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '4. Verb be',
          title: '4. Complete the conversation with the correct form of be.',
          hint: "Type the positive or negative form of be (e.g. 's / is, are, 'm / am, 'm not / am not).",
          lines: [
            { speaker: 'Khalid', side: 'a', text: "Hello, I'm Khalid. What {{1}} your name?" },
            { speaker: 'Sandra', side: 'b', text: 'Sandra, and this {{2}} my friend Soon Yi.' },
            { speaker: 'Khalid', side: 'a', text: 'Hello, Soon Yi.' },
            { speaker: 'Soon Yi', side: 'b', text: 'Hi, Khalid.' },
            { speaker: 'Khalid', side: 'a', text: '{{3}} you from Germany, Sandra?' },
            { speaker: 'Sandra', side: 'b', text: 'No, I {{4}}. I {{5}} from France.' },
            { speaker: 'Khalid', side: 'a', text: '{{6}} you from France too, Soon Yi?' },
            { speaker: 'Soon Yi', side: 'b', text: 'No, I {{7}} from France. I {{8}} from South Korea. And you?' },
            { speaker: 'Khalid', side: 'a', text: "I {{9}} from Oman, but my English teacher is British. I want to speak like him! Where's your teacher from?" },
            { speaker: 'Soon Yi', side: 'b', text: 'She {{10}} from Australia.' }
          ],
          key: {
            '1': ["'s", 'is'],
            '2': 'is',
            '3': 'Are',
            '4': ["'m not", 'am not'],
            '5': ["'m", 'am'],
            '6': 'Are',
            '7': ["'m not", 'am not'],
            '8': ["'m", 'am'],
            '9': ["'m", 'am'],
            '10': ["'s", 'is']
          }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '5. Pronouns & possessives',
          title: '5. Choose the correct answer from the words in italics to complete the text.',
          hint: 'Click the correct subject pronoun or possessive determiner in each sentence.',
          items: [
            { before: '', options: ['We', 'Our'], after: 'family is very big.', ans: 'Our' },
            { before: '', options: ['My', 'I'], after: 'have three brothers and two sisters.', ans: 'I' },
            { before: '', options: ['We', 'Our'], after: 'live in a village in Africa.', ans: 'We' },
            { before: 'The local region is famous for', options: ['it', 'its'], after: 'countryside.', ans: 'its' },
            { before: '', options: ['It', 'Its'], after: 'has lots of mountains and lakes and many tourists visit my village.', ans: 'It' },
            { before: '', options: ['I', 'My'], after: "eldest brother is thirty years old and he's married.", ans: 'My' },
            { before: '', options: ['He', 'His'], after: "wife's name is Adisa.", ans: 'His' },
            { before: 'They live with', options: ['she', 'her'], after: 'parents.', ans: 'her' },
            { before: '', options: ['I', 'My'], after: "sisters are married too, but my younger brothers aren't married.", ans: 'My' },
            { before: '', options: ['They', 'Them'], after: 'live with my parents and me.', ans: 'They' }
          ]
        },
        {
          type: 'word_order',
          category: 'Speaking',
          shortTitle: '6. Making questions',
          title: '6. Put the words in the correct order to make questions.',
          hint: 'Replies: 1. "My name\'s Jong Gi." | 2. "It\'s al82@freemail.co.uk." | 3. "It\'s a Turkish name. G-I-Z-E-M." | 4. "I\'m Polish." | 5. "Nelson Ndugbo."',
          items: [
            { words: ['name', "What's", 'your'], ans: ["What's your name", "What's your name?"] },
            { words: ['email', 'your', "What's", 'address'], ans: ["What's your email address", "What's your email address?"] },
            { words: ['you', 'do', 'that', 'How', 'spell'], ans: ['How do you spell that', 'How do you spell that?'] },
            { words: ['nationality', 'your', "What's"], ans: ["What's your nationality", "What's your nationality?"] },
            { words: ['repeat', 'please', 'you', 'Can', 'that'], ans: ['Can you repeat that please', 'Can you repeat that please?', 'Can you repeat that, please', 'Can you repeat that, please?'] }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '7. Family chart',
          title: '7. Read the article. Complete the family chart with the correct names.',
          hint: 'Type the correct name from the article for each family member.',
          passageTitle: "Alice's family",
          passage: [
            "My name's Alice and I live in Rome. Chiara's my mother and she's married to my father. His name's Luigi. My father's a doctor in Rome and he speaks English and Italian. I also have a younger brother. His name's Fabio and he's seven years old.",
            "My grandfather and grandmother live in the house next to my house. They are called Alberto and Sofia. Alberto's from Italy, but Sofia was born in Greece. My mother has one sister. She's called Valentina. She's married to my uncle, Alain. He's from France. Valentina works in China so they live there."
          ],
          items: [
            { q: 'Grandfather (married to Sofia):', input: true, ans: 'Alberto' },
            { q: 'Father:', input: true, ans: 'Luigi' },
            { q: 'Mother:', input: true, ans: 'Chiara' },
            { q: 'Uncle (married to aunt Valentina):', input: true, ans: 'Alain' },
            { q: "Alice's brother:", input: true, ans: 'Fabio' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '8. Reading questions',
          title: '8. Read the article again and answer the questions.',
          hint: 'Use one word from the text for each answer.',
          passageTitle: "Alice's family",
          passage: [
            "My name's Alice and I live in Rome. Chiara's my mother and she's married to my father. His name's Luigi. My father's a doctor in Rome and he speaks English and Italian. I also have a younger brother. His name's Fabio and he's seven years old.",
            "My grandfather and grandmother live in the house next to my house. They are called Alberto and Sofia. Alberto's from Italy, but Sofia was born in Greece. My mother has one sister. She's called Valentina. She's married to my uncle, Alain. He's from France. Valentina works in China so they live there."
          ],
          items: [
            { q: "What's Luigi's job?", input: true, ans: ['doctor', 'a doctor'] },
            { q: 'How old is Fabio?', input: true, ans: ['seven', '7'] },
            { q: "Where's Sofia from?", input: true, ans: 'Greece' },
            { q: "Where's Alain from?", input: true, ans: 'France' },
            { q: 'Where does Valentina live?', input: true, ans: 'China' }
          ]
        }
      ]
    }
  ]
};
