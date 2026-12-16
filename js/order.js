// =========================================================
// order.js, used on the Order a Book page
// Checks the form before it is submitted and shows a
// confirmation message. Nothing is sent to any server.
// =========================================================

const form = document.getElementById("orderForm");
const confirmation = document.getElementById("confirmation");

// Small helper that shows an error under a field
function showError(fieldId, errorId, message) {
  document.getElementById(errorId).textContent = message;
  if (fieldId) {
    document.getElementById(fieldId).classList.add("invalid");
  }
}

// Turns characters like < and > into safe text, so a user
// cannot type HTML code into the name box
function safeText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Removes all old error messages before checking again
function clearErrors() {
  document.querySelectorAll(".error").forEach(function (el) {
    el.textContent = "";
  });
  document.querySelectorAll(".invalid").forEach(function (el) {
    el.classList.remove("invalid");
  });
}

form.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();
  clearErrors();

  // Read the values the user typed
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const book = document.getElementById("book").value;
  const quantity = Number(document.getElementById("quantity").value);
  const delivery = document.querySelector('input[name="delivery"]:checked');
  const isStudent = document.getElementById("student").checked;

  let isValid = true;

  // Name must have at least 3 letters
  if (name.length < 3) {
    showError("fullName", "nameError", "Please enter your full name (at least 3 letters).");
    isValid = false;
  }

  // Simple email check, something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "emailError", "Please enter a valid email address.");
    isValid = false;
  }

  // A book must be chosen from the dropdown
  if (book === "") {
    showError("book", "bookError", "Please select a book.");
    isValid = false;
  }

  // Quantity must be between 1 and 10
  if (quantity < 1 || quantity > 10) {
    showError("quantity", "quantityError", "Quantity must be between 1 and 10.");
    isValid = false;
  }

  // One radio button must be selected
  if (!delivery) {
    showError(null, "deliveryError", "Please choose pickup or home delivery.");
    isValid = false;
  }

  // If anything is wrong, stop here and let the user fix it
  if (!isValid) {
    confirmation.hidden = true;
    return;
  }

  // Everything is fine, so build the confirmation message
  let message = "<h3>Thank you, " + safeText(name) + "!</h3>";
  message += "<p>Your request for <strong>" + quantity + " x " + book + "</strong> has been noted.</p>";
  message += "<p>You chose " + delivery.value.toLowerCase() + ".</p>";
  if (isStudent) {
    message += "<p>Your student discount will be applied at the counter.</p>";
  }
  message += "<p>We will contact you at " + safeText(email) + " when your book is ready.</p>";

  // innerHTML is used because the message contains HTML tags.
  // The name and email were passed through safeText() above.
  confirmation.innerHTML = message;
  confirmation.hidden = false;
  form.reset();
});
