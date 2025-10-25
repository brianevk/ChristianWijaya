document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("modelForm");
  const errorMessage = document.getElementById("errorMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const birthDate = document.getElementById("birthDate").value;
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    const termsChecked = document.getElementById("terms").checked;

    errorMessage.textContent = "";

    if (name.length < 2) {
      errorMessage.textContent = "Name must be at least 2 characters.";
      return;
    }

    if (!email.includes("@") || !email.includes(".") || email.length < 5) {
      errorMessage.textContent = "Please enter a valid email.";
      return;
    }

    if (!birthDate) {
      errorMessage.textContent = "Please select your birth date.";
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();
    if (birth >= today) {
      errorMessage.textContent = "Birth date must be in the past.";
      return;
    }

    if (!genderSelected) {
      errorMessage.textContent = "Please select your gender.";
      return;
    }

    if (!termsChecked) {
      errorMessage.textContent = "You must agree to the terms and conditions.";
      return;
    }
    
    alert("Registration successful! Thank you for registering.");
    form.reset();
  });
});
