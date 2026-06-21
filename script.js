// 1. Computer 1 se 20 ke beech ek random number chunega
let randomNumber = Math.floor(Math.random() * 20) + 1;

// 2. Ye function tab chalega jab player "Check" button par click karega
function checkGuess() {
    // Input box se user ne jo number likha hai use lena
    let userGuess = Number(document.getElementById("guess").value);
    
    // Message dikhane wali jagah ko select karna
    let messageElement = document.getElementById("message");

    // Rule 1: Agar user ne bina number likhe button daba diya
    if (!userGuess) {
        messageElement.textContent = "Please enter a valid number.";
        messageElement.style.color = "#ffc107"; // Yellow color
        return;
    }

    // Rule 2: Agar user ka guess bilkul sahi hai
    if (userGuess === randomNumber) {
        messageElement.textContent = "Congratulations! You guessed the right number.";
        messageElement.style.color = "#28a745"; // Green color
    } 
    // Rule 3: Agar user ka guess actual number se bada hai
    else if (userGuess > randomNumber) {
        messageElement.textContent = "Too High! Try a smaller number.";
        messageElement.style.color = "#dc3545"; // Red color
    } 
    // Rule 4: Agar user ka guess actual number se chota hai
    else {
        messageElement.textContent = "Too Low! Try a larger number.";
        messageElement.style.color = "#dc3545"; // Red color
    }
}