export const ISL_CATEGORIES = [
  "Greetings",
  "Daily Needs",
  "Emergency",
  "Family",
  "Food",
  "Health",
  "Travel",
  "Education",
  "Work",
  "Emotions",
  "Numbers",
  "Alphabet",
  "Questions",
  "Time",
  "Places",
  "Animals",
  "Colors",
  "Common Sentences"
];

const SIGN_GROUPS = {
  Greetings: [
    "Hello", "Hi", "Good Morning", "Good Afternoon", "Good Evening",
    "Good Night", "Thank You", "Please", "Sorry", "Excuse Me", "Welcome",
    "Yes", "No", "Maybe", "Goodbye"
  ],
  "Daily Needs": [
    "I", "You", "We", "They", "Water", "Hungry", "Thirsty", "Sleep",
    "Sit", "Stand", "Open", "Close", "Wait"
  ],
  Emergency: [
    "Help", "Emergency", "Police", "Ambulance", "Fire", "Accident",
    "Danger", "Call Family"
  ],
  Family: [
    "Family", "Mother", "Father", "Brother", "Sister", "Friend"
  ],
  Food: [
    "Food", "Eat", "Rice", "Milk", "Coffee", "Tea", "Juice"
  ],
  Health: [
    "Hospital", "Doctor", "Medicine", "Pain"
  ],
  Travel: [
    "Walk", "Run", "Come", "Go", "Stop", "Left", "Right", "Up", "Down"
  ],
  Education: [
    "Teacher", "Student", "School", "Book", "Learn", "Write", "Read"
  ],
  Work: [
    "Office", "Work", "Job", "Meeting", "Computer"
  ],
  Emotions: [
    "Good", "Bad", "Happy", "Sad", "Angry", "Love", "Afraid", "Tired"
  ],
  Questions: [
    "What", "Where", "Who", "When", "Why", "How", "Which"
  ],
  Time: [
    "Today", "Tomorrow", "Yesterday", "Morning", "Afternoon", "Evening",
    "Night", "Now", "Later", "Hour", "Minute"
  ],
  Places: [
    "Home", "Bathroom", "Market", "Station", "Airport", "Park", "Restaurant"
  ],
  Animals: [
    "Dog", "Cat", "Bird", "Cow", "Horse", "Elephant"
  ],
  Colors: [
    "Red", "Blue", "Green", "Yellow", "Black", "White", "Orange", "Pink"
  ],
  "Common Sentences": [
    "I Need Water", "I Need Food", "Please Help Me", "Call A Doctor",
    "Where Is The Bathroom", "I Am In Pain", "Please Wait", "Thank You Very Much"
  ]
};

const EXAMPLES = {
  Hello: "Hello, it is nice to meet you.",
  Help: "Please help me.",
  Emergency: "This is an emergency.",
  Hospital: "Please take me to the hospital.",
  Doctor: "I need a doctor.",
  Medicine: "I need my medicine.",
  Pain: "I am in pain.",
  Police: "Please call the police.",
  Ambulance: "Please call an ambulance.",
  Water: "I need water.",
  Food: "I need food.",
  Bathroom: "Where is the bathroom?",
  Hungry: "I am hungry.",
  Thirsty: "I am thirsty.",
  "Good Morning": "Good morning, how are you?",
  "Thank You": "Thank you for helping me.",
  "Call Family": "Please call my family.",
  Fire: "There is a fire.",
  Accident: "There has been an accident.",
  Danger: "Danger, please stay back."
};

