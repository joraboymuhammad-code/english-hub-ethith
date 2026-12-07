// Oxford Navigate Pre-Intermediate (B1) — Unit Test 12A: Work (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1_pre',
  mode: 'unit_test',
  unit: 12,
  title: 'Work',
  lessons: [
    {
      code: 'UT12',
      title: 'Unit Test 12: Work',
      desc: 'Official Oxford Navigate Pre-Intermediate (B1) Unit Test 12A covering jobs vocabulary, present perfect simple with for/since, infinitives with to / not to, office work vocabulary, contrast linkers, job interview dialogue, word formation, and Homeworking reading.',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '1. Jobs vocabulary',
          title: '1. Complete the mini-dialogues with suitable words. The first letters have been given.',
          hint: 'Type the complete job or workplace word using the given first letter.',
          items: [
            {
              head: "1 — B: Definitely! She'd be fantastic at the job.",
              blanks: [
                { speaker: 'A', before: 'I think Zara would be a great', after: '– she loves taking care of people. (n...)', ans: 'nurse' }
              ]
            },
            {
              head: "2 — A: What does your partner do?  |  A: I could never do that – I'm no good with numbers.",
              blanks: [
                { speaker: 'B', before: "He's an", after: '. (a...)', ans: 'accountant' }
              ]
            },
            {
              head: '3 — A: Where were BMW cars first produced?',
              blanks: [
                { speaker: 'B', before: 'In a', after: 'in Bavaria in Germany. (f...)', ans: 'factory' }
              ]
            },
            {
              head: '4 — A: Have you noticed that Stefan loves watching all those TV dramas set in court?',
              blanks: [
                { speaker: 'B', before: "Yes, I think it's because he wants to study law and be a", after: 'one day. (j...)', ans: 'judge' }
              ]
            },
            {
              head: '5 — A: How did you end up doing this job?  |  A: Have you always enjoyed designing things?  |  B: Yes, I have.',
              blanks: [
                { speaker: 'B', before: 'Well, I studied', after: 'at university and then joined the company. (e...)', ans: 'engineering' }
              ]
            }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '2. Present perfect',
          title: '2. Combine the pairs of sentences using the present perfect simple and for or since.',
          hint: 'Write one complete sentence for each pair using the present perfect simple and for or since.',
          items: [
            { prompt: 'EXAMPLE: My partner is a teacher. He started teaching in 2004.', before: '', example: 'My partner has been a teacher since 2004.', after: '' },
            { prompt: "I'm a professor at City University. I started working there six years ago.", full: true, ans: ["I've been a professor at City University for six years.", 'I have been a professor at City University for six years.'] },
            { prompt: 'Ria wants to work in New York. She decided this when she left college.', full: true, ans: ["Ria's wanted to work in New York since she left college.", 'Ria has wanted to work in New York since she left college.'] },
            { prompt: "Piotr had an accident at work. He doesn't have a job now.", full: true, ans: ["Piotr hasn't had a job since his accident at work.", 'Piotr has not had a job since his accident at work.', "Piotr hasn't had a job since he had an accident at work.", 'Piotr has not had a job since he had an accident at work.'] },
            { prompt: 'Tomas has a new boss. His boss began work a week ago.', full: true, ans: ['Tomas has had a new boss for a week.', "Tomas's had a new boss for a week."] },
            { prompt: 'Eleni lives in Greece now. She moved there when she was a teenager.', full: true, ans: ["Eleni's lived in Greece since she was a teenager.", 'Eleni has lived in Greece since she was a teenager.'] }
          ]
        },
        {
          type: 'match_lines',
          category: 'Grammar',
          shortTitle: '3a. Infinitive match',
          title: "3a. Match 1–5 with a–g to make complete sentences. There are two endings that you don't need.",
          hint: 'First match each sentence start (1–5) to the right ending (a–g). In 3b you will add to or not to.',
          left: [
            { n: 1, text: "If you have an interview, it's important ..." },
            { n: 2, text: 'Yesterday my bosses warned me ...' },
            { n: 3, text: "Zara doesn't have time ..." },
            { n: 4, text: 'It was a useful experience for me ...' },
            { n: 5, text: 'All members of staff are given a mobile phone ...' }
          ],
          right: [
            { l: 'a', text: 'look at the person who asked you.' },
            { l: 'b', text: 'hear how I plan to do it.' },
            { l: 'c', text: 'see how others do my job.' },
            { l: 'd', text: 'be late for the meeting.' },
            { l: 'e', text: 'arrive on time for it.' },
            { l: 'f', text: 'make keeping in touch easier.' },
            { l: 'g', text: 'give me any help with my project.' }
          ],
          key: { 1: 'e', 2: 'd', 3: 'g', 4: 'c', 5: 'f' }
        },
        {
          type: 'quick_choice',
          category: 'Grammar',
          shortTitle: '3b. to / not to',
          title: '3b. Add to or not to in the correct place in each matched sentence from exercise 3a.',
          hint: 'Choose to or not to for each sentence.',
          options: ['to', 'not to'],
          items: [
            { before: "If you have an interview, it's important", after: 'arrive on time for it.', ans: 'to' },
            { before: 'Yesterday my bosses warned me', after: 'be late for the meeting.', ans: 'not to' },
            { before: "Zara doesn't have time", after: 'give me any help with my project.', ans: 'to' },
            { before: 'It was a useful experience for me', after: 'see how others do my job.', ans: 'to' },
            { before: 'All members of staff are given a mobile phone', after: 'make keeping in touch easier.', ans: 'to' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Manager description',
          title: "4. Complete the manager's description of his job with the correct words in the box. There are three words that you don't need.",
          hint: 'Drag or tap the right work-related word into each gap.',
          bank: ['enquiry', 'team', 'emails', 'paperwork', 'clients', 'meeting', 'business', 'presentation'],
          items: [
            { before: "I'm a manager in a large publishing company in Singapore and I've worked there for ten years. Sometimes my work is really exciting, like when I go out of the office to visit", after: "or go to our offices in other countries. But unfortunately that doesn't happen very often.", ans: 'clients' },
            { before: 'On a typical day, the first thing I do when I come into the office is read my', after: '. There are usually lots of those, so that can take a while.', ans: 'emails' },
            { before: 'There are twelve people on my', after: 'and I enjoy working with all of them.', ans: 'team' },
            { before: 'Most days we get together and spend at least two hours planning future projects, and one of us often does a', after: 'then.', ans: 'presentation' },
            { before: "There's quite a bit of", after: "to do, too, like checking the documents and preparing contracts, but I don't really mind doing that sort of thing.", ans: 'paperwork' }
          ]
        },
        {
          type: 'match_lines',
          category: 'Vocabulary',
          shortTitle: '5. Phrases matching',
          title: "5. Match 1–5 to a–f to make complete sentences. There is one ending that you don't need.",
          hint: 'Connect each beginning (1–5) to the matching ending (a–f).',
          left: [
            { n: 1, text: "I couldn't live in my sister's house" },
            { n: 2, text: "I'd love to stop and chat," },
            { n: 3, text: 'I understood exactly what I had to do' },
            { n: 4, text: 'I broke up with my partner' },
            { n: 5, text: "I couldn't finish my report on time," }
          ],
          right: [
            { l: 'a', text: "but I'm in a hurry to get to the shops before they close." },
            { l: 'b', text: 'so I was in trouble with my manager.' },
            { l: 'c', text: 'because she explained it to me in detail.' },
            { l: 'd', text: "but I'm in charge of it now." },
            { l: 'e', text: "because it's always in such a mess." },
            { l: 'f', text: 'because we had nothing in common any more.' }
          ],
          key: { 1: 'e', 2: 'a', 3: 'c', 4: 'f', 5: 'b' }
        },
        {
          type: 'circle_opt',
          category: 'Grammar',
          shortTitle: '6. Contrast linkers',
          title: '6. Choose the correct answer from the words in italics.',
          hint: 'Circle the correct linking word or phrase in each sentence.',
          items: [
            { before: "Ria hasn't done much work this year.", options: ['Instead', 'However'], after: ', she got a huge pay rise.', ans: 'However' },
            { before: '', options: ['Despite', 'Even though'], after: 'I was on holiday, I answered all my work emails.', ans: 'Even though' },
            { before: 'Josef was late for work this morning,', options: ['but', 'despite'], after: 'he still went home early.', ans: 'but' },
            { before: "The company didn't employ any extra staff.", options: ['Instead', 'Even though'], after: ', they asked everyone to work more.', ans: 'Instead' },
            { before: '', options: ['However', 'Although'], after: 'the company made a lot of money last year, the director lost his job.', ans: 'Although' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '7. Google linkers',
          title: '7. Complete the text with suitable linking words. Use a different word or phrase in each space.',
          hint: 'Use contrast linkers such as but, However, Despite / In spite of, Although / Even though, Instead.',
          items: [
            { before: 'Google is one of the most popular search engines in the world and is used by millions of people to help them find the information they need. It was started in the 1990s by two students, Larry Page and Sergey Brin, at Stanford University in the US. They examined how other search engines did their job,', after: 'they were not happy with what they saw.', ans: ['but', 'and'] },
            { before: "So, they invented something better and called their new search engine 'BackRub'.", after: ", they eventually changed this name to 'Google'.", ans: 'However' },
            { before: '', after: "being Page's and Brin's idea, the Google website came under Stanford University's website at that time.", ans: ['Despite', 'In spite of'] },
            { before: '', after: 'the search engine was a huge success, Page and Brin decided to sell it in the late 1990s because they wanted to do other things.', ans: ['Although', 'Even though'] },
            { before: "They don't own the company now.", after: ', they work for it, and have promised to be there for many more years.', ans: ['Instead', 'However'] }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Functional Language',
          shortTitle: '8. Job interview',
          title: '8. Read the extract from a conversation during a job interview. Choose the correct answer from the words in italics.',
          hint: 'Choose the right interview expression for each of Lena\'s answers.',
          items: [
            { before: "Interviewer: Thanks for that information. Now I'd like to ask you about your educational background. Could you tell me a bit more about your qualifications?  |  Lena: Yes, of course. Well,", options: ["I'm currently working as", "I've got a university degree in"], after: 'international business. I completed that in 2010.', ans: "I've got a university degree in" },
            { before: "Interviewer: And you got some experience working abroad as part of that, didn't you?  |  Lena: Exactly. I spent six months working with the business development team of a large electrical company.", options: ["I've also worked as", "I'm good at"], after: 'a customer service assistant, and that allowed me to really improve my people skills. I often had to deal with angry customers!', ans: "I've also worked as" },
            { before: "Interviewer: I'm sure you did. And tell me about what you're doing these days.  |  Lena:", options: ["I'd really like to get into", "I'm currently working as a"], after: "manager in the business development group of an American IT company. They're trying to open more branches in East Asia, and that's where I come in with my background in international business.", ans: "I'm currently working as a" },
            { before: 'Interviewer: I see. What would you like to do next in your career?  |  Lena: Actually,', options: ["I'm good at", "I'd really like to get into"], after: "sales. People always tell me I'm good at talking, so that would be very useful when it comes to selling!", ans: "I'd really like to get into" },
            { before: "Interviewer: Good. Moving on now to your personal qualities ... Could you name one thing that's difficult for you to do?  |  Lena: Well, to be honest, sometimes", options: ['I find it hard to', 'I can'], after: "know when to finish working on something. I think it's because I love my work so much and I always want everything to be perfect!  |  Interviewer: Not a bad thing!", ans: 'I find it hard to' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '9. Word formation',
          title: '9. Complete the blog "Looking for a job" with the correct form of the words in CAPITALS.',
          hint: 'Change each word in CAPITALS into the right noun form (pay attention to singular/plural).',
          items: [
            { before: "In the modern world, everyone needs money to stay alive. However, people need a job to earn money and the fact is it's not always easy to find", after: '. (EMPLOY)', ans: 'employment' },
            { before: "When you're looking for a job, first of all think about what you've studied. If you haven't studied physics or chemistry, for example, it's unlikely that you'll get a job as a", after: '. (SCIENCE)', ans: 'scientist' },
            { before: "You might be very interested, but you obviously won't have enough", after: 'of the subjects. (KNOW)', ans: 'knowledge' },
            { before: "Also, think about what you are good at and what you've done well so far – be ready to talk about your", after: "when you're at an interview. (ACHIEVE)", ans: 'achievements' },
            { before: "Of course, interviewers know that nobody's perfect, so they may also ask you about your", after: '. (WEAK) Preparation is definitely the most important thing when it comes to interviews!', ans: 'weaknesses' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '10. Homeworking',
          title: '10. Read the article about working from home. Complete the notes with a word from the text. Write one word or number in each space.',
          hint: 'Use ONE word or number from the article for each gap (1–5).',
          passageTitle: 'Homeworking',
          passage: [
            "Whether you call it homeworking or working from home, it's becoming much more common in many countries. Software businesses and law firms are all allowing their staff to do it more and more, at least part-time. However, we're still a long way from the dreams of years ago, when it was imagined that offices would only have people in them who had to be there to use the equipment or do the cleaning.",
            "Homeworkers reduce the need for large offices, and they are often more hardworking. American studies show that workers produce almost 40% more when they are at home than when they work in the office. According to manager James Horgan, this is partly because the stressful journey to work is removed from their day. 'What we found was that most of the time saved went back into work,' Horgan explained. 'These workers enjoyed their new situation and gave importance to it, and to protect it, they worked more.' Companies offering homeworking as an option also find it easier to attract staff and keep them.",
            'Homeworking has advantages for society, too, because it encourages more variety. It introduces the world of work, sometimes for the first time, not just to carers – those who look after elderly or ill family members – but also to disabled people or those living in areas that are far away from towns and cities. As people may have more free time due to homeworking, they often become more involved in community activities.'
          ],
          items: [
            { q: "It's typical for lawyers and employees of (1) ___ companies.", input: true, ans: 'software' },
            { q: 'Homeworkers can do as much as (2) ___ more work at home.', input: true, ans: ['40%', '40 percent', '40 per cent'] },
            { q: 'One reason for this: they no longer have a difficult (3) ___ to work.', input: true, ans: 'journey' },
            { q: "It's not difficult for companies offering homeworking to find (4) ___.", input: true, ans: 'staff' },
            { q: 'It also allows carers and people who are (5) ___ to work if they want to.', input: true, ans: 'disabled' }
          ]
        }
      ]
    }
  ]
};
