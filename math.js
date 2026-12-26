// Math question engine. Teachers can adjust these values without touching the UI.
const MATH_CONFIG = {
  roundLength: 10,
  unlockScore: 8,
  emojiSet: ["🍎", "⭐", "🐟", "🎈", "🍪"],
  levels: {
    1: { min: 3, max: 20, carryShare: 0, borrowShare: 0 },
    2: { min: 10, max: 99, carryShare: .5, borrowShare: .5 },
    3: { min: 100, max: 999, carryShare: .8, borrowShare: .8 }
  }
};

function needsCarry(a, b) {
  return String(a).split("").reverse().some((digit, index) => Number(digit) + Number(String(b).split("").reverse()[index] || 0) >= 10);
}

function needsBorrow(a, b) {
  const aDigits = String(a).split("").reverse().map(Number);
  const bDigits = String(b).split("").reverse().map(Number);
  return bDigits.some((digit, index) => digit > (aDigits[index] || 0));
}

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function makeMathQuestion(operation, level, previousKey = "", usedKeys = []) {
  const config = MATH_CONFIG.levels[level];
  // Level 1 should skip the easiest values. Addition starts from 3, while
  // subtraction starts from 2 so that 1 never appears in Level 1.
  const minimum = level === 1 ? (operation === "addition" ? 3 : 2) : config.min;
  for (let attempt = 0; attempt < 200; attempt += 1) {
    let a = randomInt(minimum, config.max);
    let b = randomInt(minimum, config.max);
    if (operation === "subtraction" && b > a) [a, b] = [b, a];
    if (a === b || a === 0 || b === 0) continue;
    const special = operation === "addition" ? needsCarry(a, b) : needsBorrow(a, b);
    const share = operation === "addition" ? config.carryShare : config.borrowShare;
    if (level > 1 && Math.random() > .15 && special !== (Math.random() < share)) continue;
    const key = `${operation}:${level}:${a}:${b}`;
    if (key === previousKey || usedKeys.includes(key)) continue;
    return { operation, level, a, b, answer: operation === "addition" ? a + b : a - b, key, special };
  }
  const a = minimum + 1;
  const b = minimum;
  return { operation, level, a, b, answer: operation === "addition" ? a + b : a - b, key: `${operation}:${level}:${a}:${b}`, special: false };
}

function mathHint(question) {
  const { a, b, operation, answer } = question;
  if (operation === "addition") {
    const tens = Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10;
    const ones = (a % 10) + (b % 10);
    return `${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10} = ${tens}, ${a % 10} + ${b % 10} = ${ones}, so ${tens} + ${ones} = ${answer}`;
  }
  return `Break it into hundreds, tens and ones: ${a} − ${b} = ${answer}. Check each place value carefully${question.special ? " and borrow when needed" : ""}.`;
}