const CATEGORY_DESCRIPTIONS = {
  Greetings: "A social expression used to greet, acknowledge, or respond to another person.",
  "Daily Needs": "A practical sign used in everyday communication and personal routines.",
  Emergency: "A critical sign for quickly communicating danger or requesting urgent assistance.",
  Family: "A sign for a family member or a close personal relationship.",
  Food: "A sign related to food, drinks, hunger, or mealtimes.",
  Health: "A sign used to communicate health, medical, or care needs.",
  Travel: "A movement or direction sign useful when travelling or navigating.",
  Education: "A sign used in learning, teaching, or a school setting.",
  Work: "A sign used in workplaces and professional communication.",
  Emotions: "A sign that communicates a feeling, opinion, or emotional state.",
  Questions: "A question sign used to request specific information.",
  Time: "A sign for a time, day, or part of the day.",
  Places: "A sign identifying a location or destination.",
  Animals: "A sign identifying an animal.",
  Colors: "A sign identifying a color.",
  "Common Sentences": "A useful phrase for direct everyday communication.",
  Alphabet: "An Indian Sign Language fingerspelling learning entry.",
  Numbers: "An Indian Sign Language number learning entry."
};

const CATEGORY_SYMBOLS = {
  Greetings: "👋",
  "Daily Needs": "✋",
  Emergency: "!",
  Family: "♥",
  Food: "●",
  Health: "+",
  Travel: "➜",
  Education: "A",
  Work: "▣",
  Emotions: "☺",
  Numbers: "#",
  Alphabet: "Aa",
  Questions: "?",
  Time: "◷",
  Places: "⌖",
  Animals: "◆",
  Colors: "●",
  "Common Sentences": "“”"
};

const CATEGORY_COLORS = {
  Greetings: ["#6f65e8", "#35b8c8"],
  "Daily Needs": ["#2b78d4", "#43c2b3"],
  Emergency: ["#f15f63", "#ed9b50"],
  Family: ["#c6589d", "#e27a81"],
  Food: ["#e49c45", "#d76a55"],
  Health: ["#3b9ec8", "#65cfa7"],
  Travel: ["#4d73d9", "#7967df"],
  Education: ["#5769c8", "#39a6bb"],
  Work: ["#5b7396", "#688ea9"],
  Emotions: ["#b45bb8", "#6b67d8"],
  Numbers: ["#267ed7", "#16c9c2"],
  Alphabet: ["#5436df", "#267ed7"],
  Questions: ["#5e70cf", "#a55bc0"],
  Time: ["#3d8eb8", "#5572cf"],
  Places: ["#368f7a", "#58ae83"],
  Animals: ["#a96c45", "#d19d55"],
  Colors: ["#df5e78", "#6d66de"],
  "Common Sentences": ["#4a72da", "#2eb6a7"]
};

const OFFICIAL_VIDEO_IDS = {
  Hello: "yBQA3coUjH0", "Thank You": "Yz4vZ5ALDfw", Please: "ucFQ8RTTV4A", Sorry: "TiPPYhh323E", Yes: "LAT-u9Ww5ZU", No: "rvjY9vlX_H4",
  I: "0klM2u7dV9M", You: "phRNBxqNuFQ", We: "ajlN6H1IeNQ", Water: "6tq9K5bCLNw", Food: "okkkPNVcTfQ", Hungry: "Hx_qIWAYD-g",
  Thirsty: "wNm_sRMVOME", Sleep: "nIBj-sIAi3s", Help: "0iE1wBnQ7JY", Emergency: "hnwJMWsU8tg", Police: "NmPpZgrECW0", Ambulance: "eSiRWk0b_og",
  Fire: "Bw5ArWRzpAY", Danger: "YFrtVUeFoe4", Mother: "1sZ4BSOC8nc", Father: "iFW5Yv8aqcw", Brother: "zEhEGpPHGLE", Sister: "YCnpEJTrtb4",
  Friend: "T8g7H3Ie5YU", Home: "CW7GMWIBuvg", School: "OvDIlDiFmnU", Teacher: "tcHUMXaIuw0", Student: "Y66DFt19PyE", Book: "iCZL3lk119A",
  Doctor: "gh-j3RfTA4M", Medicine: "YQ-O-pVHqcE", Pain: "B71wV1k7n4M", Walk: "dnsRlHbxskg", Stop: "Vl5FZxkx3IQ", Left: "CpYIKn7qaIY",
  Right: "7P9YL1tEnVs", Good: "Ef0Ur3KN16M", Bad: "Wi0iDXiVO3Q", Happy: "p9SdpeHMkZ0", Sad: "-8lsoySXlPg", Angry: "x5VIvDZhXNg",
  Love: "BjsGSvt1mxA", Afraid: "1wTikbR4vsE", Tired: "r9DiSHym81k", Eat: "t729MGitv94", "Number 1": "HWrzrrE8-lY", "Number 2": "rK412FrGOxY",
  "Number 3": "MPCAeXe2E0c", "Number 4": "Ht6fXw6roFc"
};

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function difficultyFor(name, category) {
  if (category === "Alphabet" || category === "Numbers" || name.length <= 5) return "Beginner";
  if (category === "Common Sentences" || name.length > 15) return "Advanced";
  return "Intermediate";
}

