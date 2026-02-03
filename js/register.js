// brings the DOM and loads the register form

document.addEventListener('DOMContentLoaded', (e) =>{
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('errorMessage');

    registerForm.addEventListener('submit', (e) => {

        e.preventDefault();

        // data for the email
        const email = document.getElementById('inputEmail').value;
        const password = document.getElementById('inputPassword').value;
        const confirmPassword = document.getElementById('passwordVerification').value;

        errorMessage.textContent = '';
        errorMessage.style.display = 'none';

        // if the password doens't match or it's shorter than 6 characters, the system will throw a alert and prevent to continue the registering part
        if (password !== confirmPassword){
            showError("the passwords don't match")
            return;
        }

        if (password.length < 6){
            showError("the password length is too short, the minimum has to be 6")
        }

        console.log('Data Sent!', {email, password});


        alert("succesfully registered! now you can log in!")

        window.location.href = 'index.html';
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }
}); 