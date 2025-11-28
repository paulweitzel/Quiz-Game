const QUESTIONS_PER_ROUND = 5;
const STORAGE_KEY = "quizStats";

const questionContainer = document.getElementById("question-container");
const quizForm = document.getElementById("quiz-form");
const playAgainButton = document.getElementById("play-again");
const resetStatsButton = document.getElementById("reset-stats");
const scoreBanner = document.getElementById("score-banner");

let currentQuestions = [];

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

function pickRandomQuestions(count) {
  const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function renderQuestions() {
  questionContainer.innerHTML = "";
  currentQuestions.forEach((q, idx) => {
    const card = document.createElement("div");
    card.className = "question-card";
    card.dataset.questionId = q.id;

    const qText = document.createElement("p");
    qText.className = "question-text";
    qText.textContent = `${idx + 1}. ${q.question}`;
    card.appendChild(qText);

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
  currentQuestions = pickRandomQuestions(QUESTIONS_PER_ROUND);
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

    const resultBox = quizForm.querySelector(`.question-card[data-question-id='${q.id}'] .result`);
    resultBox.classList.remove("hidden");
    resultBox.classList.toggle("correct", isCorrect);
    resultBox.classList.toggle("incorrect", !isCorrect);
    const status = isCorrect ? "Correct!" : `Incorrect. Correct answer: ${q.correct}`;
    const explanation = isCorrect ? "" : `<div class=\"explanation\">${q.explanation}</div>`;
    resultBox.innerHTML = `${status}${explanation}`;
  });

  saveStats(stats);
  scoreBanner.classList.remove("hidden");
  scoreBanner.innerHTML = `<strong>Score:</strong> ${correctTotal} / ${currentQuestions.length}`;
}

function handleResetStats() {
  if (confirm("Reset stored stats? This clears all aggregated counts for this browser.")) {
    localStorage.removeItem(STORAGE_KEY);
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
