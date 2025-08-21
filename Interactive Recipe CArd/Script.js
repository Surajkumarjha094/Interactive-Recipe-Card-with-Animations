// Toggle Ingredients and Steps
const toggleIngredients = document.getElementById("toggleIngredients");
const ingredients = document.querySelector(".ingredients");
toggleIngredients.addEventListener("click", () => {
  ingredients.classList.toggle("hidden");
  toggleIngredients.textContent = ingredients.classList.contains("hidden")
    ? "Show Ingredients" : "Hide Ingredients";
});

const toggleSteps = document.getElementById("toggleSteps");
const steps = document.querySelector(".steps");
toggleSteps.addEventListener("click", () => {
  steps.classList.toggle("hidden");
  toggleSteps.textContent = steps.classList.contains("hidden")
    ? "Show Steps" : "Hide Steps";
});

// Step Navigation
const startCooking = document.getElementById("startCooking");
const nextStep = document.getElementById("nextStep");
const stepItems = document.querySelectorAll(".steps li");
const progressBar = document.getElementById("progressBar");
const timerDisplay = document.getElementById("timer");

let currentStep = -1;
let timerInterval;
let totalTime = 45 * 60; // 45 minutes in seconds

startCooking.addEventListener("click", () => {
  currentStep = 0;
  highlightStep();
  nextStep.disabled = false;
  startCooking.disabled = true;
  startTimer(totalTime);
});

nextStep.addEventListener("click", () => {
  if (currentStep < stepItems.length - 1) {
    currentStep++;
    highlightStep();
  }
});

// Highlight step function
function highlightStep() {
  stepItems.forEach((step, i) => {
    step.classList.remove("active-step");
    if (i === currentStep) step.classList.add("active-step");
  });
  progressBar.style.width = ((currentStep + 1) / stepItems.length) * 100 + "%";
}

// Timer function
function startTimer(duration) {
  let timeRemaining = duration;
  timerInterval = setInterval(() => {
    let minutes = Math.floor(timeRemaining / 60);
    let seconds = timeRemaining % 60;
    timerDisplay.textContent = `⏳ ${minutes}:${seconds.toString().padStart(2,"0")}`;
    
    if (--timeRemaining < 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "✅ Done!";
    }
  }, 1000);
}
