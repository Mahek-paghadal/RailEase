window.addEventListener('load', () => {     
    // Check if user is logged in and if redirect flag is set for the session
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const hasRedirected = sessionStorage.getItem('hasRedirected');

    if (!isLoggedIn) {
        // Show login form if the user is not logged in
        showLoginForm();

        // Example login button event listener
        document.getElementById('loginButton').addEventListener('click', () => {
            // Perform login logic here (check username/password)
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Example login validation (replace with your own logic)
            if (username === 'user' && password === 'pass') { // Placeholder check
                // After successful login, set the logged-in flag
                localStorage.setItem('isLoggedIn', 'true');
                
                // Set the redirect flag for the current session
                sessionStorage.setItem('hasRedirected', 'true');
                
                // Redirect to index.html after 10 seconds
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 100000);
            } else {
                alert('Invalid credentials. Please try again.');
            }
        });
    } else if (!hasRedirected) {
        // If the user is already logged in and hasn't been redirected in this session
        sessionStorage.setItem('hasRedirected', 'true');
        
        // Redirect to index.html after 15 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 5000);
    }
});

// Function to show the login form (implement this based on your needs)
function showLoginForm() {
    const loginForm = document.getElementById('loginForm'); // Your login form element
    loginForm.style.display = 'block'; // Show the login form (change as per your implementation)
}

// Optionally, you may want to handle logout
function logout() {
    localStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('hasRedirected');
    // Optionally, redirect to the login page or refresh the page
    window.location.href = 'index.html'; // Replace with your login page
}