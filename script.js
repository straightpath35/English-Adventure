// English Adventure - Version 1.1
// Your word list: add new words inside this array.
const words = [
  { word: "CAT", category: "ANIMAL", emoji: "🐱" },
  { word: "DOG", category: "ANIMAL", emoji: "🐶" },
  { word: "SUN", category: "NATURE", emoji: "☀️" },
  { word: "FISH", category: "ANIMAL", emoji: "🐠" },
  { word: "MOTU", category: "CARTOON CHARACTER", picture: "motu.jpeg" },
  { word: "PATLU", category: "CARTOON CHARACTER", picture: "patlu.jpeg" },
  { word: "SHERU BHAI", category: "CARTOON CHARACTER", picture: "sheru.jpeg" },
  { word: "TOM", category: "CARTOON CHARACTER", picture: "tom.jpeg" },
  { word: "JERRY", category: "CARTOON CHARACTER", picture: "jerry.jpg" },
  { word: "ROBOT", category: "THING", emoji: "🤖" },
  { word: "APPLE", category: "FOOD", emoji: "🍎" },
  { word: "TIGER", category: "ANIMAL", emoji: "🐯" },
  { word: "SIMBA", category: "ANIMAL", picture: "simba.webp" },
  { word: "BIRD", category: "ANIMAL", emoji: "🐦" },
  { word: "BEAR", category: "ANIMAL", emoji: "🐻" },
  { word: "LION", category: "ANIMAL", emoji: "🦁" },
  { word: "MONKEY", category: "ANIMAL", emoji: "🐵" },
  { word: "HORSE", category: "ANIMAL", emoji: "🐴" },
  { word: "COW", category: "ANIMAL", emoji: "🐮" },
  { word: "FROG", category: "ANIMAL", emoji: "🐸" },
  { word: "DUCK", category: "ANIMAL", emoji: "🦆" },
  { word: "BEE", category: "ANIMAL", emoji: "🐝" },
  { word: "ANT", category: "ANIMAL", emoji: "🐜" },
  { word: "TREE", category: "NATURE", emoji: "🌳" },
  { word: "MOON", category: "NATURE", emoji: "🌙" },
  { word: "STAR", category: "NATURE", emoji: "⭐" },
  { word: "RAIN", category: "NATURE", emoji: "🌧️" },
  { word: "CLOUD", category: "NATURE", emoji: "☁️" },
  { word: "FLOWER", category: "NATURE", emoji: "🌸" },
  { word: "BANANA", category: "FOOD", emoji: "🍌" },
  { word: "CAKE", category: "FOOD", emoji: "🍰" },
  { word: "MILK", category: "FOOD", emoji: "🥛" },
  { word: "BREAD", category: "FOOD", emoji: "🍞" },
  { word: "BALL", category: "THING", emoji: "⚽" },
  { word: "BOOK", category: "THING", emoji: "📖" },
  { word: "BAG", category: "THING", emoji: "🎒" },
  { word: "CAR", category: "THING", emoji: "🚗" },
  { word: "BOAT", category: "THING", emoji: "⛵" },
  { word: "HOUSE", category: "THING", emoji: "🏠" },
  { word: "SHOE", category: "THING", emoji: "👟" },
  { word: "HAT", category: "THING", emoji: "🧢" },
  { word: "PIG", category: "ANIMAL", emoji: "🐷" },
  { word: "SHEEP", category: "ANIMAL", emoji: "🐑" },
  { word: "GOAT", category: "ANIMAL", emoji: "🐐" },
  { word: "MOUSE", category: "ANIMAL", emoji: "🐭" },
  { word: "SNAKE", category: "ANIMAL", emoji: "🐍" },
  { word: "TURTLE", category: "ANIMAL", emoji: "🐢" },
  { word: "WHALE", category: "ANIMAL", emoji: "🐳" },
  { word: "SHARK", category: "ANIMAL", emoji: "🦈" },
  { word: "CRAB", category: "ANIMAL", emoji: "🦀" },
  { word: "BUNNY", category: "ANIMAL", emoji: "🐰" },
  { word: "PANDA", category: "ANIMAL", emoji: "🐼" },
  { word: "PENGUIN", category: "ANIMAL", emoji: "🐧" },
  { word: "PARROT", category: "ANIMAL", emoji: "🦜" },
  { word: "BUTTERFLY", category: "ANIMAL", emoji: "🦋" },
  { word: "LEAF", category: "NATURE", emoji: "🍃" },
  { word: "SEED", category: "NATURE", emoji: "🌱" },
  { word: "GRASS", category: "NATURE", emoji: "🌿" },
  { word: "RIVER", category: "NATURE", emoji: "🏞️" },
  { word: "RAINBOW", category: "NATURE", emoji: "🌈" },
  { word: "SNOW", category: "NATURE", emoji: "❄️" },
  { word: "WIND", category: "NATURE", emoji: "💨" },
  { word: "ORANGE", category: "FOOD", emoji: "🍊" },
  { word: "GRAPE", category: "FOOD", emoji: "🍇" },
  { word: "MANGO", category: "FOOD", emoji: "🥭" },
  { word: "LEMON", category: "FOOD", emoji: "🍋" },
  { word: "PIZZA", category: "FOOD", emoji: "🍕" },
  { word: "RICE", category: "FOOD", emoji: "🍚" },
  { word: "EGG", category: "FOOD", emoji: "🥚" },
  { word: "CUP", category: "THING", emoji: "🥤" },
  { word: "SPOON", category: "THING", emoji: "🥄" },
  { word: "TABLE", category: "THING", emoji: "🪑" },
  { word: "CLOCK", category: "THING", emoji: "🕒" },
  { word: "PHONE", category: "THING", emoji: "📱" },
  { word: "PENCIL", category: "THING", emoji: "✏️" }
];

