const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.className = savedTheme;
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  if (body.classList.contains("light-theme")) {
    body.className = "dark-theme";
    localStorage.setItem("theme", "dark-theme");
  } else {
    body.className = "light-theme";
    localStorage.setItem("theme", "light-theme");
  }
});
