window.ETHITH_UNIT_DATA = {
  level: 'a2',
  mode: 'book',
  unit: 3,
  title: 'The world of work',
  subtitle: 'Jobs, yes/no questions, work vocabulary, Wh- questions, -er suffixes, making requests & emails',
  lessons: [
    // ==================== 3.1 ====================
    {
      code: '3.1',
      title: 'Jobs and occupations',
      pages: '18-19',
      desc: 'Vocabulary (jobs and occupations) & Grammar (present simple yes/no questions and short answers)',
      ican: [
        'name and describe common jobs and occupations.',
        'ask and answer present simple yes/no questions with do and does.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Kasblar',
          category: 'Vocabulary · jobs and occupations',
          title: '1. Match jobs 1-8 to what each person does (a-h).',
          hint: 'Har bir kasb nomini uning vazifasi bilan chiziq orqali bog‘lang.',
          left: [
            { n: 1, text: 'a chef', example: true },
            { n: 2, text: 'a pilot' },
            { n: 3, text: 'a dentist' },
            { n: 4, text: 'a mechanic' },
            { n: 5, text: 'an accountant' },
            { n: 6, text: 'an architect' },
            { n: 7, text: 'a journalist' },
            { n: 8, text: 'a nurse' }
          ],
          right: [
            { l: 'a', text: 'looks after patients in a hospital' },
            { l: 'b', text: 'designs modern buildings and houses' },
            { l: 'c', text: 'cooks meals in a restaurant kitchen', example: true },
            { l: 'd', text: 'flies planes between cities and countries' },
            { l: 'e', text: 'repairs cars and engines in a garage' },
            { l: 'f', text: 'writes news stories for a newspaper or website' },
            { l: 'g', text: 'checks and treats people’s teeth' },
            { l: 'h', text: 'manages financial records and taxes' }
          ],
          key: { 1: 'c', 2: 'd', 3: 'g', 4: 'e', 5: 'h', 6: 'b', 7: 'f', 8: 'a' }
        },
        {
          type: 'quick_choice',
          shortTitle: 'Do / Does',
          category: 'Grammar · present simple yes/no questions',
          title: '2. Complete the questions with Do or Does.',
          hint: 'I / you / we / they bilan Do, he / she / it bilan Does tanlang.',
          options: ['Do', 'Does'],
          items: [
            { before: '', example: 'Do', after: 'you work from home on Fridays?' },
            { before: '', ans: 'Does', after: 'your brother wear a uniform at work?' },
            { before: '', ans: 'Do', after: 'nurses often work night shifts?' },
            { before: '', ans: 'Does', after: 'the office open before nine o’clock?' },
            { before: '', ans: 'Do', after: 'they travel abroad for business?' },
            { before: '', ans: 'Does', after: 'Aisha enjoy her job as an architect?' },
            { before: '', ans: 'Do', after: 'we need a security pass for the building?' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Qisqa javoblar',
          category: 'Grammar · yes/no questions & short answers',
          title: '3. Complete the short conversations with do, does, don’t or doesn’t.',
          hint: 'Savolga qarab mos qisqa javob yozing (do / does / don’t / doesn’t).',
          layout: 'grid',
          items: [
            {
              head: '1',
              blanks: [
                { speaker: 'A', before: '', example: 'Do', after: 'you like your new job?' },
                { speaker: 'B', before: 'Yes, I', ans: ['do'], after: '.', width: 70 }
              ]
            },
            {
              head: '2',
              blanks: [
                { speaker: 'A', before: '', ans: ['Does'], after: 'Marco work in a hotel?', width: 75 },
                { speaker: 'B', before: 'No, he', ans: ["doesn't", 'does not'], after: '. He works in a café.', width: 85 }
              ]
            },
            {
              head: '3',
              blanks: [
                { speaker: 'A', before: '', ans: ['Do'], after: 'your parents run a family shop?', width: 70 },
                { speaker: 'B', before: 'Yes, they', ans: ['do'], after: '.', width: 70 }
              ]
            },
            {
              head: '4',
              blanks: [
                { speaker: 'A', before: '', ans: ['Does'], after: 'she speak French with clients?', width: 75 },
                { speaker: 'B', before: 'Yes, she', ans: ['does'], after: '.', width: 75 }
              ]
            },
            {
              head: '5',
              blanks: [
                { speaker: 'A', before: '', ans: ['Do'], after: 'you work at the weekend?', width: 70 },
                { speaker: 'B', before: 'No, I', ans: ["don't", 'do not'], after: '.', width: 80 }
              ]
            },
            {
              head: '6',
              blanks: [
                { speaker: 'A', before: '', ans: ['Does'], after: 'the factory pay overtime?', width: 75 },
                { speaker: 'B', before: 'Yes, it', ans: ['does'], after: '.', width: 75 }
              ]
            }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Savol tuzish',
          category: 'Grammar · yes/no question order',
          title: '4. Put the words in the correct order to make yes/no questions.',
          hint: 'Savol tartibi: Do / Does + ega + asosiy fe‘l + qolgan bo‘laklar.',
          items: [
            { words: ['work', 'you', 'in', 'Do', 'office', 'an'], example: 'Do you work in an office?' },
            { words: ['a', 'wear', 'Does', 'uniform', 'she'], ans: 'Does she wear a uniform?' },
            { words: ['long', 'they', 'hours', 'Do', 'work'], ans: 'Do they work long hours?' },
            { words: ['earn', 'salary', 'a', 'Does', 'good', 'he'], ans: 'Does he earn a good salary?' },
            { words: ['your', 'job', 'Do', 'enjoy', 'you'], ans: 'Do you enjoy your job?' },
            { words: ['with', 'she', 'customers', 'work', 'Does'], ans: 'Does she work with customers?' }
          ]
        }
      ]
    },

    // ==================== 3.2 ====================
    {
      code: '3.2',
      title: 'At work',
      pages: '20-21',
      desc: 'Vocabulary (workplace and routines) & Grammar (Wh- questions in the present simple)',
      ican: [
        'talk about workplaces, colleagues, hours and salaries.',
        'ask Wh- questions in the present simple.'
      ],
      exercises: [
        {
          type: 'drag_fill',
          shortTitle: 'Ish joyi',
          category: 'Vocabulary · at work',
          title: '1. Complete the sentences with the workplace words in the box.',
          hint: 'Ish hayotiga oid so‘zlarni mos gaplarga tortib qo‘ying.',
          bank: [
            { text: 'colleagues', example: true },
            'office', 'uniform', 'salary', 'customers', 'shifts', 'meetings'
          ],
          items: [
            { before: 'I get on really well with all my', example: 'colleagues', after: 'at the clinic.' },
            { before: 'She works in a modern', after: 'in the centre of Dublin.', ans: 'office' },
            { before: 'Police officers and flight attendants wear a', after: 'every day.', ans: 'uniform' },
            { before: 'Hospital staff often work night', after: 'as well as daytime hours.', ans: 'shifts' },
            { before: 'The job pays a very good monthly', after: '.', ans: 'salary' },
            { before: 'Shop assistants help', after: 'find the right products.', ans: 'customers' },
            { before: 'Our manager holds two team', after: 'every Monday morning.', ans: 'meetings' }
          ]
        },
        {
          type: 'circle_opt',
          shortTitle: 'Wh- so‘roqlar',
          category: 'Grammar · Wh- question words',
          title: '2. Circle the correct question word in each sentence.',
          hint: 'Javob ma‘nosiga qarab to‘g‘ri so‘roq so‘zini belgilang.',
          items: [
            { before: '', options: ['Where', 'Who'], after: 'do you work? — At a tech company in Munich.', ans: 'Where', example: true },
            { before: '', options: ['What', 'When'], after: 'time does your shift start? — At 7.30 a.m.', ans: 'What' },
            { before: '', options: ['Who', 'Where'], after: 'do you report to? — To the sales director.', ans: 'Who' },
            { before: '', options: ['Why', 'What'], after: 'do you like your job? — Because every day is different.', ans: 'Why' },
            { before: '', options: ['When', 'Who'], after: 'do you have your lunch break? — At one o’clock.', ans: 'When' },
            { before: '', options: ['How', 'What'], after: 'do you travel to the factory? — By bicycle.', ans: 'How' },
            { before: '', options: ['What', 'Where'], after: 'does an interpreter do? — Translates spoken language.', ans: 'What' }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Ish suhbati',
          category: 'Grammar · Wh- questions in dialogue',
          title: '3. Complete the interview with a hotel receptionist.',
          hint: 'Suhbatdagi bo‘sh joylarni to‘g‘ri so‘roq so‘zi yoki yordamchi fe‘l bilan to‘ldiring.',
          bank: [
            { text: 'Where', example: true },
            'What', 'When', 'do', 'does', 'Who', 'Why', 'How'
          ],
          lines: [
            { speaker: 'Interviewer', side: 'a', text: '{{ex:Where}} do you work, Helena?' },
            { speaker: 'Helena', side: 'b', text: 'I work at the Grand Harbour Hotel in Brighton.' },
            { speaker: 'Interviewer', side: 'a', text: '{{2}} is your job title there?' },
            { speaker: 'Helena', side: 'b', text: 'I am the head receptionist.' },
            { speaker: 'Interviewer', side: 'a', text: '{{3}} do you usually start work?' },
            { speaker: 'Helena', side: 'b', text: 'My morning shift begins at 7.00 a.m.' },
            { speaker: 'Interviewer', side: 'a', text: '{{4}} do you get to the hotel?' },
            { speaker: 'Helena', side: 'b', text: 'I walk — it only takes fifteen minutes.' },
            { speaker: 'Interviewer', side: 'a', text: '{{5}} do you work with at the front desk?' },
            { speaker: 'Helena', side: 'b', text: 'With two other receptionists, Samir and Zoe.' },
            { speaker: 'Interviewer', side: 'a', text: 'What {{6}} Samir do in the afternoon?' },
            { speaker: 'Helena', side: 'b', text: 'He checks in new guests and answers phone enquiries.' },
            { speaker: 'Interviewer', side: 'a', text: '{{7}} do you enjoy working in a hotel?' },
            { speaker: 'Helena', side: 'b', text: 'Because I meet visitors from all over the world.' },
            { speaker: 'Interviewer', side: 'a', text: 'And what {{8}} you do on your days off?' },
            { speaker: 'Helena', side: 'b', text: 'I go swimming by the sea and visit my family.' }
          ],
          key: {
            2: 'What',
            3: 'When',
            4: 'How',
            5: 'Who',
            6: 'does',
            7: 'Why',
            8: 'do'
          }
        },
        {
          type: 'word_order',
          shortTitle: 'Wh- tartibi',
          category: 'Grammar · Wh- question word order',
          title: '4. Put the words in the correct order to make Wh- questions.',
          hint: 'Tartib: Wh- so‘z + do/does + ega + fe‘l.',
          items: [
            { words: ['do', 'Where', 'live', 'you'], example: 'Where do you live?' },
            { words: ['does', 'work', 'she', 'Where'], ans: 'Where does she work?' },
            { words: ['finish', 'do', 'What', 'you', 'time'], ans: 'What time do you finish?' },
            { words: ['he', 'do', 'does', 'What'], ans: 'What does he do?' },
            { words: ['to', 'How', 'travel', 'work', 'do', 'they'], ans: 'How do they travel to work?' },
            { words: ['does', 'Why', 'night', 'she', 'at', 'work'], ans: 'Why does she work at night?' }
          ]
        }
      ]
    },

    // ==================== 3.3 ====================
    {
      code: '3.3',
      title: 'Vocabulary development',
      pages: '22',
      desc: 'Vocabulary development (-er suffixes for jobs and people) & Unit 3 vocabulary review',
      ican: [
        'form job and person nouns from verbs using the -er suffix.',
        'review workplace verbs, nouns and collocations.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: '-er qo‘shimchasi',
          category: 'Vocabulary · -er suffixes',
          title: '1. Change the verb in brackets into a job or person noun ending in -er.',
          hint: 'Fe‘ldan -er qo‘shimchasi bilan shaxs/kasb otini yasang (imlo qoidalariga e‘tibor bering).',
          items: [
            { before: 'My aunt is a piano', example: 'teacher', after: '(teach) at a music school.' },
            { before: 'He works as a bus', ans: ['driver'], after: '(drive) in Manchester.', width: 105 },
            { before: 'J.K. Rowling is a famous British', ans: ['writer'], after: '(write).', width: 105 },
            { before: 'Lina is a graphic', ans: ['designer'], after: '(design) for a magazine.', width: 115 },
            { before: 'Mr Chen is the new hotel', ans: ['manager'], after: '(manage).', width: 115 },
            { before: 'Our office', ans: ['cleaner'], after: '(clean) arrives at 6.00 a.m.', width: 110 },
            { before: 'My cousin is a marathon', ans: ['runner'], after: '(run) and trains daily.', width: 110 },
            { before: 'Every morning the', ans: ['baker'], after: '(bake) makes fresh loaves.', width: 105 }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Imlo qoidasi',
          category: 'Vocabulary · -er suffix spelling rules',
          title: '2. Sort the -er nouns according to how they are formed from verbs.',
          hint: 'So‘zlarni yasalish qoidasiga qarab uch guruhga ajrating.',
          buckets: ['Verb + -er (teach -> teacher)', 'Verb ending in -e + -r (drive -> driver)', 'Double consonant + -er (run -> runner)'],
          words: [
            { word: 'teacher', bucket: 0, example: true },
            { word: 'driver', bucket: 1 },
            { word: 'runner', bucket: 2 },
            { word: 'worker', bucket: 0 },
            { word: 'writer', bucket: 1 },
            { word: 'swimmer', bucket: 2 },
            { word: 'painter', bucket: 0 },
            { word: 'manager', bucket: 1 },
            { word: 'planner', bucket: 2 },
            { word: 'designer', bucket: 0 }
          ]
        },
        {
          type: 'cross_out',
          shortTitle: 'Ortiqcha so‘z',
          category: 'Vocabulary · Unit 3 review',
          title: '3. Cross out the word that does NOT fit in each group.',
          hint: 'Mavzuga mos kelmaydigan ortiqcha so‘z ustiga bosib o‘chiring.',
          items: [
            { before: 'Workplaces:', pair: ['office', 'factory', 'salary'], after: '', wrongIdx: 2, example: true },
            { before: 'Medical jobs:', pair: ['nurse', 'dentist', 'pilot'], after: '', wrongIdx: 2 },
            { before: 'Restaurant staff:', pair: ['chef', 'waiter', 'mechanic'], after: '', wrongIdx: 2 },
            { before: '-er job nouns:', pair: ['teacher', 'baker', 'quarter'], after: '', wrongIdx: 2 },
            { before: 'Work collocations:', pair: ['earn money', 'wear a uniform', 'sleep a shift'], after: '', wrongIdx: 2 },
            { before: 'Office items:', pair: ['laptop', 'desk', 'airport'], after: '', wrongIdx: 2 }
          ]
        },
        {
          type: 'quick_choice',
          shortTitle: 'Lug‘at testi',
          category: 'Vocabulary · work situations',
          title: '4. Choose the best word or phrase to complete each sentence.',
          hint: 'Har bir ish vaziyatiga eng mos variantni tanlang.',
          items: [
            {
              q: 'A person who builds or repairs electrical systems in buildings is called...',
              options: ['an electrician', 'a journalist', 'a baker'],
              ans: 'an electrician'
            },
            {
              q: 'If you work 20 hours a week instead of 40 hours, you have a ___ job.',
              options: ['full-time', 'part-time', 'uniform'],
              ans: 'part-time'
            },
            {
              q: 'The people you work with every day in the same company are your ___.',
              options: ['customers', 'colleagues', 'passengers'],
              ans: 'colleagues'
            },
            {
              q: 'Before you get a new job, the company usually invites you to an ___.',
              options: ['interview', 'email', 'overtime'],
              ans: 'interview'
            },
            {
              q: 'A person who takes photographs professionally is a ___.',
              options: ['photograph', 'photographer', 'photography'],
              ans: 'photographer'
            },
            {
              q: 'People who work for themselves and do not have a boss are ___.',
              options: ['self-employed', 'unemployed', 'retired'],
              ans: 'self-employed'
            }
          ]
        }
      ]
    },

    // ==================== 3.4 ====================
    {
      code: '3.4',
      title: 'Speaking and writing',
      pages: '23',
      desc: 'Speaking (making requests) & Writing (opening and closing an email)',
      ican: [
        'make polite requests and respond appropriately at work.',
        'use formal and informal openings and closings in emails.'
      ],
      exercises: [
        {
          type: 'match_lines',
          shortTitle: 'Iltimos va javob',
          category: 'Speaking · making requests',
          title: '1. Match requests 1-7 to the best responses a-g.',
          hint: 'Muloyim iltimoslarni ularga mos javoblar bilan bog‘lang.',
          left: [
            { n: 1, text: 'Could you send me the sales report, please?', example: true },
            { n: 2, text: 'Can I open the window? It is warm in here.' },
            { n: 3, text: 'Could you help me carry these boxes?' },
            { n: 4, text: 'Can I borrow your charger for ten minutes?' },
            { n: 5, text: 'Could you speak a bit more slowly, please?' },
            { n: 6, text: 'Can we move the meeting to 3.00 p.m.?' },
            { n: 7, text: 'Could you print two copies of this form?' }
          ],
          right: [
            { l: 'a', text: 'Of course! Let me take the heavy one.' },
            { l: 'b', text: 'Sure, here you go — it is on my desk.' },
            { l: 'c', text: 'Yes, no problem. I will email it right now.', example: true },
            { l: 'd', text: 'I am sorry, I have another call at three.' },
            { l: 'e', text: 'Yes, of course. Sorry about that!' },
            { l: 'f', text: 'Sure, the printer is right next to me.' },
            { l: 'g', text: 'Go ahead, it is quite stuffy today.' }
          ],
          key: { 1: 'c', 2: 'g', 3: 'a', 4: 'b', 5: 'e', 6: 'd', 7: 'f' }
        },
        {
          type: 'word_classify',
          shortTitle: 'Email qismlari',
          category: 'Writing · opening and closing an email',
          title: '2. Put the email phrases into the correct group.',
          hint: 'Iboralarni emailni boshlash (Opening) va yakunlash (Closing) guruhlariga ajrating.',
          buckets: ['Opening an email (Boshlash)', 'Closing an email (Yakunlash)'],
          words: [
            { word: 'Dear Mr Adams,', bucket: 0, example: true },
            { word: 'Best wishes,', bucket: 1 },
            { word: 'Hi Sara,', bucket: 0 },
            { word: 'Kind regards,', bucket: 1 },
            { word: 'Dear Sir or Madam,', bucket: 0 },
            { word: 'See you soon,', bucket: 1 },
            { word: 'Hello everyone,', bucket: 0 },
            { word: 'Yours sincerely,', bucket: 1 },
            { word: 'Good morning Tom,', bucket: 0 },
            { word: 'All the best,', bucket: 1 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: 'Ofisda iltimos',
          category: 'Speaking · polite workplace requests',
          title: '3. Complete the office conversation between Leo and Priya.',
          hint: 'Muloyim iltimos va javob so‘zlari bilan suhbatni to‘ldiring.',
          bank: [
            { text: 'Could', example: true },
            'please', 'course', 'Can', 'sorry', 'problem', 'Thanks'
          ],
          lines: [
            { speaker: 'Leo', side: 'a', text: 'Excuse me, Priya. {{ex:Could}} you check this invoice for me, {{2}}?' },
            { speaker: 'Priya', side: 'b', text: 'Yes, of {{3}}. Let me have a quick look.' },
            { speaker: 'Leo', side: 'a', text: 'Thank you so much. Also, {{4}} I use the meeting room at 2.00?' },
            { speaker: 'Priya', side: 'b', text: 'I am {{5}}, the marketing team has it from 2.00 to 3.00.' },
            { speaker: 'Leo', side: 'a', text: 'No {{6}}. I can book it for 3.30 instead.' },
            { speaker: 'Priya', side: 'b', text: 'Great — I have put your name on the schedule.' },
            { speaker: 'Leo', side: 'a', text: '{{7}} a lot, Priya!' }
          ],
          key: {
            2: 'please',
            3: 'course',
            4: ['Can', 'can'],
            5: 'sorry',
            6: 'problem',
            7: ['Thanks', 'thanks']
          }
        },
        {
          type: 'circle_opt',
          shortTitle: 'Rasmiy email',
          category: 'Writing · formal vs informal emails',
          title: '4. Choose the most appropriate option for each email situation.',
          hint: 'Rasmiy va norasmiy email qoidalariga qarab to‘g‘ri variantni tanlang.',
          items: [
            { stem: 'You are writing a formal job application to Ms Clarke. How do you start?', options: ['Hey Clarke!', 'Dear Ms Clarke,', 'Hiya!'], ans: 'b', example: true },
            { stem: 'You started a formal email with "Dear Ms Clarke,". How should you end it?', options: ['Yours sincerely,', 'Bye for now,', 'Cheers,'], ans: 'a' },
            { stem: 'You do not know the name of the hiring manager. How do you open?', options: ['Dear Friend,', 'Hello guy,', 'Dear Sir or Madam,'], ans: 'c' },
            { stem: 'Which request is the most polite in a formal email to a client?', options: ['Send the file now.', 'Could you please send the file?', 'Give me the file!'], ans: 'b' },
            { stem: 'You are emailing a close colleague about lunch. Which closing is natural?', options: ['See you at 12.30!', 'Yours faithfully,', 'Respectfully yours,'], ans: 'a' },
            { stem: 'You started an email with "Dear Sir or Madam,". What is the traditional formal closing?', options: ['Love,', 'Yours faithfully,', 'Take care,'], ans: 'b' }
          ]
        }
      ]
    }
  ]
};
