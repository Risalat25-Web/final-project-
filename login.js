document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please enter both username and password!");
    return;
  }

  // Simple mock validation
  if (username === "student" && password === "muet123") {
    alert("Login successful! Redirecting to Student Dashboard...");
    window.location.href = "students.html";
  } else if (username === "faculty" && password === "muet123") {
    alert("Login successful! Redirecting to Faculty Dashboard...");
    window.location.href = "faculty.html";
  } else {
    alert("Invalid login credentials. Please try again!");
  }
});
