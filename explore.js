// Explore button functionality
document.getElementById("exploreBtn").addEventListener("click", function() {
  const exploreSection = document.getElementById("exploreSection");
  exploreSection.classList.toggle("hidden");
  window.scrollTo({ top: exploreSection.offsetTop, behavior: "smooth" });
});

// Close button functionality
document.getElementById("closeExplore").addEventListener("click", function() {
  const exploreSection = document.getElementById("exploreSection");
  exploreSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
