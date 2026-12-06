export const levels = [
  { id: "A1", name: "First steps", subtitle: "Start speaking in familiar situations.", tone: "mint", target: "Build simple phrases for everyday life." },
  { id: "A2", name: "Everyday English", subtitle: "Handle routine plans and experiences.", tone: "coral", target: "Connect ideas and give useful details." },
  { id: "B1", name: "More independent", subtitle: "Explain ideas and follow longer stories.", tone: "blue", target: "Give reasons, tell stories, and discuss familiar topics." }
];

import { balanceQuestionPositions } from "./question-order.js";

const draftLessons = [
  {
    id: "a1-hello", level: "A1", unit: 1, title: "Hello, nice to meet you", theme: "Introductions", time: "12 min",
    outcome: "Introduce yourself and ask a new person a few simple questions.",
    scene: "You are meeting a new classmate before a workshop starts.",
    focus: { label: "The verb be", rule: "Use am with I, is with he/she/it, and are with you/we/they. Put the verb before the subject in a yes/no question.", example: "I'm Sam. Are you in the design class?", tip: "In conversation, I'm and you're sound more natural than I am and you are." },
    words: [
      { word: "meet", kind: "verb", meaning: "to see someone for the first time", example: "It's great to meet you." },
      { word: "from", kind: "preposition", meaning: "showing where a person comes from", example: "I'm from Alexandria." },
      { word: "classmate", kind: "noun", meaning: "someone in the same class as you", example: "My classmate is called Noor." },
      { word: "also", kind: "adverb", meaning: "in addition; too", example: "I also study music." }
    ],
    reading: "Hi, I'm Sam. I'm from Alexandria, but I live in Cairo now. This is my first day at the design workshop. I meet Noor near the door. She is a student here too. We are both a little early, so we talk about our classes. Noor is also interested in drawing.",
    speak: "Say your name, where you are from, and one thing you enjoy. Then ask: What do you like doing?",
    write: "Write a short introduction for a new classmate. Include your name, one place, and one interest.",
    questions: [
      { prompt: "Where is Sam from?", options: ["Alexandria", "Cairo", "Aswan"], answer: 0, explain: "Sam says, 'I'm from Alexandria.'" },
      { prompt: "Choose the correct question.", options: ["You are in the class?", "Are you in the class?", "Is you in the class?"], answer: 1, explain: "Move are before you to form a yes/no question." },
      { prompt: "What does also mean here?", options: ["At another time", "In addition", "For that reason"], answer: 1, explain: "Also adds another piece of information." }
    ]
  },
  {
    id: "a1-routine", level: "A1", unit: 2, title: "A day that works", theme: "Daily routines", time: "13 min",
    outcome: "Describe a simple weekday and ask when something happens.",
    scene: "You are comparing morning routines with a friend.",
    focus: { label: "Present simple", rule: "Use the present simple for habits and routines. Add -s or -es with he, she, and it. Use do/does for questions.", example: "Mina starts work at nine. What time do you start?", tip: "Frequency words usually come before the main verb: I usually walk." },
    words: [
      { word: "usually", kind: "adverb", meaning: "more often than not", example: "I usually eat breakfast at home." },
      { word: "leave", kind: "verb", meaning: "to go away from a place", example: "We leave the house at eight." },
      { word: "break", kind: "noun", meaning: "a short rest from work or study", example: "I take a break after lunch." },
      { word: "early", kind: "adverb", meaning: "before the usual or planned time", example: "She gets up early on Mondays." }
    ],
    reading: "Mina usually gets up at seven. She makes tea and checks her messages before breakfast. At eight, she leaves home and takes the bus to work. Her lunch break starts at one. After work, she sometimes walks by the river before going home.",
    speak: "Describe a normal weekday. Use usually, sometimes, or never at least once.",
    write: "Write four sentences about your morning. Add one time and one frequency word.",
    questions: [
      { prompt: "What time does Mina usually get up?", options: ["At six", "At seven", "At eight"], answer: 1, explain: "The first sentence says she gets up at seven." },
      { prompt: "Choose the correct sentence.", options: ["He leave at eight.", "He leaves at eight.", "He leaving at eight."], answer: 1, explain: "With he, add -s to the present-simple verb." },
      { prompt: "Where does Mina sometimes walk after work?", options: ["By the river", "To the market", "To the station"], answer: 0, explain: "The text says she sometimes walks by the river." }
    ]
  },
  {
    id: "a1-cafe", level: "A1", unit: 3, title: "A table by the window", theme: "Food & cafés", time: "14 min",
    outcome: "Order a drink or snack politely and understand a simple menu question.",
    scene: "You are choosing a snack at a small café.",
    focus: { label: "Would like + a / some", rule: "Use I'd like to order politely. Use a/an with one countable item; use some with an uncountable noun or plural countable nouns.", example: "I'd like a sandwich and some water, please.", tip: "A polite request can start with Could I have…?" },
    words: [
      { word: "menu", kind: "noun", meaning: "a list of food and drinks you can order", example: "Could I see the menu, please?" },
      { word: "still", kind: "adjective", meaning: "not sparkling; without bubbles", example: "I'd like still water." },
      { word: "available", kind: "adjective", meaning: "ready to be chosen or used", example: "Is the soup available today?" },
      { word: "bill", kind: "noun", meaning: "the amount of money you need to pay", example: "Could we have the bill, please?" }
    ],
    reading: "Welcome to Elm Café. Today we have tomato and lentil soup. We also have cheese sandwiches and fresh orange juice. Please order at the counter. A small table by the window is available. Ask a member of staff if you need a menu in large print.",
    speak: "Make a polite café order. Ask for one food item, one drink, and the bill.",
    write: "Write a three-line café dialogue. Use please and one polite request.",
    questions: [
      { prompt: "Where do customers order?", options: ["At the counter", "By the window", "At the door"], answer: 0, explain: "The notice says to order at the counter." },
      { prompt: "Which phrase is the most polite request?", options: ["Give me water.", "I want water now.", "Could I have some water, please?"], answer: 2, explain: "Could I have…? softens the request." },
      { prompt: "Choose the natural phrase.", options: ["a water", "some water", "an water"], answer: 1, explain: "Water is normally uncountable, so some water is natural." }
    ]
  },
  {
    id: "a1-town", level: "A1", unit: 4, title: "Find your way", theme: "Places & directions", time: "13 min",
    outcome: "Ask where a familiar place is and follow short directions.",
    scene: "A visitor is looking for the public library.",
    focus: { label: "There is / there are", rule: "Use there is with one thing and there are with more than one. Use next to, opposite, and between to describe position.", example: "There is a pharmacy opposite the library.", tip: "In directions, turn left/right and go straight are useful action phrases." },
    words: [
      { word: "opposite", kind: "preposition", meaning: "on the other side, facing something", example: "The bank is opposite the park." },
      { word: "corner", kind: "noun", meaning: "the place where two streets meet", example: "Turn left at the corner." },
      { word: "straight", kind: "adverb", meaning: "without turning left or right", example: "Go straight for two blocks." },
      { word: "nearby", kind: "adverb", meaning: "not far away", example: "There is a café nearby." }
    ],
    reading: "The library is on King Street. From the bus stop, go straight for one block and turn right at the corner. There is a bakery on your left. The library is opposite the small park, next to a pharmacy. It is easy to see because the front door is blue.",
    speak: "Give a visitor directions from a place you know. Use turn, straight, and one place word.",
    write: "Write directions from your home to a nearby shop, park, or station.",
    questions: [
      { prompt: "What is opposite the library?", options: ["A park", "A bakery", "A bus stop"], answer: 0, explain: "The library is opposite the small park." },
      { prompt: "Complete: ___ a bakery on your left.", options: ["There are", "There is", "They are"], answer: 1, explain: "Use there is with one singular place." },
      { prompt: "What do you do at the corner?", options: ["Turn right", "Take a bus", "Cross a bridge"], answer: 0, explain: "The directions say to turn right at the corner." }
    ]
  },
  {
    id: "a1-home", level: "A1", unit: 5, title: "A home to share", theme: "Family & home", time: "13 min",
    outcome: "Talk about people at home and describe a few familiar things.",
    scene: "You are showing a new friend around your home.",
    focus: { label: "Have got and possessives", rule: "Use have got or has got to talk about possessions. Use my, your, his, and her before a noun.", example: "My sister has got a blue desk. Her books are on the shelf.", tip: "Say I've got in everyday conversation; it means I have." },
    words: [
      { word: "shelf", kind: "noun", meaning: "a flat surface fixed to a wall or inside a cupboard", example: "The family photos are on the shelf." },
      { word: "quiet", kind: "adjective", meaning: "making very little sound", example: "My room is quiet in the morning." },
      { word: "share", kind: "verb", meaning: "to use or have something with another person", example: "I share a desk with my brother." },
      { word: "neighbour", kind: "noun", meaning: "a person who lives near you", example: "Our neighbour has a small garden." }
    ],
    reading: "Salma lives with her parents and two brothers in a flat near the park. She shares a room with her younger sister. They have got two desks, but only one bookcase. Salma's favourite place is the balcony. It is small and quiet, and her mother grows mint there.",
    speak: "Describe one room you know. Say who uses it and name two things in it.",
    write: "Write four simple sentences about a room. Use my, his, her, or their at least once.",
    questions: [
      { prompt: "Who shares a room with Salma?", options: ["Her younger sister", "Her neighbour", "Her mother"], answer: 0, explain: "Salma shares a room with her younger sister." },
      { prompt: "Choose the correct sentence.", options: ["He have got a desk.", "He has got a desk.", "He got has a desk."], answer: 1, explain: "Use has got with he, she, or it." },
      { prompt: "Where does Salma's mother grow mint?", options: ["On the balcony", "In the bookcase", "Near the park gate"], answer: 0, explain: "Her mother grows mint on the balcony." }
    ]
  },
  {
    id: "a1-now", level: "A1", unit: 6, title: "What is happening now?", theme: "Actions around you", time: "13 min",
    outcome: "Say what people are doing at the moment and ask a simple question.",
    scene: "You are waiting for a bus and describing what you can see.",
    focus: { label: "Present continuous", rule: "Use am, is, or are + verb-ing for an action happening now.", example: "A woman is reading, and two children are waiting for the bus.", tip: "Add -ing to the main verb: wait → waiting; sit → sitting." },
    words: [
      { word: "queue", kind: "noun", meaning: "a line of people waiting for something", example: "There is a short queue at the ticket desk." },
      { word: "carry", kind: "verb", meaning: "to hold something and take it with you", example: "He is carrying a red bag." },
      { word: "arrive", kind: "verb", meaning: "to reach a place", example: "The bus is arriving now." },
      { word: "umbrella", kind: "noun", meaning: "an object used to keep rain off you", example: "She is opening her umbrella." }
    ],
    reading: "A few people are waiting at the bus stop. A student is checking the time on her phone. An older man is carrying a paper bag, and two friends are talking quietly. The bus is turning into the street now. One person is opening an umbrella because it is starting to rain.",
    speak: "Look around or imagine a public place. Say three things people are doing.",
    write: "Write a short message about what is happening where you are or in an imagined scene.",
    questions: [
      { prompt: "What is the student doing?", options: ["Checking the time", "Opening an umbrella", "Buying a ticket"], answer: 0, explain: "The student is checking the time on her phone." },
      { prompt: "Complete: The friends ___ quietly.", options: ["talking", "are talking", "is talking"], answer: 1, explain: "Use are with the plural subject friends." },
      { prompt: "Why is one person opening an umbrella?", options: ["It is starting to rain.", "The bus is early.", "The paper bag is wet."], answer: 0, explain: "The last sentence says it is starting to rain." }
    ]
  },
  {
    id: "a1-shopping", level: "A1", unit: 7, title: "A few things to buy", theme: "Shops & everyday items", time: "14 min",
    outcome: "Ask for a simple item and understand basic prices and quantities.",
    scene: "You are buying a few things at a small neighbourhood shop.",
    focus: { label: "Countable and uncountable nouns", rule: "Use a or an with one countable item, plural -s with more than one, and some with an uncountable amount.", example: "I'd like an apple, two tomatoes, and some bread.", tip: "Ask How much? about a price or an uncountable amount; ask How many? about countable things." },
    words: [
      { word: "price", kind: "noun", meaning: "the amount of money needed to buy something", example: "The price is written beside each item." },
      { word: "change", kind: "noun", meaning: "money returned when you pay more than the cost", example: "Here is your change." },
      { word: "packet", kind: "noun", meaning: "a small container or wrapper for an item", example: "We need one packet of rice." },
      { word: "fresh", kind: "adjective", meaning: "recently made or picked and in good condition", example: "The shop has fresh oranges." }
    ],
    reading: "Nabil stops at the corner shop on his way home. He buys a packet of rice, four tomatoes, and a loaf of bread. The tomatoes are fresh, and the price is lower than at the supermarket. He pays with a ten-pound note and puts the change in his pocket.",
    speak: "Ask a shop assistant for two items and check the price of one.",
    write: "Write a short shopping list with three countable items and one uncountable item.",
    questions: [
      { prompt: "How many tomatoes does Nabil buy?", options: ["Four", "Two", "Ten"], answer: 0, explain: "The text says he buys four tomatoes." },
      { prompt: "Choose the natural phrase.", options: ["two rice", "two packet of rice", "two packets of rice"], answer: 2, explain: "Use packets in the plural when there are two." },
      { prompt: "Where does Nabil put his change?", options: ["In his pocket", "In the rice packet", "On the counter"], answer: 0, explain: "He puts the change in his pocket." }
    ]
  },
  {
    id: "a1-time", level: "A1", unit: 8, title: "A time that suits us", theme: "Days & simple plans", time: "13 min",
    outcome: "Name a day and time, then agree on a simple meeting.",
    scene: "You and a classmate are choosing a time to study together.",
    focus: { label: "At, on, and simple time questions", rule: "Use at with clock times, on with days, and ask What time…? to find a specific hour.", example: "Can we meet on Thursday at four?", tip: "Say half past four for 4:30 and a quarter to five for 4:45." },
    words: [
      { word: "calendar", kind: "noun", meaning: "a chart or list that shows days and dates", example: "I wrote the lesson on my calendar." },
      { word: "busy", kind: "adjective", meaning: "having many things to do", example: "I'm busy on Monday afternoon." },
      { word: "free", kind: "adjective", meaning: "available to do something", example: "Are you free after school?" },
      { word: "late", kind: "adverb", meaning: "after the expected or planned time", example: "The library closes late on Fridays." }
    ],
    reading: "Yara and Hany want to study together. Yara is busy on Tuesday, but she is free on Thursday after class. They agree to meet at four o'clock in the library. Hany writes the plan on his calendar and says he will bring the science notes.",
    speak: "Suggest a day and time for a short meeting. Ask if the other person is free.",
    write: "Write a two-line message that suggests a day, a time, and a place.",
    questions: [
      { prompt: "When are Yara and Hany meeting?", options: ["On Thursday at four", "On Tuesday at four", "On Thursday at five"], answer: 0, explain: "They agree to meet at four on Thursday." },
      { prompt: "Complete: We can meet ___ Friday ___ six.", options: ["at / on", "on / at", "in / at"], answer: 1, explain: "Use on with a day and at with a clock time." },
      { prompt: "What will Hany bring?", options: ["The science notes", "A calendar", "A library card"], answer: 0, explain: "Hany says he will bring the science notes." }
    ]
  },
  {
    id: "a2-weekend", level: "A2", unit: 1, title: "A weekend worth sharing", theme: "Past experiences", time: "15 min",
    outcome: "Tell someone what you did at the weekend and ask a follow-up question.",
    scene: "Two friends are catching up after a busy weekend.",
    focus: { label: "Past simple", rule: "Use the past simple for finished events. Regular verbs often take -ed; common irregular verbs have a different form.", example: "We visited the museum, then we ate by the river.", tip: "Use did + base verb in questions: What did you see?" },
    words: [
      { word: "exhibition", kind: "noun", meaning: "a public display of art or information", example: "The photo exhibition was free." },
      { word: "crowded", kind: "adjective", meaning: "full of many people", example: "The market was crowded on Saturday." },
      { word: "recommend", kind: "verb", meaning: "to say something is good and worth trying", example: "I recommend the small gallery." },
      { word: "wander", kind: "verb", meaning: "to walk around without a fixed plan", example: "We wandered through the old streets." }
    ],
    reading: "On Saturday, Hala and her cousin visited a photography exhibition. It was not crowded, so they took their time. Afterward, they wandered through the old market and found a small bakery. They ate outside and talked until sunset. Hala said she would recommend the exhibition to her friends.",
    speak: "Tell a friend about one thing you did recently. Ask them, What did you do?",
    write: "Write a short message about a recent outing. Include where you went and one thing you enjoyed.",
    questions: [
      { prompt: "What did Hala visit?", options: ["A photography exhibition", "A theatre show", "A history lesson"], answer: 0, explain: "Hala and her cousin visited a photography exhibition." },
      { prompt: "Choose the correct question.", options: ["What did you saw?", "What did you see?", "What you did see?"], answer: 1, explain: "After did, use the base form see." },
      { prompt: "Why could they take their time?", options: ["The exhibition was not crowded.", "The bakery was closed.", "They arrived after sunset."], answer: 0, explain: "The text says it was not crowded." }
    ]
  },
  {
    id: "a2-plans", level: "A2", unit: 2, title: "Plans for a free afternoon", theme: "Plans & invitations", time: "14 min",
    outcome: "Invite someone, accept or decline politely, and explain a plan.",
    scene: "You are planning a relaxed afternoon with a friend.",
    focus: { label: "Going to for plans", rule: "Use be going to + base verb for a plan or intention. Use the present continuous for an arrangement with a fixed time.", example: "I'm going to visit the book fair. We're meeting at three.", tip: "A soft decline often gives a brief reason and another suggestion." },
    words: [
      { word: "available", kind: "adjective", meaning: "free to do something at a particular time", example: "Are you available on Friday?" },
      { word: "appointment", kind: "noun", meaning: "an arranged meeting at a set time", example: "I have an appointment at four." },
      { word: "perhaps", kind: "adverb", meaning: "possibly; maybe", example: "Perhaps we can meet on Sunday." },
      { word: "join", kind: "verb", meaning: "to come with someone and take part", example: "Would you like to join us?" }
    ],
    reading: "Omar sends Leila a message: I'm going to visit the book fair this afternoon. Would you like to join me? Leila has an appointment at two, but she is free later. They are meeting outside the main entrance at four. Leila is going to bring a notebook to write down book titles.",
    speak: "Invite a friend to do something. If you cannot go, decline kindly and suggest another time.",
    write: "Write a text message with an invitation, a time, and a polite reply.",
    questions: [
      { prompt: "When are Omar and Leila meeting?", options: ["At two", "At four", "At six"], answer: 1, explain: "They are meeting at four outside the entrance." },
      { prompt: "Which sentence describes a plan?", options: ["I'm going to visit the book fair.", "I visited the book fair yesterday.", "I visit the book fair every week."], answer: 0, explain: "Going to expresses an intention or plan." },
      { prompt: "Why is Leila busy at two?", options: ["She has an appointment.", "She is at the book fair.", "She is writing a notebook."], answer: 0, explain: "The message says she has an appointment at two." }
    ]
  },
  {
    id: "a2-shopping", level: "A2", unit: 3, title: "Choose what fits", theme: "Shopping & comparisons", time: "15 min",
    outcome: "Compare options and ask about size, price, or suitability.",
    scene: "You are choosing a practical bag for daily travel.",
    focus: { label: "Comparatives", rule: "Use -er or more + adjective to compare two things. Use than to introduce the second item.", example: "This bag is lighter than that one, but it is more expensive.", tip: "Some common forms change: good → better; bad → worse." },
    words: [
      { word: "durable", kind: "adjective", meaning: "strong and able to last a long time", example: "This material is durable." },
      { word: "fit", kind: "verb", meaning: "to be the right size or shape", example: "Does the laptop fit inside?" },
      { word: "refund", kind: "noun", meaning: "money returned after you give an item back", example: "The shop offers a refund within a week." },
      { word: "compare", kind: "verb", meaning: "to look at how things are similar or different", example: "Let's compare the two prices." }
    ],
    reading: "Nadia compares two backpacks. The green one is cheaper and lighter, but the blue one is more durable. Her laptop fits in both bags. The blue backpack has a wider strap, so it feels more comfortable on a long walk. Nadia checks the refund policy before she chooses.",
    speak: "Compare two things you use every day. Say which is easier, cheaper, or more useful and why.",
    write: "Write a short comparison of two places, objects, or ways to travel.",
    questions: [
      { prompt: "Which bag is more durable?", options: ["The green one", "The blue one", "Both are described as equally durable"], answer: 1, explain: "The text says the blue one is more durable." },
      { prompt: "Choose the correct comparison.", options: ["more cheaper", "cheaper than", "cheap than"], answer: 1, explain: "The comparative form cheaper is followed by than." },
      { prompt: "Why does the blue bag feel more comfortable?", options: ["It has a wider strap.", "It is smaller.", "It has a lower price."], answer: 0, explain: "A wider strap makes it feel more comfortable on a long walk." }
    ]
  },
  {
    id: "a2-travel", level: "A2", unit: 4, title: "A smoother journey", theme: "Travel & requests", time: "14 min",
    outcome: "Ask for help with a ticket or a travel problem in a polite way.",
    scene: "A traveller needs to change a train ticket.",
    focus: { label: "Can and could", rule: "Use can for ability or a direct request. Could you…? is a polite way to ask someone to help.", example: "Could you tell me which platform I need?", tip: "Say the problem first, then make one clear request." },
    words: [
      { word: "platform", kind: "noun", meaning: "the raised area beside a train where passengers wait", example: "The train leaves from platform four." },
      { word: "delay", kind: "noun", meaning: "a situation in which something happens later than planned", example: "There is a short delay." },
      { word: "return", kind: "adjective", meaning: "going back to the place where a journey started", example: "I'd like a return ticket, please." },
      { word: "receipt", kind: "noun", meaning: "a written record that shows you paid", example: "Keep your receipt after buying the ticket." }
    ],
    reading: "Mariam arrives at the station early, but her train is delayed. She goes to the information desk. ‘Could you help me change my return ticket?’ she asks. The assistant checks the receipt and finds a later train. He tells her the new platform and prints an updated ticket.",
    speak: "Explain a travel problem and ask a staff member for one piece of help.",
    write: "Write a short exchange at a station. Include a problem, a polite request, and a helpful answer.",
    questions: [
      { prompt: "Where does Mariam ask for help?", options: ["At the information desk", "On the platform", "On the train"], answer: 0, explain: "She goes to the information desk." },
      { prompt: "Which request sounds polite?", options: ["Change my ticket.", "Could you help me change my ticket?", "You change my ticket."], answer: 1, explain: "Could you…? is a polite request form." },
      { prompt: "What does the assistant give Mariam?", options: ["A new receipt", "An updated ticket", "A map of the city"], answer: 1, explain: "He prints an updated ticket." }
    ]
  },
  {
    id: "a2-home", level: "A2", unit: 5, title: "Make yourself at home", theme: "Home & community", time: "15 min",
    outcome: "Describe a place to stay and ask about what it provides.",
    scene: "You are asking a host about a room before a short visit.",
    focus: { label: "Some, any, and enough", rule: "Use some in positive statements and any in many questions or negative statements. Enough means as much or as many as needed.", example: "There are some clean towels, but there aren't enough cups.", tip: "Use enough before a plural noun: enough chairs; after an adjective: warm enough." },
    words: [
      { word: "host", kind: "noun", meaning: "a person who welcomes guests", example: "Our host showed us the kitchen." },
      { word: "towel", kind: "noun", meaning: "a piece of cloth used for drying", example: "There are clean towels in the bathroom." },
      { word: "available", kind: "adjective", meaning: "ready to use or free to be chosen", example: "Is a parking space available?" },
      { word: "nearby", kind: "adverb", meaning: "not far away", example: "There is a bus stop nearby." }
    ],
    reading: "Rana books a room in a family guesthouse. The host says there are some clean towels in the bathroom and a small table beside the bed. There isn't a lift, but the room is on the first floor. A bus stop is nearby, and there are enough shops on the main street for everyday needs.",
    speak: "Ask a host two polite questions about a room or a place to stay.",
    write: "Write a short message asking about two things a guesthouse provides.",
    questions: [
      { prompt: "Where is the room?", options: ["On the first floor", "Beside the bus stop", "Above the main shop"], answer: 0, explain: "The host says it is on the first floor." },
      { prompt: "Choose the correct question.", options: ["Are there any clean towels?", "Are there some clean towels?", "Is there any clean towels?"], answer: 0, explain: "Any is natural in this information question, and towels is plural." },
      { prompt: "What does nearby mean?", options: ["Not far away", "Open all night", "Very expensive"], answer: 0, explain: "Nearby means not far away." }
    ]
  },
  {
    id: "a2-health", level: "A2", unit: 6, title: "A helpful visit", theme: "Health & services", time: "15 min",
    outcome: "Explain a simple problem and understand practical advice.",
    scene: "You are speaking with a pharmacist about a mild seasonal cold.",
    focus: { label: "Should and shouldn't", rule: "Use should + base verb to give advice. Use shouldn't for advice against an action.", example: "You should drink water, but you shouldn't take more than the label says.", tip: "Advice is not the same as a rule: should is softer than must." },
    words: [
      { word: "symptom", kind: "noun", meaning: "a change that may show you are unwell", example: "A sore throat is a common symptom." },
      { word: "label", kind: "noun", meaning: "printed information attached to a product", example: "Read the label before using the medicine." },
      { word: "appointment", kind: "noun", meaning: "an arranged meeting at a set time", example: "She made an appointment with the doctor." },
      { word: "rest", kind: "noun", meaning: "time when you stop work or activity", example: "A quiet rest may help you feel better." }
    ],
    reading: "Tarek has a sore throat and feels tired, so he visits a pharmacist. The pharmacist asks how long he has felt this way and reminds him to read the medicine label carefully. She says he should drink water and get some rest. If he feels worse or the problem lasts, he should contact a doctor.",
    speak: "Describe a mild, familiar problem and ask what a person recommends.",
    write: "Write a short advice note with two should sentences and one shouldn't sentence.",
    questions: [
      { prompt: "What does the pharmacist ask Tarek?", options: ["How long he has felt this way", "How much the medicine costs", "Where he bought his water"], answer: 0, explain: "She asks how long he has felt this way." },
      { prompt: "Choose the correct advice.", options: ["You should to rest.", "You should rest.", "You should resting."], answer: 1, explain: "Use the base verb after should." },
      { prompt: "When should Tarek contact a doctor?", options: ["If he feels worse or it lasts", "Before reading the label", "Only after he drinks water"], answer: 0, explain: "The pharmacist advises contacting a doctor if the problem worsens or lasts." }
    ]
  },
  {
    id: "a2-messages", level: "A2", unit: 7, title: "A message with a clear plan", theme: "Messages & arrangements", time: "15 min",
    outcome: "Write a short update with a reason, a change, and a next step.",
    scene: "A study group needs to move a meeting because the room is closed.",
    focus: { label: "Because, so, and then", rule: "Use because to give a reason, so to introduce a result, and then to show the next step.", example: "The room is closed, so we will meet online because it is easier.", tip: "A short message is clear when each sentence has one job." },
    words: [
      { word: "reschedule", kind: "verb", meaning: "to arrange something for a different time", example: "We need to reschedule the meeting." },
      { word: "notice", kind: "noun", meaning: "a short message that gives information", example: "There is a notice on the classroom door." },
      { word: "confirm", kind: "verb", meaning: "to say that a plan or detail is correct", example: "Please confirm the new time." },
      { word: "instead", kind: "adverb", meaning: "in place of another choice", example: "We can meet online instead." }
    ],
    reading: "The study group planned to meet in room 12, but a notice says the room is closed today. Salma sends a message: “We need to reschedule because the classroom is unavailable. Let's meet online at five instead, so we can finish the history notes. Please confirm if that time works for you.”",
    speak: "Explain a small change to a plan and suggest one alternative.",
    write: "Write a short group message with a reason, a new plan, and a request for confirmation.",
    questions: [
      { prompt: "Why does the group need to change its plan?", options: ["The classroom is closed", "The notes are finished", "The meeting is at five"], answer: 0, explain: "The room is closed today." },
      { prompt: "Choose the sentence that gives a result.", options: ["Because the room is closed.", "The room is closed, so we will meet online.", "Then the room is closed."], answer: 1, explain: "So introduces the result of the room being closed." },
      { prompt: "What does Salma ask the group to do?", options: ["Confirm the new time", "Open room 12", "Bring a history book"], answer: 0, explain: "She asks them to confirm if five works." }
    ]
  },
  {
    id: "a2-experiences", level: "A2", unit: 8, title: "Trying something new", theme: "Experiences & interests", time: "16 min",
    outcome: "Talk about a recent experience and ask someone about theirs.",
    scene: "Two classmates are comparing activities they have tried.",
    focus: { label: "Have you ever…? and past simple", rule: "Use Have you ever + past participle to ask about life experience. Use the past simple to say when a finished event happened.", example: "Have you ever tried pottery? I tried it last month.", tip: "The experience question does not name a time; the follow-up can." },
    words: [
      { word: "experience", kind: "noun", meaning: "something that happens to you or that you do", example: "It was a new experience for me." },
      { word: "workshop", kind: "noun", meaning: "a short class where people learn by doing", example: "We joined a pottery workshop." },
      { word: "beginner", kind: "noun", meaning: "a person who is learning a skill for the first time", example: "The class is suitable for beginners." },
      { word: "recently", kind: "adverb", meaning: "not long ago", example: "I recently learned to bake bread." }
    ],
    reading: "Mona asks her classmate, ‘Have you ever made something from clay?’ He says he has tried pottery once. He went to a beginner workshop recently with his cousin. They made small bowls, and the teacher showed them how to paint the clay. Mona has never tried pottery, but she would like to join next time.",
    speak: "Ask a partner whether they have tried an activity. If they have, ask when they did it.",
    write: "Write three sentences about one thing you have tried or would like to try.",
    questions: [
      { prompt: "What did Mona's classmate make?", options: ["Small bowls", "Paint brushes", "A new workshop"], answer: 0, explain: "They made small bowls at the workshop." },
      { prompt: "Choose the correct experience question.", options: ["Have you ever tried pottery?", "Did you ever try pottery tomorrow?", "Have you ever try pottery?"], answer: 0, explain: "Use have + past participle for this experience question." },
      { prompt: "When did he go to the workshop?", options: ["Recently", "Next month", "Every weekend"], answer: 0, explain: "The text says he went recently." }
    ]
  },
  {
    id: "b1-story", level: "B1", unit: 1, title: "The day the lights went out", theme: "Stories & events", time: "17 min",
    outcome: "Tell a past story with a clear sequence and explain what was happening.",
    scene: "A neighbourhood has a short power cut during a storm.",
    focus: { label: "Past simple and past continuous", rule: "Use the past continuous for an action in progress. Use the past simple for a shorter event that interrupts it.", example: "We were making dinner when the lights went out.", tip: "While often introduces the longer background action; when often introduces the interruption." },
    words: [
      { word: "flicker", kind: "verb", meaning: "to shine or move unsteadily for a short time", example: "The kitchen lights flickered twice." },
      { word: "neighbourhood", kind: "noun", meaning: "an area of a town where people live", example: "The whole neighbourhood was quiet." },
      { word: "candle", kind: "noun", meaning: "a wax object that gives light when its wick burns", example: "We found a candle in a drawer." },
      { word: "unexpected", kind: "adjective", meaning: "not planned or predicted", example: "The power cut was unexpected." }
    ],
    reading: "The storm was getting louder while Dina was preparing dinner. Suddenly, the lights flickered and went out. She found a candle, and her younger brother brought a torch from the hallway. Their neighbours were checking the street, so Dina called to ask if everyone was safe. The electricity returned twenty minutes later. The unexpected pause turned into a quiet evening of stories.",
    speak: "Tell a short story about an unexpected moment. Set the scene, describe what happened, and say how it ended.",
    write: "Write a 90–120 word story. Use while or when to connect a background action and an event.",
    questions: [
      { prompt: "What was Dina doing when the lights went out?", options: ["Preparing dinner", "Checking the street", "Looking for a torch"], answer: 0, explain: "The text says she was preparing dinner." },
      { prompt: "Which verb form shows an action in progress?", options: ["went out", "was preparing", "returned"], answer: 1, explain: "Was preparing is the past continuous." },
      { prompt: "What did Dina's brother bring from the hallway?", options: ["A torch", "A candle", "A paper bag"], answer: 0, explain: "He brought a torch from the hallway." }
    ]
  },
  {
    id: "b1-opinions", level: "B1", unit: 2, title: "An opinion with a reason", theme: "Opinions & discussion", time: "18 min",
    outcome: "State a view, support it with a reason, and acknowledge another point of view.",
    scene: "A group is deciding whether to add a quiet study area to a community centre.",
    focus: { label: "Linking ideas", rule: "Use because to give a reason, although to show contrast, and so to introduce a result.", example: "Although the room is small, it could help people study, so I support the idea.", tip: "A clear opinion is stronger when the reason connects directly to it." },
    words: [
      { word: "benefit", kind: "noun", meaning: "a helpful or positive result", example: "One benefit is a quieter place to read." },
      { word: "however", kind: "adverb", meaning: "used to introduce a different point", example: "The room is useful; however, it needs good lighting." },
      { word: "support", kind: "verb", meaning: "to agree with or help an idea", example: "I support the proposal." },
      { word: "concern", kind: "noun", meaning: "a worry about a possible problem", example: "Cost is one concern for the group." }
    ],
    reading: "The group agreed that a quiet study area could benefit people who do not have a calm place at home. Some members were concerned about the cost of furniture. However, a local school offered several spare desks. The group decided to test the idea for one month and collect feedback before making a long-term plan.",
    speak: "Give your view on a familiar community idea. Include a reason and one possible concern.",
    write: "Write a paragraph that supports or questions the study-area plan. Use because, although, or however.",
    questions: [
      { prompt: "What was one concern?", options: ["The cost of furniture", "The number of books", "The size of the school"], answer: 0, explain: "Some members were concerned about furniture costs." },
      { prompt: "What does however signal?", options: ["A contrast", "A sequence", "A definition"], answer: 0, explain: "However introduces a different or contrasting point." },
      { prompt: "How will the group evaluate the idea?", options: ["Test it for a month and collect feedback", "Buy new furniture immediately", "Move the study area to a school"], answer: 0, explain: "They decided to run a one-month test and gather feedback." }
    ]
  },
  {
    id: "b1-work", level: "B1", unit: 3, title: "A clearer handover", theme: "Work & study", time: "18 min",
    outcome: "Explain a process and identify the person or thing a detail refers to.",
    scene: "A student team is handing a project to a new group.",
    focus: { label: "Defining relative clauses", rule: "Use who for people and that/which for things to add identifying information without starting a new sentence.", example: "The folder that contains the latest design is on the desk.", tip: "The clause answers which person? or which thing?" },
    words: [
      { word: "handover", kind: "noun", meaning: "the act of giving responsibility or information to someone else", example: "The handover includes a short checklist." },
      { word: "draft", kind: "noun", meaning: "an early version that may still change", example: "Please label the document as a draft." },
      { word: "reliable", kind: "adjective", meaning: "able to be trusted to work well or be correct", example: "Use a reliable source for the figures." },
      { word: "update", kind: "noun", meaning: "new information about progress or changes", example: "The team shared a weekly update." }
    ],
    reading: "Before the presentation, the team prepared a handover folder. It contains the final slides, a draft script, and a checklist that explains who is responsible for each task. The notes that Lina wrote include links to reliable sources. A short update from the new group will help everyone see what still needs attention.",
    speak: "Explain how you would hand a task to another person. Name the file or note that they should check first.",
    write: "Write a six-step handover note for a school project. Include one sentence with who and one with that or which.",
    questions: [
      { prompt: "What explains who is responsible for each task?", options: ["The checklist", "The draft script", "The weekly update"], answer: 0, explain: "The checklist explains task responsibility." },
      { prompt: "Choose the correct relative word: The student ___ wrote the notes…", options: ["who", "where", "which"], answer: 0, explain: "Use who for a person." },
      { prompt: "Why does the team want an update?", options: ["To see what still needs attention", "To replace the final slides", "To remove the source links"], answer: 0, explain: "The new group's update will show remaining work." }
    ]
  },
  {
    id: "b1-environment", level: "B1", unit: 4, title: "A small change, a shared result", theme: "Choices & the environment", time: "18 min",
    outcome: "Describe a likely result and compare practical actions people can take.",
    scene: "Neighbours are choosing one change to reduce waste at a local event.",
    focus: { label: "First conditional", rule: "Use if + present simple for a possible condition, then will + base verb for its likely result.", example: "If we provide refill points, visitors will use fewer plastic cups.", tip: "Use unless to mean if not: We will run out unless we order more." },
    words: [
      { word: "refill", kind: "verb", meaning: "to fill something again", example: "Visitors can refill their bottles." },
      { word: "reusable", kind: "adjective", meaning: "able to be used again many times", example: "Bring a reusable cup." },
      { word: "reduce", kind: "verb", meaning: "to make something smaller or use less of it", example: "The plan could reduce waste." },
      { word: "estimate", kind: "verb", meaning: "to make a careful guess using available information", example: "We estimate how many cups we need." }
    ],
    reading: "The neighbourhood group expects many visitors at its summer event. If the organisers add two water refill points, people will be able to use their own bottles. The group will also offer reusable cups for a small deposit. If visitors return the cups, the team will wash and use them again. They will estimate demand after the first event and adjust the plan.",
    speak: "Suggest one realistic change that could reduce waste at school or in your neighbourhood. Explain the likely result.",
    write: "Write a short proposal with two if-clauses and one practical limitation.",
    questions: [
      { prompt: "What happens if visitors return the cups?", options: ["The team will wash and reuse them.", "The event will close early.", "The group will stop offering water."], answer: 0, explain: "The text says the cups will be washed and used again." },
      { prompt: "Choose the correct first conditional.", options: ["If it will rain, we cancel.", "If it rains, we will move inside.", "If it rained, we will move inside."], answer: 1, explain: "Use present simple after if and will in the result clause." },
      { prompt: "Why will the group estimate demand?", options: ["To adjust the plan after the first event", "To count the number of neighbourhoods", "To choose a new event date"], answer: 0, explain: "The estimate helps the group adjust its plan." }
    ]
  },
  {
    id: "b1-advice", level: "B1", unit: 5, title: "Advice with a clear reason", theme: "Everyday problems", time: "18 min",
    outcome: "Explain a problem and compare advice with rules or responsibilities.",
    scene: "A student is trying to balance study, rest, and a part-time job.",
    focus: { label: "Should, have to, and could", rule: "Use should for advice, have to for an obligation, and could for one possible suggestion.", example: "You should plan a break; you have to finish the report; you could ask for help.", tip: "Choose the modal that matches the strength of the idea, not just the grammar." },
    words: [
      { word: "priority", kind: "noun", meaning: "something that is more important than other things", example: "Sleep is a priority during a busy week." },
      { word: "deadline", kind: "noun", meaning: "the latest time by which work must be finished", example: "The report deadline is Friday." },
      { word: "manageable", kind: "adjective", meaning: "possible to deal with successfully", example: "A short checklist makes the task manageable." },
      { word: "postpone", kind: "verb", meaning: "to arrange for something to happen later", example: "They decided to postpone the meeting." }
    ],
    reading: "Rami has two assignments due on Friday and extra shifts at work this week. His tutor says he should list the tasks by priority and divide the report into smaller steps. He has to attend his work shifts, but he could ask a classmate to review one draft. Rami decides to postpone a weekend trip until the deadlines have passed.",
    speak: "Give a friend two suggestions for managing a busy week. Explain one reason.",
    write: "Write a short plan for handling a busy week. Use should, have to, and could accurately.",
    questions: [
      { prompt: "What does the tutor suggest first?", options: ["List tasks by priority", "Postpone every assignment", "Add extra work shifts"], answer: 0, explain: "The tutor says to list tasks by priority." },
      { prompt: "Which phrase expresses an obligation?", options: ["could ask", "should list", "has to attend"], answer: 2, explain: "Have to marks an obligation in the situation." },
      { prompt: "Why does Rami postpone the trip?", options: ["He wants to finish the deadlines first", "His tutor is going on the trip", "The weekend has been cancelled"], answer: 0, explain: "He postpones it until the deadlines have passed." }
    ]
  },
  {
    id: "b1-experiences", level: "B1", unit: 6, title: "What has changed?", theme: "Experience & change", time: "18 min",
    outcome: "Describe a change over time and give a specific example from the past.",
    scene: "A community volunteer is describing a reading club that has grown.",
    focus: { label: "Present perfect and past simple", rule: "Use the present perfect for a past change connected to now. Use the past simple with a finished time or a specific past event.", example: "The club has grown this year. It started with six readers in March.", tip: "Do not pair a finished time such as yesterday with the present perfect." },
    words: [
      { word: "volunteer", kind: "noun", meaning: "a person who offers time to help without being paid", example: "A volunteer welcomed new readers." },
      { word: "regular", kind: "adjective", meaning: "happening often or at the same time", example: "The club now has regular meetings." },
      { word: "membership", kind: "noun", meaning: "the people or status of belonging to a group", example: "Membership has doubled since spring." },
      { word: "expand", kind: "verb", meaning: "to become larger or include more", example: "The club plans to expand its activities." }
    ],
    reading: "The Riverside Reading Club has changed a lot this year. It began in March with six members who met once a month. Since then, a volunteer has organised regular weekly meetings, and the group has welcomed readers from two nearby schools. Last Friday, they held their first book exchange. The club is now planning to expand its children’s shelf.",
    speak: "Describe one change in a group, place, or skill, then give a specific past example.",
    write: "Write a short update about a project. Include one present-perfect sentence and one past-simple sentence with a finished time.",
    questions: [
      { prompt: "When did the club begin?", options: ["In March", "Last Friday", "This morning"], answer: 0, explain: "The club began in March." },
      { prompt: "Choose the correct sentence with a finished time.", options: ["They have held an exchange last Friday.", "They held an exchange last Friday.", "They hold an exchange last Friday."], answer: 1, explain: "Use the past simple with the finished time last Friday." },
      { prompt: "What is the club planning to expand?", options: ["Its children's shelf", "The nearby schools", "The monthly meeting"], answer: 0, explain: "It plans to expand its children's shelf." }
    ]
  },
  {
    id: "b1-media", level: "B1", unit: 7, title: "Check the story behind a claim", theme: "Media & information", time: "19 min",
    outcome: "Separate a claim from supporting evidence and describe a careful next step.",
    scene: "A class group receives an eye-catching message about a local event.",
    focus: { label: "Reporting information carefully", rule: "Use say or report to introduce what a source claims. Use that to connect the claim, and identify who published it before treating it as fact.", example: "The post says that the event starts at six, but the organiser lists seven.", tip: "A confident headline is not the same as evidence; check the original source and date." },
    words: [
      { word: "claim", kind: "noun", meaning: "a statement that something is true, especially before it is checked", example: "The post makes a claim about the opening time." },
      { word: "source", kind: "noun", meaning: "a person or place that provides information", example: "Check the source of the announcement." },
      { word: "evidence", kind: "noun", meaning: "information that helps show whether an idea is true", example: "The notice gives evidence for the new date." },
      { word: "reliable", kind: "adjective", meaning: "able to be trusted to give correct information", example: "The official page is a reliable source for the schedule." }
    ],
    reading: "A message shared in the class group says the science fair will open at six and that entry is free. The school’s official notice lists seven o'clock and asks visitors to register first. The message has no date or named source. Before forwarding it, Huda checks the school notice and shares its link with the group.",
    speak: "Explain how you would check an unfamiliar claim before sharing it.",
    write: "Write a short note that reports a claim, identifies one source, and explains what still needs checking.",
    questions: [
      { prompt: "According to the official notice, what happens at six and seven?", options: ["Registration begins at six; the event opens at seven.", "The event opens at six; registration begins at seven.", "Both registration and the event begin at six."], answer: 0, explain: "The notice says registration begins at six and the event opens at seven." },
      { prompt: "Which statement is supported by a named source?", options: ["The official school notice lists seven o'clock.", "Everyone says it starts at six.", "A confident headline proves the time."], answer: 0, explain: "The text identifies the school's official notice as the source." },
      { prompt: "What does Huda do before forwarding information?", options: ["Checks the school notice", "Changes the event time", "Removes the registration step"], answer: 0, explain: "She checks the official notice and shares its link." }
    ]
  },
  {
    id: "b1-solutions", level: "B1", unit: 8, title: "Find a workable solution", theme: "Suggestions & decisions", time: "19 min",
    outcome: "Compare possible solutions and explain which one seems most practical.",
    scene: "A school club is deciding how to reduce long waits at its weekly book table.",
    focus: { label: "Second conditional for imagined options", rule: "Use if + past simple and would + base verb to explore an imagined or less certain option.", example: "If we used a sign-up list, visitors would know when to return.", tip: "The past form here describes a hypothetical idea, not necessarily past time." },
    words: [
      { word: "trade-off", kind: "noun", meaning: "a balance in which gaining one thing may mean giving up another", example: "The trade-off is less choice at each table." },
      { word: "practical", kind: "adjective", meaning: "likely to work well in a real situation", example: "A short sign-up list is practical." },
      { word: "option", kind: "noun", meaning: "one possible choice", example: "The group discussed two options." },
      { word: "fair", kind: "adjective", meaning: "treating people in a reasonable and equal way", example: "A time limit could make the system fair." }
    ],
    reading: "The book table is popular, but some visitors wait a long time. One idea is a sign-up list; another is a short time limit for each visitor. The list would make the order clear, although it might take a volunteer to manage it. A time limit would be easier to run, but visitors might feel rushed. The club plans to test the list for two weeks and ask people what they think.",
    speak: "Compare two possible ways to solve a small problem. Choose one and give a reason.",
    write: "Write a brief proposal with one if-sentence, one advantage, and one possible drawback.",
    questions: [
      { prompt: "What will the club test first?", options: ["A sign-up list", "A new book table", "A longer waiting line"], answer: 0, explain: "The group plans to test the list for two weeks." },
      { prompt: "Choose the correct hypothetical sentence.", options: ["If we use a list, people would know.", "If we used a list, people would know.", "If we would use a list, people knew."], answer: 1, explain: "Use past simple after if and would + base verb in the result." },
      { prompt: "What is one possible drawback of the sign-up list?", options: ["A volunteer might need to manage it", "Visitors would have no books", "The table would close permanently"], answer: 0, explain: "The text says the list might need a volunteer to manage it." }
    ]
  }
];

export const lessons = balanceQuestionPositions(draftLessons, 31037);

export const getLesson = (id) => lessons.find((lesson) => lesson.id === id);

export function normalizeText(value) {
  return String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function searchLessons(query, level = "all") {
  const needle = normalizeText(query);
  return lessons.filter((lesson) => {
    const levelMatch = level === "all" || lesson.level === level;
    const haystack = normalizeText([lesson.title, lesson.theme, lesson.outcome, lesson.scene, lesson.level, ...lesson.words.flatMap((word) => [word.word, word.meaning])].join(" "));
    return levelMatch && (!needle || haystack.includes(needle));
  });
}

export function getScore(answers, questions) {
  return answers.reduce((total, answer, index) => total + (answer === questions[index]?.answer ? 1 : 0), 0);
}
