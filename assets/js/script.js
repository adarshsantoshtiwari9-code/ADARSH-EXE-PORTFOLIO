
/* =====================================================
   ADARSH.EXE — MAIN JAVASCRIPT
   Features:
   1. Mobile Navigation
   2. Active Navigation Links
   3. Automatic Copyright Year
   ===================================================== */


document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // 1. MOBILE NAVIGATION
    // ================================================

    const menuToggle = document.querySelector(".menu-toggle");

    const navigationLinks = document.querySelector(
        ".navigation-links"
    );


    // Function to close mobile menu
    function closeMenu() {

        if (!menuToggle || !navigationLinks) {
            return;
        }

        navigationLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    // Check navigation elements
    if (menuToggle && navigationLinks) {

        // Toggle menu on button click
        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            navigationLinks.classList.toggle(
                "active",
                !isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        });


        // Close menu after clicking a navigation link
        navigationLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });


        // Close menu when clicking outside
        document.addEventListener("click", event => {

            const clickedInsideNavigation =
                navigationLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideNavigation) {
                closeMenu();
            }

        });


        // Close menu using Escape key
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    // ================================================
    // 2. ACTIVE NAVIGATION LINKS
    // ================================================

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navItems = document.querySelectorAll(
        ".navigation-links a[href^='#']"
    );


    // Highlight current section in navigation
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navItems.forEach(link => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${currentId}`;

                            link.classList.toggle(
                                "active",
                                isActive
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );


        // Observe all page sections
        sections.forEach(section => {

            observer.observe(section);

        });

    }


    // ================================================
    // 3. AUTOMATIC COPYRIGHT YEAR
    // ================================================

    const yearElement = document.getElementById(
        "current-year"
    );


    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    // ================================================
    // 4. WEBSITE INITIALIZATION COMPLETE
    // ================================================

    console.log("ADARSH.EXE website initialized successfully.");

});
