
(() => {
    'use strict';

    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {

        // Validate while typing
        const inputs = form.querySelectorAll('input');

        inputs.forEach(input => {
            input.addEventListener('input', () => {
                form.classList.add('was-validated');
            });
        });

        // Validate on submission
        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');

        }, false);

    });
})();


let togglePassword = document.querySelector("#togglePassword");
let password = document.querySelector("#password");
let toggleIcon = document.querySelector("#toggleIcon");

togglePassword.addEventListener("click", function () {

    // Toggle password visibility
    if (password.type === "password") {
        password.type = "text";
        toggleIcon.classList.replace("bi-eye", "bi-eye-slash");
    } 
    else {
        password.type = "password";
        toggleIcon.classList.replace("bi-eye-slash", "bi-eye");
    }

});

