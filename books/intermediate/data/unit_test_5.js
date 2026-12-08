// Oxford Navigate Intermediate (B1+) — Unit Test 5A (Interactive HTML)
window.ETHITH_UNIT_DATA = {
  level: 'b1',
  mode: 'unit_test',
  unit: 5,
  title: 'Entertainment',
  lessons: [
    {
      code: 'UT5',
      title: 'Unit Test 5: Entertainment',
      desc: 'Film & cinema vocabulary, review adjectives, extreme adjectives, verb patterns, linking words, present perfect vs past simple, recommending & reading comprehension.',
      exercises: [
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '1. Film & cinema',
          title: '1. Choose the correct option a–c to complete the sentences.',
          hint: 'Select the correct film and entertainment word for each sentence.',
          items: [
            { stem: "People like Bruce Willis and Steven Seagal usually play _____ who fight and save people's lives.", options: ['casts', 'action heroes', 'actors'], ans: 'b' },
            { stem: 'The _____ of the film Gone Girl is very similar to the book of the same name, with just a few changes.', options: ['plot', 'scene', 'special effect'], ans: 'a' },
            { stem: 'All of the _____ of Avengers Assemble acted brilliantly in my opinion, especially Robert Downey Jr.', options: ['characters', 'cast', 'performance'], ans: 'b' },
            { stem: 'The stories in the Alien series of films are mainly _____ on a spaceship.', options: ['starred', 'played', 'set'], ans: 'c' },
            { stem: 'My favourite _____ in Titanic is at the beginning when they discover the sunken ship.', options: ['plot', 'scene', 'character'], ans: 'b' },
            { stem: 'Memento was an enjoyable film, but some parts were difficult to follow because the _____ was so complicated.', options: ['performance', 'cast', 'plot'], ans: 'c' },
            { stem: '_____ films like Frozen and Toy Story appeal to children because they are so well-drawn they seem almost real.', options: ['Special effects', 'Action', 'Animated'], ans: 'c' },
            { stem: 'Most people think that Jennifer Lawrence was great in the film The Hunger Games; personally, I thought she gave a terrible _____.', options: ['performance', 'cast', 'character'], ans: 'a' },
            { stem: 'Modern films have some amazing _____; in the X-Men films, it really looks as if the cars and trains are actually flying through the air.', options: ['action heroes', 'special effects', 'plots'], ans: 'b' },
            { stem: 'Many comic book _____ from the past, such as Batman or Spider-Man, have become the subject of full-length films.', options: ['characters', 'actors', 'scenes'], ans: 'a' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '2. Comics & novels (gaps)',
          title: '2. Read the article about comics and graphic novels. Then complete the sentences. Use one, two or three words from the text for each answer.',
          hint: 'Type one, two, or three words taken directly from the article.',
          passageTitle: 'Comics: the new popular fiction',
          passage: [
            'Comics and graphic novels have been popular all around the world for over a hundred years or so and their stories have focused on everything from superheroes to politics to just simple entertainment for children.',
            'Their golden age is widely accepted as being during the first half of the twentieth century, when the appearance of action heroes such as Superman made them extremely popular. However, the development of other forms of entertainment from the 1960s saw them drop in popularity as the public became more interested in TV and cinema instead.',
            'But this has all begun to change in the past ten years and it seems we are starting to go back to buying comics and graphic novels again. Sales of both paper comics and digital downloads have increased, and, perhaps surprisingly, while digital sales are impressive, they are not nearly as big as sales of the paper versions. Paper sales of comics and graphic novels in the United States and Canada reached US $870 million in 2013, whereas digital comic sales were around $90 million. One estimate is that print sales have increased by 18% – extraordinary figures when you consider what happened to films and music when the digital revolution arrived.',
            'One explanation may be that, as with books, people still like to be able to hold a comic, and see them as something they want to collect. The graphic novel has apparently become one of fastest-growing categories in libraries, and they are becoming increasingly popular with schools using them to teach English as a second language. It seems that there are also more girls and women reading them than in the past, and the audience no longer consists of just teenage boys. In fact, one bookstore owner has estimated that the female audience has doubled in the last five years. And while they are still in the minority, an increase in the number of women readers will no doubt have an effect on the content.'
          ],
          items: [
            { q: 'People call the early twentieth century the _____ of comics and graphic novels.', input: true, ans: 'golden age' },
            { q: 'In the late twentieth century, _____ became more popular than comics.', input: true, ans: 'TV and cinema' },
            { q: 'Over the last ten years people have been downloading more _____.', input: true, ans: ['digital comics', 'digital comic'] },
            { q: 'It seems that people like to _____ comics as well as touch them.', input: true, ans: 'collect' },
            { q: 'According to a _____, there are many more women now reading comics and graphic novels.', input: true, ans: 'bookstore owner' }
          ]
        },
        {
          type: 'reading_qa',
          category: 'Reading',
          shortTitle: '3. Comics & novels (T/F/NG)',
          title: "3. Read the article again. Decide if the sentences are true (T) or false (F). If there is no information about this, choose 'not given' (NG).",
          hint: 'Select T (true), F (false), or NG (not given) for each statement.',
          passageTitle: 'Comics: the new popular fiction',
          passage: [
            'Comics and graphic novels have been popular all around the world for over a hundred years or so and their stories have focused on everything from superheroes to politics to just simple entertainment for children.',
            'Their golden age is widely accepted as being during the first half of the twentieth century, when the appearance of action heroes such as Superman made them extremely popular. However, the development of other forms of entertainment from the 1960s saw them drop in popularity as the public became more interested in TV and cinema instead.',
            'But this has all begun to change in the past ten years and it seems we are starting to go back to buying comics and graphic novels again. Sales of both paper comics and digital downloads have increased, and, perhaps surprisingly, while digital sales are impressive, they are not nearly as big as sales of the paper versions. Paper sales of comics and graphic novels in the United States and Canada reached US $870 million in 2013, whereas digital comic sales were around $90 million. One estimate is that print sales have increased by 18% – extraordinary figures when you consider what happened to films and music when the digital revolution arrived.',
            'One explanation may be that, as with books, people still like to be able to hold a comic, and see them as something they want to collect. The graphic novel has apparently become one of fastest-growing categories in libraries, and they are becoming increasingly popular with schools using them to teach English as a second language. It seems that there are also more girls and women reading them than in the past, and the audience no longer consists of just teenage boys. In fact, one bookstore owner has estimated that the female audience has doubled in the last five years. And while they are still in the minority, an increase in the number of women readers will no doubt have an effect on the content.'
          ],
          items: [
            { q: 'The popularity of comics has changed a lot in the past 100 years.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Comics sell more now than they did in the 1960s.', options: ['T', 'F', 'NG'], ans: 'NG' },
            { q: 'Digital comics are less popular than they were ten years ago.', options: ['T', 'F', 'NG'], ans: 'F' },
            { q: 'There may be twice as many girls and women reading comics and graphic novels as five years ago.', options: ['T', 'F', 'NG'], ans: 'T' },
            { q: 'Comics are more popular with boys and men than graphic novels.', options: ['T', 'F', 'NG'], ans: 'NG' }
          ]
        },
        {
          type: 'drag_fill',
          category: 'Vocabulary',
          shortTitle: '4. Film review adjectives',
          title: '4. Complete the film reviews with words from the box.',
          hint: 'Drag or click each adjective from the box into the matching gap across the three film reviews.',
          bank: ['amusing', 'disappointing', 'dull', 'enjoyable', 'intelligent', 'ordinary', 'predictable', 'silly', 'surprising', 'violent'],
          items: [
            { before: "SIN CITY 2 — Although many people may think the plots of the Sin City films aren't very clever, this second film is in fact an", after: 'thriller with a clever and complicated story.', ans: 'intelligent' },
            { before: "It's hard to predict how things are going to turn out, so the ending is quite", after: '.', ans: 'surprising' },
            { before: "Action-packed throughout, there really isn't one", after: 'moment in the film.', ans: 'dull' },
            { before: "Be warned though, it's as", after: 'as the first film in the series and definitely not for children – but plenty of fight scenes for adults!', ans: 'violent' },
            { before: 'BEGIN AGAIN — This comedy starring Mark Ruffalo and Keira Knightley has its', after: 'moments so I found myself laughing out loud a few times, but like many romantic comedies, it was obvious from the start what was going to happen.', ans: 'amusing' },
            { before: 'The ending was completely', after: '.', ans: 'predictable' },
            { before: 'This was a bit', after: ', because it could have been much better than the average rom-com.', ans: 'disappointing' },
            { before: "However, overall it's still an", after: "movie with some good acting, so don't be put off seeing it.", ans: 'enjoyable' },
            { before: 'LOVE IN SPACE — With some of the action set in a space station, this is definitely no', after: "love story – you could say it's out of this world in fact!", ans: 'ordinary' },
            { before: "At times though, it's just too unbelievable and unfortunately rather", after: ". But you definitely won't see another film like it this year!", ans: 'silly' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Vocabulary',
          shortTitle: '5. Gradable & extreme adjectives',
          title: '5. Choose the correct answer from the words in italics.',
          hint: 'Remember: use very/extremely with gradable adjectives and absolutely with extreme adjectives.',
          items: [
            { before: "In my opinion, it's absolutely", options: ['essential', 'important'], after: 'that a computer game has a great story as well as excellent graphics.', ans: 'essential' },
            { before: 'Although the main actor in the play last night was extremely', options: ['good', 'brilliant'], after: ', the rest of the cast were quite disappointing.', ans: 'good' },
            { before: 'If the next programme in the series is absolutely', options: ['bad', 'awful'], after: "like the last one, I won't be watching any more of them!", ans: 'awful' },
            { before: "Unfortunately I didn't enjoy the film, which is a shame, as the original book was very", options: ['interesting', 'fascinating'], after: '.', ans: 'interesting' },
            { before: "It's very", options: ['infuriating', 'annoying'], after: "that no one told us the concert had been moved to a different time! I'm going to complain to the manager and demand my money back!", ans: 'annoying' },
            { before: 'That new Swedish thriller on TV is very clever, but extremely', options: ['difficult', 'impossible'], after: "to follow. I'm not really sure what's going on!", ans: 'difficult' },
            { before: "This movie isn't recommended for children, as some of the action is very", options: ['scary', 'terrifying'], after: '.', ans: 'scary' },
            { before: "Do you think it's a very", options: ['good', 'brilliant'], after: "idea to sit so far from the stage? I'm not sure we'll get a good view in these seats.", ans: 'good' },
            { before: 'We were absolutely', options: ['tired', 'exhausted'], after: "after a day's walking in the mountains.", ans: 'exhausted' },
            { before: "I'm amazed that any rock group can get an audience big enough to fill that stadium. It's absolutely", options: ['big', 'enormous'], after: '!', ans: 'enormous' }
          ]
        },
        {
          type: 'dialogue',
          category: 'Grammar',
          shortTitle: '6. Verb patterns (-ing / to)',
          title: '6. Complete the dialogue with the correct form of the words from the box.',
          hint: 'Box (use the correct -ing, to + infinitive, or bare infinitive form): become, go, have, make, take',
          lines: [
            { speaker: 'Gunther', side: 'a', text: 'Have you seen the Billy Elliot musical yet?' },
            { speaker: 'Frederick', side: 'b', text: "No, and in fact I haven't even seen the film – what's it about?" },
            { speaker: 'Gunther', side: 'a', text: "It's about a boy who dreams of {{1}} a ballet dancer and decides {{2}} lessons after school. Of course he doesn't really expect to be able to {{3}} his dream come true, but eventually he gets the chance to audition for the Royal Ballet School. I won't ruin the ending in case you decide {{4}} and see it!" },
            { speaker: 'Frederick', side: 'b', text: 'It sounds like a great story.' },
            { speaker: 'Gunther', side: 'a', text: "It is – in fact I'd recommend {{5}} your wife to see it for her birthday!" },
            { speaker: 'Frederick', side: 'b', text: "What a great idea! I think I'll do that." }
          ],
          key: {
            '1': 'becoming',
            '2': 'to have',
            '3': 'make',
            '4': 'to go',
            '5': 'taking'
          }
        },
        {
          type: 'drag_fill',
          category: 'Writing',
          shortTitle: '7. Linking phrases',
          title: '7. Complete the sentences with words/phrases from the box.',
          hint: 'Drag or click the correct linking word or phrase from the box into each gap.',
          bank: ['above all', 'as well', 'especially', 'Meanwhile', 'On the one hand'],
          items: [
            { before: 'I bought my sister a book for her birthday and got her some flowers', after: '.', ans: 'as well' },
            { before: '', after: ', I can see how talented the best sports stars are, but on the other, I think some of them get paid too much.', ans: 'On the one hand' },
            { before: 'The internet has changed the way people communicate,', after: 'now that you can use it on a smartphone.', ans: 'especially' },
            { before: 'Can you call a taxi to arrive for 7.30? The concert starts at 8 p.m.', after: ", I'll start getting ready.", ans: 'Meanwhile' },
            { before: 'Accountants need to be good with numbers but', after: ', they should be honest.', ans: 'above all' }
          ]
        },
        {
          type: 'circle_opt',
          category: 'Writing',
          shortTitle: '8. Discourse markers',
          title: '8. Choose the correct answer from the words in italics.',
          hint: 'Click the correct linking expression in each part of the paragraph.',
          items: [
            { before: 'Nowadays, watching films and TV programmes online is becoming more and more popular,', options: ['especially', 'as well'], after: 'with the rise of on-demand streaming services like Netflix.', ans: 'especially' },
            { before: '', options: ['On the one hand', 'Meanwhile'], after: ', the prices are usually very reasonable...', ans: 'On the one hand' },
            { before: '...the prices are usually very reasonable and', options: ["what's more", 'especially'], after: ', you can choose from a very wide selection.', ans: "what's more" },
            { before: '', options: ['On the one hand', 'In addition'], after: "it's a really convenient service for the lifestyles most of us have today.", ans: 'In addition' },
            { before: '', options: ["What's more", 'Meanwhile'], after: ', traditional live television and the cinema seem to be becoming less popular, especially with young people.', ans: 'Meanwhile' }
          ]
        },
        {
          type: 'fill_blank',
          category: 'Grammar',
          shortTitle: '9. Present perfect vs past simple',
          title: '9. Complete the text with the present perfect or past simple form of the verb in brackets.',
          hint: "Type the present perfect or past simple form of each verb in brackets. Note: check item 6 carefully ('yet' signals a negative form).",
          tip: 'BOLLYWOOD',
          items: [
            { before: "Known as 'Bollywood' and based in Mumbai, the Indian version of Hollywood", after: '(make) hundreds of popular films since early last century. Usually with a romantic plot, these films are incredibly successful both in India and around the world.', wide: true, ans: ['has made', "'s made"] },
            { before: 'The man who really', after: '(start) the Indian film industry was Dhundiraj Govind Phalke.', ans: 'started' },
            { before: 'He', after: '(direct) ...', ans: 'directed' },
            { before: '... and', after: '(produce) the first Indian silent film in 1913.', ans: 'produced' },
            { before: 'Since then, Indian cinema', after: '(develop) to include sound, song and extremely colourful sets.', wide: true, ans: ['has developed', "'s developed"] },
            { before: 'Although there are still many people who', after: '(see) a Bollywood film yet, their popularity is increasing with each year.', wide: true, ans: ["haven't seen", 'have not seen'] },
            { before: 'One of the most popular Bollywood films is called Chennai Express. It', after: '(make) nearly US $5 million on its opening day ...', ans: 'made' },
            { before: '... and now millions of people around the world', after: '(watch) it.', wide: true, ans: ['have watched', "'ve watched"] },
            { before: 'Film critics all over the world', after: '(give) it excellent reviews when it was first shown ...', ans: 'gave' },
            { before: '... and audience numbers', after: '(continue) to grow ever since.', wide: true, ans: ['have continued', "'ve continued"] }
          ]
        },
        {
          type: 'dialogue',
          category: 'Speaking',
          shortTitle: '10. Recommending',
          title: "10. Complete the dialogue with phrases from the box. There are two phrases that you don't need.",
          hint: 'Drag, click, or type the correct phrase from the box into each gap.',
          bank: ['as good as', 'I expected it to be', "I'd really recommend", "I'm pretty sure", 'it sounds', 'really worth', 'than I thought'],
          lines: [
            { speaker: 'Aliyah', side: 'a', text: "I really can't find anything to watch on television these days. I just don't think television here is {{1}} the programmes we get back home." },
            { speaker: 'Jinan', side: 'b', text: 'In that case, {{2}} looking online. There are lots of websites where you can pay for films and watch them on your laptop.' },
            { speaker: 'Aliyah', side: 'a', text: 'And do you get a good choice?' },
            { speaker: 'Jinan', side: 'b', text: "Yes, there are hundreds of films to choose from. At first {{3}} mainly American programmes and films, but there's actually a really good variety of films from all around the world." },
            { speaker: 'Aliyah', side: 'a', text: 'Well, {{4}} fantastic!' },
            { speaker: 'Jinan', side: 'b', text: "Yes, it's {{5}} having a look to see what's available." }
          ],
          key: {
            '1': 'as good as',
            '2': ["I'd really recommend", 'I would really recommend'],
            '3': 'I expected it to be',
            '4': 'it sounds',
            '5': 'really worth'
          }
        }
      ]
    }
  ]
};
