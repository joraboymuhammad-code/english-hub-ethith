window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'book',
  unit: 11,
  title: 'Consequences',
  subtitle: "Crime, unreal past conditional (third conditional), behaviour on social media, should/shouldn't have, words with multiple meanings, making decisions and apologizing",
  lessons: [
    // ==================== 11.1 ====================
    {
      code: '11.1',
      title: 'Outlaws',
      pages: '74-75',
      desc: 'Vocabulary (crime) & Grammar (unreal past conditional)',
      ican: [
        'talk about crime.',
        'talk about an unreal past.'
      ],
      exercises: [
        {
          type: 'cross_out',
          shortTitle: 'Ortiqcha so‘z (1)',
          category: 'Vocabulary · crime',
          title: "1. Cross out the word that doesn't belong in each category.",
          hint: 'Har bir guruhda ma‘no jihatidan mos kelmaydigan ortiqcha so‘zni bosing va chizib tashlang.',
          items: [
            { before: 'TYPES OF CRIME:', words: ['burglary', 'burglar', 'robbery'], wrongIdx: 1, example: true },
            { before: 'TYPES OF CRIMINAL:', words: ['thief', 'outlaw', 'victim'], wrongIdx: 2 },
            { before: 'WHAT THE POLICE DO:', words: ['arrest', 'escape', 'capture'], wrongIdx: 1 },
            { before: 'WHAT CRIMINALS DO:', words: ['suspect', 'steal', 'rob'], wrongIdx: 0 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Gazeta sarlavhalari (2)',
          category: 'Vocabulary · crime',
          title: '2. Complete the newspaper headlines with the correct form of the words provided.',
          hint: 'Qavsdagi bosh harfli so‘zlarni gazeta sarlavhalariga mos to‘g‘ri shaklda (ot, fe‘l yoki sifatdosh) yozing.',
          items: [
            { before: 'Criminal gang sentenced to ten years for', example: 'burglary', after: '(BURGLE)' },
            { before: 'Millions of dollars in', ans: 'stolen', after: "goods taken from millionaire's home (STEAL)" },
            { before: 'Thief', ans: 'captured', after: 'by police after four-hour car chase (CAPTURE)' },
            { before: 'Two dangerous bank', ans: 'robbers', after: 'arrested (ROB)' },
            { before: 'Princess reports', ans: 'theft', after: 'of valuable golden necklace (THIEF)' },
            { before: 'Teenager arrested for', ans: 'stealing', after: "teacher's rare books (STEAL)" }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Jinoyat voqealari (4)',
          category: 'Vocabulary · crime',
          title: '4. Complete the crime stories with words from the box. There are three words you do not need.',
          hint: 'Qutidagi jinoyatga oid so‘zlardan moslarini tanlab, ikki qisqa hikoyadagi bo‘sh o‘rinlarga joylashtiring (3 ta ortiqcha so‘z bor).',
          figureImg: 'assets/p74_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 74-bet · Crime stories',
          bank: [
            { text: 'steal', example: true },
            'arrested',
            'burglar',
            'burglary',
            'escaped',
            'rob',
            'sentenced',
            'stolen',
            'suspected',
            'theft'
          ],
          items: [
            { before: 'In Kentucky, USA: In March 2014, James Stewart had to go to court and was worried about being late. So he decided to', example: 'steal', after: 'a car and drive there!' },
            { before: 'When he arrived, he was', ans: 'arrested', after: 'by the police outside the courthouse,' },
            { before: 'and later', ans: 'sentenced', after: 'to six months in prison' },
            { before: 'for car', ans: 'theft', after: '.' },
            { before: 'In Berlin, Germany: In April 2013, a thirty-year-old man called the emergency services after he fell off the roof of a historic city centre building and broke his leg. The police arrived to help but quickly began to ask questions. The man was', ans: 'suspected', after: 'of being' },
            { before: 'a', ans: 'burglar', after: 'because he was carrying a bag of' },
            { before: '', ans: 'stolen', after: 'goods from the building.' }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Bonni va Klayd (5)',
          category: 'Grammar · unreal past conditional',
          title: '5. Outlaws Bonnie Parker and Clyde Barrow are famous for living a life of crime in 1930s America. Complete the sentences with the phrases in the box. Use each phrase once.',
          hint: 'Uchinchi tur shart gap (Third Conditional) qoidasiga ko‘ra qutidagi iboralarni bo‘sh o‘rinlarga joylashtiring.',
          bank: [
            { text: "hadn't been", example: true },
            'had made',
            "hadn't left",
            "hadn't shot",
            "hadn't spent",
            'have become',
            'might never',
            'not have died',
            'would probably have',
            "wouldn't have"
          ],
          items: [
            { before: 'If Bonnie and Clyde', example: "hadn't been", after: 'so poor, ...' },
            { before: '... they probably', ans: "wouldn't have", after: 'become bank robbers.' },
            { before: 'If Clyde', ans: "hadn't spent", after: 'time in prison when he was a teenager, ...' },
            { before: '... he', ans: 'would probably have', after: 'got a job and become an ordinary citizen.' },
            { before: 'Bonnie', ans: 'might never', after: 'have met Clyde Barrow ...' },
            { before: '... if her first husband', ans: "hadn't left", after: 'her in 1929.' },
            { before: 'If they', ans: "hadn't shot", after: 'and killed a policeman in 1932, ...' },
            { before: "... they wouldn't", ans: 'have become', after: "America's most wanted outlaws." },
            { before: 'On 23 May 1934, six policemen shot Bonnie and Clyde in their car. They might', ans: 'not have died', after: '...' },
            { before: '... if they', ans: 'had made', after: 'different choices in their lives.' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Public Enemy Number 1 (7)',
          category: 'Grammar · unreal past conditional',
          title: "7. Complete the text 'Public Enemy Number 1' with the words in brackets in the correct form.",
          hint: 'Qavsdagi so‘zlardan foydalanib, uchinchi tur shart gap (if + Past Perfect, would/might + have + V3) shakllarini yozing.',
          figureImg: 'assets/p75_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 75-bet · Public Enemy Number 1 (John Dillinger)',
          items: [
            { before: "The early 1930s were called the 'public enemy era' in the United States because there were so many robbers, murderers and outlaws on the roads. There", example: "probably wouldn't have been", after: '(probably/not be) so many outlaws' },
            { before: 'if the times', ans: ["hadn't been", 'had not been'], after: '(not be) so hard, but this was the period of the Great Depression when millions of Americans were poor and unemployed.' },
            { before: 'If twenty-one-year-old John Dillinger', ans: 'had found', after: '(find) a job,' },
            { before: 'he', ans: ["probably wouldn't have committed", 'would probably not have committed', 'probably would not have committed'], after: '(probably/not commit) his first crime, the theft of $50 from a grocery store.' },
            { before: 'Dillinger was sentenced to ten years in prison. If his father', ans: ["hadn't told", 'had not told'], after: '(not tell) young John to admit to the crime,' },
            { before: 'he', ans: ["probably wouldn't have gone", 'would probably not have gone', 'probably would not have gone'], after: '(probably/not go) to prison at all. By the time Dillinger came out of prison in 1933, he had decided to follow a life of crime.' },
            { before: 'He formed the Dillinger Gang with people he had met in prison. If he', ans: ["hadn't spent", 'had not spent'], after: '(not spend) so long in prison,' },
            { before: 'he', ans: ["probably wouldn't have known", 'would probably not have known', 'probably would not have known'], after: '(probably/not know) so many other criminals! They carried out lots of violent bank robberies and killed a policeman in Florida.' },
            { before: 'John Dillinger was Public Enemy Number 1. That made him a target for the FBI. If FBI agents', ans: ["hadn't started", 'had not started'], after: '(not start) following his gang,' },
            { before: 'John Dillinger', ans: 'might have escaped', after: '(might/escape). However, he was recognized by FBI agents as he left a theatre in Chicago, and they shot and killed him.' }
          ]
        }
      ]
    },

    // ==================== 11.2 ====================
    {
      code: '11.2',
      title: "I should never have clicked 'send'!",
      pages: '76-77',
      desc: "Vocabulary (behaviour on social media) & Grammar (should/shouldn't have)",
      ican: [
        'criticize past actions.',
        "talk about people's behaviour on social networking sites."
      ],
      exercises: [
        {
          type: 'circle_opt',
          shortTitle: 'Tonining blogi (1)',
          category: 'Vocabulary · behaviour on social media',
          title: '1. Choose the correct verbs to complete the blog entries.',
          hint: 'Blog izohlarida mazmunga mos keladigan to‘g‘ri fe‘lni doiraga olib tanlang.',
          items: [
            { before: "Tony's blog: Everybody", options: ['regrets', 'upsets'], after: "sending at least one email. Have you ever thought, 'Oh, why did I send that?!' Write and tell me your experience.", ans: 'regrets', example: true },
            { before: 'Patricia: Once, I accidentally', options: ['insulted', 'regretted'], after: "my boss when I wrote an email to him. His name's Jose, and I wrote Dear Joke by mistake.", ans: 'insulted' },
            { before: "Lance: I don't usually", options: ['feel', 'show'], after: "passionate enough to send angry emails, but once, about ten years ago, I wrote a rude email to an annoying colleague. I really wish I hadn't. Now, he's the managing director.", ans: 'feel' },
            { before: "Sylvie: Once, I sent a list of complaints to my manager. She didn't speak to me for weeks. I know now you should never write what you wouldn't", options: ['say', 'tell'], after: "to someone's face.", ans: 'say' },
            { before: "Artur: I didn't get any emails yesterday, and it was my birthday. That really", options: ['upset', 'criticized'], after: 'me.', ans: 'upset' }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Yubormasam bo‘lardi (2)',
          category: 'Vocabulary · behaviour on social media',
          title: "2. Unscramble the words in brackets to complete the story 'The email I wish I'd never sent'.",
          hint: 'Qavsdagi aralash harflarni tartiblab, ijtimoiy tarmoqdagi xulq-atvorga oid so‘zlarni yozing.',
          items: [
            { before: 'After my girlfriend left me, I was so angry that I wrote an email that was really', example: 'rude', after: '(edur).' },
            { before: 'I insulted her in every way I could think of. I criticized her intelligence, and I criticized her appearance, which was really, really', ans: 'nasty', after: '(satyn).' },
            { before: 'I am naturally a very', ans: 'passionate', after: '(openatsisa) person, who gets angry easily.' },
            { before: 'And I suppose I can say', ans: 'unpleasant', after: "(lapsetnnua) things when I'm upset or angry. But that's no excuse." },
            { before: 'Now, of course, I deeply', ans: 'regret', after: '(geertr) what I did,' },
            { before: 'because she was so', ans: 'upset', after: '(tuspe)' },
            { before: 'that she has never replied to any of my emails, texts or', ans: 'tweets', after: '(ewetst) since.' },
            { before: 'If I had just thought about it, I would never have sent that email, and that would have made a real', ans: 'difference', after: "(efredicfne) to my life because, although Sally didn't want to be my girlfriend, there was no reason why we couldn't have been friends." }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Sirlarni oflayn saqlang (4)',
          category: 'Vocabulary · behaviour on social media',
          title: "4. Complete the online article 'Keep your secrets offline' with the words in the box.",
          hint: 'Qutidagi so‘zlarni onlayn maqoladagi bo‘sh o‘rinlarga (1-10) joylashtiring.',
          bank: [
            { text: 'made', example: true },
            'careless',
            'feel',
            'nasty',
            'replaced',
            'say',
            'speak',
            'stand',
            'upset',
            'victim'
          ],
          items: [
            { before: 'Social networking has', example: 'made', after: 'a real difference to how and when we talk about ourselves.' },
            { before: 'To some extent, it has', ans: 'replaced', after: 'face-to-face interaction.' },
            { before: 'Nowadays, it seems, we are free to express views about people that we would never', ans: 'say', after: 'to their face, and we are free to talk about ourselves in ways that, in the past, we would never have done.' },
            { before: 'We are free to', ans: 'speak', after: 'up about issues' },
            { before: 'we', ans: 'feel', after: 'passionate about, which is a good thing, but we are also free to talk about our personal secrets, or those of our friends.' },
            { before: "Now that social networking is so commonplace, we forget that we're not just talking to friends when we use it. We are often", ans: 'careless', after: 'about what we say, and this can get us into trouble.' },
            { before: '1. Never say that you hate your job. This will', ans: 'upset', after: "your boss if he or she reads it, and that'll be the end of the job!" },
            { before: "2. It's OK to", ans: 'stand', after: 'up for what you believe in,' },
            { before: "but don't get into an argument and start saying really horrible,", ans: 'nasty', after: "things about people. Don't get personal." },
            { before: "3. Don't post pictures of friends without their permission. If other people start commenting on their appearance they may become a", ans: 'victim', after: 'of cyberbullying.' }
          ]
        },
        {
          type: 'word_order',
          shortTitle: 'Tanqid gaplari (5a)',
          category: "Grammar · should/shouldn't have",
          title: '5a. Put the words in order to make sentences that express criticisms.',
          hint: 'So‘zlarni to‘g‘ri tartibga qo‘yib, should / shouldn‘t have ishtirokidagi tanqid gaplarini tuzing.',
          items: [
            { words: ['spoken', 'should', 'She', 'have', 'up'], example: 'She should have spoken up.' },
            { words: ["shouldn't", 'other', 'celebrities', 'criticized', 'They', 'have'], ans: "They shouldn't have criticized other celebrities." },
            { words: ['he', 'been', 'have', 'so', 'Should', 'critical'], ans: 'Should he have been so critical?' },
            { words: ['tweet', 'He', 'sent', 'have', 'that', "shouldn't", 'nasty'], ans: "He shouldn't have sent that nasty tweet." },
            { words: ['You', 'been', 'should', 'more', 'have', 'careful'], ans: 'You should have been more careful.' },
            { words: ['you', 'studying', "Shouldn't", 'be', 'your', 'for', 'exams'], ans: "Shouldn't you be studying for your exams?" }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Vaziyatlarni tanqid qilish (6)',
          category: "Grammar · should/shouldn't have",
          title: "6. Read the situations. Then write criticisms using should or shouldn't have.",
          hint: 'Har bir vaziyatga qarab, should have + V3 yoki shouldn‘t have + V3 shaklida tanqid yozing.',
          items: [
            { prompt: "Aris posted a video on the Web without his friend's permission.", before: 'He', ans: ["shouldn't have posted", 'should not have posted'], after: 'the video!', width: 210 },
            { prompt: 'Penny sent a critical text message to her boss.', before: 'She', ans: ["shouldn't have sent", 'should not have sent'], after: 'the text!', width: 210 },
            { prompt: "Anja didn't speak to her parents about the rude email she'd received.", before: 'She', ans: 'should have spoken', after: 'to her parents!', width: 200 },
            { prompt: "Laurence didn't join Twitter until last month.", before: 'He', ans: 'should have joined', after: 'Twitter sooner.', width: 200 },
            { prompt: "Kerry hasn't written in her blog yet.", before: 'She', ans: 'should have written', after: 'in her blog already.', width: 200 },
            { prompt: 'Alain spent eight hours on the internet last night.', before: 'He', ans: ["shouldn't have spent", 'should not have spent'], after: 'so long on the internet.', width: 210 },
            { prompt: "Samir didn't reply to any of my emails.", before: 'He', ans: 'should have replied', after: 'to my emails.', width: 200 },
            { prompt: 'Annie posted a photo of Sarah without her permission.', before: 'Annie', ans: ["shouldn't have posted", 'should not have posted'], after: 'the photo of Sarah.', width: 210 }
          ]
        },
        {
          type: 'fill_blank',
          shortTitle: 'Mashhurlar va Twitter (7)',
          category: "Grammar · should/shouldn't have",
          title: "7. Complete the text 'Should the famous tweet?' with should or shouldn't and the correct form of the verbs in brackets.",
          hint: 'Qavsdagi fe‘llarni should have / shouldn‘t have + V3 shaklida yozing (9-gapda so‘roq shaklini tuzing).',
          figureImg: 'assets/p77_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 77-bet · Should the famous tweet?',
          items: [
            { before: "'I don't understand why any famous person would ever be on Twitter.' — George Clooney. Should Hollywood star George Clooney", example: 'have expressed', after: '(express) that view back in 2013?' },
            { before: 'There are, no doubt, some Twitter executives who strongly believe he', ans: ["shouldn't have said", 'should not have said'], after: '(not say) it,' },
            { before: "but I'm sure most of us would agree that there are plenty of public figures who really", ans: 'should have listened', after: '(listen) to him.' },
            { before: 'One famous actor, for example, used rude, nasty language to criticize a journalist he hated on Twitter. He really', ans: ["shouldn't have threatened", 'should not have threatened'], after: '(not threaten) the journalist in that way. It went viral and hurt his career.' },
            { before: 'And a well-known American politician got into trouble for losing his temper on Twitter. He', ans: 'should have thought', after: '(think) twice before sending unpleasant tweets.' },
            { before: 'Footballers have got into trouble, too. One England international footballer was sold by his club after he used Twitter to criticize them. He', ans: ["shouldn't have done", 'should not have done'], after: '(not do) that.' },
            { before: 'And another player', ans: ["shouldn't have posted", 'should not have posted'], after: '(not post) a funny picture of a referee he disliked online either. He was fined by the English Football Association.' },
            { before: 'The problem for celebrities is that they are also criticized for not being on Twitter. Actor Hugh Laurie, the star of the American TV series House,', ans: 'should have realized', after: "(realize) that he would regret saying he'd never use Twitter." },
            { before: 'Two years later, he felt he had to join because his fans wanted to hear from him.', ans: 'Should he have joined', after: '(he/join) the endless chatter on Twitter? Only time will tell.' }
          ]
        }
      ]
    },

    // ==================== 11.3 ====================
    {
      code: '11.3',
      title: 'Vocabulary development',
      pages: '78',
      desc: 'Vocabulary development (words with multiple meanings) & Vocabulary review',
      ican: [
        'understand words with multiple meanings.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Ko‘p ma‘noli so‘zlar (1)',
          category: 'Vocabulary · words with multiple meanings',
          title: '1. Complete the sentences with five words from the box in the correct form. Use each word twice.',
          hint: 'Har bir gap juftligida qutidagi bir xil so‘zning ikki xil ma‘nodagi to‘g‘ri grammatik shaklini yozing.',
          tip: 'So‘zlar qutisi: bank · change · fine · jam · key · light · match · rock · shower · square · wave (namuna)',
          figureImg: 'assets/p78_1.jpg',
          figureCaption: 'Oxford Navigate B1+ · 78-bet · Words with multiple meanings',
          items: [
            {
              head: '1. wave (namuna)',
              blanks: [
                { before: 'As we sailed away on the great ship, we', example: 'waved', after: 'goodbye to the crowds on the shore.' },
                { before: 'All that lay between us and America were the strong winds and the high, powerful', ans: 'waves', after: 'of the Atlantic Ocean.', width: 110 }
              ]
            },
            {
              head: '2. Ikki xil ma‘noli bir so‘z',
              blanks: [
                { before: 'It was a', ans: 'fine', after: 'sunny day, so we stopped the car by the beach and went for a swim.', width: 100 },
                { before: 'When we got back, there was a parking ticket on my windscreen. I had to pay a £100', ans: 'fine', after: '.', width: 100 }
              ]
            },
            {
              head: '3. Ikki xil ma‘noli bir so‘z',
              blanks: [
                { before: 'I climbed into the attic and lit a', ans: 'match', after: 'to see where I was going.', width: 105 },
                { before: 'I found dozens of old programmes from football', ans: 'matches', after: 'that my great-grandfather had been to in 1937.', width: 115 }
              ]
            },
            {
              head: '4. Ikki xil ma‘noli bir so‘z',
              blanks: [
                { before: "Although we'd", ans: 'changed', after: "some money at the airport, when we arrived we realized we didn't have any coins for the trolley.", width: 115 },
                { before: 'We had to buy a newspaper so we could get some', ans: 'change', after: '.', width: 110 }
              ]
            },
            {
              head: '5. Ikki xil ma‘noli bir so‘z',
              blanks: [
                { before: 'I was caught in several heavy', ans: 'showers', after: 'on my way home.', width: 115 },
                { before: 'I was so wet and dirty by the time I got in that Mum told me to go upstairs and have a', ans: 'shower', after: 'straightaway!', width: 110 }
              ]
            }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Juft iboralar (2)',
          category: 'Vocabulary · words with multiple meanings',
          title: '2. Complete the pairs of phrases with words from the box. Use the same word in each pair.',
          hint: 'Har ikkala birikmaga ham mos tushadigan bitta ko‘p ma‘noli so‘zni qutidan tanlang.',
          bank: [
            { text: 'jam', example: true },
            'bank',
            'key',
            'light',
            'rock',
            'square'
          ],
          items: [
            { before: 'a) a traffic ...  /  b) tea, toast and ...  ->', example: 'jam', after: '' },
            { before: 'a) a city ...  /  b) a ... shape  ->', ans: 'square', after: '' },
            { before: 'a) sun...  /  b) an electric ...  ->', ans: 'light', after: '' },
            { before: 'a) heavy ... music  /  b) an enormous ...  ->', ans: 'rock', after: '' },
            { before: 'a) a river ...  /  b) a savings ...  ->', ans: 'bank', after: '' },
            { before: 'a) an answer ...  /  b) a door ...  ->', ans: 'key', after: '' }
          ]
        },
        {
          type: 'match_lines',
          shortTitle: 'Jinoyat lug‘ati (3)',
          category: 'Vocabulary review · crime',
          title: '3. Match the two halves of the sentences.',
          hint: 'Jinoyat va politsiyaga oid gaplarning boshi (1-6) va davomini (a-f) birlashtiring.',
          left: [
            { n: 1, text: 'Firth was sentenced', example: true },
            { n: 2, text: 'James is suspected' },
            { n: 3, text: 'Thomas was arrested' },
            { n: 4, text: 'Richards has escaped' },
            { n: 5, text: 'Andrews has stolen' },
            { n: 6, text: 'The police hope to catch' }
          ],
          right: [
            { l: 'a', text: 'of more than twenty robberies.' },
            { l: 'b', text: 'over a thousand dollars in cash.' },
            { l: 'c', text: 'the violent robber.' },
            { l: 'd', text: 'to life in prison.', example: true },
            { l: 'e', text: 'by a policeman who chased and caught him.' },
            { l: 'f', text: 'from prison again.' }
          ],
          key: { 1: 'd', 2: 'a', 3: 'e', 4: 'f', 5: 'b', 6: 'c' }
        },
        {
          type: 'word_classify',
          shortTitle: 'So‘z turkumlari (4)',
          category: 'Vocabulary review · crime',
          title: '4. Add the words in the box to the correct categories.',
          hint: 'Jinoyatga oid so‘zlarni to‘g‘ri guruhga (Crimes, Criminals, Verbs) ajratib joylashtiring.',
          buckets: [
            'CRIMES (burglary)',
            'CRIMINALS (robber, thief)',
            'VERBS (rob)'
          ],
          words: [
            { word: 'robbery', bucket: 0, example: true },
            { word: 'theft', bucket: 0 },
            { word: 'burglar', bucket: 1 },
            { word: 'steal', bucket: 2 }
          ]
        },
        {
          type: 'drag_fill',
          shortTitle: 'Onlayn maslahatlar (5)',
          category: 'Vocabulary review · social media',
          title: '5. Complete the advice with words from the box.',
          hint: 'Ijtimoiy tarmoqlardan to‘g‘ri foydalanish bo‘yicha maslahatlarni qutidagi so‘zlar bilan to‘ldiring.',
          bank: [
            { text: 'regret', example: true },
            'criticize',
            'cyber',
            'face',
            'feel',
            'issues',
            'make',
            'replace',
            'rude',
            'Speak',
            'stand',
            'upset'
          ],
          items: [
            { before: "1. Don't send texts you will later", example: 'regret', after: 'sending. Think first.' },
            { before: "2a. Don't", ans: 'criticize', after: 'the appearance of other people.' },
            { before: "2b. Be polite. Don't be", ans: 'rude', after: 'and nasty.' },
            { before: '2c. If you are unpleasant, you will', ans: 'upset', after: 'people!' },
            { before: '3a.', ans: 'Speak', after: 'up about things ...' },
            { before: '3b. ... you', ans: 'feel', after: 'passionate about.' },
            { before: '4a. Blogging and tweeting about', ans: 'issues', after: 'that are important to you ...' },
            { before: '4b. ... can', ans: 'make', after: 'a difference.' },
            { before: '5. If you are a victim of', ans: 'cyber', after: 'bullying, tell someone.' },
            { before: '6. Always', ans: 'stand', after: 'up for what you believe in.' },
            { before: "7. Never write things about a person on social networking sites that you wouldn't say to his or her", ans: 'face', after: '.' },
            { before: '8. Blogging and tweeting have started to', ans: 'replace', after: "face-to-face interaction, so think about what you want to say when you click 'send'." }
          ]
        }
      ]
    },

    // ==================== 11.4 ====================
    {
      code: '11.4',
      title: 'Speaking and writing',
      pages: '79',
      desc: 'Speaking (decisions) & Writing (apologizing)',
      ican: [
        'come to a decision.',
        'apologize in writing.'
      ],
      exercises: [
        {
          type: 'fill_blank',
          shortTitle: 'Qaror qabul qilish (1b)',
          category: 'Speaking · decisions',
          title: '1b. Complete the phrases with a verb from the box in the correct form.',
          hint: 'Majlis va muhokamalarda qaror qabul qilish iboralarini qutidagi fe‘llarning to‘g‘ri shakli bilan to‘ldiring.',
          tip: 'So‘zlar qutisi: admit · be · convince · move (namuna) · run · settle',
          items: [
            { before: 'Could we', example: 'move', after: 'on?' },
            { before: "I'm", ans: 'convinced', after: 'that we need to be a lot stricter.' },
            { before: 'You must', ans: 'admit', after: 'that the problem would soon be solved if ...' },
            { before: "That's", ans: 'settled', after: ', then.' },
            { before: "We're", ans: 'running', after: 'out of time.' },
            { before: '', ans: 'Are', after: 'there any other suggestions?' }
          ]
        },
        {
          type: 'word_classify',
          shortTitle: 'Ibora vazifalari (1c)',
          category: 'Speaking · decisions',
          title: '1c. Match phrases 1-6 in exercise 1b to categories a-d.',
          hint: '1b-mashqdagi 6 ta iborani maqsadiga ko‘ra 4 ta toifaga (a-d) ajratib joylashtiring.',
          buckets: [
            'a. Controlling the time',
            'b. Making your point stronger',
            'c. Discussing options',
            'd. Arriving at a decision'
          ],
          words: [
            { word: 'Could we move on?', bucket: 0 },
            { word: "We're running out of time.", bucket: 0 },
            { word: "I'm convinced that we need to be a lot stricter.", bucket: 1 },
            { word: 'You must admit that the problem would soon be solved if ...', bucket: 1 },
            { word: 'Are there any other suggestions?', bucket: 2 },
            { word: "That's settled, then.", bucket: 3 }
          ]
        },
        {
          type: 'dialogue',
          shortTitle: '3-suhbat: Majlis (2a)',
          category: 'Speaking · decisions',
          title: '2a. Read Conversation 3. Complete it with phrases from the box.',
          hint: 'Kollej majlisidagi suhbatni qutidagi qaror qabul qilish iboralari bilan to‘ldiring.',
          bank: [
            { text: 'we move on', example: true },
            'must admit that',
            'option would be',
            'settled then'
          ],
          lines: [
            {
              speaker: 'Chairperson',
              side: 'a',
              text: "OK. That's decided. Could {{ex:we move on}}? The next item on the agenda is lunch times. Should they be longer?"
            },
            {
              speaker: 'Student representative',
              side: 'b',
              text: "In our opinion, they should be longer. You {{2}} students work harder when they've had a good long break and plenty to eat."
            },
            {
              speaker: 'Staff representative',
              side: 'a',
              text: "I'm not so sure. A longer lunchtime means a late finish to the day, and students get tired late in the day."
            },
            {
              speaker: 'Chairperson',
              side: 'a',
              text: 'OK. Well, a late finish is just one possibility. Another {{3}} an earlier start.'
            },
            {
              speaker: 'Student representative',
              side: 'b',
              text: "That's a good idea. An earlier start and a longer lunchtime."
            },
            {
              speaker: 'Staff representative',
              side: 'a',
              text: 'I agree.'
            },
            {
              speaker: 'Chairperson',
              side: 'a',
              text: "OK. That's {{4}}. We'll start lectures at the college thirty minutes earlier."
            }
          ],
          key: {
            '2': 'must admit that',
            '3': 'option would be',
            '4': ['settled then', 'settled, then']
          }
        },
        {
          type: 'drag_fill',
          shortTitle: 'Yozma uzr so‘rash (3)',
          category: 'Writing · apologizing',
          title: '3. Complete the sentences with the words in the box. Use each word once only.',
          hint: 'Rasmiy va norasmiy xatlarda uzr so‘rashga oid so‘zlarni qutidan mos o‘rinlarga joylashtiring.',
          bank: [
            { text: 'sorry', example: true },
            'apologies',
            'apologize',
            'forgive',
            'hope',
            'inconvenience',
            'understand'
          ],
          items: [
            { before: "I'm so", example: 'sorry', after: 'for missing your birthday party.' },
            { before: 'We', ans: 'hope', after: 'you understand that the reasons for the delay were out of our hands.' },
            { before: 'Please', ans: 'forgive', after: 'me.' },
            { before: 'Please accept our', ans: 'apologies', after: 'for the late delivery ...' },
            { before: '... and for the', ans: 'inconvenience', after: 'this causes.' },
            { before: 'I can', ans: 'understand', after: 'that it would have been better to post it earlier.' },
            { before: 'I', ans: 'apologize', after: 'for the trouble this has caused.' }
          ]
        }
      ]
    }
  ]
};
