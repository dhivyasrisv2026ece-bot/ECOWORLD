/* ==========================================================================
   EcoWorld – Structured Application Data
   ========================================================================== */

const DAILY_SPARKS = [
  "Carry a reusable bottle today and skip one single-use plastic cup.",
  "Switch off wall plugs for chargers and monitors before stepping out.",
  "Take a cloth bag with you before leaving home for any quick errand.",
  "Close the tap completely while brushing teeth or lathering hands.",
  "Separate wet food scraps from clean dry recyclables in your bin today."
];

const ECO_MYTHS = [
  {
    myth: "Myth: Recycling alone fixes plastic pollution.",
    truth: "Truth: Reducing single-use items first and keeping recyclables clean matters most—contaminated or uncollected plastics often cannot be recycled."
  },
  {
    myth: "Myth: Leaving a phone charger plugged in uses almost zero power.",
    truth: "Truth: Idle chargers and power strips draw continuous standby power across rooms and labs—switching off at the wall stops unnecessary draw."
  },
  {
    myth: "Myth: One person's small habit change makes no difference.",
    truth: "Truth: When dozens or hundreds of students adopt a simple routine—like refill bottles or two-bin sorting—everyday habits multiply across campus."
  }
];

const ECORESCUE_SOLUTIONS = {
  plastic: {
    title: "Curbing Single-Use Plastic Pollution",
    problemSummary:
      "Disposable bottles, takeaway cutlery, and thin plastic bags linger in soil and waterways and break down into microplastics.",
    steps: [
      "Keep a reusable steel/glass bottle and a foldable cloth bag inside your daily backpack.",
      "Choose reusable or wooden/steel cutlery instead of disposable plastic spoons at food stalls.",
      "Buy refill packs or bulk dry goods instead of small single-serve sachets."
    ],
    tryTodayTitle: "Zero-Plastic Bag Check",
    tryTodayText:
      "Put a cloth bag and a filled reusable bottle in your bag right now so you are ready before leaving tomorrow."
  },
  water: {
    title: "Stopping Everyday Water Wastage",
    problemSummary:
      "Unattended running taps, dripping faucets, and long showers waste treated freshwater every day.",
    steps: [
      "Turn off the tap while brushing teeth, soaping hands, or scrubbing utensils.",
      "Report leaking taps or washroom fixtures quickly so water is not lost continuously.",
      "Reuse leftover bottle water or RO reject water to water indoor or garden plants."
    ],
    tryTodayTitle: "4-Minute Shower Goal",
    tryTodayText:
      "Keep your next shower brisk and turn off the flow while lathering to save water effortlessly."
  },
  food: {
    title: "Reducing Cafeteria & Home Food Waste",
    problemSummary:
      "Wasted food wastes the water, land, and energy used to grow and transport it, and creates methane in landfills.",
    steps: [
      "Take smaller portions first and go back only if you are still hungry.",
      "Store leftovers and produce properly in airtight containers so they stay fresh.",
      "Direct fruit and vegetable scraps into green wet-waste or compost bins."
    ],
    tryTodayTitle: "Half-First Portion Rule",
    tryTodayText:
      "At your next meal, start with a smaller serving of rice or sides and add more only if needed."
  },
  electricity: {
    title: "Cutting Phantom & Peak Electricity Use",
    problemSummary:
      "Lights, fans, monitors, and chargers left on in empty spaces waste power throughout the day.",
    steps: [
      "Turn off switches and power strips at the wall when leaving a room or desk.",
      "Use natural daylight near windows before switching on overhead lights.",
      "Enable sleep timers on laptops and keep cooling set to a comfortable, moderate level."
    ],
    tryTodayTitle: "Last-Out Switch Sweep",
    tryTodayText:
      "Whenever you are the last to leave a room or study area today, switch off unused lights, fans, and plugs."
  },
  segregation: {
    title: "Mastering Two-Bin Waste Segregation",
    problemSummary:
      "Mixing wet organic waste with paper, cardboard, and plastics contaminates clean materials that could be recycled.",
    steps: [
      "Use separate bins: Green for wet/organic scraps and Blue for clean, dry recyclables.",
      "Give food/drink containers a quick rinse and let them dry before dry recycling.",
      "Keep old batteries, cables, and broken electronics separate for safe e-waste disposal."
    ],
    tryTodayTitle: "Quick Rinse Before Binning",
    tryTodayText:
      "Rinse your next empty bottle or container before placing it in the dry recyclable bin."
  }
};

