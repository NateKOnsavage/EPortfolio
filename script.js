// Find the HTML element that has the ID "copyright-year"
const yearSpan = document.getElementById('copyright-year');

// If that element exists...
if (yearSpan) {
    // ...get the current year (e.g., 2025, 2026)
    const currentYear = new Date().getFullYear();
    
    // ...and set the text inside that element to be the current year.
    yearSpan.textContent = currentYear;