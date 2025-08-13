const newPassword = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const createAccountBtn = document.querySelector("#create-account-btn");

confirmPassword.addEventListener("input", (e) => {
  if (newPassword.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("Passwords do not match");
  } else {
    confirmPassword.setCustomValidity("");
  }
});
