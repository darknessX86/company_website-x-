// Scroll reveal animation
const sections = document.querySelectorAll(".hero, .menu, .culture, .testimonial");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});

// Dark Mode Toggle
const darkBtn = document.getElementById("darkToggle");
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark"); // ✅ match CSS class
  darkBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});