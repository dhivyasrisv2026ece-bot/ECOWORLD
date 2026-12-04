/* ==========================================================================
   EcoWorld – Main Interactive Logic & State Management
   ========================================================================== */

const STORAGE_KEY = "ecoworld_user_state_v2";

// Default application state
const defaultState = {
  pledges: [...INITIAL_PLEDGES],
  userPledgeCount: 0,
  completedChallenges: [],
  quizBestScore: 0,
  quizPointsEarned: 0,
  reuseItems: [...INITIAL_REUSE_ITEMS]
};

// Load state safely from LocalStorage
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { ...defaultState };
    const parsed = JSON.parse(saved);
    return {
      pledges: Array.isArray(parsed.pledges) ? parsed.pledges : [...INITIAL_PLEDGES],
      userPledgeCount: Number(parsed.userPledgeCount) || 0,
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
      quizBestScore: Number(parsed.quizBestScore) || 0,
      quizPointsEarned: Number(parsed.quizPointsEarned) || 0,
      reuseItems: Array.isArray(parsed.reuseItems) ? parsed.reuseItems : [...INITIAL_REUSE_ITEMS]
    };
  } catch (error) {
    console.warn("Could not read LocalStorage, using fresh state:", error);
    return { ...defaultState };
  }
}

let appState = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.warn("Could not save to LocalStorage:", error);
  }
}

// Calculate unified Green Points across all connected modules
function calculateTotalPoints() {
  const challengePoints = appState.completedChallenges.length * 20;
  const pledgePoints = appState.userPledgeCount * 30;
  const quizPoints = appState.quizPointsEarned;
  return challengePoints + pledgePoints + quizPoints;
}

/* ==========================================================================
   1. Navigation Toggle (Mobile)
   ========================================================================== */
function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   2. Daily Action Spark & Eco Myth-Busters
   ========================================================================== */
function initDailySpark() {
  const sparkText = document.getElementById("dailySparkText");
  const sparkBtn = document.getElementById("newSparkBtn");
  let sparkIndex = 0;

  sparkBtn.addEventListener("click", () => {
    sparkIndex = (sparkIndex + 1) % DAILY_SPARKS.length;
    sparkText.textContent = DAILY_SPARKS[sparkIndex];
  });
}

function renderMythBusters() {
  const mythGrid = document.getElementById("mythGrid");
  mythGrid.innerHTML = "";

  ECO_MYTHS.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "myth-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    const label = document.createElement("span");
    label.className = "myth-label";
    label.textContent = "Click to flip";

    const text = document.createElement("p");
    text.textContent = entry.myth;
    text.style.fontWeight = "600";

    let isFlipped = false;
    function toggleFlip() {
      isFlipped = !isFlipped;
      card.classList.toggle("flipped", isFlipped);
      label.textContent = isFlipped ? "Revealed Truth (Click to flip back)" : "Click to flip";
      text.textContent = isFlipped ? entry.truth : entry.myth;
      text.style.fontWeight = isFlipped ? "500" : "600";
    }

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    card.appendChild(label);
    card.appendChild(text);
    mythGrid.appendChild(card);
  });
}

/* ==========================================================================
   3. Interactive Habit Impact Simulator
   ========================================================================== */
function initImpactSimulator() {
  const bottlesSlider = document.getElementById("sliderBottles");
  const switchSlider = document.getElementById("sliderSwitchOff");
  const waterSlider = document.getElementById("sliderWaterMindful");

  const valBottles = document.getElementById("valBottles");
  const valSwitchOff = document.getElementById("valSwitchOff");
  const valWaterMindful = document.getElementById("valWaterMindful");

  const simPlastic = document.getElementById("simPlasticAvoided");
  const simWater = document.getElementById("simWaterSaved");
  const simScore = document.getElementById("simHabitScore");

  function updateSimulation() {
    const bottles = Number(bottlesSlider.value);
    const switches = Number(switchSlider.value);
    const waterDays = Number(waterSlider.value);

    valBottles.textContent = String(bottles);
    valSwitchOff.textContent = String(switches);
    valWaterMindful.textContent = `${waterDays} / 7`;

    // Illustrative habit projections for interactive exploration
    const estWaterLiters = waterDays * 15;
    const habitMomentum = bottles * 2 + switches * 4 + waterDays * 5;

    simPlastic.textContent = String(bottles);
    simWater.textContent = `${estWaterLiters} L`;
    simScore.textContent = `${habitMomentum} pts`;
  }

  bottlesSlider.addEventListener("input", updateSimulation);
  switchSlider.addEventListener("input", updateSimulation);
  waterSlider.addEventListener("input", updateSimulation);

  updateSimulation();
}

