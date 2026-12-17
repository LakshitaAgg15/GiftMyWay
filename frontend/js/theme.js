

document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");

    // Apply saved theme on every page
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }

    // Stop here if this page has no theme button
    if (!themeToggle) return;

    function updateThemeIcon() {
        const isDark =
            document.documentElement.getAttribute("data-theme") === "dark";

        themeToggle.textContent = isDark ? "☀️" : "🌙";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", function () {
        const isDark =
            document.documentElement.getAttribute("data-theme") === "dark";

        if (isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }

        updateThemeIcon();
    });
});