const STORAGE_KEY = "englishAdventureProgress_v1";
const AUTO_NEXT_KEY = "englishAdventureAutoNext_v1";
const SESSION_STARTED_KEY = "englishAdventureSessionStarted_v1";
const MASCOT_SETTING_KEY = "englishAdventureMascotOn_v1";

const wordElement = document.getElementById("word");
const categoryElement = document.getElementById("word-category");
const answerInput = document.getElementById("answer");
const answerForm = document.getElementById("answer-form");
const feedback = document.getElementById("feedback");
const attemptsElement = document.getElementById("attempts");
const scoreElement = document.getElementById("score");
const reward = document.getElementById("reward");
const rewardPicture = document.getElementById("reward-picture");
const rewardEmoji = document.getElementById("reward-emoji");
const rewardName = document.getElementById("reward-name");
const nextButton = document.getElementById("next-button");
const checkButton = document.querySelector("#answer-form .primary-button");
const progressBar = document.getElementById("progress-bar");
const progressLabel = document.getElementById("progress-label");
const roundLabel = document.getElementById("round-label");
const listenButton = document.getElementById("listen-button");
const app = document.getElementById("app");
const welcomeScreen = document.getElementById("welcome-screen");
const milestoneOverlay = document.getElementById("milestone-overlay");
const finishOverlay = document.getElementById("finish-overlay");
const settingsPanel = document.getElementById("settings-panel");
const headerAvatar = document.getElementById("header-avatar");
const mascotToggle = document.getElementById("mascot-toggle");
const progressRocket = document.getElementById("progress-rocket");
let milestoneTimer;
let milestoneCountdownTimer;

let currentWord;
let attemptsLeft = 3;
let score = 0;
let round = 0;
let completedWords = [];
let lastWord = "";
let nextWordTimer;
let englishWaitingForNext = false;

// Restore saved progress. Ignore old or invalid word names safely.
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;

    const validWords = new Set(words.map(item => item.word));
    completedWords = Array.isArray(saved.completedWords)
      ? saved.completedWords.filter(word => validWords.has(word))
      : [];

    score = Number(saved.stars) || completedWords.length;
    round = completedWords.length;
    lastWord = typeof saved.lastWord === "string" ? saved.lastWord : "";
  } catch (error) {
    console.warn("Could not load saved progress:", error);
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completedWords,
      lastWord,
      stars: score
    }));
  } catch (error) {
    console.warn("Could not save progress:", error);
    feedback.textContent = "Progress could not be saved in this browser.";
  }
}

function chooseWord() {
  let availableWords = words.filter(item => !completedWords.includes(item.word));

  // Avoid showing the same word twice in a row.
  if (availableWords.length > 1) {
    availableWords = availableWords.filter(item => item.word !== lastWord);
  }

  const chosen = availableWords[Math.floor(Math.random() * availableWords.length)];
  lastWord = chosen.word;
  saveProgress();
  return chosen;
}

function updateProgress() {
  const remaining = words.length - completedWords.length;
  const progress = completedWords.length / words.length * 100;
  progressLabel.textContent = `${completedWords.length} completed • ${remaining} remaining`;
  progressBar.style.width = `${progress}%`;
  progressRocket.style.setProperty("--progress", `${progress}%`);
  scoreElement.textContent = `${score} ⭐`;
  if (completedWords.length > 0 && completedWords.length % 5 === 0) {
    progressRocket.classList.remove("rocket-bounce");
    void progressRocket.offsetWidth;
    progressRocket.classList.add("rocket-bounce");
  }
}

