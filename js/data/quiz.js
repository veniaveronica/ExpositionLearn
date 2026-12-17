(() => {
  'use strict';

  const App = (window.ExpositionApp = window.ExpositionApp || {});

  const passages = {
    government: {
      title: 'Reading Passage · Three Levels of Government in Australia',
      paragraphs: [
        'In Australia, there are three levels of government: the federal government, state governments, and local governments. All of these levels of government are necessary for a number of reasons.',
        'First, the federal government is necessary for the big things. They keep the economy in order and look after defense. Similarly, state governments look after middle-sized things, such as law and order. Finally, the local government looks after the small things, like collecting rubbish, otherwise everyone would have diseases.',
        'Thus, for the reasons above, we can conclude that the three levels of government are necessary.'
      ]
    },
    globalWarming: {
      title: 'Reading Passage · Buying Local Groceries to Reduce Global Warming',
      paragraphs: [
        'Everybody should change their way of life to reduce global warming. One simple step we can take is buying and consuming fresh local groceries as much as possible.',
        'Local groceries do not need much transportation to reach the market, so the carbon dioxide produced is much lower than imported products. Consuming fresh groceries instead of frozen ones is also healthier and saves energy because no electricity is required for freezing.'
      ]
    },
    reading: {
      title: 'Reading Passage · The Importance of Reading',
      paragraphs: [
        'Reading is an important activity that everyone should do. First, reading broadens our horizons by helping us gain knowledge about cultures, histories, and science without traveling far.',
        'Second, reading improves memory and concentration because we remember storylines and details. Lastly, reading reduces stress and relaxes our mind. In conclusion, reading is a necessity that brings many benefits to our mental growth.'
      ]
    },
    plasticBags: {
      title: 'Reading Passage · The Dangers of Plastic Bags',
      paragraphs: [
        'Plastic bags are common in daily life, yet they cause severe damage to our environment. First, plastic bags are non-biodegradable and take hundreds of years to decompose, filling up landfills.',
        'Furthermore, animals like sea turtles often mistake floating plastic for food, which blocks their digestive systems. Production of plastic also releases greenhouse gases. Therefore, we should switch to eco-friendly reusable bags to protect our planet.'
      ]
    }
  };

  App.quizQuestions = [
    // =========================================================================
    // PART A · 15 Multiple Choice Questions (1–15)
    // =========================================================================
    {
      type: 'mc',
      passage: passages.government,
      question: 'What kind of text is this passage?',
      options: [
        'Report text',
        'Analytical Exposition',
        'Narrative text',
        'Descriptive text'
      ],
      answer: 1,
      explanation: 'It presents a thesis, logical arguments, and ends with a reiteration (“Thus, for the reasons above...”).'
    },
    {
      type: 'mc',
      passage: passages.government,
      question: 'According to the text, who is responsible for defense?',
      options: [
        'Federal government',
        'State government',
        'Local government',
        'Private companies'
      ],
      answer: 0,
      explanation: 'Paragraph 2 states that the federal government keeps the economy in order and looks after defense.'
    },
    {
      type: 'mc',
      passage: passages.government,
      question: 'Litter and rubbish management is the responsibility of ...',
      options: [
        'Federal government',
        'State government',
        'Local government',
        'All governments equally'
      ],
      answer: 2,
      explanation: 'The text states: “the local government looks after the small things, like collecting rubbish.”'
    },
    {
      type: 'mc',
      passage: passages.globalWarming,
      question: 'The passage gives us information about ...',
      options: [
        'The ways to minimize global warming',
        'The history of supermarkets',
        'The danger of eating vegetables',
        'How to freeze food properly'
      ],
      answer: 0,
      explanation: 'The text explains a practical way to reduce global warming by choosing fresh local groceries.'
    },
    {
      type: 'mc',
      passage: passages.globalWarming,
      question: 'To help reduce global warming, we should ...',
      options: [
        'Buy imported frozen food',
        'Consume fresh local groceries',
        'Use more transportation',
        'Freeze every meal at home'
      ],
      answer: 1,
      explanation: 'Paragraph 1 encourages buying and consuming fresh local groceries as much as possible.'
    },
    {
      type: 'mc',
      passage: passages.globalWarming,
      question: '“...buying local groceries helps reduce carbon dioxide.” The word “reduce” can be replaced by ...',
      options: ['Increase', 'Decrease', 'Improve', 'Add'],
      answer: 1,
      explanation: '“Reduce” means to make smaller in amount, which has the same meaning as “decrease”.'
    },
    {
      type: 'mc',
      passage: passages.reading,
      question: 'What is the main idea of the passage?',
      options: [
        'Reading is a boring hobby',
        'The importance and benefits of reading',
        'How to write a science book',
        'Why people should travel more'
      ],
      answer: 1,
      explanation: 'Every paragraph explains why reading is important and lists its mental benefits.'
    },
    {
      type: 'mc',
      passage: passages.reading,
      question: 'Which of the following is NOT mentioned as a benefit of reading?',
      options: [
        'Broadening horizons',
        'Improving concentration',
        'Increasing wealth',
        'Reducing stress'
      ],
      answer: 2,
      explanation: 'The text mentions horizons, memory, concentration, and stress reduction — not increasing wealth.'
    },
    {
      type: 'mc',
      passage: passages.reading,
      question: '“...because we remember storylines and details.” What does the word “we” refer to?',
      options: [
        'Book publishers',
        'Readers / people in general',
        'Story characters',
        'School librarians'
      ],
      answer: 1,
      explanation: 'In general exposition texts, “we” refers to the readers or people in general.'
    },
    {
      type: 'mc',
      passage: passages.plasticBags,
      question: 'What is the main problem discussed in the passage?',
      options: [
        'The economic profit of plastic factories',
        'The danger and environmental impact of plastic bags',
        'How to manufacture plastic safely',
        'Why sea turtles eat jellyfish'
      ],
      answer: 1,
      explanation: 'The text focuses on the severe damage plastic bags cause to landfills, wildlife, and the climate.'
    },
    {
      type: 'mc',
      passage: passages.plasticBags,
      question: 'Why do plastic bags cause severe landfill and pollution problems?',
      options: [
        'Because they dissolve immediately in rain',
        'Because they are non-biodegradable and take hundreds of years to decompose',
        'Because they are made of paper',
        'Because animals collect them'
      ],
      answer: 1,
      explanation: 'Paragraph 1 explains that plastic bags are non-biodegradable and take hundreds of years to decompose.'
    },
    {
      type: 'mc',
      passage: passages.plasticBags,
      question: 'What recommendation is given by the writer in the last sentence?',
      options: [
        'To stop buying groceries',
        'To switch to eco-friendly reusable bags',
        'To burn all plastic waste',
        'To avoid visiting the ocean'
      ],
      answer: 1,
      explanation: 'The final sentence urges readers: “we should switch to eco-friendly reusable bags to protect our planet.”'
    },
    {
      type: 'mc',
      question: 'What is the primary social function of an analytical exposition text?',
      options: [
        'To retell past events in chronological order',
        'To describe a person or place in detail',
        'To persuade readers that the writer’s idea is important and reasonable',
        'To give step-by-step instructions to make something'
      ],
      answer: 2,
      explanation: 'Analytical exposition aims to persuade the reader that the writer’s viewpoint is true and important.'
    },
    {
      type: 'mc',
      question: 'Which tense is predominantly used in writing an exposition text?',
      options: [
        'Simple past tense',
        'Simple present tense',
        'Past continuous tense',
        'Future perfect tense'
      ],
      answer: 1,
      explanation: 'Exposition texts use Simple Present Tense because they discuss current facts and general truths.'
    },
    {
      type: 'mc',
      question: 'What distinguishes a Hortatory Exposition from an Analytical Exposition?',
      options: [
        'Hortatory ends with a recommendation to act, whereas analytical ends with a reiteration',
        'Analytical uses past tense, while hortatory uses present tense',
        'Hortatory tells a fictional story, while analytical describes objects',
        'There is no difference between them'
      ],
      answer: 0,
      explanation: 'Hortatory urges the reader to act via a Recommendation; Analytical only restates the thesis (Reiteration).'
    },

    // =========================================================================
    // PART B · 5 Fill-in-the-Blank Questions (16–20)
    // =========================================================================
    {
      type: 'fill',
      question: 'Reading is one of the most ______ habits a student can build.',
      clue: 'Evaluative adjective meaning "sangat penting" (starts with "e").',
      answers: ['essential'],
      displayAnswer: 'essential',
      explanation: '“Essential” means “sangat penting” and is an evaluative adjective often used in Exposition Text.'
    },
    {
      type: 'fill',
      question: 'Therefore, every school ______ provide clean drinking water for students.',
      clue: 'Modal verb used in recommendations meaning "sebaiknya" (starts with "s").',
      answers: ['should'],
      displayAnswer: 'should',
      explanation: 'Hortatory exposition uses modals like “should” to give a clear recommendation.'
    },
    {
      type: 'fill',
      question: 'First, reading expands vocabulary. ______, it improves concentration.',
      clue: 'Internal connective meaning "selain itu / lagi pula" (starts with "m").',
      answers: ['moreover'],
      displayAnswer: 'Moreover',
      explanation: '“Moreover” is an internal conjunction used to add another supporting argument.'
    },
    {
      type: 'fill',
      question: 'Plastic bags pollute oceans; ______, we must switch to reusable bags.',
      clue: 'Causal connective meaning "oleh karena itu" (starts with "t").',
      answers: ['therefore', 'thus'],
      displayAnswer: 'therefore',
      explanation: '“Therefore” (or “thus”) introduces a logical conclusion or result from the arguments.'
    },
    {
      type: 'fill',
      question: 'The opening paragraph that introduces the writer’s opinion is called the ______.',
      clue: 'First part of Exposition Text generic structure (starts with "t").',
      answers: ['thesis'],
      displayAnswer: 'thesis',
      explanation: 'The “Thesis” introduces the issue and clearly states the writer’s point of view.'
    }
  ];
})();
