document.getElementById("checkResultBtn").addEventListener("click", () => {
  const roll = document.getElementById("rollNumber").value.trim();
  if (roll === "") {
    alert("Please enter your roll number!");
  } else {
    alert(`Fetching results for Roll No: ${roll} ...`);
  }
});