/* ==========================================================================
   4. EcoMirror – Discover Your Green Habits
   ========================================================================== */
function initEcoMirror() {
  const form = document.getElementById("ecoMirrorForm");
  const placeholder = document.getElementById("mirrorPlaceholder");
  const reportContent = document.getElementById("mirrorReportContent");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transport = Number(document.getElementById("qTransport").value);
    const plastic = Number(document.getElementById("qPlastic").value);
    const energy = Number(document.getElementById("qEnergy").value);
    const water = Number(document.getElementById("qWater").value);
    const waste = Number(document.getElementById("qWaste").value);

    const totalScore = transport + plastic + energy + water + waste;

    let tier = "Eco Starter";
    let headline = "Great starting point — small daily tweaks will unlock big results!";
    let summary =
      "Your current routine leans on quick convenience in a few spots. Carrying reusable basics and switching off standby power will boost your habits fast.";

    if (totalScore >= 13) {
      tier = "Eco Trailblazer";
      headline = "Strong consistency across your daily habits!";
      summary =
        "You already practice steady resource care across transport, energy, and waste. Sharing what works with classmates is your next big step.";
    } else if (totalScore >= 9) {
      tier = "Eco Explorer";
      headline = "You have a solid sustainability foundation!";
      summary =
        "You make thoughtful choices in several routines. Focusing on one or two low-effort habits will turn awareness into daily action.";
    }

    const suggestions = [];
    if (plastic < 3) {
      suggestions.push("Keep a reusable bottle and foldable cloth bag packed in your daily bag.");
    }
    if (energy < 3) {
      suggestions.push("Switch off wall plugs for chargers and monitors before stepping out.");
    }
    if (water < 3) {
      suggestions.push("Turn off the tap while brushing or lathering to cut daily water waste.");
    }
    if (waste < 3) {
      suggestions.push("Keep separate wet and dry bins so recyclables stay clean.");
    }
    if (transport < 3) {
      suggestions.push("Combine short errands into one trip or walk/carpool when convenient.");
    }
    if (suggestions.length === 0) {
      suggestions.push("Post your go-to habit on the Pledge Wall to encourage others.");
      suggestions.push("Share unused books or stationery on ReuseLoop.");
    }

    const sevenDays = [
      { day: "Day 1", task: "Carry a reusable bottle all day." },
      { day: "Day 2", task: "Switch off idle chargers at the wall." },
      { day: "Day 3", task: "Keep showers short & tap-smart." },
      { day: "Day 4", task: "Take smaller first food portions." },
      { day: "Day 5", task: "Carry a cloth bag for errands." },
      { day: "Day 6", task: "Walk, cycle, or share a ride." },
      { day: "Day 7", task: "Sort wet and dry waste cleanly." }
    ];

    document.getElementById("mirrorTierBadge").textContent = tier;
    document.getElementById("mirrorScoreText").textContent = `Habit Score: ${totalScore} / 15`;
    document.getElementById("mirrorHeadline").textContent = headline;
    document.getElementById("mirrorSummary").textContent = summary;

    const suggestionsEl = document.getElementById("mirrorSuggestions");
    suggestionsEl.innerHTML = "";
    suggestions.forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      suggestionsEl.appendChild(li);
    });

    const sevenDayEl = document.getElementById("sevenDayPlan");
    sevenDayEl.innerHTML = "";
    sevenDays.forEach((item) => {
      const box = document.createElement("div");
      box.className = "day-box";

      const strong = document.createElement("strong");
      strong.textContent = item.day;

      const span = document.createElement("span");
      span.textContent = item.task;

      box.appendChild(strong);
      box.appendChild(span);
      sevenDayEl.appendChild(box);
    });

    placeholder.classList.add("hidden");
    reportContent.classList.remove("hidden");
  });
}

/* ==========================================================================
   5. EcoRescue – Find Your Eco Solution
   ========================================================================== */
