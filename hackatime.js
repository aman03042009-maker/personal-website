"use strict";


// ================================
// PAGE LOADED
// ================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Aman's portfolio loaded.");

});


// ================================
// ACTIVE NAVIGATION
// ================================

const sections =
    document.querySelectorAll("section");

const navigationLinks =
    document.querySelectorAll("nav a");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});