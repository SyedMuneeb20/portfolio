// This file contains JavaScript code for the portfolio. It may include functionality for interactive elements, such as navigation, animations, or form handling.

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Example of a simple form handling (if applicable)
    const form = document.querySelector('#contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(form);
            // Process form data here (e.g., send to server)
            alert('Form submitted!'); // Placeholder for actual submission logic
        });
    }
});