function renderRescueSolution(problemKey) {
  const data = ECORESCUE_SOLUTIONS[problemKey];
  if (!data) return;

  const container = document.getElementById("rescueDisplay");
  container.innerHTML = "";

  const leftCol = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = data.title;
  title.style.marginBottom = "10px";

  const summary = document.createElement("p");
  summary.textContent = data.problemSummary;
  summary.style.color = "var(--text-muted)";
  summary.style.marginBottom = "14px";

  const list = document.createElement("ul");
  list.className = "styled-list";
  data.steps.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    list.appendChild(li);
  });

  leftCol.appendChild(title);
  leftCol.appendChild(summary);
  leftCol.appendChild(list);

  const rightCol = document.createElement("div");
  rightCol.className = "try-today-box";

  const tag = document.createElement("span");
  tag.textContent = "TRY THIS TODAY";

  const actionTitle = document.createElement("h4");
  actionTitle.textContent = data.tryTodayTitle;

  const actionDesc = document.createElement("p");
  actionDesc.textContent = data.tryTodayText;
  actionDesc.style.fontSize = "0.92rem";

  rightCol.appendChild(tag);
  rightCol.appendChild(actionTitle);
  rightCol.appendChild(actionDesc);

  container.appendChild(leftCol);
  container.appendChild(rightCol);
}

function initEcoRescue() {
  const tabs = document.querySelectorAll(".rescue-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderRescueSolution(tab.dataset.problem);
    });
  });

  renderRescueSolution("plastic");
}

/* ==========================================================================
   6. Daily Eco Challenges
   ========================================================================== */
function renderChallenges() {
  const listEl = document.getElementById("challengeList");
  listEl.innerHTML = "";

  DAILY_CHALLENGES.forEach((challenge) => {
    const isDone = appState.completedChallenges.includes(challenge.id);

    const item = document.createElement("div");
    item.className = `challenge-item ${isDone ? "completed" : ""}`;

    const info = document.createElement("div");
    info.className = "challenge-info";

    const title = document.createElement("strong");
    title.textContent = challenge.title;

    const desc = document.createElement("small");
    desc.textContent = challenge.desc;

    info.appendChild(title);
    info.appendChild(desc);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-task";
    btn.disabled = isDone;
    btn.textContent = isDone ? "Completed ✓" : `Complete (+${challenge.points} pts)`;

    btn.addEventListener("click", () => {
      if (!appState.completedChallenges.includes(challenge.id)) {
        appState.completedChallenges.push(challenge.id);
        saveState();
        renderChallenges();
        updateJourneyDashboard();
      }
    });

    item.appendChild(info);
    item.appendChild(btn);
    listEl.appendChild(item);
  });
}

/* ==========================================================================
   7. Digital Eco Pledge Wall (JS Array + LocalStorage + Safe DOM)
   ========================================================================== */
function renderPledges() {
  const grid = document.getElementById("pledgeCardsGrid");
  const totalCountEl = document.getElementById("totalPledgeCount");
  const heroPledgeEl = document.getElementById("heroPledgeCount");

  grid.innerHTML = "";
  totalCountEl.textContent = String(appState.pledges.length);
  heroPledgeEl.textContent = String(appState.pledges.length);

  appState.pledges.forEach((pledge) => {
    const card = document.createElement("article");
    card.className = "pledge-card";

    if (pledge.category) {
      const catTag = document.createElement("span");
      catTag.className = "pledge-cat";
      catTag.textContent = pledge.category;
      card.appendChild(catTag);
    }

    const actionText = document.createElement("p");
    actionText.textContent = `"${pledge.action}"`;

    const meta = document.createElement("div");
    meta.className = "pledge-meta";

    const author = document.createElement("strong");
    author.textContent = pledge.name;

    const dateSpan = document.createElement("span");
    dateSpan.textContent = pledge.date;

    meta.appendChild(author);
    meta.appendChild(dateSpan);

    card.appendChild(actionText);
    card.appendChild(meta);
    grid.appendChild(card);
  });
}

