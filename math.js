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
const NOTE_VALUES = [5, 10, 20, 50, 100, 500, 1000, 5000];
const NOTE_FILES = { 5: "5_note.jpg", 10: "10_note.jpg", 20: "20_note.jpeg", 50: "50_note.jpg", 100: "100_note.jpeg", 500: "500_note.jpeg", 1000: "1000_note.jpeg", 5000: "5000_note.jpeg" };

function makeNoteQuestion(operation, level = 1, previousKey = "") {
  const availableNotes = level === 1 ? NOTE_VALUES.slice(0, 5) : NOTE_VALUES;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const notes = Array.from({ length: randomInt(2, 4) }, () => availableNotes[randomInt(0, availableNotes.length - 1)]);
    const total = notes.reduce((sum, value) => sum + value, 0);
    const price = operation === "notes-subtraction" ? availableNotes[randomInt(0, availableNotes.length - 1)] : 0;
    if (operation === "notes-subtraction" && price >= total) continue;
    const key = `${operation}:${notes.join(",")}:${price}`;
    if (key !== previousKey) return { operation, notes, price, answer: operation === "notes-addition" ? total : total - price, key };
  }
  return { operation, notes: [50, 20], price: operation === "notes-subtraction" ? 20 : 0, answer: operation === "notes-subtraction" ? 50 : 70, key: `${operation}:fallback` };
}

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
