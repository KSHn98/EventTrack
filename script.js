const registerBtn = document.getElementById("registerBtn");
const contactBtn = document.getElementById("contactBtn");

registerBtn.addEventListener("click", function() {
    gtag('event', 'register_click', {
        button_name: 'register_now',
        page_location: window.location.href
    });
});

contactBtn.addEventListener("click", function() {
    gtag('event', 'contact_click', {
        button_name: 'contact_organizer',
        page_location: window.location.href
    });
});