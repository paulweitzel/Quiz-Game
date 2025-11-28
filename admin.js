const ADMIN_PASSWORD = "admin123"; // change this to your own secret
const STORAGE_KEY = "quizStats";

const loginPanel = document.getElementById("login-panel");
const adminContent = document.getElementById("admin-content");
const loginForm = document.getElementById("admin-login-form");
const passwordInput = document.getElementById("admin-password");
const statsGrid = document.getElementById("stats-grid");
const refreshButton = document.getElementById("refresh-stats");
const exportButton = document.getElementById("export-csv");

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error("Failed to load stats", err);
    return {};
  }
}

function ensureOptionCounts(stat = {}) {
  const defaults = { A: 0, B: 0, C: 0, D: 0 };
  return { ...defaults, ...(stat.optionCounts || {}) };
}

function percentCorrect(correct, attempts) {
  if (!attempts) return 0;
  return Math.round((correct / attempts) * 100);
}

function renderStats() {
  const stats = loadStats();
  statsGrid.innerHTML = "";

  QUESTIONS.forEach((q) => {
    const stat = stats[q.id] || { totalAttempts: 0, correctCount: 0, optionCounts: { A: 0, B: 0, C: 0, D: 0 } };
    stat.optionCounts = ensureOptionCounts(stat);
    const pct = percentCorrect(stat.correctCount, stat.totalAttempts);

    const card = document.createElement("div");
    card.className = "stats-card";

    const title = document.createElement("h3");
    title.textContent = `Q${q.id}. ${q.question}`;
    card.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "stats-meta";
    meta.textContent = `Attempts: ${stat.totalAttempts || 0}`;
    card.appendChild(meta);

    const table = document.createElement("table");
    table.className = "stats-table";

    const body = document.createElement("tbody");

    const optionRow = document.createElement("tr");
    const optionHeader = document.createElement("th");
    optionHeader.textContent = "Responses";
    optionRow.appendChild(optionHeader);

    ["A", "B", "C", "D"].forEach((letter, idx) => {
      const cell = document.createElement("td");
      cell.className = "option-cell";
      if (letter === q.correct) {
        cell.classList.add("correct");
      }
      const count = stat.optionCounts[letter] || 0;
      const label = q.options[idx] || "";
      cell.innerHTML = `<strong>${letter}</strong>: ${count} — ${label}`;
      optionRow.appendChild(cell);
    });
    body.appendChild(optionRow);

    const answerRow = document.createElement("tr");
    answerRow.innerHTML = `<th>Correct answer</th><td colspan=\"4\"><strong>${q.correct}</strong> — ${q.options["ABCD".indexOf(q.correct)]}</td>`;
    body.appendChild(answerRow);

    const correctRow = document.createElement("tr");
    correctRow.innerHTML = `<th>Got it right</th><td colspan=\"4\">${stat.correctCount || 0} of ${stat.totalAttempts || 0}</td>`;
    body.appendChild(correctRow);

    const percentRow = document.createElement("tr");
    percentRow.innerHTML = `<th>Percent correct</th><td colspan=\"4\"><span class=\"percent-badge\">${pct}%</span></td>`;
    body.appendChild(percentRow);

    table.appendChild(body);
    card.appendChild(table);
    statsGrid.appendChild(card);
  });
}

function exportCsv() {
  const stats = loadStats();
  const header = ["id", "question", "totalAttempts", "correctCount", "percentCorrect", "countA", "countB", "countC", "countD", "correctOption"];
  const rows = [header.join(",")];

  QUESTIONS.forEach((q) => {
    const stat = stats[q.id] || { totalAttempts: 0, correctCount: 0, optionCounts: { A: 0, B: 0, C: 0, D: 0 } };
    const counts = ensureOptionCounts(stat);
    const pct = percentCorrect(stat.correctCount, stat.totalAttempts);
    const cleanQuestion = `"${q.question.replace(/\"/g, '\"\"')}"`;
    rows.push([q.id, cleanQuestion, stat.totalAttempts || 0, stat.correctCount || 0, pct, counts.A, counts.B, counts.C, counts.D, q.correct].join(","));
  });

  const blob = new Blob([rows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz-stats.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (passwordInput.value === ADMIN_PASSWORD) {
    loginPanel.classList.add("hidden");
    adminContent.classList.remove("hidden");
    renderStats();
  } else {
    alert("Incorrect password.");
  }
});

refreshButton.addEventListener("click", renderStats);
exportButton.addEventListener("click", exportCsv);
