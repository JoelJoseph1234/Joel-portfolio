// =========================
// WEBSITE JAVASCRIPT
// =========================

document.addEventListener("DOMContentLoaded", function () {


    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle =
        document.getElementById("menu-toggle");

    const navMenu =
        document.getElementById("nav-menu");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen =
                navMenu.classList.contains("active");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

            menuToggle.textContent =
                isOpen ? "×" : "☰";

        });


        // Close menu after clicking a navigation link

        const navLinks =
            navMenu.querySelectorAll("a");


        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }



    // =========================
    // DASHBOARD LIGHTBOX
    // =========================

    const dashboardImage =
        document.getElementById("dashboard-image");

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightbox-image");

    const lightboxClose =
        document.getElementById("lightbox-close");


    if (
        dashboardImage &&
        lightbox &&
        lightboxImage &&
        lightboxClose
    ) {


        // Open lightbox

        dashboardImage.addEventListener(
            "click",
            function () {

                lightboxImage.src =
                    dashboardImage.src;

                lightbox.classList.add("active");

            }
        );


        // Close using X

        lightboxClose.addEventListener(
            "click",
            function () {

                lightbox.classList.remove("active");

            }
        );


        // Close by clicking outside image

        lightbox.addEventListener(
            "click",
            function (event) {

                if (event.target === lightbox) {

                    lightbox.classList.remove("active");

                }

            }
        );

    }



    // =========================
    // PROFILE IMAGE LIGHTBOX
    // =========================

    const profileImage =
        document.getElementById("profile-image");

    const profileLightbox =
        document.getElementById("profile-lightbox");

    const profileLightboxImage =
        document.getElementById("profile-lightbox-image");

    const profileLightboxClose =
        document.getElementById("profile-lightbox-close");


    if (
        profileImage &&
        profileLightbox &&
        profileLightboxImage
    ) {

        // Open profile lightbox

        profileImage.addEventListener(
            "click",
            function () {

                profileLightboxImage.src =
                    profileImage.src;

                profileLightbox.classList.add("active");

            }
        );

    }


    // Close profile lightbox

    if (
        profileLightbox &&
        profileLightboxClose
    ) {

        profileLightboxClose.addEventListener(
            "click",
            function () {

                profileLightbox.classList.remove("active");

            }
        );


        // Close by clicking outside image

        profileLightbox.addEventListener(
            "click",
            function (event) {

                if (event.target === profileLightbox) {

                    profileLightbox.classList.remove("active");

                }

            }
        );

    }



    // =========================
    // ESCAPE KEY
    // =========================

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {


                // Close dashboard lightbox

                if (lightbox) {

                    lightbox.classList.remove("active");

                }


                // Close profile lightbox

                if (profileLightbox) {

                    profileLightbox.classList.remove("active");

                }

            }

        }
    );



    // =========================
    // CONTACT FORM
    // =========================

    const contactForm =
        document.getElementById("contact-form");

    const formStatus =
        document.getElementById("form-status");


    if (contactForm) {


        contactForm.addEventListener(
            "submit",
            async function (event) {

                // Prevent normal page reload

                event.preventDefault();


                // Find submit button

                const submitButton =
                    contactForm.querySelector(
                        'button[type="submit"]'
                    );


                // Clear previous status

                if (formStatus) {

                    formStatus.textContent = "";

                    formStatus.className =
                        "form-status";

                }


                // Disable button

                if (submitButton) {

                    submitButton.disabled = true;

                    submitButton.textContent =
                        "Sending...";

                }


                try {


                    // Send form to Formspree

                    const response =
                        await fetch(
                            contactForm.action,
                            {
                                method: "POST",

                                body:
                                    new FormData(
                                        contactForm
                                    ),

                                headers: {
                                    "Accept":
                                        "application/json"
                                }
                            }
                        );


                    // =========================
                    // SUCCESS
                    // =========================

                    if (response.ok) {

                        if (formStatus) {

                            formStatus.textContent =
                                "Message sent successfully! Thank you for reaching out.";

                            formStatus.classList.add(
                                "success"
                            );

                        }


                        // Clear form

                        contactForm.reset();

                    }


                    // =========================
                    // FORM ERROR
                    // =========================

                    else {

                        let data = null;

                        try {

                            data =
                                await response.json();

                        } catch (error) {

                            console.log(
                                "Could not read Formspree response."
                            );

                        }


                        if (formStatus) {

                            formStatus.textContent =
                                data?.errors?.[0]?.message ||
                                "Unable to send your message. Please try again.";

                            formStatus.classList.add(
                                "error"
                            );

                        }

                    }

                }


                // =========================
                // CONNECTION ERROR
                // =========================

                catch (error) {

                    console.error(
                        "Contact form error:",
                        error
                    );


                    if (formStatus) {

                        formStatus.textContent =
                            "Something went wrong. Please check your internet connection and try again.";

                        formStatus.classList.add(
                            "error"
                        );

                    }

                }


                // =========================
                // RESTORE BUTTON
                // =========================

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.textContent =
                        "Send Message";

                }

            }
        );

    }

});