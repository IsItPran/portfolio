
/* =========================================
   PORTFOLIO
   Main JavaScript
========================================= */

// Smooth scrolling for navigation links
document.querySelectorAll('.navigation a').forEach(link => {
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

