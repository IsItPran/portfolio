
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
