let userScore = 0;
let aiScore = 0;

const userScoreDisplay = document.querySelector(".userScore");
const aiScoreDisplay = document.querySelector(".aiScore");
const resultText = document.querySelector(".resultText");
const aiImage = document.querySelectorAll(".dice")[1].querySelector("img");

const choices = ["Rock", "Paper", "Scissors"];
const images = {
  Rock: "./images/Rock.jpg",
  Paper: "./images/Paper.jpg",
  Scissors: "./images/Scissors.jpg"
};

function getAIChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(user, ai) {
  if (user === ai) return "draw";
  if (
    (user === "Rock" && ai === "Scissors") ||
    (user === "Paper" && ai === "Rock") ||
    (user === "Scissors" && ai === "Paper")
  ) return "user";
  return "ai";
}

function updateScore(winner, user, ai) {
  if (winner === "user") {
    userScore++;
    resultText.textContent = `🎉 You win! ${user} beats ${ai}`;
  } else if (winner === "ai") {
    aiScore++;
    resultText.textContent = `🤖 AI wins! ${ai} beats ${user}`;
  } else {
    resultText.textContent = `😐 It's a draw! You both chose ${user}`;
  }

  userScoreDisplay.textContent = `Your Score ${userScore}`;
  aiScoreDisplay.textContent = `AI Score ${aiScore}`;
}

document.querySelectorAll(".dice")[0].querySelectorAll("img").forEach((img, index) => {
  img.addEventListener("click", () => {
    const userChoice = choices[index];
    const aiChoice = getAIChoice();

    aiImage.src = images[aiChoice];
    aiImage.alt = aiChoice;

    const winner = determineWinner(userChoice, aiChoice);
    updateScore(winner, userChoice, aiChoice);
  });
});