function updateAttempts() {
  const hearts = [...document.querySelectorAll("#attempts .heart")];
  hearts.forEach((heart, index) => {
    heart.textContent = index < attemptsLeft ? "❤️" : "🤍";
  });
  attemptsElement.setAttribute("aria-label", `${attemptsLeft} attempts left`);
}

function showWord() {
  clearTimeout(nextWordTimer);
  englishWaitingForNext = false;
  if (completedWords.length === words.length) {
    finishGame();
    return;
  }

  currentWord = chooseWord();
  attemptsLeft = 3;

  wordElement.textContent = currentWord.word;
  categoryElement.textContent = currentWord.category;
  answerInput.value = "";
  answerInput.disabled = false;
  answerInput.focus({ preventScroll: true });

  feedback.textContent = "You can do it! Take your time. 💪";
  feedback.className = "feedback";
  updateAttempts();

  reward.classList.add("hidden");
  rewardPicture.classList.add("hidden");
  rewardEmoji.classList.add("hidden");
  nextButton.classList.add("hidden");
  checkButton.classList.remove("hidden");
  reward.classList.remove("answer-pop");
  answerInput.classList.remove("input-shake");

  roundLabel.textContent = `WORD ${completedWords.length + 1}`;
  updateProgress();
}

function finishGame() {
  wordElement.textContent = "🎉";
  categoryElement.textContent = "ALL WORDS COMPLETED!";
  feedback.textContent = "Amazing work! You learned every word! 🌟";
  feedback.className = "feedback good";
  answerInput.disabled = true;
  nextButton.classList.add("hidden");
  if (listenButton) listenButton.disabled = true;
  document.getElementById("restart-button").classList.remove("hidden");
  document.getElementById("finish-stars").textContent = `Stars earned: ${score} ⭐`;
  finishOverlay.classList.remove("hidden");
  updateProgress();
}

function showMilestone() {
  if (!mascotToggle.checked) return;
  document.getElementById("milestone-title").textContent = `${completedWords.length} words done!`;
  milestoneOverlay.classList.remove("hidden");
  const milestoneImage = document.getElementById("milestone-image");
  const milestoneImages = [
    "assets/sheru/sheru_idle.webp",
    "assets/sheru/sheru_welcome.webp",
    "assets/sheru/sheru_correct.webp"
  ];
  const milestoneIndex = (completedWords.length / 20 - 1) % milestoneImages.length;
  milestoneImage.src = milestoneImages[milestoneIndex];
  const countdown = document.getElementById("milestone-countdown");
  let secondsLeft = 5;
  countdown.textContent = secondsLeft;
  clearInterval(milestoneCountdownTimer);
  milestoneCountdownTimer = setInterval(() => {
    secondsLeft -= 1;
    countdown.textContent = secondsLeft;
    if (secondsLeft <= 0) clearInterval(milestoneCountdownTimer);
  }, 1000);
  clearTimeout(milestoneTimer);
  milestoneTimer = setTimeout(closeMilestone, 5000);
}

function closeMilestone() {
  clearTimeout(milestoneTimer);
  clearInterval(milestoneCountdownTimer);
  milestoneOverlay.classList.add("hidden");
}

function startGame() {
  sessionStorage.setItem(SESSION_STARTED_KEY, "true");
  welcomeScreen.classList.add("hidden");
  app.classList.remove("hidden");
  answerInput.focus({ preventScroll: true });
}

function setMascotSetting(isOn) {
  localStorage.setItem(MASCOT_SETTING_KEY, String(isOn));
  headerAvatar.classList.toggle("hidden", !isOn);
}

