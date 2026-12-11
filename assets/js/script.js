
/* =========================================
   PORTFOLIO
   Main JavaScript
========================================= */

// Smooth scrolling for navigation links
document.querySelectorAll('.site-nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
        const target = document.querySelector(link.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* =======================
    Duolingo Streak Counter
    ====================== */
function updateDuolingoStreak() {

    // September 5, 2026 = Day 1
    const startDate = new Date(2026, 8, 5);

    const today = new Date();

    // Compare calendar dates, ignoring time
    today.setHours(0, 0, 0, 0);

    const daysPassed = Math.floor(
        (today - startDate) / (1000 * 60 * 60 * 24)
    );

    const currentStreak = daysPassed + 1;

    document.getElementById("duolingo-days").textContent =
        currentStreak;
}

updateDuolingoStreak();

/* =======================
    Reading Progress Bar
    ====================== */
const progressBar = document.getElementById("reading-progress");

function updateReadingProgress() {
    const scrollTop = window.scrollY;

    const pageHeight = document.documentElement.scrollHeight;
    const visibleHeight = window.innerHeight;

    const scrollableHeight = pageHeight - visibleHeight;

    const progress = (scrollTop / scrollableHeight) * 100;

    progressBar.style.width = progress + "%";
}

window.addEventListener("scroll", updateReadingProgress);

/* =======================
    Back to Top Button 
    ====================== */
const backToTopButton = document.getElementById("back-to-top");

// Show or hide the button depending on scroll position
function toggleBackToTop() {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("visible");
    } else {
        backToTopButton.classList.remove("visible");
    }
}

// Scroll smoothly to the top when clicked
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Listen for scrolling
window.addEventListener("scroll", toggleBackToTop);

/* =======================
    Clipboard Copy Functionality
    ====================== */

const copyEmailButton = document.getElementById("copy-email");
const copyEmailText = document.getElementById("copy-email-text");
const copyEmailIcon = document.getElementById("copy-email-icon");

async function copyEmail() {
    try {
        await navigator.clipboard.writeText("pranavithink@gmail.com");

        copyEmailText.textContent = "Copied!";
        copyEmailIcon.textContent = "✓";

    } catch (error) {
        copyEmailText.textContent = "Copy failed";
        copyEmailIcon.textContent = "✕";

        console.error("Unable to copy email:", error);
    }
}

copyEmailButton.addEventListener("click", copyEmail);


/* =======================
   Active Navigation
   ====================== */

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-links a');

// Get all sections linked to the navigation
const sections = document.querySelectorAll(
    '#about, #experience, #education, #skills, #projects, #contact'
);

// Observe sections as they enter the viewport
const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            // Remove active state from all navigation links
            navLinks.forEach(link => {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            });

            // Find the navigation link matching the current section
            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            // Highlight the matching link
            if (activeLink) {
                activeLink.classList.add('active');
                activeLink.setAttribute('aria-current', 'location');
            }
        }

    });

}, {
    rootMargin: '-30% 0px -60% 0px'
});

// Start observing each section
sections.forEach(section => {
    sectionObserver.observe(section);
});


/* =======================
   Expandable Project Cards
======================= */

const projectToggles = document.querySelectorAll('.project-toggle');

projectToggles.forEach(button => {

    button.addEventListener('click', () => {

        // Find the card containing the clicked button
        const projectCard = button.closest('.project-card');

        // Find details inside that specific card
        const details = projectCard.querySelector('.project-details');

        // Check current state
        const isExpanded =
            button.getAttribute('aria-expanded') === 'true';

        // Toggle visibility
        details.hidden = isExpanded;

        // Update accessibility state
        button.setAttribute(
            'aria-expanded',
            String(!isExpanded)
        );

        // Update button text
        button.querySelector('span:first-child').textContent =
            isExpanded ? 'Explore project' : 'Hide details';

    });

});

/* =======================
    Typing Animation
   ====================== */


const typingText = document.getElementById("typing-text");

const roles = [
    "an Info Tech Engineer",
    "a Cybersecurity Engineer",
    "a DevSecOps Enthusiast",
    "a Security Automation Enthusiast",
    "a Linux Enthusiast",
    "a Lifelong Learner",
    "a Caffeine Addict",
    "a Problem Solver",
    "a Hardworking Procrastinator"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentRole.substring(0, characterIndex);

    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && characterIndex === currentRole.length) {
        typingSpeed = 1600;
        isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// Discourage casual image downloading
document.addEventListener("contextmenu", function (event) {
    if (event.target.closest("img")) {
        event.preventDefault();
    }
});


/* =========================
   Tech Blog Tab Visibility
========================= */

document.addEventListener('DOMContentLoaded', () => {

    const heroSection = document.querySelector('.hero');
    const techBlogTab = document.querySelector('.tech-blog-tab');

    if (!heroSection || !techBlogTab) {
        console.error('Hero section or Tech Blog tab not found.');
        return;
    }

    const heroObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            techBlogTab.classList.toggle(
                'is-hidden',
                !entry.isIntersecting
            );

        });

    }, {
        threshold: 0.1
    });

    heroObserver.observe(heroSection);

});