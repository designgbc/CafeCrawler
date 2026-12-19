// Home page greeting: time of day + the name saved at sign up / log in.

const greetingWord = document.getElementById("greeting-word");
const userName = document.getElementById("user-name");

const hour = new Date().getHours();
if (greetingWord) {
  greetingWord.textContent = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";
}

try {
  const savedName = localStorage.getItem("cafeCrawlerName");
  if (savedName && userName) userName.textContent = savedName;
} catch (error) {
  // Storage can be blocked; keep the default name
}
