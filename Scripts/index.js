// Global variables for Exercise 1
let randomNumber;
let attempts = 0;
let gameActive = false;

// Global variable for Exercise 2 & 3
let currentArray = [];

// EXERCISE 1: Guess the random number
function guessNumberGame() {
    // Generate random number between 1-10
    randomNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
    gameActive = true;

    // Reset UI elements
    document.getElementById('gameFeedback').textContent = 'Game started! Make your first guess.';
    document.getElementById('gameFeedback').style.background = '#d1ecf1';
    document.getElementById('gameFeedback').style.color = '#0c5460';
    document.getElementById('gameResult').style.display = 'none';
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').focus();
}

function makeGuess() {
    // Start new game if none is active
    if (!gameActive) {
        startNewGame();
        return;
    }

    // Get and validate user input
    const guessInput = document.getElementById('guessInput');
    const guess = parseInt(guessInput.value);
    const feedback = document.getElementById('gameFeedback');
    const result = document.getElementById('gameResult');

    // Input validation
    if (isNaN(guess) || guess < 1 || guess > 10) {
        feedback.textContent = 'Please enter a valid number between 1 and 10!';
        feedback.style.background = '#fff3cd';
        feedback.style.color = '#856404';
        return;
    }

    attempts++;

    // Check guess against random number
    if (guess === randomNumber) {
        // Correct guess - game won
        result.textContent = `🎉 Correct! You guessed the number ${randomNumber} in ${attempts} attempt${attempts > 1 ? 's' : ''}!`;
        result.className = 'result success';
        feedback.textContent = 'You won! Start a new game to play again.';
        feedback.style.background = '#d4edda';
        feedback.style.color = '#155724';
        gameActive = false;
    } else if (guess < randomNumber) {
        // Too low
        feedback.textContent = `📈 Too low! Try a higher number. (Attempt ${attempts})`;
        feedback.style.background = '#fff3cd';
        feedback.style.color = '#856404';
    } else {
        // Too high
        feedback.textContent = `📉 Too high! Try a lower number. (Attempt ${attempts})`;
        feedback.style.background = '#fff3cd';
        feedback.style.color = '#856404';
    }

    // Reset input for next guess
    guessInput.value = '';
    guessInput.focus();
}

function startNewGame() {
    guessNumberGame();
}

// EXERCISE 2: Create an array of random numbers
function generateRandomArray(length) {
    const arr = [];
    // For loop to generate specified number of elements
    for (let i = 0; i < length; i++) {
        // Generate random number between 1-100
        arr.push(Math.floor(Math.random() * 100) + 1);
    }
    return arr;
}

function generateArray() {
    const lengthInput = document.getElementById('arrayLength');
    const length = parseInt(lengthInput.value);
    const result = document.getElementById('arrayResult');
    const display = document.getElementById('arrayDisplay');

    // Input validation
    if (isNaN(length) || length < 1) {
        result.textContent = 'Please enter a valid length (minimum 1)!';
        result.className = 'result warning';
        return;
    }

    if (length > 100) {
        result.textContent = 'Please enter a length of 100 or less for better display!';
        result.className = 'result warning';
        return;
    }

    // Generate and store array
    currentArray = generateRandomArray(length);
    
    // Update UI
    result.textContent = `✅ Generated array with ${length} random numbers!`;
    result.className = 'result success';
    
    // Display array as comma-separated string
    display.textContent = `[${currentArray.join(', ')}]`;
    display.style.display = 'block';

    // Update Exercise 3 display
    document.getElementById('sumArrayDisplay').textContent = `Current Array: [${currentArray.join(', ')}]`;
    document.getElementById('sumArrayDisplay').style.display = 'block';
    document.getElementById('sumResult').style.display = 'none';
}

// EXERCISE 3: Calculate the sum of even numbers in the array
function sumEvenNumbers(arr) {
    let sum = 0;
    // Iterate through array using for loop
    for (let i = 0; i < arr.length; i++) {
        // Check if number is even using modulo operator
        if (arr[i] % 2 === 0) {
            sum += arr[i]; // Add to sum if even
        }
    }
    return sum;
}

function calculateSum() {
    const result = document.getElementById('sumResult');
    const display = document.getElementById('sumArrayDisplay');

    // Check if array exists
    if (currentArray.length === 0) {
        result.textContent = '⚠️ Please generate an array first (Exercise 2)!';
        result.className = 'result warning';
        result.style.display = 'block';
        display.style.display = 'none';
        return;
    }

    // Find even numbers using filter method
    const evenNumbers = currentArray.filter(num => num % 2 === 0);
    // Calculate sum using custom function
    const sum = sumEvenNumbers(currentArray);

    // Handle case with no even numbers
    if (evenNumbers.length === 0) {
        result.innerHTML = `<strong>Sum of even numbers: 0</strong><br><br>No even numbers found in the array.`;
        result.className = 'result info';
        result.style.display = 'block';
    } else {
        // Display results with even numbers highlighted
        result.innerHTML = `<strong>Sum of even numbers: ${sum}</strong><br><br>Even numbers found: [${evenNumbers.join(', ')}]`;
        result.className = 'result success';
        result.style.display = 'block';
    }
}

// Allow Enter key for guessing
document.getElementById('guessInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

// Allow Enter key for array generation
document.getElementById('arrayLength').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateArray();
    }
});