function initPledgeForm() {
  const form = document.getElementById("pledgeForm");
  const nameInput = document.getElementById("pledgeName");
  const categoryInput = document.getElementById("pledgeCategory");
  const actionInput = document.getElementById("pledgeAction");
  const errorEl = document.getElementById("pledgeError");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.textContent = "";

    const cleanName = nameInput.value.trim();
    const cleanAction = actionInput.value.trim();

    if (cleanName.length < 2) {
      errorEl.textContent = "Please enter your name (at least 2 characters).";
      nameInput.focus();
      return;
    }

    if (cleanAction.length < 10) {
      errorEl.textContent = "Please describe an eco-friendly action (at least 10 characters).";
      actionInput.focus();
      return;
    }

    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });

    appState.pledges.unshift({
      name: cleanName,
      category: categoryInput.value,
      action: cleanAction,
      date: today
    });
    appState.userPledgeCount += 1;

    saveState();
    renderPledges();
    updateJourneyDashboard();
    form.reset();
  });
}

/* ==========================================================================
   8. WasteWise – Eco Quiz Game
   ========================================================================== */
function initQuiz() {
  let currentIndex = 0;
  let score = 0;
  let answeredCurrent = false;

  const progressEl = document.getElementById("quizProgress");
  const liveScoreEl = document.getElementById("quizLiveScore");
  const questionEl = document.getElementById("quizQuestion");
  const optionsEl = document.getElementById("quizOptions");
  const feedbackEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("nextQuestionBtn");
  const quizBody = document.getElementById("quizBody");
  const quizSummary = document.getElementById("quizSummary");
  const restartBtn = document.getElementById("restartQuizBtn");

  function renderQuestion() {
    answeredCurrent = false;
    const currentQ = WASTEWISE_QUESTIONS[currentIndex];

    progressEl.textContent = `Question ${currentIndex + 1} of ${WASTEWISE_QUESTIONS.length}`;
    liveScoreEl.textContent = `Score: ${score}`;
    questionEl.textContent = currentQ.question;

    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
    nextBtn.classList.add("hidden");

    optionsEl.innerHTML = "";
    currentQ.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optionText;

      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, selectedBtn) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const currentQ = WASTEWISE_QUESTIONS[currentIndex];
    const allBtns = optionsEl.querySelectorAll(".quiz-option-btn");

    allBtns.forEach((b, idx) => {
      b.disabled = true;
      if (idx === currentQ.correctIndex) {
        b.classList.add("correct");
      }
    });

    if (selectedIdx === currentQ.correctIndex) {
      score += 1;
      liveScoreEl.textContent = `Score: ${score}`;
      feedbackEl.textContent = `Correct! ${currentQ.explanation}`;
    } else {
      selectedBtn.classList.add("wrong");
      feedbackEl.textContent = `Not quite. ${currentQ.explanation}`;
    }

    feedbackEl.classList.remove("hidden");
    nextBtn.textContent =
      currentIndex === WASTEWISE_QUESTIONS.length - 1 ? "See Final Results" : "Next Question";
    nextBtn.classList.remove("hidden");
  }

  nextBtn.addEventListener("click", () => {
    currentIndex += 1;
    if (currentIndex < WASTEWISE_QUESTIONS.length) {
      renderQuestion();
    } else {
      showSummary();
    }
  });

  function showSummary() {
    quizBody.classList.add("hidden");
    quizSummary.classList.remove("hidden");

    const earnedPoints = score * 10;
    if (score > appState.quizBestScore) {
      appState.quizBestScore = score;
    }
    if (earnedPoints > appState.quizPointsEarned) {
      appState.quizPointsEarned = earnedPoints;
    }
    saveState();
    updateJourneyDashboard();

    document.getElementById("finalQuizHeadline").textContent =
      `You scored ${score} out of ${WASTEWISE_QUESTIONS.length}!`;
    document.getElementById("finalQuizMessage").textContent =
      score >= 4
        ? "Nice work! You know how to keep recyclables clean and separate waste smartly."
        : "Good try! Check the explanations above and play again to beat your best score.";
  }

  restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    quizSummary.classList.add("hidden");
    quizBody.classList.remove("hidden");
    renderQuestion();
  });

  renderQuestion();
}

/* ==========================================================================
   9. GreenVersus Leaderboard & ReuseLoop
   ========================================================================== */
function renderLeaderboard() {
  const listEl = document.getElementById("leaderboardList");
  listEl.innerHTML = "";

  DEPARTMENT_LEADERBOARD.forEach((entry, index) => {
    const row = document.createElement("div");
    row.className = "leader-row";

    const left = document.createElement("div");
    const rank = document.createElement("span");
    rank.className = "leader-rank";
    rank.textContent = `#${index + 1}`;

    const name = document.createElement("strong");
    name.textContent = entry.dept;

    left.appendChild(rank);
    left.appendChild(name);

    const right = document.createElement("span");
    right.className = "pill-tag";
    right.textContent = `${entry.points} pts`;

    row.appendChild(left);
    row.appendChild(right);
    listEl.appendChild(row);
  });
}

