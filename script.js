document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const messageDiv = document.getElementById('form-message');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        messageDiv.textContent = "Thank you for contacting us! We'll get back to you soon.";
        form.reset();
        setTimeout(() => {
            messageDiv.textContent = "";
        }, 4000);
    });
});