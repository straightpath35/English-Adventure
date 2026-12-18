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
const hintButton = document.getElementById("hint-button");
const progressBar = document.getElementById("progress-bar");
const progressLabel = document.getElementById("progress-label");
const roundLabel = document.getElementById("round-label");
const listenButton = document.getElementById("listen-button");

let currentWord;
let attemptsLeft = 3;
let score = 0;
let round = 0;
let completedWords = [];
let lastWord = "";

// Restore saved progress. Ignore old or invalid word names safely.
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;

    const validWords = new Set(words.map(item => item.word));
    completedWords = Array.isArray(saved.completedWords)
      ? saved.completedWords.filter(word => validWords.has(word))
      : [];

    score = completedWords.length;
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
      lastWord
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
  progressLabel.textContent = `${completedWords.length} completed • ${remaining} remaining`;
  progressBar.style.width = `${completedWords.length / words.length * 100}%`;
  scoreElement.textContent = `${score} ⭐`;
}

function showWord() {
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
  answerInput.focus();

  feedback.textContent = "You can do it! Take your time. 💪";
  feedback.className = "feedback";
  attemptsElement.textContent = "Attempts left: 3";

  reward.classList.add("hidden");
  rewardPicture.classList.add("hidden");
  rewardEmoji.classList.add("hidden");
  nextButton.classList.add("hidden");
  hintButton.disabled = false;
  hintButton.textContent = "Need a hint?";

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
  hintButton.disabled = true;
  if (listenButton) listenButton.disabled = true;
  document.getElementById("restart-button").classList.remove("hidden");
  updateProgress();
}

function checkAnswer(event) {
  event.preventDefault();
  if (answerInput.disabled) return;

  const typedWord = answerInput.value.trim().replace(/\s+/g, " ").toUpperCase();

  if (!typedWord) {
    feedback.textContent = "Type your answer first. You can do it! 🙂";
    feedback.className = "feedback bad";
    answerInput.focus();
    return;
  }

  if (typedWord === currentWord.word) {
    if (!completedWords.includes(currentWord.word)) {
      completedWords.push(currentWord.word);
    }

    score = completedWords.length;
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
    answerInput.disabled = true;
    nextButton.classList.remove("hidden");
    nextButton.focus();
    hintButton.disabled = true;

    if (completedWords.length === words.length) {
      nextButton.classList.add("hidden");
      setTimeout(finishGame, 700);
    }
  } else {
    attemptsLeft -= 1;
    attemptsElement.textContent = `Attempts left: ${attemptsLeft}`;
    feedback.className = "feedback bad";

    if (attemptsLeft > 0) {
      feedback.textContent = "Not quite. Look at the word and try again! 💛";
      answerInput.select();
    } else {
      feedback.textContent = `The correct spelling is ${currentWord.word}. Let's learn it together!`;
      answerInput.disabled = true;
      nextButton.classList.remove("hidden");
      nextButton.focus();
      hintButton.disabled = true;
      answerInput.value = currentWord.word;
      // This word is NOT marked complete. It can appear again for practice.
    }
  }
}

function showHint() {
  if (!currentWord) return;
  const firstLetter = currentWord.word[0];
  feedback.textContent = `Hint: The word starts with the letter "${firstLetter}".`;
  feedback.className = "feedback";
  answerInput.focus();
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
  utterance.rate = 0.8;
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
hintButton.addEventListener("click", showHint);
nextButton.addEventListener("click", showWord);
if (listenButton) listenButton.addEventListener("click", speakWord);

// Press Enter to move to the next word after an answer is finished.
document.addEventListener("keydown", event => {
  if (event.key !== "Enter" || nextButton.classList.contains("hidden")) return;
  if (document.activeElement === nextButton) return;
  event.preventDefault();
  showWord();
});

document.getElementById("restart-button").addEventListener("click", restartGame);
document.getElementById("restart-button").classList.add("hidden");

loadProgress();
updateProgress();
showWord();
