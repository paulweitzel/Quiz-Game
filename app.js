const QUESTIONS_PER_ROUND = 5;
const STORAGE_KEY = "quizStats";
const PROGRESS_KEY = "quizProgress";
const MASTERED_STREAK_TARGET = 3;

const questionContainer = document.getElementById("question-container");
const quizForm = document.getElementById("quiz-form");
const playAgainButton = document.getElementById("play-again");
const resetStatsButton = document.getElementById("reset-stats");
const scoreBanner = document.getElementById("score-banner");
const submitButton = quizForm.querySelector("button[type='submit']");

let currentQuestions = [];
let progressState = loadProgress();

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error("Failed to load stats", err);
    return {};
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error("Failed to load progress", err);
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function pickRandomQuestions(count) {
  const available = QUESTIONS.filter((q) => !(progressState[q.id]?.mastered));
  if (available.length === 0) return [];
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, available.length));
}

function renderQuestions() {
  questionContainer.innerHTML = "";
  if (!currentQuestions.length) {
    questionContainer.innerHTML = `<div class="empty-state">You've mastered every question! Reset progress to practice again.</div>`;
    return;
  }
  currentQuestions.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "question-card";
    card.dataset.questionId = q.id;

    const qText = document.createElement("p");
    qText.className = "question-text";
    qText.textContent = `${idx + 1}. ${q.question}`;
    card.appendChild(qText);

    const progress = progressState[q.id] || { streak: 0, mastered: false };
    const progressNote = document.createElement("div");
    progressNote.className = `progress-note${progress.mastered ? " mastered" : ""}`;
    const streakText = `${Math.min(progress.streak, MASTERED_STREAK_TARGET)} / ${MASTERED_STREAK_TARGET} correct in a row`;
    progressNote.textContent = progress.mastered ? "Mastered and removed from rotation" : `Streak: ${streakText}`;
    card.appendChild(progressNote);

    const optionsWrap = document.createElement("div");
    optionsWrap.className = "options";

    q.options.forEach((opt, optIdx) => {
      const letter = String.fromCharCode(65 + optIdx);
      const option = document.createElement("label");
      option.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q-${q.id}`;
      input.value = letter;
      input.required = true;

      const span = document.createElement("span");
      span.innerHTML = `<strong>${letter}.</strong> ${opt}`;

      option.appendChild(input);
      option.appendChild(span);
      optionsWrap.appendChild(option);
    });

    card.appendChild(optionsWrap);
    const result = document.createElement("div");
    result.className = "result hidden";
    card.appendChild(result);

    questionContainer.appendChild(card);
  });
}

function resetResults() {
  document
    .querySelectorAll(".result")
    .forEach((el) => el.classList.add("hidden"));
  scoreBanner.classList.add("hidden");
}

function loadNewRound() {
  progressState = loadProgress();
  currentQuestions = pickRandomQuestions(QUESTIONS_PER_ROUND);
  submitButton.disabled = currentQuestions.length === 0;
  resetResults();
  renderQuestions();
}

function recordStat(stats, questionId, selected, isCorrect) {
  const base = { totalAttempts: 0, correctCount: 0, optionCounts: { A: 0, B: 0, C: 0, D: 0 } };
  const stat = stats[questionId] ? { ...base, ...stats[questionId] } : base;
  stat.totalAttempts += 1;
  if (stat.optionCounts[selected] === undefined) {
    stat.optionCounts[selected] = 0;
  }
  stat.optionCounts[selected] += 1;
  if (isCorrect) {
    stat.correctCount += 1;
  }
  stats[questionId] = stat;
}

function updateProgress(questionId, isCorrect) {
  const base = { streak: 0, mastered: false };
  const entry = { ...base, ...(progressState[questionId] || {}) };
  if (entry.mastered) {
    return entry;
  }

  entry.streak = isCorrect ? entry.streak + 1 : 0;
  if (entry.streak >= MASTERED_STREAK_TARGET) {
    entry.mastered = true;
    entry.streak = MASTERED_STREAK_TARGET;
  }

  progressState[questionId] = entry;
  return entry;
}

function handleSubmit(event) {
  event.preventDefault();
  const stats = loadStats();
  let correctTotal = 0;

  currentQuestions.forEach((q) => {
    const selection = quizForm.querySelector(`input[name=\"q-${q.id}\"]:checked`);
    if (!selection) {
      return;
    }
    const chosen = selection.value;
    const isCorrect = chosen === q.correct;
    if (isCorrect) correctTotal += 1;
    recordStat(stats, q.id, chosen, isCorrect);
    const progress = updateProgress(q.id, isCorrect);

    const resultBox = quizForm.querySelector(`.question-card[data-question-id='${q.id}'] .result`);
    resultBox.classList.remove("hidden");
    resultBox.classList.toggle("correct", isCorrect);
    resultBox.classList.toggle("incorrect", !isCorrect);
    const status = isCorrect ? "Correct!" : `Incorrect. Correct answer: ${q.correct}`;
    const explanation = isCorrect ? "" : `<div class=\"explanation\">${q.explanation}</div>`;
    const mastery = progress.mastered
      ? `<div class="mastery-note">Mastered! This question will drop out after this round.</div>`
      : `<div class="mastery-note">Streak: ${progress.streak} / ${MASTERED_STREAK_TARGET} correct in a row</div>`;
    resultBox.innerHTML = `${status}${explanation}${mastery}`;
  });

  saveStats(stats);
  saveProgress(progressState);
  scoreBanner.classList.remove("hidden");
  scoreBanner.innerHTML = `<strong>Score:</strong> ${correctTotal} / ${currentQuestions.length}`;
}

function handleResetStats() {
  if (confirm("Reset stored stats? This clears all aggregated counts for this browser.")) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PROGRESS_KEY);
    progressState = loadProgress();
    loadNewRound();
    alert("Stats cleared.");
  }
}

quizForm.addEventListener("submit", handleSubmit);
playAgainButton.addEventListener("click", () => {
  quizForm.reset();
  loadNewRound();
});
resetStatsButton.addEventListener("click", handleResetStats);

loadNewRound();