const DAILY_CHALLENGES = [
  {
    id: "ch_bottle",
    title: "Refill, Don't Buy",
    desc: "Use a reusable bottle all day instead of buying disposable bottles.",
    points: 20
  },
  {
    id: "ch_phantom",
    title: "Unplug Phantom Loads",
    desc: "Switch off idle chargers and power strips completely when not in use.",
    points: 20
  },
  {
    id: "ch_segregate",
    title: "Zero-Mix Binning",
    desc: "Sort wet food scraps and dry recyclables into separate bins today.",
    points: 20
  },
  {
    id: "ch_green_commute",
    title: "Low-Emission Commute",
    desc: "Walk, cycle, carpool, or take public transit for your daily travel.",
    points: 20
  }
];

const WASTEWISE_QUESTIONS = [
  {
    question: "Where should a clean, rinsed plastic bottle go?",
    options: [
      "Green Wet Waste Bin",
      "Blue Dry Recyclable Bin",
      "Hazardous Medical Bin",
      "Garden Compost Pit"
    ],
    correctIndex: 1,
    explanation: "Clean, dry plastics belong in the Blue Dry Recyclable Bin so they can be sorted and recycled."
  },
  {
    question: "Which bin is right for fruit peels, tea leaves, and leftover food scraps?",
    options: [
      "Green Wet / Organic Waste Bin",
      "Blue Dry Recyclable Bin",
      "E-Waste Collection Box",
      "Glass-Only Container"
    ],
    correctIndex: 0,
    explanation: "Organic food scraps belong in the Green Wet Waste Bin for composting or organic treatment."
  },
  {
    question: "What should you do with an old phone charger, cable, or used battery?",
    options: [
      "Throw it in regular mixed trash",
      "Burn it outdoors",
      "Drop it at an authorized E-Waste collection point",
      "Put it in the wet food bin"
    ],
    correctIndex: 2,
    explanation: "Electronics and batteries contain materials that require proper E-Waste handling rather than general bins."
  },
  {
    question: "A pizza box has a clean lid and a greasy bottom stained with oil. How should it be sorted?",
    options: [
      "Keep clean cardboard dry-recyclable; separate heavily food-soiled/greasy parts",
      "Put the entire oil-soaked box into paper recycling",
      "Put it in the E-Waste bin",
      "Flush it down the drain"
    ],
    correctIndex: 0,
    explanation: "Heavy grease contaminates paper recycling, while clean cardboard stays suitable for dry recycling."
  },
  {
    question: "Which everyday habit saves water right away at home or in a hostel?",
    options: [
      "Leaving the tap running while brushing teeth",
      "Closing the tap while brushing/lathering and fixing leaks",
      "Running half-empty loads unnecessarily",
      "Hosing paved areas daily"
    ],
    correctIndex: 1,
    explanation: "Turning off the tap while brushing or lathering and fixing drips prevents steady freshwater waste."
  }
];

const INITIAL_PLEDGES = [
  {
    name: "Ananya R. (CSE)",
    category: "♻️ Zero Waste",
    action: "I pledge to carry my steel bottle and cloth tote bag to campus every single day.",
    date: "Starter Pledge"
  },
  {
    name: "Karthik M. (ECE)",
    category: "⚡ Energy",
    action: "I pledge to switch off lab monitors and room fans whenever I am last to leave.",
    date: "Starter Pledge"
  },
  {
    name: "Meera S. (Mech)",
    category: "💧 Water",
    action: "I pledge to close taps while brushing/soaping and sort wet vs. dry waste.",
    date: "Starter Pledge"
  }
];

const DEPARTMENT_LEADERBOARD = [
  { dept: "Computer Science & Engineering (CSE)", actions: 148, points: 2960 },
  { dept: "Electronics & Communication (ECE)", actions: 136, points: 2720 },
  { dept: "Mechanical Engineering (MECH)", actions: 121, points: 2420 },
  { dept: "Electrical & Electronics (EEE)", actions: 114, points: 2280 }
];

const INITIAL_REUSE_ITEMS = [
  {
    item: "Engineering Physics Reference Textbook",
    category: "Books",
    condition: "Like New"
  },
  {
    item: "Mini Drafter & Geometry Kit",
    category: "Stationery",
    condition: "Good"
  },
  {
    item: "750ml Insulated Stainless Steel Flask",
    category: "Containers",
    condition: "Like New"
  }
];