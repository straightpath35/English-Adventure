// English Adventure - Version 1.0
// Add more words to this list whenever you like.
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

let currentWord;
let attemptsLeft = 3;
let score = 0;
let round = 0;
let completedWords = [];
let lastWord = "";

function chooseWord() {
  let availableWords = words.filter(item => !completedWords.includes(item.word));

  // Avoid repeating the previous word when a new round begins.
  if (availableWords.length > 1) {
    availableWords = availableWords.filter(item => item.word !== lastWord);
  }

  const chosen = availableWords[Math.floor(Math.random() * availableWords.length)];
  lastWord = chosen.word;
  return chosen;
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

  roundLabel.textContent = `WORD ${round + 1}`;
  updateProgress();
}

function updateProgress() {
  const remaining = words.length - completedWords.length;
  progressLabel.textContent = `${completedWords.length} completed • ${remaining} remaining`;
  progressBar.style.width = `${completedWords.length / words.length * 100}%`;
}

function finishGame() {
  wordElement.textContent = "🎉";
  categoryElement.textContent = "ALL WORDS COMPLETED!";
  feedback.textContent = "Amazing work! You learned every word! 🌟";
  feedback.className = "feedback good";
  answerInput.disabled = true;
  nextButton.classList.add("hidden");
  hintButton.disabled = true;
  document.getElementById("restart-button").classList.remove("hidden");
  updateProgress();
}

function checkAnswer(event) {
  event.preventDefault();
  if (answerInput.disabled) return;

  const typedWord = answerInput.value.trim().toUpperCase();

  if (!typedWord) {
    feedback.textContent = "Type your answer first. You can do it! 🙂";
    feedback.className = "feedback bad";
    answerInput.focus();
    return;
  }

  if (typedWord === currentWord.word) {
    completedWords.push(currentWord.word);
    score += 1;
    round += 1;
    scoreElement.textContent = `${score} ⭐`;
    feedback.textContent = "Amazing! That is correct! 🎉";
    feedback.className = "feedback good";
    if (currentWord.picture) {
      rewardPicture.src = currentWord.picture;
      rewardPicture.alt = `${currentWord.word} picture`;
      rewardPicture.classList.remove("hidden");
    } else {
      rewardEmoji.textContent = currentWord.emoji;
      rewardEmoji.setAttribute("aria-label", `${currentWord.word} picture`);
      rewardEmoji.classList.remove("hidden");
    }
    rewardName.textContent = currentWord.word;
    reward.classList.remove("hidden");
    answerInput.disabled = true;
    nextButton.classList.remove("hidden");
    nextButton.focus();
    hintButton.disabled = true;
    updateProgress();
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
    }
  }
}

function showHint() {
  const firstLetter = currentWord.word[0];
  feedback.textContent = `Hint: The word starts with the letter "${firstLetter}".`;
  feedback.className = "feedback";
  answerInput.focus();
}

function restartGame() {
  score = 0;
  round = 0;
  completedWords = [];
  lastWord = "";
  scoreElement.textContent = "0 ⭐";
  document.getElementById("restart-button").classList.add("hidden");
  showWord();
}

answerForm.addEventListener("submit", checkAnswer);
hintButton.addEventListener("click", showHint);
nextButton.addEventListener("click", showWord);

// Once an answer is complete, Enter moves to the next word so the child
// does not need to scroll down and click the button with a mouse.
document.addEventListener("keydown", event => {
  if (event.key !== "Enter" || nextButton.classList.contains("hidden")) return;

  // Let the focused button handle its own Enter activation normally.
  if (document.activeElement === nextButton) return;

  event.preventDefault();
  showWord();
});

document.getElementById("restart-button").addEventListener("click", restartGame);
document.getElementById("restart-button").classList.add("hidden");
updateProgress();
showWord();
