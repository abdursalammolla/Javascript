// Select form and output elements
const form = document.getElementById("userForm");
const output = document.getElementById("output");
const clearBtn = document.getElementById("clearBtn");

// Add event listener for form submission
const x = (event) => {
  event.preventDefault(); // Prevent form from submitting normally

  // Get input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validation flags
  let isValid = true;

  // Clear previous errors
  clearErrors();

  // Validate name
  if (name === "") {
    showError("nameError", "Name is required");
    isValid = false;
  }

  // Validate email
  if (email === "") {
    showError("emailError", "Email is required");
    isValid = false;
  } else if (!validateEmail(email)) {
    showError("emailError", "Invalid email format");
    isValid = false;
  }

  // Validate password
  if (password === "") {
    showError("passwordError", "Password is required");
    isValid = false;
  } else if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters");
    isValid = false;
  }

  // If valid, display the data
  if (isValid) {
    output.innerHTML = `
      <h2>Submitted Data:</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Password:</strong> ${password}</p>
    `;
    event.target.reset(); // reset page //
    clearBtn.style.display = "block"; // Show "Clear Data" button
  }
};
form.addEventListener("submit", x);

// Clear button functionality
clearBtn.addEventListener("click", function () {
  output.innerHTML = ""; // Clear the displayed data
  clearBtn.style.display = "none"; // Hide the clear button
});

// Function to clear previous error messages
function clearErrors() {
  document.querySelectorAll(".error").forEach((error) => {
    error.style.display = "none";
    // error.textContent = "";
    error.innerHTML = "";
  });
}

// Function to show error message
function showError(id, message) {
  const errorElement = document.getElementById(id);
  errorElement.style.display = "block";
  errorElement.textContent = message;
}

// Function to validate email format
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
