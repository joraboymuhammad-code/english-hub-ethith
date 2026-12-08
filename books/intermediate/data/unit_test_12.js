// Oxford Navigate Intermediate (B1+) — Unit Test 12A: Influence (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 12,
  title: 'Influence',
  lessons: [
    {
      code: 'UT12',
      title: 'Unit Test 12: Influence',
      desc: 'Official Oxford Navigate Intermediate (B1+) Unit Test 12A covering reported/indirect questions, marketing reading, reported speech, agreeing & disagreeing expressions, advertising vocabulary, grammar cloze, dependent prepositions, main verb & object noun phrases, verb objects in reading, and persuasion idioms.',
      exercises: [
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '1. Reported questions',
          title: '1. Read the direct questions. Then put the words in brackets in the right order to form indirect questions.',
          hint: 'Put the words in brackets in the right order to complete each reported question.',
          items: [
            { prompt: "'Do you like the new product?'", before: 'He asked', after: 'product. (liked / if / she / the / new)', wide: true, ans: 'if she liked the new' },
            { prompt: "'Have you finished studying for your exams?'", before: 'She asked', after: 'for his exams. (he / finished / whether / studying / had)', wide: true, ans: 'whether he had finished studying' },
            { prompt: "'Did you see the news yesterday evening?'", before: 'They asked if', after: 'the evening before. (seen / the / we / had / news)', wide: true, ans: 'we had seen the news' },
            { prompt: "'What do you think about these documentaries?'", before: 'He asked', after: 'documentaries. (thought / what / she / those / about)', wide: true, ans: 'what she thought about those' },
            { prompt: "'What are you going to do in your next job?'", before: 'She asked what', after: 'in my next job. (was / I / to / do / going)', wide: true, ans: 'I was going to do' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '2. Choice & persuasion',
          title: '2. Read the article about marketing. Use one word from the text to complete sentences 1–5.',
          hint: 'Write ONE exact word from "Choice in a world of persuasion" in each gap.',
          passageTitle: 'Choice in a world of persuasion',
          passage: [
            'Whenever we are presented with choices, we are influenced by the context in which this takes place and the language that is used to present those choices. Marketing companies have of course been aware of this for many years and use it to good effect, but the idea originally comes not from business studies, but from psychology. Following on from the work of famous psychologists such as Daniel Kahneman in the second half of the twentieth century, there has been considerable interest in the psychology of customer behaviour and the techniques used by companies to persuade consumers to buy more.',
            "Most of us like to feel that we are in control of the choices we make and we prefer to believe that we are not over-influenced by others. Parents may be particularly aware of this attitude; children and teenagers can be very determined as to what they want or don't want and are difficult to persuade otherwise. This is why parents find reward strategies useful: for example, to get their children to do their homework. One possible strategy could be to tell a child who is unwilling to study that once the homework is complete, they can choose between three different types of ice cream. This should mean that the child focuses on the choice of ice cream they will make, rather than the homework itself, and completing the homework therefore seems like their own choice.",
            "Companies use similar techniques. When people are offered a choice, they feel powerful and in control, even if they go on to make a poor decision. One persuasive technique used by businesses to price products is called the 'decoy effect'. For example, a store will display some watches costing £1,500 each next to some jackets on sale for £100. The jackets will appear cheap to the customer because they are placed next to the expensive watches, which are the 'decoys'. So, people think they are getting a good deal when actually they are being influenced by the other products. In a situation like this, many customers will definitely not be in control of their choices and may end up buying something they don't really need, just because it seems to be a bargain!"
          ],
          items: [
            { q: '1. The persuasive methods used by marketing companies are based on ___ rather than business studies.', input: true, ans: 'psychology' },
            { q: '2. The majority of people like to believe that they have ___ over the decisions they take.', input: true, ans: 'control' },
            { q: "3. It can be particularly hard to ___ young people to do things they don't want to.", input: true, ans: 'persuade' },
            { q: "4. The 'decoy effect' involves displaying ___ with very different prices next to each other.", input: true, ans: 'products' },
            { q: "5. Something that appears to be a ___ may appeal to customers even if they don't really need it.", input: true, ans: 'bargain' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '3. Reported speech',
          title: '3. Complete the sentences so that the second sentence has the same meaning as the first. Use reported speech.',
          hint: 'Change pronouns, verb tenses and time expressions to reported speech ("that" is optional).',
          items: [
            {
              prompt: "George: 'I think it's a really exciting new product.'",
              before: 'George said',
              after: '.',
              wide: true,
              ans: [
                'he thought it was a really exciting new product',
                'that he thought it was a really exciting new product'
              ]
            },
            {
              prompt: "Murat: 'I haven't seen the new Avengers film.'",
              before: 'Murat said',
              after: '.',
              wide: true,
              ans: [
                "he hadn't seen the new Avengers film",
                "that he hadn't seen the new Avengers film",
                'he had not seen the new Avengers film',
                'that he had not seen the new Avengers film'
              ]
            },
            {
              prompt: "Bella: 'I bought a new phone yesterday.'",
              before: 'Bella said',
              after: '.',
              wide: true,
              ans: [
                'she had bought a new phone the day before',
                'that she had bought a new phone the day before',
                "she'd bought a new phone the day before",
                "that she'd bought a new phone the day before"
              ]
            },
            {
              prompt: "Maria: 'In my opinion most documentaries are boring.'",
              before: 'Maria said',
              after: '.',
              wide: true,
              ans: [
                'in her opinion most documentaries were boring',
                'that in her opinion most documentaries were boring',
                'in her opinion, most documentaries were boring',
                'that in her opinion, most documentaries were boring'
              ]
            },
            {
              prompt: "Timo: 'I'm going to work in advertising next year.'",
              before: 'Timo said',
              after: '.',
              wide: true,
              ans: [
                'he was going to work in advertising the following year',
                'that he was going to work in advertising the following year',
                'he was going to work in advertising the next year',
                'that he was going to work in advertising the next year'
              ]
            }
          ]
        },
        {
          type: 'quick_choice',
          category: 'Functional Language',
          shortTitle: '4. Agreeing & disagreeing',
          title: '4. Match expressions 1–10 with functions a–e.',
          hint: 'Choose the correct function (a–e) for each expression.',
          options: [
            'a: Asking if someone agrees',
            'b: Agreeing strongly',
            'c: Agreeing weakly',
            'd: Disagreeing strongly',
            'e: Disagreeing weakly'
          ],
          items: [
            { q: 'Absolutely!', ans: 'b: Agreeing strongly' },
            { q: 'I suppose so.', ans: 'c: Agreeing weakly' },
            { q: "Don't you think ...?", ans: 'a: Asking if someone agrees' },
            { q: "I'm not sure about that.", ans: 'e: Disagreeing weakly' },
            { q: 'I totally disagree.', ans: 'd: Disagreeing strongly' },
            { q: 'My thoughts exactly.', ans: 'b: Agreeing strongly' },
            { q: 'I agree up to a point, but...', ans: 'e: Disagreeing weakly' },
            { q: 'Would you agree?', ans: 'a: Asking if someone agrees' },
            { q: 'You might be right.', ans: 'c: Agreeing weakly' },
            { q: 'I was just going to say that.', ans: 'b: Agreeing strongly' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '5. Advertising vocabulary',
          title: "5. Complete the sentences with words from the box. There are two words that you don't need.",
          hint: 'Drag or tap the right advertising word into each sentence.',
          bank: [
            'amusing',
            'billboards',
            'brand',
            'clever',
            'confusing',
            'logos',
            'memorable',
            'persuasive',
            'posters',
            'products',
            'slogans',
            'unpleasant'
          ],
          items: [
            { before: 'I sometimes wonder if the giant', after: 'that appear along the sides of roads are dangerous – surely they stop drivers from concentrating properly?', ans: 'billboards' },
            { before: 'One of the most famous advertising', after: "must be the MacDonald's big yellow 'M'; it's recognizable all over the world.", ans: 'logos' },
            { before: 'The most successful TV adverts may be the ones that are', after: ". If people laugh at them, aren't they more likely to remember the product?", ans: 'amusing' },
            { before: 'A lot of adverts aim to be more', after: 'by featuring a song or music that sticks in your head; I still remember many of these from my childhood.', ans: 'memorable' },
            { before: 'While some small shops are quite specialized, department stores sell a whole range of', after: '.', ans: 'products' },
            { before: 'The shop assistant must have shown us at least ten different types of coffee. In the end it was so', after: "that we didn't buy any of them!", ans: 'confusing' },
            { before: 'Advertising', after: "that are just a few words long are not so easily forgotten – like Nike's 'Just do it', for example.", ans: 'slogans' },
            { before: 'Have you ever found an advert so', after: "that you've bought something you know you didn't really need?", ans: 'persuasive' },
            { before: 'Old movie', after: 'are very collectable; some of them sell for hundreds of thousands of dollars.', ans: 'posters' },
            { before: "What's known as", after: 'loyalty may be a thing of the past as many of us now shop around for the cheapest option, rather than sticking to our favourites.', ans: 'brand' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Grammar & Vocabulary',
          shortTitle: '6. Online forms',
          title: '6. Choose the correct answer from the words in italics.',
          hint: 'Tap the right word in each sentence from the text about online customer forms.',
          items: [
            { before: 'Customers are often asked to complete forms when making a purchase and their choices can depend', options: ['of', 'on', 'to'], after: 'how these are presented to them.', ans: 'on' },
            { before: 'For example, when buying a product online, we may', options: ['have', 'are', 'be'], after: 'asked to tick a box if we wish to receive more information from the seller in future. In many cases, we choose not to tick the box.', ans: 'be' },
            { before: 'However, if we are presented with a box to tick', options: ['if', 'that', 'although'], after: 'we do not wish to receive further information,', ans: 'if' },
            { before: "many of us still don't tick it and can", options: ['look', 'end', 'take'], after: 'up being sent countless emails for products we really have no interest in.', ans: 'end' },
            { before: 'For companies', options: ['where', 'what', 'that'], after: 'use these techniques successfully, they can bring great benefits, as they maximise the number of potential customers they can advertise to.', ans: 'that' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '7. Dependent prepositions',
          title: '7. Complete the text with the correct dependent prepositions.',
          hint: 'Type ONE preposition in each gap (1–10).',
          items: [
            { before: 'Juan was worried', after: 'whether his new design for a sports shoe would be successful.', ans: 'about' },
            { before: 'He had talked', after: 'lots of people and asked their advice', ans: 'to' },
            { before: 'as he was really interested', after: 'their opinions.', ans: 'in' },
            { before: 'But he was also unsure if he would be any good', after: 'selling his product.', ans: 'at' },
            { before: 'He knew that to succeed', after: 'selling it,', ans: 'in' },
            { before: 'he would have to work', after: 'his sales technique more.', ans: 'on' },
            { before: 'If he could persuade people to believe', after: 'the product, he was sure they would buy it.', ans: 'in' },
            { before: 'He decided he needed to concentrate', after: 'his people skills, so he went on a course.', ans: 'on' },
            { before: 'After he had listened', after: 'what the trainer said,', ans: 'to' },
            { before: "he realized that he didn't need to be afraid", after: 'going out and selling his new design.', ans: 'of' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '8. Verb & object phrase',
          title: '8. Identify the main verb and the object noun phrase in these sentences.',
          hint: 'Type the exact main verb and the full object noun phrase for each sentence.',
          items: [
            {
              head: '1. I like all kinds of sports that you can watch on TV.',
              blanks: [
                { before: 'Main verb:', ans: 'like' },
                { before: 'Object noun phrase:', wide: true, ans: 'all kinds of sports that you can watch on TV' }
              ]
            },
            {
              head: '2. Tomoko reads a lot of articles in popular science magazines.',
              blanks: [
                { before: 'Main verb:', ans: 'reads' },
                { before: 'Object noun phrase:', wide: true, ans: 'a lot of articles in popular science magazines' }
              ]
            },
            {
              head: '3. Research and development has a reputation for being a very complicated and costly activity.',
              blanks: [
                { before: 'Main verb:', ans: 'has' },
                { before: 'Object noun phrase:', wide: true, ans: 'a reputation for being a very complicated and costly activity' }
              ]
            },
            {
              head: '4. Last week, I bought an expensive-looking watch from my favourite department store.',
              blanks: [
                { before: 'Main verb:', ans: 'bought' },
                { before: 'Object noun phrase:', wide: true, ans: 'an expensive-looking watch from my favourite department store' }
              ]
            },
            {
              head: '5. Companies use many effective marketing techniques on people browsing the internet.',
              blanks: [
                { before: 'Main verb:', ans: 'use' },
                { before: 'Object noun phrase:', wide: true, ans: 'many effective marketing techniques on people browsing the internet' }
              ]
            }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '9. Verb objects in text',
          title: '9. Read the text and find the objects of the numbered verbs (1–5).',
          hint: 'Copy the exact object phrase that follows each numbered verb in the text.',
          passageTitle: 'Affective conditioning in advertising',
          passage: [
            "We live in a world which is full of advertising. Open a magazine, go online or walk down a city centre street and you will be greeted by messages from all sorts of companies. Many of us think there's too much of it and we try to switch off and (1) [ignore] the endless stream of information that tells us how wonderful a particular product or service is. But of course the advertisers don't want us to switch off, so they have other techniques which they hope will actually (2) [stop] us from realizing they're trying to sell us anything at all.",
            "One of these techniques is called 'affective conditioning', which really means that they try to (3) [transfer] our positive feelings about something like a gorgeous puppy or a beautiful sunny day onto their product by showing us all these things together. And it works! According to experiments, most people will choose a product they link with positive feelings instead of a better quality product, even after they have been told which product is the better one.",
            "How does it work and who on earth would (4) [decide to buy] something they know is lower quality? One theory is that positive feelings make us think that everything is all right, whereas negative feelings warn us something is wrong – this means that we really don't (5) [have] any control over the connections our brains make. So when we see a cleaning product being used on a nice sunny day with a puppy playing in the background, we're more likely to buy it than a product whose advertisements only tell us how effective it is. It seems that although many of us would like to think we can block out advertisements, our brains don't share the same opinion."
          ],
          items: [
            { q: '(1) Object of "ignore":', input: true, ans: 'the endless stream of information that tells us how wonderful a particular product or service is' },
            { q: '(2) Object of "stop":', input: true, ans: ["us from realizing they're trying to sell us anything at all", 'us from realizing they are trying to sell us anything at all'] },
            { q: '(3) Object of "transfer":', input: true, ans: 'our positive feelings about something like a gorgeous puppy or a beautiful sunny day' },
            { q: '(4) Object of "decide to buy":', input: true, ans: 'something they know is lower quality' },
            { q: '(5) Object of "have":', input: true, ans: 'any control over the connections our brains make' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Vocabulary',
          shortTitle: '10. Persuasion idioms',
          title: '10. Complete the sentences. Use one word in each space.',
          hint: 'Type ONE word to complete each persuasion expression.',
          items: [
            { before: 'Persuasive people are good at getting others to see their', after: 'of view.', ans: 'point' },
            { before: "Although my boss wasn't keen on my suggestion at first, I eventually managed to", after: 'her over.', ans: 'win' },
            { before: 'He was such a selfish child that he was only ever happy if he got his own', after: '.', ans: 'way' },
            { before: 'The government may never', after: "all the objections to building a new airport runway, but they'll probably go ahead with it anyway.", ans: 'overcome' },
            { before: 'It was only after hours of discussion that we managed to bring her', after: 'to our way of thinking.', ans: 'round' }
          ]
        }
      ]
    }
  ]
};
