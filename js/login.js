// Prefabricated Data 

let userDetails = [
    {email: 'mizushimanaomiz@gmail.com', password: '123'},
    {email: 'ladanivalegendbronto@gmail.com', password: '456'}
]

// login function that brings the data and compares it with the data in the list
function login () {
    const email = document.getElementById('inputEmail').value;
    const password = document.getElementById('inputPassword').value;

    const loginAcceptance = userDetails.find(user => user.email === email && user.password === password);

    // in case that there isn't a user in the list after registering into the system it would bring the data from the registered person
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    const user = users.find(u => u.email === email && u.password === password);

    // if it coincides with the info, it shows an alert and once you click that button, it redirects you to the main page, if incorrect password or email, it doesn't let you in
    if (loginAcceptance) {
        alert("Accepted")
        window.location.href = 'index.html';
    } else {
        alert("not accepted")
    }
}   

// submit button
btnSubmit = document.getElementById('btnSubmiT');

btnSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    login();
})