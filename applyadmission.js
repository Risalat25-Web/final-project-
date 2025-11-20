document.getElementById("applyBtn").addEventListener("click", function() {
  const form = document.getElementById("applyForm");
  form.classList.toggle("hidden"); // Show/hide the form when button clicked
});

document.getElementById("applyForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const program = document.getElementById("program").value;

  if (!name || !email || !program) {
    alert("Please fill in all fields!");
    return;
  }

  // Simple confirmation message
  document.getElementById("successMessage").textContent =
    "✅ Application submitted successfully!";

  // Clear the form
  document.getElementById("applyForm").reset();
});
