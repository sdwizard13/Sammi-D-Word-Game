// 🧠 Starter Word Guess Game — Keyboard Input Ready
const maskedWordElement = document.getElementById("maskedWord");
const guessedLettersElement = document.getElementById("guessedLetters");
const attemptsElement = document.getElementById("attempts");
// Word bank
var words = ["javascript", "array", "loop", "variable"];

// Randomly select one word from the list
var chosenWord = words[Math.floor(Math.random() * words.length)];

// Track guessed letters and remaining attempts
var guessedLetters = [];
var attempts = 10;

// Log the chosen word for debugging
console.log("Chosen word:", chosenWord);

// 🎮 Function students will build next
function buildMaskedWord() {
  let maskedWord = "";

  for (let i = 0; i < chosenWord.length; i++) {
    if (guessedLetters.includes(chosenWord[i])) {
      maskedWord += chosenWord  [i] + " ";
    } else {
      maskedWord += "_ ";
    }
  }

  return maskedWord;
}

function startGame(letter) {
  console.log(`You pressed: ${letter}`);

  // Prevent duplicate guesses
  if (!guessedLetters.includes(letter)) {
    guessedLetters.push(letter);

    // Wrong guess
    if (!chosenWord.includes(letter)) {
      attempts--;
    }
  } else {
    console.log("You already guessed that letter!");
    window.alert("You already guessed that letter! Try a different one.");  
  }

  // Build masked word
  let maskedWord = buildMaskedWord();

  // ✅ Update webpage
  maskedWordElement.textContent = maskedWord;

  guessedLettersElement.textContent =
    guessedLetters.join(", ");

  attemptsElement.textContent = attempts;

  // Win/Loss checks
  if (maskedWord.replaceAll(" ", "") === chosenWord) {
    console.log("Congratulations! You guessed the word.");
    window.alert("Congratulations! You guessed the word.");
  }

  if (attempts === 0) {
    console.log("Game over!");
    window.alert("Game over! You ran out of attempts.");
  }
} 
  // 3️⃣ Detect win or loss and display a message.
  /* if (maskedWord === chosenWord) {
    window.alert("Congratulations! You guessed the word.");
  } else if (attempts === 0) {
    window.alert("Game over! You ran out of attempts.");
  }
  // 4️⃣ (Bonus) Show guessed letters and progress dynamically in the console or DOM
  // ("Guessed letters:", guessedLetters.join(", "));
  console.log("Remaining attempts:", attempts);
*/
// ⌨️ Listen for keyboard input when the page loads
window.addEventListener("keydown", function (event) {
  var key = event.key.toLowerCase();

  // Only process alphabetic letters (ignore Shift, Enter, etc.)
  if (key.match(/^[a-z]$/)) {
    startGame(key);
  } else {
    console.log("Please press a valid letter (A–Z).");
  }
})
