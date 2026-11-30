/**
 * Javascript Main File
 *
 * @author    Joshua Connor <connorj4@southernct.edu>
 * @copyright 2026 
 * @date      2026-02-24
 * @version   1.0
 * @param     none
 * @return    void
 */

// Output "program started" to the console
console.log("program started");

// go back to the prevous page
function goBack() {
  window.history.back();
}

// Dark Mode / Light Mode Toggle
document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) {
        return;
    }

    function updateThemeButton(theme) {
        if (theme === "dark") {
            themeToggle.innerHTML =
                '<i class="bi bi-sun-fill"></i> Light Mode';
        } else {
            themeToggle.innerHTML =
                '<i class="bi bi-moon-fill"></i> Dark Mode';
        }
    }

    // Display the saved theme
    const currentTheme =
        document.documentElement.getAttribute("data-bs-theme");

    updateThemeButton(currentTheme);

    // Change theme when the button is clicked
    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-bs-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-bs-theme", newTheme);

        localStorage.setItem("theme", newTheme);

        updateThemeButton(newTheme);
    });
});

// Output "completed" to the console
console.log("program completed");