document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const role = document.getElementById("role").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (role === "") {
    alert("Please select your role.");
    return;
  }

  alert(`Registration successful for ${fullname} as a ${role}!`);
  window.location.href = "login.html";
});
