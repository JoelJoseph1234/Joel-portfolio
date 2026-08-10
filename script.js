// =========================
// MOBILE MENU
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    // Only run mobile menu code if the elements exist
    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

        });

    }


    // =========================
    // DASHBOARD LIGHTBOX
    // =========================

    const dashboardImage = document.getElementById("dashboard-image");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxClose = document.getElementById("lightbox-close");


    // Stop if dashboard elements don't exist
    if (
        !dashboardImage ||
        !lightbox ||
        !lightboxImage ||
        !lightboxClose
    ) {
        return;
    }


    // Open lightbox
    dashboardImage.addEventListener("click", function () {

        lightboxImage.src = dashboardImage.src;

        lightbox.classList.add("active");

    });


    // Close using X
    lightboxClose.addEventListener("click", function () {

        lightbox.classList.remove("active");

    });


    // Close by clicking outside image
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            lightbox.classList.remove("active");

        }

    });


    // Close using Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            lightbox.classList.remove("active");

        }

    });

});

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


if (profileImage) {

    profileImage.addEventListener("click", function () {

        profileLightboxImage.src = profileImage.src;

        profileLightbox.classList.add("active");

    });

}


if (profileLightboxClose) {

    profileLightboxClose.addEventListener("click", function () {

        profileLightbox.classList.remove("active");

    });

}


if (profileLightbox) {

    profileLightbox.addEventListener("click", function (event) {

        if (event.target === profileLightbox) {

            profileLightbox.classList.remove("active");

        }

    });

}