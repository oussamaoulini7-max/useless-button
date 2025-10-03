const messages = [
  "Still useless...",
  "Told you it's useless!",
  "Nothing happened :)",
  "Click harder?",
  "Nope, still nothing...",
  "Why are you still here?",
  "Ok seriously, stop.",
  "Bruh...",
  "Fine... last warning...",
  "Go touch some grass 🌱"
];

let clickCount = 0;
let messageIndex = 0;

const messageEl = document.getElementById("message");
const btn = document.getElementById("uselessBtn");

btn.addEventListener("click", () => {
  clickCount++;

  if (clickCount % 10 === 0 && messageIndex < messages.length) {
    messageEl.textContent = messages[messageIndex];
    messageIndex++;
  }
});
