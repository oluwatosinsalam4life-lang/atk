// Variable storing user's name
let userName = "Salam";

// Condition checking if user is above 18
let age = 20;
if (age > 18) {
  console.log(`${userName} is above 18.`);
} else {
  console.log(`${userName} is not above 18.`);
}

// Loop counting from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(`Count: ${i}`);
}

// Function displaying a greeting message
function greetUser() {
  alert(`Hello ${userName}, welcome to ATK Educational Consult!`);
}
function checkUser() {
  let name = document.getElementById("nameInput").value;
  let age = document.getElementById("ageInput").value;

  if (age > 10) {
    alert(`${name}, you are above 10. Welcome to ATK Educational Consult!`);
  } else {
    alert(`${name}, you are not above 10 yet, but keep learning with us!`);
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`Count: ${i}`);
  }
}
function checkUser() {
  let name = document.getElementById("nameInput").value;
  let age = document.getElementById("ageInput").value;
  let alertBox = document.getElementById("alertBox");

  // Loop counts from 1 to 5 (console output)
  for (let i = 1; i <= 5; i++) {
    console.log(`Count: ${i}`);
  }

  // Condition + Greeting
  if (age > 10) {
    alertBox.className = "alert alert-success mt-3";
    alertBox.textContent = `Hello ${name}, you are above 10. Welcome to ATK Educational Consult!`;
  } else {
    alertBox.className = "alert alert-warning mt-3";
    alertBox.textContent = `Hello ${name}, you are not above 10 yet, but keep learning with us!`;
  }

  alertBox.classList.remove("d-none");
}
