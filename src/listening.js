import { balanceQuestionPositions } from "./question-order.js";

const drafts = [
  {
    id: "a1-hello",
    script: "Sam arrives early at a design workshop. Noor says, ‘Hello, I’m Noor. Is this your first class?’ Sam says yes. He is from Alexandria, and he likes drawing. Noor says they can sit together.",
    questions: [
      { prompt: "Where is Sam from?", options: ["Alexandria", "Cairo", "Aswan"], answer: 0, explain: "Sam says he is from Alexandria." },
      { prompt: "What does Sam enjoy?", options: ["Swimming", "Drawing", "Cooking"], answer: 1, explain: "Sam says he likes drawing." }
    ]
  },
  {
    id: "a1-routine",
    script: "Mina gets up at seven on weekdays. She makes tea, eats breakfast, and leaves home at eight. Her bus takes twenty minutes. After work, she often walks by the river.",
    questions: [
      { prompt: "What time does Mina leave home?", options: ["At seven", "At eight", "At nine"], answer: 1, explain: "She leaves home at eight." },
      { prompt: "Where does Mina often walk?", options: ["By the river", "Near the station", "In the park"], answer: 0, explain: "She often walks by the river after work." }
    ]
  },
  {
    id: "a1-cafe",
    script: "A customer asks for a small cheese sandwich and still water. The café has orange juice too, but the customer chooses water. The server says the order will be ready in five minutes.",
    questions: [
      { prompt: "What does the customer order to eat?", options: ["Tomato soup", "A cheese sandwich", "A cake"], answer: 1, explain: "The customer asks for a cheese sandwich." },
      { prompt: "How long will the order take?", options: ["Five minutes", "Ten minutes", "Fifteen minutes"], answer: 0, explain: "The server says it will be ready in five minutes." }
    ]
  },
  {
    id: "a1-town",
    script: "A visitor asks for the library. A woman says, ‘Go straight for one block, then turn right at the bakery.’ The library is opposite a small park, next to a pharmacy.",
    questions: [
      { prompt: "Where should the visitor turn right?", options: ["At the bakery", "At the pharmacy", "At the library"], answer: 0, explain: "The woman says to turn right at the bakery." },
      { prompt: "What is opposite the library?", options: ["A station", "A small park", "A café"], answer: 1, explain: "The library is opposite a small park." }
    ]
  },
  {
    id: "a1-home",
    script: "Omar shows Lina his room. He shares the room with his brother, but each of them has a desk. Lina says the room is quiet in the morning. Omar keeps his books on a shelf near the window.",
    questions: [
      { prompt: "Who shares Omar’s room?", options: ["His cousin", "His brother", "His neighbour"], answer: 1, explain: "Omar shares the room with his brother." },
      { prompt: "Where are Omar’s books?", options: ["In a bag", "On a shelf", "Under the desk"], answer: 1, explain: "He keeps them on a shelf near the window." }
    ]
  },
  {
    id: "a1-now",
    script: "The class is outside today. Hana is taking a photo of a flower, while her friend is reading the map. Their teacher is standing near the garden gate. They are looking for a quiet place to sit.",
    questions: [
      { prompt: "What is Hana doing?", options: ["Taking a photo", "Reading the map", "Opening the gate"], answer: 0, explain: "Hana is taking a photo of a flower." },
      { prompt: "Where is the teacher?", options: ["By the garden gate", "Inside the classroom", "Near the bus"], answer: 0, explain: "The teacher is standing near the garden gate." }
    ]
  },
  {
    id: "a1-shopping",
    script: "Nadia needs two notebooks and a blue pen. The shop has red pens as well, but she does not buy one. She pays at the counter and puts the receipt in her bag.",
    questions: [
      { prompt: "What colour pen does Nadia buy?", options: ["Blue", "Red", "Black"], answer: 0, explain: "Nadia needs a blue pen." },
      { prompt: "Where does she put the receipt?", options: ["In her pocket", "In her bag", "On the counter"], answer: 1, explain: "She puts the receipt in her bag." }
    ]
  },
  {
    id: "a1-time",
    script: "Maha is free on Thursday afternoon, but not on Friday. She suggests meeting at four outside the library. Her friend agrees and says she will bring the book they need.",
    questions: [
      { prompt: "When is Maha free?", options: ["Thursday afternoon", "Friday morning", "Saturday evening"], answer: 0, explain: "Maha says she is free on Thursday afternoon." },
      { prompt: "Where will they meet?", options: ["At the café", "Outside the library", "At the bus stop"], answer: 1, explain: "They plan to meet outside the library." }
    ]
  },
  {
    id: "a2-weekend",
    script: "Last Saturday, Youssef visited a small garden with his cousins. They took sandwiches because the café was closed. It rained for a short time, so they waited under a tree before walking home.",
    questions: [
      { prompt: "Who went with Youssef?", options: ["His cousins", "His neighbours", "His classmates"], answer: 0, explain: "Youssef visited the garden with his cousins." },
      { prompt: "Why did they wait under a tree?", options: ["They were tired", "It was raining", "The garden was closing"], answer: 1, explain: "They waited there while it rained." }
    ]
  },
  {
    id: "a2-plans",
    script: "Salma and Kareem want to visit the history museum. It closes at four, so they decide to go after lunch tomorrow. Kareem will check the bus times, and Salma will bring the tickets she printed.",
    questions: [
      { prompt: "When do they plan to visit?", options: ["This morning", "After lunch tomorrow", "Next Sunday"], answer: 1, explain: "They decide to go after lunch tomorrow." },
      { prompt: "What will Kareem check?", options: ["Bus times", "Museum prices", "The weather"], answer: 0, explain: "Kareem will check the bus times." }
    ]
  },
  {
    id: "a2-shopping",
    script: "Rana tries on a green jacket, but the sleeves are too long. The shop assistant finds the same jacket in a smaller size. Rana checks the price and decides to buy it because it fits well.",
    questions: [
      { prompt: "What is wrong with the first jacket?", options: ["It is too warm", "The sleeves are too long", "It is the wrong colour"], answer: 1, explain: "Rana says the sleeves are too long." },
      { prompt: "Why does Rana choose the smaller one?", options: ["It fits well", "It is free", "It has shorter sleeves only"], answer: 0, explain: "She decides to buy the one that fits well." }
    ]
  },
  {
    id: "a2-travel",
    script: "Mariam’s train is delayed. At the information desk, she asks if she can change her return ticket. The assistant finds a later train, gives her an updated ticket, and tells her to wait on platform six.",
    questions: [
      { prompt: "What is the problem?", options: ["The train is delayed", "The ticket is lost", "The station is closed"], answer: 0, explain: "Mariam’s train is delayed." },
      { prompt: "Which platform should she use?", options: ["Platform four", "Platform six", "Platform eight"], answer: 1, explain: "The assistant tells her to wait on platform six." }
    ]
  },
  {
    id: "a2-home",
    script: "A host explains that the guest room has a desk and a reading lamp. The bathroom is next to the kitchen. Guests can use the washing machine on Tuesday and Friday, but they should ask before using it.",
    questions: [
      { prompt: "What is in the guest room?", options: ["A desk and lamp", "A sofa and television", "A washing machine"], answer: 0, explain: "The guest room has a desk and a reading lamp." },
      { prompt: "On which days can guests use the washing machine?", options: ["Monday and Thursday", "Tuesday and Friday", "Wednesday and Saturday"], answer: 1, explain: "The host names Tuesday and Friday." }
    ]
  },
  {
    id: "a2-health",
    script: "At the pharmacy, Tarek describes a headache that began yesterday. The pharmacist asks whether he has had enough water and tells him to read the label before taking anything. If the pain continues, he should contact a doctor.",
    questions: [
      { prompt: "When did Tarek’s headache begin?", options: ["This morning", "Yesterday", "Last week"], answer: 1, explain: "Tarek says it began yesterday." },
      { prompt: "What should he do if the pain continues?", options: ["Contact a doctor", "Take more than the label says", "Stop drinking water"], answer: 0, explain: "The pharmacist advises contacting a doctor if the pain continues." }
    ]
  },
  {
    id: "a2-messages",
    script: "Salma writes to her study group because their classroom is closed today. She suggests meeting online at five instead. She asks everyone to reply before four so she can send the meeting link.",
    questions: [
      { prompt: "Why does the group change its plan?", options: ["The classroom is closed", "The meeting link is broken", "The group has finished"], answer: 0, explain: "The classroom is closed today." },
      { prompt: "When should people reply?", options: ["Before four", "At five", "After six"], answer: 0, explain: "Salma asks everyone to reply before four." }
    ]
  },
  {
    id: "a2-experiences",
    script: "Mona’s classmate has tried pottery once. He went to a beginner workshop with his cousin and made a small bowl. Mona has never tried it, but she would like to join the next class.",
    questions: [
      { prompt: "What did Mona’s classmate make?", options: ["A small bowl", "A clay cup", "A wooden frame"], answer: 0, explain: "He made a small bowl at the workshop." },
      { prompt: "What would Mona like to do?", options: ["Teach the next class", "Join the next class", "Buy a pottery wheel"], answer: 1, explain: "She would like to join the next class." }
    ]
  },
  {
    id: "b1-story",
    script: "Dina was preparing dinner when the lights went out. Her brother found a torch in the hallway, and their neighbour checked the building notice. The power returned after twenty minutes, so they finished dinner together.",
    questions: [
      { prompt: "What was Dina doing when the power went out?", options: ["Preparing dinner", "Reading a notice", "Walking home"], answer: 0, explain: "Dina was preparing dinner." },
      { prompt: "How long did the power cut last?", options: ["Ten minutes", "Twenty minutes", "One hour"], answer: 1, explain: "The power returned after twenty minutes." }
    ]
  },
  {
    id: "b1-opinions",
    script: "A school group supports making a quiet study area. One member worries about the cost of furniture. They agree to test the idea for a month, collect feedback, and review the cost before buying anything.",
    questions: [
      { prompt: "What is one concern?", options: ["The cost of furniture", "The number of lessons", "The length of the school day"], answer: 0, explain: "One member is concerned about furniture costs." },
      { prompt: "What will the group do first?", options: ["Buy all the furniture", "Test the idea for a month", "Move the library"], answer: 1, explain: "They will test the idea and collect feedback for a month." }
    ]
  },
  {
    id: "b1-work",
    script: "The checklist shows who is responsible for each task. Lina has finished the first draft, but the new group still needs to review the source links. They will post an update on Friday so everyone can see what remains.",
    questions: [
      { prompt: "What does the checklist explain?", options: ["Who is responsible for each task", "How to write the final speech", "Where the group will meet"], answer: 0, explain: "The checklist shows who is responsible for each task." },
      { prompt: "What still needs checking?", options: ["The title", "The source links", "The meeting time"], answer: 1, explain: "The new group still needs to review the source links." }
    ]
  },
  {
    id: "b1-environment",
    script: "A neighbourhood group will offer reusable cups at its next event. Visitors can return a cup before they leave, and volunteers will wash it. The group will estimate demand first and review the plan after the event.",
    questions: [
      { prompt: "What will volunteers do with returned cups?", options: ["Wash and reuse them", "Give them to visitors", "Recycle them immediately"], answer: 0, explain: "The volunteers will wash and reuse returned cups." },
      { prompt: "When will the group review the plan?", options: ["Before the event", "After the event", "Next year"], answer: 1, explain: "The group will review it after the event." }
    ]
  },
  {
    id: "b1-advice",
    script: "Rami has several deadlines this week. His tutor suggests listing tasks by priority and asking his manager whether one shift can move. Rami decides to postpone a weekend trip until he has finished his work.",
    questions: [
      { prompt: "What does the tutor suggest first?", options: ["List tasks by priority", "Cancel every plan", "Take extra shifts"], answer: 0, explain: "The tutor first suggests listing tasks by priority." },
      { prompt: "Why does Rami postpone the trip?", options: ["His manager is away", "He wants to finish his deadlines", "The weekend trip is cancelled"], answer: 1, explain: "He wants to finish his work before travelling." }
    ]
  },
  {
    id: "b1-experiences",
    script: "The reading club began in March. Last Friday, its members held their first book exchange at a community centre. It went well, and the group has now decided to add a shelf for children's books.",
    questions: [
      { prompt: "When did the club begin?", options: ["In March", "Last Friday", "This week"], answer: 0, explain: "The club began in March." },
      { prompt: "What will the club add?", options: ["A meeting room", "A shelf for children’s books", "A second exchange day"], answer: 1, explain: "The group plans to add a shelf for children’s books." }
    ]
  },
  {
    id: "b1-media",
    script: "Huda hears that a school science fair starts at six, but the forwarded message has no source. She checks the official school notice, which says registration begins at six and the event opens at seven. She shares the notice link with her class.",
    questions: [
      { prompt: "What time does the event open?", options: ["At six", "At seven", "At eight"], answer: 1, explain: "The official notice says the event opens at seven." },
      { prompt: "What does Huda share?", options: ["The official notice link", "An unnamed message", "A new start time"], answer: 0, explain: "She checks and shares the official notice link." }
    ]
  },
  {
    id: "b1-solutions",
    script: "A book club is deciding how to manage a small reading room. They plan to test a sign-up list for two weeks. One volunteer may need to manage it, but the group will ask visitors for feedback before keeping the system.",
    questions: [
      { prompt: "What will the club test?", options: ["A sign-up list", "A longer opening day", "A new book table"], answer: 0, explain: "The club plans to test a sign-up list." },
      { prompt: "What will the group do before keeping the system?", options: ["Ask visitors for feedback", "Buy more books", "Close the reading room"], answer: 0, explain: "They will ask visitors for feedback before deciding." }
    ]
  }
];

const balanced = balanceQuestionPositions(drafts, 83621);
export const listeningByLesson = Object.fromEntries(balanced.map((item) => [item.id, item]));
export const getListening = (id) => listeningByLesson[id];
