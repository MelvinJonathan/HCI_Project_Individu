document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const firstName = document.getElementById("first-name").value.trim();
        const lastName = document.getElementById("last-name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (firstName === "" || lastName === "" || phone === "" || email === "" || message === "") {
            alert("Please fill in all fields."); 
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const phonePattern = /^\d{10,}$/;
        if (!phonePattern.test(phone)) {
            alert("Please enter a valid phone number (minimum 10 digits).");
            return;
        }

        alert("The form has been successfully submitted!");
        form.reset(); 
    });
});
