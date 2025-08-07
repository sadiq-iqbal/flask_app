// Select form elements
const form = document.getElementById("registerForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const submitButton = form.querySelector("button");

// Select error elements
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Regex patterns
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

// Track validity
let isUsernameValid = false;
let isEmailValid = false;
let isPasswordValid = false;

// Reusable validation function
function validateInput(input, pattern, errorElement, customCondition) {
    let value = input.value.trim();
    let valid = pattern ? pattern.test(value) : customCondition(value);

    if (valid) {
        input.classList.add("valid");
        input.classList.remove("invalid");
        errorElement.style.display = "none";
    } else {
        input.classList.add("invalid");
        input.classList.remove("valid");
        errorElement.style.display = "block";
    }

    updateSubmitButton();
    return valid;
}

// Real-time validation
username.addEventListener("input", () => {
    isUsernameValid = validateInput(username, null, usernameError, val => val.length >= 3);
});

email.addEventListener("input", () => {
    isEmailValid = validateInput(email, emailPattern, emailError);
});

password.addEventListener("input", () => {
    isPasswordValid = validateInput(password, passwordPattern, passwordError);
});

// Enable/disable submit button
function updateSubmitButton() {
    submitButton.disabled = !(isUsernameValid && isEmailValid && isPasswordValid);
}

// Handle submit
form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent actual form submission for demo
    alert("Form submitted successfully!");
});