function checkAnswer(event) {
  event.preventDefault();
  if (answerInput.disabled) return;

  const typedWord = answerInput.value.trim().replace(/\s+/g, " ").toUpperCase();

  if (!typedWord) {
    feedback.textContent = "Type your answer first. You can do it! 🙂";
    feedback.className = "feedback bad";
    answerInput.focus({ preventScroll: true });
    return;
  }

  if (typedWord === currentWord.word) {
    headerAvatar.classList.remove("avatar-bounce");
    void headerAvatar.offsetWidth;
    headerAvatar.classList.add("avatar-bounce");
    if (!completedWords.includes(currentWord.word)) {
      completedWords.push(currentWord.word);
    }

    score += 1;
    round = completedWords.length;
    saveProgress();
    updateProgress();

    feedback.textContent = "Amazing! That is correct! 🎉";
    feedback.className = "feedback good";

    if (currentWord.picture) {
      rewardPicture.onerror = () => {
        rewardPicture.classList.add("hidden");
        rewardEmoji.textContent = "🖼️";
        rewardEmoji.classList.remove("hidden");
      };
      rewardPicture.src = currentWord.picture;
      rewardPicture.alt = `${currentWord.word} picture`;
      rewardPicture.classList.remove("hidden");
    } else {
      rewardEmoji.textContent = currentWord.emoji || "⭐";
      rewardEmoji.setAttribute("aria-label", `${currentWord.word} picture`);
      rewardEmoji.classList.remove("hidden");
    }

    rewardName.textContent = currentWord.word;
    reward.classList.remove("hidden");
    reward.classList.remove("answer-pop");
    void reward.offsetWidth;
    reward.classList.add("answer-pop");
    answerInput.disabled = true;
    checkButton.classList.add("hidden");
    nextButton.classList.remove("hidden");
    nextButton.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      reward.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
      });
    });

    if (completedWords.length === words.length) {
      nextButton.classList.add("hidden");
      setTimeout(finishGame, 700);
    } else if (localStorage.getItem(AUTO_NEXT_KEY) !== "false") {
      englishWaitingForNext = true;
      nextWordTimer = setTimeout(showWord, 1200);
    }
  } else {
    headerAvatar.classList.remove("avatar-tilt");
    void headerAvatar.offsetWidth;
    headerAvatar.classList.add("avatar-tilt");
    answerInput.classList.remove("input-shake");
    void answerInput.offsetWidth;
    answerInput.classList.add("input-shake");
    attemptsLeft -= 1;
    updateAttempts();
    feedback.className = "feedback bad";

    if (attemptsLeft > 0) {
      feedback.textContent = "Try again! 💛";
      answerInput.select();
    } else {
      feedback.textContent = `The correct spelling is ${currentWord.word}. Let's learn it together!`;
      answerInput.disabled = true;
      checkButton.classList.add("hidden");
      nextButton.classList.remove("hidden");
      nextButton.focus({ preventScroll: true });
      answerInput.value = currentWord.word;
      if (localStorage.getItem(AUTO_NEXT_KEY) !== "false") {
        englishWaitingForNext = true;
        nextWordTimer = setTimeout(showWord, 2500);
      }
      // This word is NOT marked complete. It can appear again for practice.
    }
  }
}

function speakWord() {
  if (!currentWord) return;

  if (!("speechSynthesis" in window)) {
    feedback.textContent = "Audio pronunciation is not supported by this browser.";
    feedback.className = "feedback";
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(currentWord.word);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function restartGame() {
  const confirmed = confirm("Start again? This will clear the saved stars and completed words.");
  if (!confirmed) return;

  score = 0;
  round = 0;
  completedWords = [];
  lastWord = "";

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Could not clear saved progress:", error);
  }

  document.getElementById("restart-button").classList.add("hidden");
  if (listenButton) listenButton.disabled = false;
  updateProgress();
  showWord();
}

answerForm.addEventListener("submit", checkAnswer);
nextButton.addEventListener("click", showWord);
if (listenButton) listenButton.addEventListener("click", speakWord);
document.getElementById("start-button").addEventListener("click", startGame);
document.getElementById("settings-button").addEventListener("click", () => settingsPanel.classList.remove("hidden"));
document.getElementById("close-settings").addEventListener("click", () => settingsPanel.classList.add("hidden"));
document.getElementById("mascot-toggle").addEventListener("change", event => setMascotSetting(event.target.checked));
document.getElementById("settings-restart-button").addEventListener("click", () => {
  settingsPanel.classList.add("hidden");
  restartGame();
});
document.querySelector("#english-view .game-card").addEventListener("click", event => {
  if (englishWaitingForNext && !event.target.closest("button")) {
    clearTimeout(nextWordTimer);
    showWord();
  }
});
milestoneOverlay.addEventListener("click", closeMilestone);
document.getElementById("play-again-button").addEventListener("click", () => { finishOverlay.classList.add("hidden"); if (!document.getElementById("english-view").classList.contains("hidden")) restartGame(); });
document.getElementById("keep-going-button").addEventListener("click", () => finishOverlay.classList.add("hidden"));

// Press Enter to move to the next word after an answer is finished.
document.addEventListener("keydown", event => {
  if (event.key !== "Enter" || nextButton.classList.contains("hidden")) return;
  if (document.activeElement === nextButton) return;
  event.preventDefault();
  showWord();
});

document.getElementById("restart-button").addEventListener("click", restartGame);
document.getElementById("restart-button").classList.add("hidden");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

loadProgress();
updateProgress();
const mascotIsOn = localStorage.getItem(MASCOT_SETTING_KEY) !== "false";
mascotToggle.checked = mascotIsOn;
setMascotSetting(mascotIsOn);
if (sessionStorage.getItem(SESSION_STARTED_KEY) === "true") {
  welcomeScreen.classList.add("hidden");
  app.classList.remove("hidden");
  showWord();
}
