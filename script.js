```javascript
// ==========================================
// PORTFOLIO JAVASCRIPT
// ==========================================


// ==========================================
// WAIT FOR THE HTML TO LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.getElementById("nav-links");


    // Check that the navigation elements exist

    if (menuToggle && navLinks) {

        // Open and close the mobile menu

        menuToggle.addEventListener("click", function () {

            const isOpen =
                navLinks.classList.toggle("active");


            // Update accessibility information

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );


            // Change menu icon

            menuToggle.textContent =
                isOpen ? "✕" : "☰";

        });


        // Close the menu when a navigation link is clicked

        const navigationItems =
            navLinks.querySelectorAll("a");


        navigationItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );


                menuToggle.textContent = "☰";

            });

        });

    }



    // ==========================================
    // CURRENT YEAR
    // ==========================================

    const currentYear =
        document.getElementById("current-year");


    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }



    // ==========================================
    // SCROLL PROGRESS BAR
    // ==========================================

    const scrollProgress =
        document.getElementById("scroll-progress");


    function updateScrollProgress() {

        if (!scrollProgress) {
            return;
        }


        const scrollTop =
            window.scrollY;


        const pageHeight =
            document.documentElement.scrollHeight
            - window.innerHeight;


        let scrollPercentage = 0;


        if (pageHeight > 0) {

            scrollPercentage =
                (scrollTop / pageHeight) * 100;

        }


        scrollProgress.style.width =
            scrollPercentage + "%";

    }


    window.addEventListener(
        "scroll",
        updateScrollProgress
    );


    // Run once when the page first loads

    updateScrollProgress();



    // ==========================================
    // ACTIVE NAVIGATION LINK
    // ==========================================

    const sections =
        document.querySelectorAll("section[id]");


    const navItems =
        document.querySelectorAll(".nav-link");


    function updateActiveNavigation() {

        let currentSection = "";


        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 150;


            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navItems.forEach(function (link) {

            link.classList.remove("active");


            const linkTarget =
                link.getAttribute("href");


            if (
                linkTarget === "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );


    // Run once when the page first loads

    updateActiveNavigation();



    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================

    const backToTop =
        document.getElementById("back-to-top");


    if (backToTop) {

        // Show button after scrolling down

        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 500) {

                    backToTop.classList.add("show");

                } else {

                    backToTop.classList.remove("show");

                }

            }
        );


        // Scroll back to the top

        backToTop.addEventListener(
            "click",
            function () {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }



    // ==========================================
    // ESCAPE KEY
    // ==========================================

    // Allow the user to close the mobile menu
    // using the Escape key.

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                navLinks &&
                navLinks.classList.contains("active")
            ) {

                navLinks.classList.remove("active");


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );


                menuToggle.textContent = "☰";

            }

        }
    );

});
```