function makeSign(name, category, index) {
  const id = `isl-${slug(category)}-${slug(name)}`;
  const [from, to] = CATEGORY_COLORS[category];
  const difficulty = difficultyFor(name, category);
  const exampleSentence = EXAMPLES[name] || (
    category === "Alphabet"
      ? `${name.replace("Letter ", "")} is practiced with ISL fingerspelling.`
      : category === "Numbers"
        ? `The number is ${name.replace("Number ", "")}.`
        : `Use “${name}” in a clear everyday conversation.`
  );
  const officialQuery = encodeURIComponent(name.replace(/^Letter |^Number /, ""));
  const officialVideoId = OFFICIAL_VIDEO_IDS[name];

  return {
    id,
    signId: `ISL-${String(index + 1).padStart(4, "0")}`,
    name,
    category,
    description: CATEGORY_DESCRIPTIONS[category],
    meaning: name.replace(/^Letter |^Number /, ""),
    difficulty,
    language: "Indian Sign Language (ISL)",
    keywords: Array.from(new Set([
      name.toLowerCase(),
      category.toLowerCase(),
      difficulty.toLowerCase(),
      "isl",
      "indian sign language",
      ...name.toLowerCase().split(/\s+/)
    ])),
    animation3d: {
      type: "procedural-learning-preview",
      motion: index % 4,
      durationMs: 1800 + (index % 3) * 300,
      offlineAvailable: true
    },
    videoDemonstration: {
      type: "verified-external",
      provider: "ISLRTC, Government of India",
      url: officialVideoId
        ? `https://www.youtube.com/watch?v=${officialVideoId}`
        : `https://divyangjan.depwd.gov.in/islrtc/search.php?search=${officialQuery}`,
      offlineAvailable: false
    },
    imagePreview: {
      type: "official-islrtc-video-thumbnail",
      url: `https://i.ytimg.com/vi/${officialVideoId}/hqdefault.jpg`,
      symbol: CATEGORY_SYMBOLS[category],
      colors: [from, to],
      offlineAvailable: true
    },
    exampleSentence,
    voicePronunciation: name.replace(/^Letter /, "Letter ").replace(/^Number /, "Number "),
    favorite: false,
    offlineAvailable: true,
    source: {
      name: "ISLRTC Indian Sign Language Dictionary",
      url: "https://islrtc.nic.in/isl-dictionary/"
    },
    version: 1
  };
}

export function createIslSignLibrary() {
  const entries = [];
  Object.entries(SIGN_GROUPS).forEach(([category, names]) => {
    names.forEach((name) => entries.push({ name, category }));
  });

  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((letter) => {
    entries.push({ name: `Letter ${letter}`, category: "Alphabet" });
  });

  for (let number = 0; number <= 100; number += 1) {
    entries.push({ name: `Number ${number}`, category: "Numbers" });
  }

  const signs = entries
    .map((entry, index) => makeSign(entry.name, entry.category, index))
    .filter((sign) => OFFICIAL_VIDEO_IDS[sign.name]);
  const byCategory = new Map();
  signs.forEach((sign) => {
    if (!byCategory.has(sign.category)) byCategory.set(sign.category, []);
    byCategory.get(sign.category).push(sign.id);
  });

  return signs.map((sign) => ({
    ...sign,
    relatedSignIds: byCategory.get(sign.category)
      .filter((id) => id !== sign.id)
      .slice(0, 5)
  }));
}
