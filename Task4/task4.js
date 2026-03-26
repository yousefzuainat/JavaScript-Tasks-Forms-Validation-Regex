const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

const nameRegex     = /^[A-Za-z]+$/;
const emailRegex    = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^[A-Z](?=(.*\d){2})(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{7,31}$/;

const firstNameError      = document.getElementById("firstNameError");
const lastNameError       = document.getElementById("lastNameError");
const dateOfBirthError    = document.getElementById("dateOfBirthError");
const emailError          = document.getElementById("emailError");
const confirmEmailError   = document.getElementById("confirmEmailError");
const passwordError       = document.getElementById("passwordError");
const confirmPasswordError= document.getElementById("confirmPasswordError");

function clearErrors() {
    firstNameError.textContent      = "";
    lastNameError.textContent       = "";
    dateOfBirthError.textContent    = "";
    emailError.textContent          = "";
    confirmEmailError.textContent   = "";
    passwordError.textContent       = "";
    confirmPasswordError.textContent= "";
    message.textContent             = "";
    message.className               = "submit-message";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const firstName     = document.getElementById("firstName").value.trim();
    const lastName      = document.getElementById("lastName").value.trim();
    const dateOfBirth   = document.getElementById("dateOfBirth").value;
    const email         = document.getElementById("email").value.trim();
    const confirmEmail  = document.getElementById("confirmEmail").value.trim();
    const password      = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    let hasError = false;

    if (firstName === "") {
        firstNameError.textContent = "First name is required.";
        hasError = true;
    } else if (!nameRegex.test(firstName)) {
        firstNameError.textContent = "Letters only.";
        hasError = true;
    }

    if (lastName === "") {
        lastNameError.textContent = "Last name is required.";
        hasError = true;
    } else if (!nameRegex.test(lastName)) {
        lastNameError.textContent = "Letters only.";
        hasError = true;
    }

    if (dateOfBirth === "") {
        dateOfBirthError.textContent = "Please enter a valid date.";
        hasError = true;
    } else {
        const today = new Date();
        const birth = new Date(dateOfBirth);
        if (birth > today) {
            dateOfBirthError.textContent = "Date cannot be in the future.";
            hasError = true;
        }
    }

    if (email === "") {
        emailError.textContent = "Email is required.";
        hasError = true;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        hasError = true;
    }

    if (confirmEmail === "") {
        confirmEmailError.textContent = "Please confirm your email.";
        hasError = true;
    } else if (email !== confirmEmail) {
        confirmEmailError.textContent = "Emails do not match.";
        hasError = true;
    }

    if (password === "") {
        passwordError.textContent = "Password is required.";
        hasError = true;
    } else if (!passwordRegex.test(password)) {
        passwordError.textContent =
            "Password must start with a capital letter, include 2 numbers, 1 special character, and be 8–32 characters.";
        hasError = true;
    }

    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Please confirm your password.";
        hasError = true;
    } else if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match.";
        hasError = true;
    }

    if (hasError) {
        message.textContent  = "Please fix the errors above to submit the form.";
        message.classList.add("error-msg");
    } else {
        message.textContent  = "Registration successful!";
        message.classList.add("success-msg");
        form.reset();
    }
});