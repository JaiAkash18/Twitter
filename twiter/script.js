const predefinedUsername = "jai akash";
const predefinedPassword = "password321";

document.getElementById('login-button').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === predefinedUsername && password === predefinedPassword) {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('nav-menu').style.display = 'block';
        document.getElementById('tweet-form').style.display = 'block';
        document.getElementById('tweets').style.display = 'block';
    } else {
        document.getElementById('login-error').textContent = "Invalid username or password.";
    }
});