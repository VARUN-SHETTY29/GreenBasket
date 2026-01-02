// Theme toggle script (light ↔ dark)
(function () {
  const body = document.body;
  const toggleBtn = document.querySelector("[data-theme-toggle]");
  const storageKey = "greenbasket-theme";

  // Apply theme by adding/removing CSS class
  function applyTheme(theme) {
    if (theme === "dark") body.classList.add("dark-mode");
    else body.classList.remove("dark-mode");
  }

  // Load previous theme from localStorage
  const saved = localStorage.getItem(storageKey);
  if (saved === "dark" || saved === "light") applyTheme(saved);
  else applyTheme("light"); // default theme

  // If toggle button exists, enable theme switch
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isDark = body.classList.contains("dark-mode"); // check current theme
      const nextTheme = isDark ? "light" : "dark";         // toggle theme

      applyTheme(nextTheme);                               // apply theme
      localStorage.setItem(storageKey, nextTheme);          // save preference

      // Update button label text
      toggleBtn.querySelector(".theme-label").textContent =
        nextTheme === "dark" ? "Dark" : "Light";
    });

    // Set initial label text on page load
    const isDark = body.classList.contains("dark-mode");
    toggleBtn.querySelector(".theme-label").textContent = isDark ? "Dark" : "Light";
  }
})();
