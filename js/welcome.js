// Onboarding: one dialog that works as either "Sign Up" or "Log In".
// This is a prototype, so nothing is checked or sent anywhere.

const dialog = document.getElementById("auth-dialog");
const form = document.getElementById("auth-form");
const title = document.getElementById("auth-title");
const submitButton = document.getElementById("auth-submit");
const switchText = document.getElementById("switch-text");
const switchButton = document.getElementById("auth-switch");
const nameField = document.getElementById("name-field");
const nameInput = document.getElementById("auth-name");

let mode = "signup";

function setMode(newMode) {
  mode = newMode;
  const isSignup = mode === "signup";
  title.textContent = isSignup ? "Sign Up" : "Log In";
  submitButton.textContent = isSignup ? "Sign Up" : "Log In";
  switchText.textContent = isSignup ? "Already have an account?" : "New to Cafe Crawler?";
  switchButton.textContent = isSignup ? "Log In" : "Sign Up";
  nameField.hidden = !isSignup;
  nameInput.required = isSignup;
}

function openDialog(newMode) {
  setMode(newMode);
  dialog.showModal();
}

document.getElementById("open-signup").addEventListener("click", () => openDialog("signup"));
document.getElementById("open-login").addEventListener("click", () => openDialog("login"));
document.getElementById("auth-cancel").addEventListener("click", () => dialog.close());
switchButton.addEventListener("click", () => setMode(mode === "signup" ? "login" : "signup"));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);

  // Use the name they typed, or build one from the start of their email
  let name = (data.get("name") || "").trim();
  if (!name) {
    const emailStart = data.get("email").split("@")[0];
    name = emailStart.charAt(0).toUpperCase() + emailStart.slice(1);
  }

  try {
    localStorage.setItem("cafeCrawlerName", name);
  } catch (error) {
    // Storage can be blocked; the home page will just keep its default name
  }

  window.location.href = "index.html";
});
