
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. NAVBAR / MOBILE MENU
    // =====================================

    const menu = document.getElementById("menu");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menu && mobileMenu) {
        menu.addEventListener("click", function (e) {
            e.preventDefault();

            mobileMenu.classList.toggle("mobile-menu-active");
            menu.classList.toggle("fa-xmark");
            menu.classList.toggle("fa-bars");
        });
    }


    // =====================================
    // 2. GIFT CAROUSEL
    // =====================================

    const track = document.querySelector(".gift-track");
    const btnLeft = document.querySelector(".carousel-btn.left");
    const btnRight = document.querySelector(".carousel-btn.right");

    const scrollAmount = 200;

    let autoScrollActive = false;
    let direction = 1;

    if (track) {

        // Manual scroll for larger screens
        if (btnLeft) {
            btnLeft.addEventListener("click", function () {
                track.scrollBy({
                    left: -scrollAmount,
                    behavior: "smooth"
                });
            });
        }

        if (btnRight) {
            btnRight.addEventListener("click", function () {
                track.scrollBy({
                    left: scrollAmount,
                    behavior: "smooth"
                });
            });
        }

        // Auto-scroll for small screens
        function autoScroll() {
            if (!autoScrollActive) return;

            track.scrollLeft += direction * 1.2;

            // Reverse direction at the edges
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
                direction = -1;
            } else if (track.scrollLeft <= 0) {
                direction = 1;
            }

            requestAnimationFrame(autoScroll);
        }

        function handleAutoScroll() {
            if (window.innerWidth <= 760 && !autoScrollActive) {
                autoScrollActive = true;
                autoScroll();
            } else if (window.innerWidth > 760) {
                autoScrollActive = false;
            }
        }

        window.addEventListener("resize", handleAutoScroll);

        handleAutoScroll();
    }


    // =====================================
    // 3. SMOOTH SCROLL LINKS
    // =====================================

    const scrollLinks = document.querySelectorAll(".scroll-link");

    scrollLinks.forEach(function (link) {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetID = link.getAttribute("href");
            const target = document.querySelector(targetID);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // =====================================
    // 4. EDIT PROFILE FORM
    // =====================================

    const editProfileForm = document.getElementById("editProfileForm");

    if (editProfileForm) {
        editProfileForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name")?.value;
            const email = document.getElementById("email")?.value;
            const phone = document.getElementById("phone")?.value;

            const profilePhotoInput = document.getElementById("profilePhoto");
            const profilePhoto = profilePhotoInput?.files[0];

            console.log("Name:", name);
            console.log("Email:", email);
            console.log("Phone:", phone);

            if (profilePhoto) {
                console.log("Profile Photo:", profilePhoto.name);
            }

            alert("Profile updated successfully!");
        });
    }


    // =====================================
    // 5. GLOBAL THEME FUNCTIONALITY
    // =====================================

    const themeToggle = document.getElementById("themeToggle");

    // Apply the selected theme
    function applyTheme(theme) {
        document.body.classList.toggle(
            "dark-theme",
            theme === "dark"
        );

        // Update the button only when it exists
        if (themeToggle) {
            themeToggle.textContent =
                theme === "dark" ? "☀️" : "🌙";

            themeToggle.setAttribute(
                "aria-pressed",
                theme === "dark" ? "true" : "false"
            );
        }
    }

    // Read saved theme from localStorage
    const savedTheme = localStorage.getItem("theme") || "light";

    // Apply saved theme whenever any page loads
    applyTheme(savedTheme);

    // Add click functionality only on the homepage
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            const isDarkMode =
                document.body.classList.contains("dark-theme");

            const newTheme =
                isDarkMode ? "light" : "dark";

            // Save preference for all pages
            localStorage.setItem("theme", newTheme);

            // Apply new theme immediately
            applyTheme(newTheme);
        });
    }

});
