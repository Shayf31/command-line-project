// Get user input
const userChoice = process.argv[2];

// Valid options
const choices = ["rock", "paper", "scissors"];

// Generate computer choice
const computerChoice = choices[Math.floor(Math.random() * 3)];

let result = "";

// Basic validation logic
if (!choices.includes(userChoice)) {
  console.log("Invalid choice. Use: rock, paper, or scissors(lowercase)");
} else {
  // Game logic
  if (userChoice === computerChoice) {
    result = "Draw!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You win!";
  } else {
    result = "You lose!";
  }

  console.log(
    `You picked ${userChoice}. Computer picked the ${computerChoice}. ${result}`,
  );
}
