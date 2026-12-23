const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  mobileMenu.hidden = isExpanded;
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.hidden = true;
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const prompt = document.querySelector("#test-prompt");
const typingInput = document.querySelector("#typing-input");
const timerDisplay = document.querySelector("#test-timer");
const statusDisplay = document.querySelector("#test-status");
const wpmDisplay = document.querySelector("#result-wpm");
const accuracyDisplay = document.querySelector("#result-accuracy");
const charactersDisplay = document.querySelector("#result-characters");
const resetButton = document.querySelector("#reset-test");
const prompts = [
  "Small steps every day can lead to extraordinary places.",
  "Curiosity turns ordinary questions into bright new ideas.",
  "Build something useful, learn from it, then make it better.",
  "The best way to understand an algorithm is to explore it."
];

let timeLeft = 30;
let timerId = null;
let testStartedAt = null;
let finished = false;
let promptIndex = 0;

function updateTimer() {
  timerDisplay.textContent = `00:${String(timeLeft).padStart(2, "0")}`;
}

function finishTest() {
  clearInterval(timerId);
  timerId = null;
  finished = true;
  typingInput.disabled = true;
  const typed = typingInput.value;
  let correct = 0;
  for (let i = 0; i < typed.length; i += 1) {
    if (typed[i] === prompt.textContent[i]) correct += 1;
  }
  const elapsedMinutes = Math.max((Date.now() - testStartedAt) / 60000, 0.01);
  const accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 0;
  wpmDisplay.textContent = String(Math.round((correct / 5) / elapsedMinutes));
  accuracyDisplay.textContent = `${accuracy}%`;
  charactersDisplay.textContent = String(typed.length);
  statusDisplay.textContent = "Sprint complete — nice work!";
  statusDisplay.classList.add("finished");
}

typingInput.addEventListener("input", () => {
  if (finished) return;
  charactersDisplay.textContent = String(typingInput.value.length);
  if (typingInput.value.length === 0) return;
  if (testStartedAt === null) {
    testStartedAt = Date.now();
    statusDisplay.textContent = "You’re in — keep going!";
    timerId = window.setInterval(() => {
      timeLeft -= 1;
      updateTimer();
      if (timeLeft <= 0) finishTest();
    }, 1000);
  }
  if (typingInput.value.length >= prompt.textContent.length) finishTest();
});

resetButton.addEventListener("click", () => {
  clearInterval(timerId);
  timeLeft = 30;
  testStartedAt = null;
  finished = false;
  promptIndex = (promptIndex + 1) % prompts.length;
  prompt.textContent = prompts[promptIndex];
  typingInput.value = "";
  typingInput.disabled = false;
  statusDisplay.textContent = "Start typing to begin";
  statusDisplay.classList.remove("finished");
  wpmDisplay.textContent = "—";
  accuracyDisplay.textContent = "—";
  charactersDisplay.textContent = "0";
  updateTimer();
  typingInput.focus();
});

const currentYear = String(new Date().getFullYear());
document.querySelector("#year").textContent = currentYear;
document.querySelector("#hero-year").textContent = currentYear;
