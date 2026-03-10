const form = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailHint = document.getElementById("emailHint");
const passwordHint = document.getElementById("passwordHint");
const formErrors = document.getElementById("formErrors");

function clearHints() {
  emailHint.textContent = "";
  passwordHint.textContent = "";
  formErrors.textContent = "";
}

function isEmailValid(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function showFieldError(fieldHint, message) {
  fieldHint.textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearHints();

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value.trim();
  let hasError = false;

  if (!emailValue && !passwordValue) {
    formErrors.textContent = "Please fill out the form before submitting.";
    return;
  }

  if (!emailValue) {
    showFieldError(emailHint, "Email is required.");
    hasError = true;
  } else if (!isEmailValid(emailValue)) {
    showFieldError(emailHint, "Enter a valid email address.");
    hasError = true;
  }

  if (!passwordValue) {
    showFieldError(passwordHint, "Password is required.");
    hasError = true;
  }

  if (hasError) {
    formErrors.textContent = "Please fill out all required fields and try again.";
    return;
  }

  formErrors.textContent = "submitted successfully!";
  form.reset();
});
