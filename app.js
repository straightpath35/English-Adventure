// Dashboard router and Math activity UI.
(() => {
  const MATH_KEY = "englishAdventureMath_v1";
  const STAR_KEY = "englishAdventureProgress_v1";
  const app = document.getElementById("app");
  const dashboard = document.getElementById("dashboard-view");
  const english = document.getElementById("english-view");
  const math = document.getElementById("math-view");
  const numbers = document.getElementById("numbers-view");
  const finishOverlay = document.getElementById("finish-overlay");
  const mathLifeLostOverlay = document.getElementById("math-life-lost-overlay");
  const mathFeedback = document.getElementById("math-feedback");
  const mathDisplay = document.getElementById("math-answer-display");
  const mathPictures = document.getElementById("math-pictures");
  const mathQuestion = document.getElementById("math-question");
  const verticalQuestion = document.getElementById("math-vertical-question");
  const mathCheck = document.getElementById("math-check-button");
  const mathNext = document.getElementById("math-next-button");
  const mathPad = document.getElementById("math-pad");
  const mathAttempts = document.getElementById("math-attempts");
  const mathRoundLabel = document.getElementById("math-round-label");
  const mathStars = document.getElementById("math-stars");
  const mathToast = document.getElementById("math-toast");
  const noteQuestion = document.getElementById("note-question");
  const settingsPanel = document.getElementById("settings-panel");
  const settingsButton = document.getElementById("settings-button");
  const welcomeScreen = document.getElementById("welcome-screen");
  let operation = "addition";
  let level = 1;
  let question;
  let answer = "";
  let attempts = 3;
  let roundQuestions = 0;
  let roundCorrect = 0;
  let used = [];
  let previousKey = "";
  let mathState = loadMath();
  let mathNextTimer;
  let mathWaitingForNext = false;
  const NUMBER_KEY = "englishAdventureNumbers_v1";
  let numberState = loadNumbers();
  let numberMode = 1, numberCurrent = 0, numberCorrect = 0, numberDone = 0;
  const AUTO_NEXT_KEY = "englishAdventureAutoNext_v1";

  function loadMath() {
    const fresh = { addition:{level:1,unlocked:[1],best:{},correct:0}, subtraction:{level:1,unlocked:[1],best:{},correct:0}, "notes-addition":{level:1,best:{},correct:0}, "notes-subtraction":{level:1,best:{},correct:0} };
    try { const saved = JSON.parse(localStorage.getItem(MATH_KEY)) || {}; return { ...fresh, ...saved, "notes-addition": { ...fresh["notes-addition"], ...(saved["notes-addition"] || {}) }, "notes-subtraction": { ...fresh["notes-subtraction"], ...(saved["notes-subtraction"] || {}) } }; }
    catch { return fresh; }
  }
  function loadNumbers() { try { const saved = JSON.parse(localStorage.getItem(NUMBER_KEY)) || {}; return { ...saved, best: saved.best || {} }; } catch { return { best:{} }; } }
  function saveNumbers() { try { localStorage.setItem(NUMBER_KEY, JSON.stringify(numberState)); } catch {} }
  function numberRange() { if (numberMode === "all") return [1, 200]; const start = (numberMode - 1) * 20 + 1; return [start, start + 19]; }
  function renderNumberLevels() {
    const picker = document.getElementById("number-level-picker");
    picker.innerHTML = Array.from({length:10}, (_, i) => `<button type="button" class="level-pill ${numberMode === i + 1 ? "active" : ""}" data-number-level="${i + 1}">Level ${i + 1}<small>${i * 20 + 1}–${i * 20 + 20}</small></button>`).join("") + `<button type="button" class="level-pill all-numbers-pill ${numberMode === "all" ? "active" : ""}" data-number-level="all">All Numbers<small>1–200</small></button>`;
    picker.querySelectorAll("[data-number-level]").forEach(button => button.addEventListener("click", () => { numberMode = button.dataset.numberLevel === "all" ? "all" : Number(button.dataset.numberLevel); startNumbers(); }));
  }
  function startNumbers() { numberDone = 0; numberCorrect = 0; numberCurrent = numberRange()[0] - 1; document.getElementById("numbers-feedback").textContent = "Take your time. What comes next?"; document.getElementById("numbers-feedback").className = "feedback"; renderNumberLevels(); renderNumberQuestion(); }
  function renderNumberQuestion() { document.getElementById("number-sequence").innerHTML = `<span>${numberCurrent}</span><b>→</b><span>?</span>`; document.getElementById("numbers-help").textContent = `Type the number that comes after ${numberCurrent}.`; document.getElementById("number-answer").value = ""; document.getElementById("number-answer").focus(); document.getElementById("number-next-button").classList.add("hidden"); const total = numberMode === "all" ? 200 : 20; document.getElementById("numbers-round-label").textContent = `Number ${numberDone + 1} of ${total}`; document.getElementById("numbers-score-label").textContent = `${numberCorrect} correct`; }
  function checkNumber(event) { event.preventDefault(); const input = document.getElementById("number-answer"); const feedback = document.getElementById("numbers-feedback"); if (input.value.trim() === "") return; const expected = numberCurrent + 1; if (Number(input.value) === expected) { numberCorrect++; feedback.textContent = `✅ Correct! ${numberCurrent} ke baad ${expected} aata hai.`; feedback.className = "feedback good"; addSharedStar(); input.value = expected; document.getElementById("number-next-button").classList.add("hidden"); setTimeout(nextNumber, 650); } else { feedback.textContent = `💡 Incorrect. ${numberCurrent} ke baad ${expected} aata hai — ${expected} likho.`; feedback.className = "feedback bad"; document.getElementById("number-next-button").classList.remove("hidden"); } }
  function nextNumber() { const [start, end] = numberRange(); numberDone++; if (numberCurrent + 1 >= end) { numberState.best[numberMode] = Math.max(numberState.best[numberMode] || 0, numberCorrect); saveNumbers(); if (numberMode !== "all" && numberMode < 10) { numberMode += 1; } numberDone = 0; numberCorrect = 0; numberCurrent = numberRange()[0] - 1; renderNumberLevels(); renderNumberQuestion(); return; } numberCurrent++; renderNumberQuestion(); }
  function saveMath() { try { localStorage.setItem(MATH_KEY, JSON.stringify(mathState)); } catch {} }
  function resetMathRecord(which) { if (!confirm(`Restart ${which} record?`)) return; mathState[which] = { level:1, unlocked:[1], best:{}, correct:0 }; if (operation === which) { level = 1; roundQuestions = 0; roundCorrect = 0; used = []; previousKey = ""; clearMathTimer(); newQuestion(); } saveMath(); renderLevels(); updateDashboard(); }
  function sharedStars() { try { const saved = JSON.parse(localStorage.getItem(STAR_KEY)); return Number(saved?.stars || saved?.score || 0); } catch { return 0; } }
  function showRoute(route) {
    clearMathTimer();
    dashboard.classList.toggle("hidden", route !== "dashboard"); english.classList.toggle("hidden", route !== "english"); math.classList.toggle("hidden", route !== "math"); numbers.classList.toggle("hidden", route !== "numbers");
    if (route === "english" && typeof window.showWord === "function") window.showWord();
    if (route === "math" && !question) newQuestion();
    if (route === "numbers") renderNumberQuestion();
    updateDashboard();
  }
  function updateDashboard() {
    const englishSummary = document.getElementById("english-summary");
    let completed = 0; try { completed = JSON.parse(localStorage.getItem(STAR_KEY))?.completedWords?.length || 0; } catch {}
    englishSummary.textContent = `${completed} words completed`;
    document.getElementById("math-summary").textContent = `Best: ${mathState.addition.best[1] || 0}/10 · Level ${mathState.addition.level}`;
    document.getElementById("numbers-summary").textContent = `Best: ${numberState.best[1] || 0}/20 · Level 1`;
    mathStars.textContent = `${sharedStars()} ⭐`;
  }
  function newQuestion() { question = operation.startsWith("notes-") ? makeNoteQuestion(operation, level, previousKey) : makeMathQuestion(operation, level, previousKey, []); previousKey = question.key; answer = ""; attempts = 3; renderQuestion(); }
  function renderQuestion() {
    const notesMode = operation.startsWith("notes-");
    noteQuestion.classList.toggle("hidden", !notesMode);
    mathQuestion.classList.toggle("hidden", notesMode);
    verticalQuestion.classList.toggle("hidden", notesMode);
    mathPictures.classList.toggle("hidden", notesMode);
    if (notesMode) {
      const images = question.notes.map(value => `<img src="Currency_Notes/${NOTE_FILES[value]}" alt="Rs ${value} note">`).join("");
      noteQuestion.innerHTML = `<p>${operation === "notes-addition" ? "In notes ka total kitna hai?" : `Shopkeeper ko Rs ${question.price} dene ke baad kitne paise bachenge?`}</p><div class="note-images">${images}</div>`;
    }
    if (notesMode) {
      mathRoundLabel.textContent = `${operation === "notes-addition" ? "Notes total" : "Notes change"} · correct: ${mathState[operation]?.correct || 0}`;
    } else {
    mathQuestion.textContent = `${question.a} ${operation === "addition" ? "+" : "−"} ${question.b} = ?`;
    verticalQuestion.innerHTML = `<span>${question.a}</span><span>${operation === "addition" ? "+" : "−"} ${question.b}</span><i></i><b>?</b>`;
    const verticalOn = localStorage.getItem("englishAdventureVerticalMath_v1") !== "false" && level > 1;
    verticalQuestion.classList.toggle("hidden", !verticalOn); mathQuestion.classList.toggle("hidden", verticalOn);
    const picturesOn = localStorage.getItem("englishAdventureCountingPictures_v1") === "true" && level === 1;
    mathPictures.classList.toggle("hidden", !picturesOn);
    if (picturesOn) {
      const group = (count, removed = 0, offset = 0) => Array.from({ length: count }, (_, index) => `<span class="emoji-box ${index >= count - removed ? "removed" : ""}">${MATH_CONFIG.emojiSet[(index + offset) % MATH_CONFIG.emojiSet.length]}</span>`).join("");
      const symbol = operation === "addition" ? "+" : "−";
      mathPictures.innerHTML = `<span class="picture-group">${group(question.a)}</span><span class="picture-operator" aria-hidden="true">${symbol}</span><span class="picture-group">${group(question.b, operation === "subtraction" ? question.b : 0, question.a)}</span>`;
    }
    }
    mathDisplay.textContent = answer || "—"; updateMathHearts(); mathRoundLabel.textContent = `${operation === "addition" ? "Addition" : "Subtraction"} correct: ${mathState[operation].correct}`;
    mathCheck.classList.remove("hidden"); mathNext.classList.add("hidden"); mathFeedback.textContent = "Enter your answer"; mathFeedback.className = "feedback"; mathWaitingForNext = false; updatePadAction();
  }
  function updateMathHearts() { [...mathAttempts.querySelectorAll(".heart")].forEach((heart, i) => heart.textContent = i < attempts ? "❤️" : "🤍"); mathAttempts.setAttribute("aria-label", `${attempts} attempts left`); }
  function pressDigit(value) { if (answer.length < 4) answer += value; mathDisplay.textContent = answer || "—"; updatePadAction(); }
  function updatePadAction() { const button = mathPad.querySelector(".pad-submit"); if (!button) return; const isNext = mathCheck.classList.contains("hidden"); button.disabled = !isNext && !answer; button.setAttribute("aria-label", isNext ? "Next question" : "Check answer"); button.classList.toggle("next-mode", isNext); }
  function checkMath() {
    if (!answer || !question) return;
    if (Number(answer) === question.answer) { roundCorrect += 1; mathState[operation].correct += 1; mathState[operation].best[level] = Math.max(mathState[operation].best[level] || 0, roundCorrect); saveMath(); renderLevels(); addSharedStar(); mathFeedback.textContent = "✅ Correct! Great work!"; mathFeedback.className = "feedback good"; mathDisplay.classList.add("answer-pop"); finishMathQuestion(); if (mathState[operation].correct % 20 === 0) setTimeout(finishMathRound, 300); else scheduleMathNext(1200); }
    else { attempts -= 1; updateMathHearts(); mathDisplay.classList.remove("input-shake"); void mathDisplay.offsetWidth; mathDisplay.classList.add("input-shake"); if (attempts === 1) mathFeedback.textContent = `💡 ${mathHint(question)}`; else if (attempts > 0) mathFeedback.textContent = "❌ Try again!"; else { mathState[operation].correct = 0; roundCorrect = 0; saveMath(); updateDashboard(); mathFeedback.textContent = `❌ The answer is ${question.answer}.`; finishMathQuestion(); clearMathTimer(); mathLifeLostOverlay.classList.remove("hidden"); } mathFeedback.className = attempts === 0 ? "feedback bad" : "feedback bad"; }
  }
  function clearMathTimer() { clearTimeout(mathNextTimer); mathNextTimer = undefined; mathWaitingForNext = false; }
  function scheduleMathNext(delay) { if (localStorage.getItem(AUTO_NEXT_KEY) === "false") return; clearMathTimer(); mathWaitingForNext = true; mathNextTimer = setTimeout(() => { mathWaitingForNext = false; newQuestion(); }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? Math.max(delay, 2000) : delay); }
  function finishMathQuestion() { mathCheck.classList.add("hidden"); mathNext.classList.remove("hidden"); roundQuestions += 1; updatePadAction(); }
  function finishMathRound() { const totalCorrect = mathState[operation].correct; mathState[operation].best[level] = Math.max(mathState[operation].best[level] || 0, totalCorrect); saveMath(); document.getElementById("finish-title").textContent = `${totalCorrect} correct answers!`; document.getElementById("finish-stars").textContent = `${operation === "addition" ? "Addition" : "Subtraction"} record: ${totalCorrect} ⭐`; finishOverlay.classList.remove("hidden"); }
  function addSharedStar() { try { const saved = JSON.parse(localStorage.getItem(STAR_KEY)) || {}; saved.stars = Number(saved.stars || saved.score || 0) + 1; localStorage.setItem(STAR_KEY, JSON.stringify(saved)); document.getElementById("score").textContent = `${saved.stars} ⭐`; } catch {} }
  function setOperation(next) { clearMathTimer(); operation = next; level = mathState[operation].level; document.querySelectorAll(".math-tab").forEach(tab => tab.classList.toggle("active", tab.id.startsWith(operation))); document.querySelectorAll(".math-tab").forEach(tab => tab.setAttribute("aria-selected", String(tab.classList.contains("active")))); document.getElementById("level-picker").classList.remove("hidden"); renderLevels(); newQuestion(); }
  function renderLevels() { document.querySelectorAll(".level-pill").forEach(pill => { const target = Number(pill.dataset.level); const notesMode = operation.startsWith("notes-"); const visible = !notesMode || target < 3; const unlocked = target === 0 || target === 1 || (target === 2 ? (mathState[operation].best[1] || 0) >= 8 : (mathState[operation].best[2] || 0) >= 8); pill.classList.toggle("hidden", !visible); pill.disabled = false; pill.textContent = target === 0 ? "Easy Level" : `${unlocked ? "" : "🔒 "}Level ${target}`; pill.classList.toggle("locked", !unlocked); pill.classList.toggle("active", target === level); pill.setAttribute("aria-selected", String(target === level)); }); }
  function showLevelToast(message) { mathToast.textContent = message; clearTimeout(showLevelToast.timer); showLevelToast.timer = setTimeout(() => { mathToast.textContent = ""; }, 2200); }
  document.querySelectorAll("[data-route]").forEach(card => card.addEventListener("click", () => showRoute(card.dataset.route)));
  document.getElementById("home-button").addEventListener("click", () => showRoute("dashboard"));
  const numberInput = document.getElementById("number-answer");
  document.getElementById("numbers-form").addEventListener("submit", checkNumber); document.getElementById("number-next-button").addEventListener("click", nextNumber);
  numberInput.addEventListener("input", () => { if (numberInput.value.trim() !== "" && Number(numberInput.value) === numberCurrent + 1) checkNumber({ preventDefault() {} }); });
  document.getElementById("addition-tab").addEventListener("click", () => setOperation("addition")); document.getElementById("subtraction-tab").addEventListener("click", () => setOperation("subtraction"));
  document.getElementById("notes-addition-tab").addEventListener("click", () => setOperation("notes-addition")); document.getElementById("notes-subtraction-tab").addEventListener("click", () => setOperation("notes-subtraction"));
  document.getElementById("vertical-layout-toggle").checked = localStorage.getItem("englishAdventureVerticalMath_v1") !== "false";
  document.getElementById("counting-pictures-toggle").checked = localStorage.getItem("englishAdventureCountingPictures_v1") === "true";
  document.getElementById("vertical-layout-toggle").addEventListener("change", event => { localStorage.setItem("englishAdventureVerticalMath_v1", String(event.target.checked)); renderQuestion(); });
  document.getElementById("counting-pictures-toggle").addEventListener("change", event => { localStorage.setItem("englishAdventureCountingPictures_v1", String(event.target.checked)); renderQuestion(); });
  const autoNextToggle = document.getElementById("auto-next-toggle"); autoNextToggle.checked = localStorage.getItem(AUTO_NEXT_KEY) !== "false"; autoNextToggle.addEventListener("change", event => { localStorage.setItem(AUTO_NEXT_KEY, String(event.target.checked)); if (!event.target.checked) clearMathTimer(); });
  document.querySelectorAll(".level-pill").forEach(pill => pill.addEventListener("click", () => { const target = Number(pill.dataset.level); const unlocked = target === 0 || target === 1 || (target === 2 ? (mathState[operation].best[1] || 0) >= 8 : (mathState[operation].best[2] || 0) >= 8); if (!unlocked) { showLevelToast(`Score 8/10 in Level ${target - 1} to unlock`); return; } clearMathTimer(); level = target; mathState[operation].level = level; roundQuestions = 0; roundCorrect = 0; used = []; previousKey = ""; saveMath(); newQuestion(); renderLevels(); }));
  [..."123456789"].forEach(digit => { const button = document.createElement("button"); button.type = "button"; button.textContent = digit; button.setAttribute("aria-label", digit); button.addEventListener("click", () => pressDigit(digit)); mathPad.appendChild(button); });
  const backspace = document.createElement("button"); backspace.type = "button"; backspace.textContent = "⌫"; backspace.className = "pad-action backspace-key"; backspace.setAttribute("aria-label", "Backspace"); backspace.addEventListener("click", () => { answer = answer.slice(0,-1); mathDisplay.textContent = answer || "—"; updatePadAction(); }); mathPad.appendChild(backspace);
  const zero = document.createElement("button"); zero.type = "button"; zero.textContent = "0"; zero.setAttribute("aria-label", "0"); zero.addEventListener("click", () => pressDigit("0")); mathPad.appendChild(zero);
  const padAction = document.createElement("button"); padAction.type = "button"; padAction.textContent = "➜"; padAction.className = "pad-action pad-submit"; padAction.setAttribute("aria-label", "Check answer"); padAction.addEventListener("click", () => (mathCheck.classList.contains("hidden") ? mathNext : mathCheck).click()); mathPad.appendChild(padAction);
  mathCheck.addEventListener("click", checkMath); mathNext.addEventListener("click", newQuestion);
  document.getElementById("math-life-lost-button").addEventListener("click", () => { mathLifeLostOverlay.classList.add("hidden"); newQuestion(); });
  document.querySelector(".math-card").addEventListener("click", event => { if (mathWaitingForNext && !event.target.closest("button")) { clearMathTimer(); newQuestion(); } });
  document.addEventListener("keydown", event => { if (math.classList.contains("hidden")) return; if (event.key === "Enter" && mathWaitingForNext) { clearMathTimer(); newQuestion(); return; } if (/^[0-9]$/.test(event.key)) pressDigit(event.key); if (event.key === "Backspace") { answer=answer.slice(0,-1); mathDisplay.textContent=answer||"—"; updatePadAction(); } if (event.key === "Enter") (mathCheck.classList.contains("hidden") ? mathNext : mathCheck).click(); });
  document.getElementById("start-button").addEventListener("click", event => { event.preventDefault(); welcomeScreen.classList.add("hidden"); app.classList.remove("hidden"); dashboard.classList.remove("hidden"); english.classList.add("hidden"); math.classList.add("hidden"); numbers.classList.add("hidden"); updateDashboard(); }, true);
  document.getElementById("reset-addition-button").addEventListener("click", () => resetMathRecord("addition"));
  document.getElementById("reset-subtraction-button").addEventListener("click", () => resetMathRecord("subtraction"));
  document.getElementById("keep-going-button").addEventListener("click", () => finishOverlay.classList.add("hidden"));
  document.getElementById("play-again-button").addEventListener("click", () => { finishOverlay.classList.add("hidden"); roundQuestions=0; roundCorrect=0; used=[]; newQuestion(); });
  document.addEventListener("englishAdventure:home", () => showRoute("dashboard"));
  updateDashboard(); renderLevels();
})();
