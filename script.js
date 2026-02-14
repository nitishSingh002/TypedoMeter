const paragraphs = [
  "The quick brown fox jumps over the lazy dog. Typing is a skill that improves with practice. Focus on accuracy before speed and the speed will come naturally.",
  "JavaScript is a versatile programming language used in web development. It allows developers to create interactive websites and dynamic user experiences.",
  "Regular practice makes a person perfect. Consistency is the key to success in learning any new skill whether it is coding, typing, or playing a musical instrument.",
  "Technology has become an integral part of our lives. From smartphones to artificial intelligence, advancements continue to shape the way we live and work.",
  "Learning to type quickly can save a lot of time in school, work, and everyday life. Typing is one of the most important digital skills today."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");

let timer = 60;
let timerInterval = null;
let textStream = "";  
let isRunning = false;

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function generateText() {
  const shuffled = shuffleArray([...paragraphs]); // randomize order
  return shuffled.join(" ") + " "; // join into one long text
}

function startTest() {
  if (isRunning) return;
  isRunning = true;

  textStream = generateText();

  // reset display
  quoteEl.innerHTML = "";
  textStream.split("").forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    quoteEl.appendChild(span);
  });

  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();

  timer = 60;
  timerEl.textContent = timer;
  wpmEl.textContent = 0;
  accuracyEl.textContent = 0;

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer--;
    timerEl.textContent = timer;

    if (timer === 0) {
      endTest();
    }
  }, 1000);
}

function endTest() {
  clearInterval(timerInterval);
  inputEl.disabled = true;
  isRunning = false;

  const typedText = inputEl.value.trim();
  const typedWords = typedText.split(/\s+/).filter(word => word.length > 0).length;

  const spans = quoteEl.querySelectorAll("span");
  let correctChars = 0;
  spans.forEach((span, i) => {
    if (typedText[i] === span.textContent) {
      correctChars++;
    }
  });

  const accuracy = Math.round((correctChars / typedText.length) * 100);
  const wpm = Math.round((typedWords / 60) * 60);

  wpmEl.textContent = wpm;
  accuracyEl.textContent = isNaN(accuracy) ? 0 : accuracy;
}

inputEl.addEventListener("input", () => {
  const spans = quoteEl.querySelectorAll("span");
  const typedText = inputEl.value.split("");

  spans.forEach((span, i) => {
    if (typedText[i] == null) {
      span.classList.remove("correct", "incorrect");
    } else if (typedText[i] === span.textContent) {
      span.classList.add("correct");
      span.classList.remove("incorrect");
    } else {
      span.classList.add("incorrect");
      span.classList.remove("correct");
    }
  });
});

startBtn.addEventListener("click", startTest);