function renderReuseLoop() {
  const listEl = document.getElementById("reuseList");
  listEl.innerHTML = "";

  appState.reuseItems.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "reuse-item";

    const left = document.createElement("div");
    const title = document.createElement("strong");
    title.style.display = "block";
    title.textContent = entry.item;

    const cat = document.createElement("small");
    cat.style.color = "var(--text-muted)";
    cat.textContent = entry.category;

    left.appendChild(title);
    left.appendChild(cat);

    const badge = document.createElement("span");
    badge.className = "pill-tag";
    badge.textContent = entry.condition;

    row.appendChild(left);
    row.appendChild(badge);
    listEl.appendChild(row);
  });
}

function initReuseLoop() {
  const form = document.getElementById("reuseForm");
  const itemInput = document.getElementById("reuseItemName");
  const categorySelect = document.getElementById("reuseCategory");
  const conditionSelect = document.getElementById("reuseCondition");
  const errorEl = document.getElementById("reuseError");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.textContent = "";

    const cleanItem = itemInput.value.trim();
    if (cleanItem.length < 3) {
      errorEl.textContent = "Please enter an item name (at least 3 characters).";
      itemInput.focus();
      return;
    }

    appState.reuseItems.unshift({
      item: cleanItem,
      category: categorySelect.value,
      condition: conditionSelect.value
    });

    saveState();
    renderReuseLoop();
    form.reset();
  });

  renderReuseLoop();
}

/* ==========================================================================
   10. Connected "My Green Journey" Dashboard & Badges
   ========================================================================== */
function updateJourneyDashboard() {
  const totalPoints = calculateTotalPoints();
  const tasksDone = appState.completedChallenges.length;
  const pledgesMade = appState.userPledgeCount;
  const bestQuiz = appState.quizBestScore;

  document.getElementById("navPoints").textContent = String(totalPoints);
  document.getElementById("heroPointsCount").textContent = String(totalPoints);

  document.getElementById("dashPoints").textContent = String(totalPoints);
  document.getElementById("dashChallenges").textContent = `${tasksDone} / ${DAILY_CHALLENGES.length}`;
  document.getElementById("dashPledges").textContent = String(pledgesMade);
  document.getElementById("dashQuizScore").textContent = `${bestQuiz} / ${WASTEWISE_QUESTIONS.length}`;

  const pct = Math.min(100, Math.round((totalPoints / 160) * 100));
  document.getElementById("progressPercent").textContent = `${pct}%`;
  document.getElementById("journeyProgressBar").style.width = `${pct}%`;

  let level = "Seedling";
  if (totalPoints >= 130) level = "Eco Champion";
  else if (totalPoints >= 70) level = "Green Guardian";
  else if (totalPoints >= 30) level = "Action Taker";
  document.getElementById("journeyLevel").textContent = level;

  const badges = [
    { label: "🌱 First Pledge Signed", unlocked: pledgesMade >= 1 },
    { label: "⚡ Daily Action Starter", unlocked: tasksDone >= 1 },
    { label: "♻️ WasteWise Scholar (4+)", unlocked: bestQuiz >= 4 },
    { label: "🏆 100+ Green Points", unlocked: totalPoints >= 100 }
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  document.getElementById("heroBadgeCount").textContent = `${unlockedCount} / ${badges.length}`;

  const badgesGrid = document.getElementById("badgesGrid");
  badgesGrid.innerHTML = "";
  badges.forEach((badge) => {
    const div = document.createElement("div");
    div.className = `badge-item ${badge.unlocked ? "unlocked" : ""}`;
    div.textContent = badge.unlocked ? badge.label : `🔒 ${badge.label.replace(/^[^\s]+\s/, "")}`;
    badgesGrid.appendChild(div);
  });
}

/* ==========================================================================
   Initialize All Modules on Page Load
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initDailySpark();
  renderMythBusters();
  initImpactSimulator();
  initEcoMirror();
  initEcoRescue();
  renderChallenges();
  renderPledges();
  initPledgeForm();
  initQuiz();
  renderLeaderboard();
  initReuseLoop();
  updateJourneyDashboard();
});